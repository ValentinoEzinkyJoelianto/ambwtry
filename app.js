if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then(reg => console.log('SW registered:', reg.scope))
      .catch(err => console.error('SW failed:', err));
  });
}

let deferredPrompt;
const btnInstall = document.getElementById('btnInstall');

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  btnInstall.hidden = false;
});

btnInstall?.addEventListener('click', async () => {
  btnInstall.hidden = true;
  if (deferredPrompt) {
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
  }
});

const statusEl = document.getElementById('status');
function setStatus(msg){ if (statusEl) statusEl.textContent = msg; }
window.addEventListener('online',  () => setStatus('Online ✓'));
window.addEventListener('offline', () => setStatus('Offline – menampilkan cache'));
setStatus(navigator.onLine ? 'Online ✓' : 'Offline – menampilkan cache');
