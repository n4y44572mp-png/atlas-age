const nativeStore=localStorage;
const MAP={
 C1:{I:['constitucion','corona','cortes','justicia','gobierno','abierto','transparencia','age','territorial','local','union'],
 II:['atencion','documentos','electronica','datos'],
 III:['fuentes','acto','procedimiento','contratos','actividad','responsabilidad','igualdad'],
 IV:['personal','seleccion','funcionario','situaciones','carrera','disciplina','mutualismo','laboral','seguridad'],
 V:['presupuesto','creditos','ejecucion','retribuciones','pagos','subvenciones'],
 VI:['hardware','windows','explorador','word','excel','access','outlook','internet']},
 C2:{I:['constitucion','tribunal corona constitucion','cortes','justicia','gobierno','abierto','transparencia','age','territorial local','union','procedimiento acto','datos','personal seleccion funcionario situaciones carrera','carrera disciplina retribuciones mutualismo','presupuesto creditos ejecucion','igualdad'],
 II:['atencion','informacion peticiones','documentos','electronica','hardware','windows','explorador','word','excel','access','outlook','internet']}
};
const CASES={
 solicitud:{name:'Solicitud de subvención',level:'Intermedio',context:'Una asociación presenta electrónicamente una solicitud de subvención para un proyecto cultural. Falta un documento exigido. La unidad instruye el expediente, resuelve y notifica. La asociación quiere conocer las vías de revisión.'},
 contrato:{name:'Compra de equipos y ejecución del gasto',level:'Avanzado',context:'Un organismo necesita suministros informáticos para sus oficinas. Prepara el expediente, adjudica el contrato y recibe los equipos. La unidad económica tramita el gasto y controla la factura.'}
};
const RESOURCES={
 electronica:[
  ['Punto de Acceso General','https://administracion.gob.es/tramites-electronicos/relacionarte-electronicamente-administracion'],
  ['Oficinas de registro','https://administracion.gob.es/pag_Home/es/atencionCiudadana/encuentraTuOficina/OficinasRegistro/'],
  ['Puntos de Atención al Emprendimiento','https://administracion.gob.es/tramites-electronicos/miempresaentramites/iniciativas/puntos-de-atencion-al-emprendimiento'],
  ['Ventanilla EUGO','https://administracion.gob.es/tramites-electronicos/miempresaentramites/emprender-ue-2/eugo']],
 word:[['Tabla de contenido','https://support.microsoft.com/es-es/word/training/insert-a-table-of-contents'],['Diseño y edición','https://support.microsoft.com/es-es/word/training/design-and-edit-in-word']],
 excel:[['Fórmulas en Excel','https://support.microsoft.com/es-es/excel/get-started/overview-of-formulas-in-excel'],['Función SUMAR.SI','https://support.microsoft.com/es-es/excel/functions/sumif-function']],
 access:[['Relaciones entre tablas','https://support.microsoft.com/es-es/access/create-edit-or-delete-a-relationship']],
 windows:[['Explorador y opciones de Windows','https://support.microsoft.com/es-es/windows/experience/fileexplorer/file-explorer-in-windows']],
 explorador:[['Explorador de archivos','https://support.microsoft.com/es-es/windows/experience/fileexplorer/file-explorer-in-windows']],
 outlook:[['Reglas de Outlook','https://support.microsoft.com/es-es/outlook/mail/manage-email-messages-by-using-rules-in-outlook'],['Archivos en Teams','https://support.microsoft.com/es-es/teams/files/file-storage-in-microsoft-teams']],
 internet:[['Navegación InPrivate','https://support.microsoft.com/es-es/edge/browse-inprivate-in-microsoft-edge'],['Seguridad en Edge','https://support.microsoft.com/es-es/edge/securely-browse-the-web-in-microsoft-edge']]
};
const root=document.querySelector('#app');
const blank=()=>({version:2,track:'C1',done:{},doneAt:{},results:[],plan:[],planDeleted:{},goal:180,goalAt:0,study:{},studyAt:{},lab:{}});
function normalize(s){
 const b=blank();if(!s||typeof s!=='object')return b;
 return {...b,...s,track:['C1','C2'].includes(s.track)?s.track:'C1',done:s.done&&typeof s.done==='object'?s.done:{},doneAt:s.doneAt||{},results:Array.isArray(s.results)?s.results.map((r,i)=>({...r,id:r.id||'legacy-'+(r.date||i)+'-'+i})):[],plan:Array.isArray(s.plan)?s.plan.map((p,i)=>({...p,id:p.id||'legacy-plan-'+i,updated:p.updated||0})):[]};
}
let state;try{state=normalize(JSON.parse(nativeStore.getItem('atlas-age')))}catch{state=blank()}
let page='Inicio',selected='',openBlock='',quiz=null,timer=null,syncTimer=null,syncBusy=false,syncStatus='',lastStudy=Date.now();

