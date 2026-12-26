
(() => {
  'use strict';

  if (!('serviceWorker' in navigator)) return;

  const style = document.createElement('style');

  style.textContent = '.pwa-update{position:fixed;left:50%;bottom:calc(var(--nav) + 22px);transform:translate(-50%,18px);width:min(560px,calc(100% - 24px));z-index:150;display:flex;align-items:center;gap:10px;padding:12px;border:1px solid rgba(255,255,255,.85);border-radius:16px;background:rgba(255,255,255,.97);box-shadow:0 18px 50px rgba(70,30,54,.28);opacity:0;pointer-events:none;transition:.22s}.pwa-update.show{opacity:1;pointer-events:auto;transform:translate(-50%,0)}.pwa-update-copy{flex:1}.pwa-update-copy strong,.pwa-update-copy span{display:block}.pwa-update-copy span{font-size:.76rem;color:var(--muted)}.pwa-update button{min-height:44px;border-radius:11px;font-weight:800}.pwa-update-now{border:0;padding:9px 13px;background:linear-gradient(135deg,var(--primary),var(--primary2));color:#fff}.pwa-update-later{width:44px;border:1px solid var(--line);background:#fff}@media(max-width:480px){.pwa-update{flex-wrap:wrap}.pwa-update-copy{flex-basis:100%}.pwa-update-now{flex:1}}';

  document.head.append(style);

  const box = document.createElement('section');

  box.className = 'pwa-update';
  box.setAttribute('role', 'status');
  box.setAttribute('aria-live', 'polite');

  box.innerHTML = `
    <div class="pwa-update-copy">
      <strong>Nueva versión disponible</strong>
      <span>Actualiza sin perder ventas, pagos ni fotos.</span>
    </div>
    <button class="pwa-update-now" type="button">
      Actualizar ahora
    </button>
    <button class="pwa-update-later" type="button"
      aria-label="Recordarme después">×</button>
  `;

  document.body.append(box);

  let waitingWorker = null;
  let reloading = false;

  const updateButton = box.querySelector('.pwa-update-now');

  function showUpdate(worker) {
    waitingWorker = worker;
    updateButton.disabled = false;
    updateButton.textContent = 'Actualizar ahora';
    box.classList.add('show');
  }

  updateButton.addEventListener('click', () => {
    if (!waitingWorker) return;

    updateButton.disabled = true;
    updateButton.textContent = 'Actualizando…';

    waitingWorker.postMessage({
      type: 'SKIP_WAITING'
    });
  });

  box.querySelector('.pwa-update-later')
    .addEventListener('click', () => {
      box.classList.remove('show');
    });

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (reloading) return;

    reloading = true;
    window.location.reload();
  });

  window.addEventListener('load', async () => {
    try {
      const registration =
        await navigator.serviceWorker.register(
          './service-worker.js',
          {
            scope: './',
            updateViaCache: 'none'
          }
        );

      if (
        registration.waiting &&
        navigator.serviceWorker.controller
      ) {
        showUpdate(registration.waiting);
      }

      registration.addEventListener('updatefound', () => {
        const worker = registration.installing;

        if (!worker) return;

        worker.addEventListener('statechange', () => {
          if (
            worker.state === 'installed' &&
            navigator.serviceWorker.controller
          ) {
            showUpdate(worker);
          }
        });
      });

      const checkForUpdate = () => {
        registration.update().catch(() => {});
      };

      checkForUpdate();

      // Check when returning to the application.
      window.addEventListener('focus', checkForUpdate);

      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
          checkForUpdate();
        }
      });

      // Check every 15 minutes.
      window.setInterval(
        checkForUpdate,
        15 * 60 * 1000
      );

    } catch (error) {
      console.warn(
        'No se pudo registrar el modo sin conexión:',
        error
      );
    }
  });

})();
