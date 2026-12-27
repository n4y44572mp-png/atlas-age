(async function() {
 const status = document.getElementById('offline-status');
 function show(text, ready) {
  status.textContent = text;
  if (ready) { status.style.background = '#dcebdc'; status.style.color = '#204f30'; }
 }
 if (!window.isSecureContext || !('serviceWorker' in navigator)) {
  show('Sin conexión disponible solo desde una dirección HTTPS.', false);
  return;
 }
 try {
  await navigator.serviceWorker.register('./sw.js');
  const registration = await navigator.serviceWorker.ready;
  const worker = registration.active;
  if (!worker) throw Error();
  const channel = new MessageChannel();
  channel.port1.onmessage = event => {
   if (event.data === true) show('✓ Atlas AGE está preparado para estudiar sin conexión', true);
   else show('La descarga está incompleta. Recarga con conexión.', false);
   channel.port1.close();
  };
  worker.postMessage('check-offline', [channel.port2]);
 } catch {
  show('No se pudo guardar la academia. Comprueba la conexión y recarga.', false);
 }
})();