const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
const save=()=>{nativeStore.setItem('atlas-age',JSON.stringify(state));window.atlasSyncChanged?.()};
const topics=(track=state.track)=>PROGRAM[track].flatMap(b=>b.topics.map(t=>({...t,key:track+'-'+b.id+'-'+t.n,block:b.id,units:MAP[track][b.id][t.n-1].split(' ')})));
const topicByKey=k=>[...topics('C1'),...topics('C2')].find(t=>t.key===k);
const percent=()=>Math.round(100*topics().filter(t=>state.done[t.key]).length/topics().length);
const bar=n=>'<div class="bar"><i style="width:'+Math.max(0,Math.min(100,n||0))+'%"></i></div>';
const lawLink=(ref,label=true)=>{
 if(!ref||!LAW_DATA[ref[0]])return '';
 const l=LAW_DATA[ref[0]],a=l.articles[ref[1]],url=l.url||'https://www.boe.es/buscar/act.php?id='+l.id;
 const anchor=a?.anchor?'#'+a.anchor:'';
 return '<a target="_blank" rel="noopener" href="'+esc(url+anchor)+'">'+esc(label?l.title:l.id)+(ref[1]?' · art. '+esc(ref[1]):'')+' ↗</a>';
};
function shuffle(xs){let a=xs.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function unique(xs){let seen=new Set();return xs.filter(x=>!seen.has(x.text)&&(seen.add(x.text),true))}
function firstSentence(s){return s.match(/^.*?[.!?](?:\s|$)/)?.[0].trim()||s}
const bankByTrack={};
function buildBank(track){
 let ts=topics(track),membership={};
 ts.forEach(t=>t.units.forEach(u=>(membership[u]??=[]).push(t)));
 let qs=DIRECT.flatMap((q,i)=>!q.case&&membership[q.unit]?[{...q,id:'d'+i,topics:membership[q.unit].map(t=>t.key),block:membership[q.unit][0].block,type:'directa'}]:[]);
 for(const [key,ts2] of Object.entries(membership)){
  const u=UNITS[key];if(!u)continue;
  const ss=u.sections;
  ss.forEach((s,i)=>{
   let others=ss.filter((x,j)=>j!==i&&x[0]!==s[0]);
   if(others.length<3)return;
   let options=[s[0],...others.slice(0,3).map(x=>x[0])];
   qs.push({id:'c-'+key+'-'+i,unit:key,topics:ts2.map(t=>t.key),block:ts2[0].block,type:'conceptos',
    text:'En la ficha «'+u.title+'», ¿qué apartado desarrolla esta explicación? «'+s[1]+'»',
    options,wrong:others.slice(0,3).map(x=> 'Este apartado trata de '+x[0]+'. '+firstSentence(x[1])),
    reason:s[0]+'. '+s[1],ref:null});
  });
 }
 let refs={};
 for(const [key,ts2] of Object.entries(membership))for(const ref of UNITS[key].references){
  let l=LAW_DATA[ref[0]],a=l?.articles[ref[1]];if(!a?.text||a.text.length<55||/derogad[oa]|anulad[oa]/i.test(a.text.slice(0,45)))continue;
  let id=ref.join(':');if(!refs[id])refs[id]={ref,article:a,law:l,topics:[]};
  refs[id].topics.push(...ts2.map(t=>t.key));
 }
 for(const [id,r] of Object.entries(refs)){
  let excerpt=r.article.text.replace(/\s+/g,' ').slice(0,190).replace(/\s+\S*$/,'');
  if(excerpt.length<45)continue;
  let others=Object.values(refs).filter(x=>x.ref[0]===r.ref[0]&&x.ref[1]!==r.ref[1]&&!x.article.text.includes(excerpt))
   .sort((a,b)=>Math.abs(parseInt(a.ref[1])-parseInt(r.ref[1]))-Math.abs(parseInt(b.ref[1])-parseInt(r.ref[1]))).slice(0,3);
  if(others.length<3)continue;
  let ks=[...new Set(r.topics)];
  qs.push({id:'l-'+id,unit:'articulo',topics:ks,block:ks[0].split('-')[1],type:'literal',ref:r.ref,
   text:'¿En qué artículo de '+r.law.title+' aparece este pasaje? «'+excerpt+'…»',
   options:['Artículo '+r.ref[1],...others.map(x=>'Artículo '+x.ref[1])],
   reason:'El pasaje pertenece al '+r.article.title,
   wrong:others.map(x=>'Corresponde a '+x.article.title+' '+firstSentence(x.article.text))});
 }
 return unique(qs);
}
for(const t of ['C1','C2'])bankByTrack[t]=buildBank(t);
const psyBank=unique(makePsy());
const caseQs=id=>DIRECT.flatMap((q,i)=>q.case===id?[{...q,id:'d'+i,type:'supuesto',correct:0}]:[]);
const misses=()=>new Set(state.results.filter(r=>r.track===state.track).flatMap(r=>r.miss||[]));
function choose(pool,n,adaptive=false){
 let a=shuffle(unique(pool));if(adaptive){let m=misses();a.sort((x,y)=>Number(m.has(y.id))-Number(m.has(x.id)))}
 return a.slice(0,n);
}
function chooseExam(pool,n){
 let direct=shuffle(pool.filter(q=>q.type==='directa')),other=shuffle(pool.filter(q=>q.type!=='directa'));
 return shuffle([...direct.slice(0,n),...other.slice(0,Math.max(0,n-direct.length))]);
}
function reviewPool(){
 return unique([...bankByTrack[state.track],...psyBank.filter(()=>state.track==='C2'),...(state.track==='C1'?Object.keys(CASES).flatMap(k=>caseQs(k).map(q=>({...q,context:CASES[k].context}))):[])]);
}
function creditStudy(){
 let now=Date.now(),delta=Math.min(60,Math.floor((now-lastStudy)/1000));
 if(delta>0&&document.visibilityState==='visible'&&['Tema','Cuestionario'].includes(page)){
  let day=new Date().toLocaleDateString('sv-SE')+'|'+device+'|'+state.track;state.study[day]=(state.study[day]||0)+delta;save();
 }
 lastStudy=now;
}
setInterval(creditStudy,15000);
document.addEventListener('visibilitychange',creditStudy);
let labKey='excel';
const pages=['Inicio','Temario','Práctica','Supuestos','Psicotécnicos','Taller','Simulacros','Plan semanal','Estadísticas','Datos'];
function render(){
 clearInterval(timer);
 root.innerHTML='<div class="shell"><aside class="side"><div class="brand">Atlas AGE</div><div class="sub">Academia de oposiciones</div><div class="tracklabel sub" style="margin-top:24px">Itinerario</div><div class="track">'+['C1','C2'].map(t=>'<button data-track="'+t+'" class="'+(state.track===t?'active':'')+'">'+t+'</button>').join('')+'</div><nav class="nav">'+pages.map((p,i)=>'<button data-page="'+p+'" class="'+(page===p||page==='Tema'&&p==='Temario'?'active':'')+'">'+['◈','▤','◉','◇','✦','▣','◷','▦','▥','⚙'][i]+' &nbsp;'+p+'</button>').join('')+'</nav><div class="sub">Convocatoria 2026</div></aside><main class="main" id="main"></main></div>';
 const m=document.querySelector('#main');
 const views={'Inicio':home,'Temario':indexView,'Tema':lesson,'Práctica':practice,'Supuestos':casesView,'Psicotécnicos':psyView,'Taller':labView,'Simulacros':simView,'Plan semanal':planView,'Estadísticas':statsView,'Datos':dataView,'Cuestionario':quizView,'Resultado':resultView};
 (views[page]||home)(m);
}
function go(p){creditStudy();page=p;render();window.scrollTo(0,0)}
function head(k,title,desc=''){return '<div class="eyebrow">'+esc(k)+'</div><h1>'+esc(title)+'</h1>'+(desc?'<p class="muted">'+esc(desc)+'</p>':'')}
function home(m){
 let ts=topics(),n=ts.filter(t=>state.done[t.key]).length,rs=state.results.filter(r=>r.track===state.track);
 m.innerHTML='<div class="eyebrow">Tu espacio · '+state.track+'</div><section class="hero"><div class="eyebrow">Ingreso libre · AGE</div><h1>Tu preparación, en marcha.</h1><p>Estudia el programa, practica con correcciones y organiza tu semana.</p><div class="actions"><button class="btn" data-page="Temario">Explorar temario →</button><button class="btn secondary" data-page="Práctica">Practicar</button></div></section><div class="section grid"><div class="card"><div class="eyebrow">Progreso</div><div class="metric">'+percent()+'%</div>'+bar(percent())+'<div class="muted">'+n+' de '+ts.length+' temas marcados</div></div><div class="card"><div class="eyebrow">Sesiones</div><div class="metric">'+rs.length+'</div><div class="muted">Prácticas y simulacros</div></div><div class="card"><div class="eyebrow">Tiempo oficial</div><div class="metric">'+(state.track==='C1'?'100':'110')+' min</div><div class="muted">'+(state.track==='C1'?'70 preguntas y supuesto de 20':'60 preguntas y segunda parte de 50')+'</div></div></div><section class="section"><h2>Bloques del programa</h2><div class="grid">'+PROGRAM[state.track].map(b=>{let a=ts.filter(t=>t.block===b.id),d=a.filter(t=>state.done[t.key]).length;return '<div class="card"><div class="eyebrow">Bloque '+b.id+'</div><h3>'+esc(b.name)+'</h3>'+bar(100*d/a.length)+'<p class="muted">'+d+' de '+a.length+' temas</p><button class="btn secondary" data-block="'+b.id+'">Ver bloque</button></div>'}).join('')+'</div></section><div id="globalnorm"></div><p class="muted"><a target="_blank" rel="noopener" href="https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24839">Convocatoria oficial ↗</a></p>';
}
function indexView(m){
 m.innerHTML=head('Programa oficial','Temario '+state.track,'Selecciona un tema para estudiar su desarrollo, consultar las normas y practicar.')+'<input class="field" id="search" placeholder="Buscar por materia" aria-label="Buscar temas"><div id="blocks"></div>';
 function fill(q=''){
  document.querySelector('#blocks').innerHTML=PROGRAM[state.track].map(b=>{
   let ts=topics().filter(t=>t.block===b.id&&(t.text+' '+b.name+' '+t.units.map(u=>UNITS[u].title).join(' ')).toLowerCase().includes(q.toLowerCase()));
   return ts.length?'<details class="block" '+(q||openBlock===b.id?'open':'')+'><summary>Bloque '+b.id+' · '+esc(b.name)+'</summary>'+ts.map(t=>'<button class="topic" data-topic="'+t.key+'"><div class="row"><strong>Tema '+t.n+'</strong><span class="pill">'+(state.done[t.key]?'Estudiado':'Estudiar')+'</span></div>'+esc(t.text)+'</button>').join('')+'</details>':'';
  }).join('');
 }
 fill();document.querySelector('#search').oninput=e=>fill(e.target.value);
}
const APPLIED=typeof APPLIED_DATA==='undefined'?{}:APPLIED_DATA;
function lesson(m){
 let t=topicByKey(selected);if(!t)return go('Temario');
 m.innerHTML='<div class="prose"><button class="btn secondary" data-page="Temario">← Temario</button><div class="eyebrow section">'+state.track+' · Bloque '+t.block+' · Tema '+t.n+'</div><h1>'+esc(UNITS[t.units[0]].title)+'</h1><div class="card"><div class="eyebrow">Epígrafe oficial</div><p>'+esc(t.text)+'</p></div>'+
 t.units.map(u=>unitHTML(u)).join('')+
 '<div class="actions"><button class="btn" data-topicquiz="'+t.key+'">Practicar este tema</button><button class="btn secondary" data-done="'+t.key+'">'+(state.done[t.key]?'Desmarcar estudiado':'Marcar estudiado')+'</button></div></div>';
}
function unitHTML(key){
 const u=UNITS[key],ap=APPLIED[key],direct=DIRECT.filter(q=>q.unit===key&&!q.case);
 return '<section class="section"><h2>'+esc(u.title)+'</h2>'+u.sections.map(s=>'<h3>'+esc(s[0])+'</h3><p>'+esc(s[1])+'</p>').join('')+
 '<h3>Comparación y memoria</h3><table><tr><th>Concepto</th><th>Idea clave</th></tr>'+u.sections.map(s=>'<tr><td>'+esc(s[0])+'</td><td>'+esc(firstSentence(s[1]))+'</td></tr>').join('')+'</table>'+
 (ap?'<h3>Aplica lo aprendido</h3><p>'+esc(ap[0])+'</p><details class="card"><summary>Ver solución</summary><p>'+esc(ap[1])+'</p></details><div class="notice"><strong>Error frecuente</strong><br>'+esc(ap[2])+'</div>':'')+
 (RESOURCES[key]?'<h3>Guías oficiales</h3>'+RESOURCES[key].map(([n,url])=>'<p><a target="_blank" rel="noopener" href="'+esc(url)+'">'+esc(n)+' ↗</a></p>').join(''):'')+
 (typeof LABS!=='undefined'&&LABS[key]?'<button class="btn secondary" data-lab="'+key+'">Abrir taller de esta materia</button>':'')+
 '<h3>Normativa y fuentes</h3><p class="muted">Los artículos se ofrecen como consulta. La fecha indica la última actualización publicada que constaba al incorporar el texto.</p>'+
 u.references.map(ref=>{
  let l=LAW_DATA[ref[0]],a=l?.articles[ref[1]];if(!l)return '';
  let changed=normData[l.id]?.updated&&normData[l.id].updated!==l.updated;
  return a?'<details class="source"><summary>'+esc(a.title)+' · '+esc(l.id)+'</summary><p class="small">'+lawLink(ref)+' · '+esc(l.updated||'Consultar vigencia')+' <span class="law-status" data-law="'+esc(l.id)+'">'+(changed?'Actualización detectada. Revisar artículo.':'')+'</span></p><div class="legal">'+esc(a.text).replace(/\n/g,'<br>')+'</div></details>':'<p>'+lawLink(ref)+'</p>';
 }).join('')+
 (direct.length?'<h3>Preguntas de repaso</h3>'+direct.slice(0,8).map(q=>'<details class="source"><summary>'+esc(q.text)+'</summary><p><strong>'+esc(q.options[0])+'</strong></p><p>'+esc(q.reason)+'</p>'+lawLink(q.ref)+'</details>').join(''):'')+
 '<h3>Resumen</h3><p>'+esc(u.sections.map(s=>s[0]).join(' · '))+'</p></section>';
}
function selectHTML(id,options){return '<select class="field" id="'+id+'">'+options.map(o=>'<option value="'+esc(o[0])+'">'+esc(o[1])+'</option>').join('')+'</select>'}
function practice(m){
 let ts=topics();
 m.innerHTML=head('Entrenamiento','Práctica '+state.track,'Preguntas originales con una respuesta correcta y explicación.')+
 '<div class="card"><h3>Crear test</h3><label>Modalidad'+selectHTML('mode',[['global','Global'],['topic','Por tema'],['block','Por bloque'],['wrong','Preguntas falladas'],['hard','Preguntas difíciles'],['article','Artículo concreto'],['exceptions','Plazos y excepciones']])+'</label><label id="filterlabel" hidden>Filtro'+selectHTML('filter',[])+'</label><label>Número de preguntas'+selectHTML('count',[10,20,30,50].map(n=>[n,n+' preguntas']))+'</label><button class="btn section" id="startpractice">Iniciar test</button><p class="muted" id="available"></p></div>'+
 '<p class="muted">Si un filtro dispone de menos preguntas, se indica la cantidad disponible antes de comenzar.</p>';
 const mode=document.querySelector('#mode'),filter=document.querySelector('#filter'),lab=document.querySelector('#filterlabel');
 function update(){
  lab.hidden=!['topic','block','article'].includes(mode.value);
  let opts=mode.value==='topic'?ts.map(t=>[t.key,'Bloque '+t.block+' · Tema '+t.n+' · '+UNITS[t.units[0]].title]):
   mode.value==='block'?PROGRAM[state.track].map(b=>[b.id,b.name]):
   mode.value==='article'?[...new Set(bankByTrack[state.track].filter(q=>q.ref).map(q=>q.ref.join(':')))].map(k=>[k,k.replace(':',' · art. ')]):[];
  filter.innerHTML=opts.map(o=>'<option value="'+esc(o[0])+'">'+esc(o[1])+'</option>').join('');
  available();
 }
 function pool(){
  let qs=bankByTrack[state.track],v=mode.value;
  if(v==='topic')return qs.filter(q=>q.topics.includes(filter.value));
  if(v==='block')return qs.filter(q=>q.topics.some(k=>k.split('-')[1]===filter.value));
  if(v==='wrong')return reviewPool().filter(q=>misses().has(q.id));
  if(v==='article')return qs.filter(q=>q.ref?.join(':')===filter.value);
  if(v==='hard')return [...qs.filter(q=>q.type==='directa'&&/proced|plazo|recurso|requiere|excep|modific|condici/i.test(q.text+' '+q.reason)),...(state.track==='C1'?caseQs('contrato').map(q=>({...q,context:CASES.contrato.context})):[])];
  if(v==='exceptions')return qs.filter(q=>/plazo|excep|salvo|días|mes|recurso/i.test(q.text+' '+q.reason));
  return qs;
 }
 function available(){document.querySelector('#available').textContent=pool().length+' preguntas disponibles';}
 mode.onchange=update;filter.onchange=available;update();
 document.querySelector('#startpractice').onclick=()=>{let n=+document.querySelector('#count').value;let qs=mode.value==='global'&&state.track==='C2'?[...choose(bankByTrack.C2,Math.ceil(n*0.7),true),...choose(psyBank,Math.floor(n*0.3),true)]:choose(pool(),n,true);if(!qs.length){alert('No hay preguntas para este filtro.');return}begin([{name:'Test',qs}],0,'Test')};
}
function casesView(m){
 m.innerHTML=head('Aplicación','Supuestos prácticos','Lee el contexto y resuelve las preguntas relacionadas.')+Object.entries(CASES).map(([id,c])=>'<div class="card section"><div class="eyebrow">'+c.level+'</div><h3>'+esc(c.name)+'</h3><p>'+esc(c.context)+'</p><button class="btn" data-case="'+id+'">Resolver supuesto</button></div>').join('');
}
function psyView(m){
 let kinds=[...new Set(psyBank.map(q=>q.kind))];
 m.innerHTML=head('C2 · Aptitudes','Psicotécnicos','Practica con soluciones explicadas y tiempo limitado.')+'<div class="card"><label>Familia'+selectHTML('psykind',[['all','Todas'],...kinds.map(k=>[k,k])])+'</label><label>Preguntas'+selectHTML('psycount',[[10,'10'],[20,'20'],[30,'30']])+'</label><label>Minutos'+selectHTML('psytime',[[5,'5'],[10,'10'],[20,'20']])+'</label><button class="btn section" id="startpsy">Iniciar práctica</button></div>';
 document.querySelector('#startpsy').onclick=()=>{let k=document.querySelector('#psykind').value,n=+document.querySelector('#psycount').value;let qs=choose(psyBank.filter(q=>k==='all'||q.kind===k),n);begin([{name:'Psicotécnicos',qs}],60*+document.querySelector('#psytime').value,'Psicotécnicos')};
}
function labView(m){
 let lab=LABS[labKey],all=Object.keys(LABS);
 m.innerHTML=head('Práctica de ofimática','Taller','Resuelve ejercicios de aplicación y consulta los pasos de cada solución.')+
 selectHTML('labselect',all.map(k=>[k,LABS[k][0]]))+
 lab[1].map((q,i)=>{
  let id=labKey+'-'+i,answer=state.lab?.[id],order=q[1].map((_,j)=>j).sort((a,b)=>((a+i+1)%4)-((b+i+1)%4));
  return '<form class="card section" data-labform="'+id+'"><h3>Ejercicio '+(i+1)+'</h3><p>'+esc(q[0])+'</p>'+
  order.map(j=>'<label class="answer"><input type="radio" name="answer" value="'+j+'" '+(answer?.answer===j?'checked':'')+' required>'+esc(q[1][j])+'</label>').join('')+
  '<button class="btn">Comprobar</button>'+(answer?'<div class="notice"><strong>'+(answer.answer===q[2]?'Correcto':'Revisa la solución')+'</strong><p>'+esc(q[3])+'</p></div>':'')+'</form>';
 }).join('');
 let sel=document.querySelector('#labselect');sel.value=labKey;sel.onchange=()=>{labKey=sel.value;render()};
 m.querySelectorAll('[data-labform]').forEach(form=>form.onsubmit=e=>{
  e.preventDefault();let answer=+new FormData(form).get('answer');state.lab??={};
  state.lab[form.dataset.labform]={answer,updated:Date.now()};save();render();
 });
}
function simView(m){
 let c1=state.track==='C1';
 m.innerHTML=head('Entrenamiento con tiempo','Simulacros '+state.track,c1?'70 preguntas y un supuesto de 20 a elegir entre dos. Tiempo total de 100 minutos.':'30 de temario, 30 psicotécnicas y 50 de actividad administrativa y ofimática. Tiempo total de 110 minutos.')+
 '<div class="card">'+(c1?'<label>Supuesto elegido'+selectHTML('simcase',Object.entries(CASES).map(([id,c])=>[id,c.name]))+'</label><div id="simcontext"></div>':'')+
 '<p>Se incluyen cinco preguntas de reserva por parte cuando están disponibles. La puntuación directa descuenta un tercio por error.</p><button class="btn" id="startsim">Iniciar simulacro</button></div>'+
 '<p class="notice">Las preguntas son originales. La calificación oficial transformada depende de los criterios de la Comisión Permanente de Selección.</p>';
 if(c1){let f=document.querySelector('#simcase'),update=()=>document.querySelector('#simcontext').innerHTML='<p>'+esc(CASES[f.value].context)+'</p>';f.onchange=update;update()}
 document.querySelector('#startsim').onclick=()=>{
  let bank=bankByTrack[state.track],parts=[];
  const block=(q,b)=>q.topics.some(k=>k.split('-')[1]===b);
  if(c1){
   let first=chooseExam(bank.filter(q=>!block(q,'VI')),40),office=chooseExam(bank.filter(q=>block(q,'VI')),30);
   let used=new Set([...first,...office].map(q=>q.id)),reserve=choose(bank.filter(q=>!used.has(q.id)),5);
   let id=document.querySelector('#simcase').value,c=shuffle(caseQs(id));
   parts=[{name:'Primera parte',qs:shuffle([...first,...office]),reserves:reserve},{name:'Supuesto',qs:c.slice(0,20),reserves:c.slice(20,25),context:CASES[id].context}];
  }else{
   let a=chooseExam(bank.filter(q=>block(q,'I')),30),b=choose(psyBank,30),c=chooseExam(bank.filter(q=>block(q,'II')),50);
   let used=new Set([...a,...c].map(q=>q.id));
   let r1=choose(bank.filter(q=>block(q,'I')&&!used.has(q.id)),5);
   let r2=choose(bank.filter(q=>block(q,'II')&&!used.has(q.id)),5);
   parts=[{name:'Primera parte',qs:[...a,...b],reserves:r1},{name:'Segunda parte',qs:c,reserves:r2}];
  }
  if(parts.some(p=>!p.qs.length)){alert('Banco insuficiente.');return}
  begin(parts,c1?6000:6600,'Simulacro');
 };
}
function begin(parts,limit,kind){
 if(!parts.some(p=>p.qs.length))return;
 let qs=[];
 parts.forEach((p,part)=>{p.qs.forEach(q=>qs.push({...q,part,reserve:false,context:p.context}));(p.reserves||[]).forEach(q=>qs.push({...q,part,reserve:true,context:p.context}))});
 qs=qs.map(q=>{let opts=shuffle(q.options.map((o,i)=>({o,i})));return {...q,options:opts.map(x=>x.o),correct:opts.findIndex(x=>x.i===(q.correct||0)),original:opts.map(x=>x.i)}});
 quiz={qs,parts:parts.map(p=>p.name),answers:{},i:0,start:Date.now(),limit,kind,annulled:{},track:state.track};
 go('Cuestionario');
}
function quizView(m){
 if(!quiz)return go('Práctica');
 let q=quiz.qs[quiz.i],a=quiz.answers[quiz.i];
 m.innerHTML='<div class="prose"><div class="row"><div class="eyebrow">'+esc(quiz.kind)+' · '+esc(quiz.parts[q.part])+(q.reserve?' · Reserva':'')+'</div><strong id="clock"></strong></div>'+
 bar(100*(quiz.i+1)/quiz.qs.length)+'<p class="muted">Pregunta '+(quiz.i+1)+' de '+quiz.qs.length+'</p>'+
 (q.context?'<div class="card"><div class="eyebrow">Contexto</div><p>'+esc(q.context)+'</p></div>':'')+
 '<h2>'+esc(q.text)+'</h2>'+q.options.map((o,i)=>'<label class="answer"><input type="radio" name="ans" value="'+i+'" '+(a===i?'checked':'')+'>'+esc(o)+'</label>').join('')+
 '<div class="actions"><button class="btn secondary" id="blank">Dejar en blanco</button><button class="btn secondary" data-prev="1" '+(quiz.i===0?'disabled':'')+'>Anterior</button><button class="btn" data-next="1">'+(quiz.i===quiz.qs.length-1?'Corregir':'Siguiente')+'</button><button class="btn secondary" data-finish="1">Finalizar</button></div>'+
 '<details class="section"><summary>Navegar por preguntas</summary><div class="actions">'+quiz.qs.map((x,i)=>'<button class="btn '+(quiz.answers[i]===undefined?'secondary':'')+'" data-jump="'+i+'">'+(x.reserve?'R':'')+(i+1)+'</button>').join('')+'</div></details></div>';
 m.querySelectorAll('input[name=ans]').forEach(x=>x.onchange=()=>quiz.answers[quiz.i]=+x.value);
 document.querySelector('#blank').onclick=()=>{delete quiz.answers[quiz.i];render()};
 function tick(){let sec=Math.floor((Date.now()-quiz.start)/1000),el=document.querySelector('#clock');if(!el)return;let n=quiz.limit?Math.max(0,quiz.limit-sec):sec;el.textContent=Math.floor(n/60)+':'+String(n%60).padStart(2,'0');if(quiz.limit&&n===0)finish()}
 tick();if(page==='Cuestionario')timer=setInterval(tick,1000);
}
function score(){
 let qs=quiz.qs,counts={correct:0,wrong:0,blank:0,total:0},miss=[],parts={};
 let active=new Set(qs.map((q,i)=>!q.reserve&&!quiz.annulled[i]?i:-1).filter(i=>i>=0));
 for(let p=0;p<quiz.parts.length;p++){
  let removed=qs.filter((q,i)=>q.part===p&&!q.reserve&&quiz.annulled[i]).length;
  qs.forEach((q,i)=>{if(removed&&q.part===p&&q.reserve){active.add(i);removed--}});
 }
 qs.forEach((q,i)=>{
  if(!active.has(i))return;let p=parts[q.part]??={correct:0,wrong:0,blank:0,total:0};p.total++;counts.total++;
  let field=quiz.answers[i]===undefined?'blank':quiz.answers[i]===q.correct?'correct':'wrong';counts[field]++;p[field]++;
  if(field==='wrong')miss.push(q.id);
 });
 return {...counts,miss,parts,active:[...active]};
}
function breakdown(active){
 return active.map(i=>{let q=quiz.qs[i],block=q.kind?'Psicotécnicos':q.topics?.[0]?.split('-')[1]||(q.case?(q.ref?.[0]==='pg'?'V':'III'):'Práctica');
 return {block,topics:q.topics||[],result:quiz.answers[i]===undefined?'blank':quiz.answers[i]===q.correct?'correct':'wrong',id:q.id};});
}
function finish(){
 clearInterval(timer);let s=score(),secs=Math.round((Date.now()-quiz.start)/1000);
 quiz.resultId=uid();state.results.push({id:quiz.resultId,updated:Date.now(),track:quiz.track,date:new Date().toISOString(),kind:quiz.kind,secs,...s,active:undefined,items:breakdown(s.active)});
 save();page='Resultado';render();window.scrollTo(0,0);
}
function resultView(m){
 if(!quiz)return go('Estadísticas');
 let s=score(),active=new Set(s.active);
 m.innerHTML=head('Corrección','Resultado','Puntuación directa con penalización de un tercio por error.')+
 '<div class="card"><div class="metric">'+(s.correct-s.wrong/3).toFixed(2)+'</div><p>'+s.correct+' aciertos · '+s.wrong+' errores · '+s.blank+' en blanco</p>'+bar(100*s.correct/s.total)+'<p>'+Math.round(100*s.correct/s.total)+' % de aciertos</p></div>'+
 Object.entries(s.parts).map(([p,v])=>'<p><strong>'+esc(quiz.parts[p])+'</strong> · '+(v.correct-v.wrong/3).toFixed(2)+' puntos directos de '+v.total+'</p>').join('')+
 (quiz.kind==='Simulacro'?'<details class="card section"><summary>Anular preguntas y aplicar reservas</summary>'+quiz.qs.map((q,i)=>q.reserve?'':'<label class="answer"><input type="checkbox" data-annul="'+i+'" '+(quiz.annulled[i]?'checked':'')+'> '+(i+1)+'. '+esc(q.text)+'</label>').join('')+'<button class="btn" id="regrade">Actualizar puntuación</button></details>':'')+
 (quiz.kind==='Simulacro'?'<p class="notice">Referencia orientativa sobre 50 por parte, calculada a partir de la puntuación directa. La calificación oficial depende de la transformación y los mínimos de la Comisión.</p>'+Object.entries(s.parts).map(([p,v])=>'<p>'+esc(quiz.parts[p])+' · '+Math.max(0,50*(v.correct-v.wrong/3)/v.total).toFixed(2)+' / 50 orientativos</p>').join(''):'')+
 '<h2>Explicaciones</h2>'+quiz.qs.map((q,i)=>'<details class="source"><summary>'+esc(q.text)+' '+(q.reserve?' · Reserva':'')+'</summary><p><strong>Respuesta correcta</strong> '+esc(q.options[q.correct])+'</p><p>'+esc(q.reason)+'</p>'+q.original.filter(x=>x!==0).map(x=>'<p class="muted">'+esc(q.options[q.original.indexOf(x)])+' · '+esc(q.wrong?.[x-1]||'No corresponde a la respuesta explicada.')+'</p>').join('')+lawLink(q.ref)+'</details>').join('')+
 '<div class="actions"><button class="btn" data-page="Práctica">Volver a práctica</button></div>';
 let re=document.querySelector('#regrade');if(re)re.onclick=()=>{let proposed={};m.querySelectorAll('[data-annul]').forEach(x=>proposed[x.dataset.annul]=x.checked);
 for(let p=0;p<quiz.parts.length;p++){let removed=quiz.qs.filter((q,i)=>q.part===p&&proposed[i]).length,available=quiz.qs.filter(q=>q.part===p&&q.reserve).length;if(removed>available){alert('No hay suficientes preguntas de reserva para esa parte.');return}}
 quiz.annulled=proposed;let old=state.results.find(r=>r.id===quiz.resultId),v=score();if(!old)return;Object.assign(old,{correct:v.correct,wrong:v.wrong,blank:v.blank,total:v.total,miss:v.miss,parts:v.parts,items:breakdown(v.active),updated:Date.now()});save();render()};
}
const device=nativeStore.getItem('atlas-device')||uid();
nativeStore.setItem('atlas-device',device);
function monday(d=new Date()){let x=new Date(d);x.setHours(12,0,0,0);x.setDate(x.getDate()-((x.getDay()+6)%7));return x}
function dateKey(d){return d.toLocaleDateString('sv-SE')}
function weekDays(){let a=monday();return Array.from({length:7},(_,i)=>{let d=new Date(a);d.setDate(a.getDate()+i);return dateKey(d)})}
function studyMinutes(days=null){return Math.floor(Object.entries(state.study).filter(([k])=>(!days||days.includes(k.split('|')[0]))&&(!k.split('|')[2]||k.split('|')[2]===state.track)).reduce((a,[k,v])=>a+(Number(v)||0),0)/60)}
function planView(m){
 let days=weekDays(),items=state.plan.filter(p=>days.includes(p.date)),bad=bankByTrack[state.track].filter(q=>misses().has(q.id));
 let counts={};bad.forEach(q=>q.topics.forEach(t=>counts[t]=(counts[t]||0)+1));
 let rec=Object.entries(counts).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([k])=>topicByKey(k)).filter(Boolean);
 m.innerHTML=head('Organización','Plan semanal','Semana del '+new Date(days[0]+'T12:00:00').toLocaleDateString('es'))+
 '<div class="card"><label>Objetivo semanal en minutos<input class="field" id="goal" type="number" min="15" max="10080" value="'+esc(state.goal)+'"></label><p>'+studyMinutes(days)+' de '+esc(state.goal)+' minutos registrados</p>'+bar(100*studyMinutes(days)/state.goal)+'</div>'+
 '<form class="card section" id="planform"><h3>Añadir sesión</h3><label>Fecha<input class="field" type="date" name="date" value="'+dateKey(new Date())+'" required></label><label>Actividad<select class="field" name="kind">'+['Teoría','Repaso','Test','Supuesto práctico','Psicotécnicos','Ofimática','Simulacro'].map(k=>'<option>'+k+'</option>').join('')+'</select></label><label>Minutos<input class="field" name="mins" type="number" min="5" max="480" value="30" required></label><label>Materia<input class="field" name="note" required></label><button class="btn section">Añadir sesión</button></form>'+
 '<h2>Calendario</h2><div class="grid">'+days.map(d=>'<div class="card"><strong>'+new Date(d+'T12:00:00').toLocaleDateString('es',{weekday:'long',day:'numeric',month:'short'})+'</strong>'+items.filter(p=>p.date===d).map(p=>'<p>'+esc(p.kind)+' · '+esc(p.mins)+' min<br>'+esc(p.note)+' <button class="linkbtn" data-remove="'+esc(p.id)+'">Eliminar</button></p>').join('')+(items.some(p=>p.date===d)?'':'<p class="muted">Sin sesiones</p>')+'</div>').join('')+'</div>'+
 (state.plan.some(p=>!days.includes(p.date))?'<details class="section"><summary>Otras fechas</summary>'+state.plan.filter(p=>!days.includes(p.date)).map(p=>'<p>'+esc(p.date)+' · '+esc(p.note)+' <button class="linkbtn" data-remove="'+esc(p.id)+'">Eliminar</button></p>').join('')+'</details>':'')+
 '<h2>Repaso recomendado</h2>'+(rec.length?rec.map(t=>'<button class="topic" data-topic="'+t.key+'">'+esc(UNITS[t.units[0]].title)+'</button>').join(''):'<p class="muted">Las recomendaciones se ajustarán cuando registres errores.</p>');
 document.querySelector('#goal').onchange=e=>{let v=+e.target.value;if(v>=15&&v<=10080){state.goal=v;state.goalAt=Date.now();save();render()}};
 document.querySelector('#planform').onsubmit=e=>{e.preventDefault();let p=Object.fromEntries(new FormData(e.target));state.plan.push({...p,id:uid(),updated:Date.now()});save();render()};
}
function statsView(m){
 let rs=state.results.filter(r=>r.track===state.track),ts=topics(),n=ts.filter(t=>state.done[t.key]).length;
 let recent=rs.slice(-20),max=Math.max(1,...recent.map(r=>r.total));
 m.innerHTML=head('Seguimiento','Estadísticas '+state.track)+
 '<div class="grid"><div class="card"><div class="metric">'+percent()+'%</div>Temas estudiados'+bar(percent())+'</div><div class="card"><div class="metric">'+rs.length+'</div>Sesiones</div><div class="card"><div class="metric">'+studyMinutes()+'</div>Minutos de estudio registrados</div></div>'+
 '<h2>Evolución de puntuaciones</h2>'+(recent.length?'<div class="card"><div class="chart">'+recent.map(r=>'<div class="chartcol" title="'+esc(r.date)+'"><i style="height:'+Math.max(1,100*(r.correct-r.wrong/3)/r.total)+'%"></i></div>').join('')+'</div><p class="muted">Últimas '+recent.length+' sesiones · porcentaje neto de respuestas.</p></div>':'<p>Aún no hay sesiones.</p>')+
 '<h2>Historial</h2>'+(rs.length?'<div class="scroll"><table><tr><th>Fecha</th><th>Tipo</th><th>Aciertos</th><th>Errores</th><th>Blanco</th><th>Neta</th></tr>'+rs.slice().reverse().map(r=>'<tr><td>'+new Date(r.date).toLocaleDateString('es')+'</td><td>'+esc(r.kind||'Test')+'</td><td>'+r.correct+'</td><td>'+r.wrong+'</td><td>'+r.blank+'</td><td>'+(r.correct-r.wrong/3).toFixed(2)+'</td></tr>').join('')+'</table></div>':'')+
 '<h2>Progreso por bloque</h2>'+PROGRAM[state.track].map(b=>{let a=ts.filter(t=>t.block===b.id),c=a.filter(t=>state.done[t.key]).length;return '<p>Bloque '+b.id+' · '+c+'/'+a.length+'</p>'+bar(100*c/a.length)}).join('')+
 '<h2>Rendimiento por bloque</h2>'+PROGRAM[state.track].map(b=>{let a=rs.flatMap(r=>r.items||[]).filter(i=>i.block===b.id),c=a.filter(i=>i.result==='correct').length;return '<p>Bloque '+b.id+' · '+(a.length?Math.round(100*c/a.length)+' % de aciertos':'Sin datos')+'</p>'+bar(a.length?100*c/a.length:0)}).join('')+
 '<h2>Repaso de errores</h2><p>'+misses().size+' preguntas falladas distintas.</p><button class="btn" data-wrong="1">Repasar fallos</button>';
}
function dataView(m){
 m.innerHTML=head('Preferencias','Datos locales','El progreso se guarda en este dispositivo.')+
 '<div class="card"><h3>Copia de seguridad</h3><p>Exporta una copia para conservarla o trasladarla a otro dispositivo.</p><div class="actions"><button class="btn" id="export">Exportar copia</button><label class="btn secondary">Importar copia<input id="import" type="file" accept=".json,application/json" hidden></label></div></div>'+
 '<div class="card section"><h3>Uso sin conexión</h3><p>Comprueba el indicador superior antes de desconectar. Puedes instalar esta web desde el menú Compartir de Safari.</p></div>'+
 '<div class="card section"><h3>Vigencia normativa</h3><p>El temario es una copia local. Consulta los enlaces al BOE para comprobar posibles modificaciones.</p></div>';
 m.insertAdjacentHTML('afterbegin',cloudPanel());bindCloudPanel();
 document.querySelector('#export').onclick=()=>{
  let u=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'})),a=document.createElement('a');
  a.href=u;a.download='Atlas-AGE-progreso.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),10000);
 };
 document.querySelector('#import').onchange=async e=>{
  try{let v=JSON.parse(await e.target.files[0].text());if(!v||!Array.isArray(v.results)||!v.done||!Array.isArray(v.plan))throw Error();state=mergeState(state,normalize(v));save();render()}
  catch{alert('La copia no tiene un formato válido.')}
 };
}
window.atlasReceiveImport=function(encoded){
 try{
  let bytes=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0));
  let v=JSON.parse(new TextDecoder().decode(bytes));
  if(!v||!Array.isArray(v.results)||!v.done||!Array.isArray(v.plan))throw Error();
  state=mergeState(state,normalize(v));save();render();
  return true;
 }catch{return false}
};
function mergeState(a,b){
 a=normalize(a);b=normalize(b);let out={...a,done:{...a.done},doneAt:{...a.doneAt},planDeleted:{...a.planDeleted},study:{...a.study},studyAt:{...a.studyAt}};
 for(let k of new Set([...Object.keys(a.done),...Object.keys(b.done)])){if((b.doneAt[k]||0)>(a.doneAt[k]||0)||!(k in a.done)){out.done[k]=b.done[k];out.doneAt[k]=b.doneAt[k]||0}}
 let results=new Map(a.results.map(r=>[r.id,r]));for(let r of b.results){let old=results.get(r.id);if(!old||(r.updated||0)>(old.updated||0))results.set(r.id,r)}out.results=[...results.values()].sort((x,y)=>String(x.date).localeCompare(String(y.date)));
 for(let [k,v] of Object.entries(b.planDeleted))out.planDeleted[k]=Math.max(out.planDeleted[k]||0,v);
 let plans=new Map(a.plan.map(p=>[p.id,p]));for(let p of b.plan){if(!plans.has(p.id)||(p.updated||0)>(plans.get(p.id).updated||0))plans.set(p.id,p)}
 out.plan=[...plans.values()].filter(p=>(p.updated||0)>(out.planDeleted[p.id]||-1));
 for(let [k,v] of Object.entries(b.study))out.study[k]=Math.max(out.study[k]||0,v||0);
 out.lab={...a.lab};for(let [k,v] of Object.entries(b.lab||{}))if(!out.lab[k]||v.updated>out.lab[k].updated)out.lab[k]=v;
 if((b.goalAt||0)>(a.goalAt||0)){out.goal=b.goal;out.goalAt=b.goalAt}
 return out;
}
let normData={};
root.addEventListener('click',e=>{
 let b=e.target.closest('button');if(!b)return;let d=b.dataset;
 if(d.track){state.track=d.track;save();openBlock='';go('Inicio')}
 else if(d.page){openBlock='';go(d.page)}
 else if(d.block){openBlock=d.block;go('Temario')}
 else if(d.topic){selected=d.topic;go('Tema')}
 else if(d.lab){labKey=d.lab;go('Taller')}
 else if(d.done){state.done[d.done]=!state.done[d.done];state.doneAt[d.done]=Date.now();save();render()}
 else if(d.topicquiz){let qs=choose(bankByTrack[state.track].filter(q=>q.topics.includes(d.topic)),10,true);begin([{name:'Tema',qs}],0,'Test')}
 else if(d.case){let id=d.case;begin([{name:CASES[id].name,qs:caseQs(id).slice(0,20),reserves:caseQs(id).slice(20),context:CASES[id].context}],0,'Supuesto')}
 else if(d.remove){state.plan=state.plan.filter(p=>p.id!==d.remove);state.planDeleted[d.remove]=Date.now();save();render()}
 else if(d.wrong){let qs=choose(reviewPool().filter(q=>misses().has(q.id)),50);if(!qs.length){alert('Todavía no hay fallos en el banco de este itinerario.');return}begin([{name:'Repaso',qs}],0,'Repaso')}
 else if(d.jump!==undefined){quiz.i=+d.jump;render();window.scrollTo(0,0)}
 else if(d.prev){quiz.i--;render();window.scrollTo(0,0)}
 else if(d.next){if(quiz.i===quiz.qs.length-1)finish();else{quiz.i++;render();window.scrollTo(0,0)}}
 else if(d.finish){finish()}
});
render();
