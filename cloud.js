/* Sincronización privada mediante GitHub Contents API. */
const cloudKey = 'atlas-cloud-config';
let cloudConfig = null, cloudBusy = false, cloudTimer = null, cloudLastWrite = 0;
let cloudStatus = 'Sin configurar';
try { cloudConfig = JSON.parse(nativeStore.getItem(cloudKey)); } catch {}
function cloudValid(c) {
 return !!c && /^[a-zA-Z0-9][a-zA-Z0-9-]{0,38}$/.test(c.owner || '') &&
  /^[a-zA-Z0-9_][a-zA-Z0-9_.-]{0,99}$/.test(c.repo || '') &&
  /^github_pat_[A-Za-z0-9_]{20,280}$/.test(c.token || '');
}
if (cloudValid(cloudConfig)) cloudStatus = 'Pendiente de sincronizar';
else cloudConfig = null;
function cloudPanel() {
 const c = cloudConfig || {};
 return '<div class="card section"><h3>Sincronización entre dispositivos</h3>'+
 '<p>Conecta un repositorio privado de GitHub para compartir el progreso. Los cambios sin conexión se enviarán al volver a abrir la academia con internet.</p>'+
 '<p id="cloud-status" role="status" class="pill">'+esc(cloudStatus)+'</p>'+
 '<form id="cloud-form"><label>Usuario de GitHub<input class="field" name="owner" required autocomplete="off" value="'+esc(c.owner||'')+'"></label>'+
 '<label>Repositorio privado<input class="field" name="repo" required autocomplete="off" value="'+esc(c.repo||'atlas-age-progreso')+'"></label>'+
 '<label>Token de acceso específico<input class="field" name="token" type="password" autocomplete="off" '+(c.token?'placeholder="Dejar vacío para conservarlo"':'required')+'></label>'+
 '<p class="muted">Usa un token fine-grained limitado a ese repositorio, con Contents en Read and write. Guárdalo también en el otro dispositivo. Nunca lo publiques.</p>'+
 '<button class="btn section" type="submit">Guardar y conectar</button></form>'+
 (c.token?'<div class="actions"><button class="btn" id="cloud-now">Sincronizar ahora</button><button class="btn secondary" id="cloud-off">Desconectar</button></div>':'')+
 '</div>';
}
function cloudSetStatus(s) {
 cloudStatus = s;
 const e = document.querySelector('#cloud-status'); if (e) e.textContent = s;
}
function bindCloudPanel() {
 const form = document.querySelector('#cloud-form');
 form.onsubmit = async e => {
  e.preventDefault();
  const f = new FormData(form);
  const c = {owner:String(f.get('owner')).trim(),repo:String(f.get('repo')).trim(),
   token:String(f.get('token')).trim() || cloudConfig?.token || ''};
  if (!cloudValid(c)) { cloudSetStatus('Revisa el usuario, repositorio y token fine-grained.'); return; }
  cloudConfig = c; nativeStore.setItem(cloudKey,JSON.stringify(c)); cloudLastWrite = 0;
  form.elements.token.value = ''; render(); await cloudSync(true); if (page === 'Datos') render();
 };
 const now = document.querySelector('#cloud-now');
 if (now) now.onclick = () => cloudSync(true);
 const off = document.querySelector('#cloud-off');
 if (off) off.onclick = () => {
  if (!confirm('¿Desconectar la sincronización en este dispositivo?')) return;
  cloudConfig = null; nativeStore.removeItem(cloudKey); clearTimeout(cloudTimer);
  cloudSetStatus('Sin configurar'); render();
 };
}
function cloudBytesTo64(bytes) {
 let s = ''; for (let i=0;i<bytes.length;i+=8192) s += String.fromCharCode(...bytes.subarray(i,i+8192));
 return btoa(s);
}
function cloud64ToBytes(s) { return Uint8Array.from(atob(s.replace(/\s/g,'')), c=>c.charCodeAt(0)); }
async function cloudPack(s) {
 const data = cloudShared(s);
 if (typeof CompressionStream === 'function') {
  const stream = new Blob([JSON.stringify(data)]).stream().pipeThrough(new CompressionStream('gzip'));
  const bytes = new Uint8Array(await new Response(stream).arrayBuffer());
  return JSON.stringify({format:1,encoding:'gzip',data:cloudBytesTo64(bytes)});
 }
 return JSON.stringify({format:1,encoding:'json',data});
}
async function cloudUnpack(text) {
 const o = JSON.parse(text);
 if (o.format !== 1) return o;
 if (o.encoding === 'json') return o.data;
 if (o.encoding === 'gzip' && typeof DecompressionStream === 'function') {
  const stream = new Blob([cloud64ToBytes(o.data)]).stream().pipeThrough(new DecompressionStream('gzip'));
  return JSON.parse(await new Response(stream).text());
 }
 throw Error('Este dispositivo no puede leer la copia comprimida. Actualiza el navegador.');
}
function cloudShared(s) { const {track,...rest} = normalize(s); return rest; }
function cloudStable(v) {
 if (Array.isArray(v)) return '['+v.map(cloudStable).join(',')+']';
 if (v && typeof v === 'object') return '{'+Object.keys(v).sort().map(k=>JSON.stringify(k)+':'+cloudStable(v[k])).join(',')+'}';
 return JSON.stringify(v);
}
async function cloudRequest(c,resource,method='GET',body=null) {
 const bridge = window.webkit?.messageHandlers?.atlasGitHub;
 if (bridge) return await bridge.postMessage({...c,resource,method,body});
 const suffix = resource === 'file' ? '/contents/atlas-progress.json' : '';
 const r = await fetch('https://api.github.com/repos/'+c.owner+'/'+c.repo+suffix, {
  method, cache:'no-store', credentials:'omit',
  headers:{'Accept':'application/vnd.github+json','Authorization':'Bearer '+c.token,
   'X-GitHub-Api-Version':'2022-11-28',...(body?{'Content-Type':'application/json'}:{})},
  ...(body?{body:JSON.stringify(body)}:{})
 });
 return {status:r.status,body:await r.text()};
}
function cloudSchedule(delay=3000) {
 if (!cloudConfig) return;
 clearTimeout(cloudTimer);
 cloudTimer = setTimeout(()=>cloudSync(false),delay);
}
window.atlasSyncChanged = () => {
 if (!cloudConfig) return;
 cloudSetStatus('Cambios guardados localmente. Pendiente de sincronizar.');
 cloudSchedule(Math.max(3000,120000-(Date.now()-cloudLastWrite)));
};
async function cloudSync(force=false) {
 if (!cloudConfig || cloudBusy) return;
 if (navigator.onLine === false) { cloudSetStatus('Sin conexión. Progreso guardado en este dispositivo.'); return; }
 const c = {...cloudConfig}; cloudBusy = true; cloudSetStatus('Sincronizando…');
 try {
  for (let attempt=0;attempt<4;attempt++) {
   let meta = await cloudRequest(c,'repo');
   if (meta.status !== 200) throw Error('No se puede acceder al repositorio. Revisa usuario, nombre y token.');
   if (JSON.parse(meta.body).private !== true) throw Error('Por seguridad, el repositorio de progreso debe ser privado.');
   let read = await cloudRequest(c,'file'), sha = null, remote = null;
   if (read.status === 200) {
    const file = JSON.parse(read.body);
    if (file.encoding !== 'base64' || !file.content) throw Error('La copia supera el límite de lectura de GitHub.');
    sha = file.sha;
    remote = await cloudUnpack(new TextDecoder().decode(cloud64ToBytes(file.content)));
    if (!remote || !Array.isArray(remote.results) || !remote.done || !Array.isArray(remote.plan)) throw Error('La copia de GitHub tiene un formato desconocido.');
   } else if (read.status !== 404) throw Error('GitHub no permite leer el progreso ('+read.status+').');
   if (cloudConfig?.token !== c.token || cloudConfig?.repo !== c.repo || cloudConfig?.owner !== c.owner) return;
   if (remote) {
    const merged = mergeState(state,normalize(remote));
    if (cloudStable(state) !== cloudStable(merged)) {
     state = merged; nativeStore.setItem('atlas-age',JSON.stringify(state));
     if (['Inicio','Temario','Estadísticas'].includes(page)) render();
    }
   }
   if (remote && cloudStable(cloudShared(state)) === cloudStable(cloudShared(remote))) {
    cloudSetStatus('Sincronizado · '+new Date().toLocaleTimeString('es')); return;
   }
   if (!force && Date.now()-cloudLastWrite < 120000) {
    cloudSetStatus('Cambios guardados. Sincronización pendiente.');
    cloudSchedule(120000-(Date.now()-cloudLastWrite)+1000); return;
   }
   const snapshot = cloudStable(cloudShared(state));
   const bytes = new TextEncoder().encode(await cloudPack(state));
   if (bytes.length > 900000) throw Error('La copia supera el límite de tamaño de GitHub.');
   const payload = {message:'Actualizar progreso de Atlas AGE',content:cloudBytesTo64(bytes),...(sha?{sha}:{})};
   const put = await cloudRequest(c,'file','PUT',payload);
   if (put.status === 409 || put.status === 422) continue;
   if (put.status !== 200 && put.status !== 201) throw Error('GitHub no permite guardar ('+put.status+'). Revisa los permisos Contents.');
   cloudLastWrite = Date.now();
   if (snapshot !== cloudStable(cloudShared(state))) {
    cloudSetStatus('Cambios nuevos pendientes.'); cloudSchedule(121000);
   } else cloudSetStatus('Sincronizado · '+new Date().toLocaleTimeString('es'));
   return;
  }
  throw Error('Hubo cambios simultáneos. Se reintentará al conectar.');
 } catch (e) {
  cloudSetStatus(e instanceof TypeError ? 'Sin conexión o acceso a GitHub no disponible. El progreso sigue guardado aquí.' : (e.message || 'No se pudo sincronizar.'));
 } finally { cloudBusy = false; }
}
window.addEventListener('online',()=>cloudSync(true));
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')cloudSync(false)});
setInterval(()=>{if(document.visibilityState==='visible')cloudSync(false)},90000);
if (cloudConfig) cloudSchedule(1500);
