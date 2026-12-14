(() => {
  'use strict';

  document.querySelectorAll('.contact-copy-row').forEach((row) => {
    const wechatId = row.querySelector('[data-copy-wechat-id]');
    let value;
    if (wechatId) {
      value = wechatId.textContent.trim();
      if (!value) return;
    } else {
      const link = row.querySelector('.contact-copy-link');
      const digits = new URL(link.href).pathname.slice(1);
      if (!/^[1-9]\d{6,14}$/.test(digits)) return;
      value = `+${digits}`;
    }

    const button = row.querySelector('.contact-copy-button');
    const status = row.querySelector('.contact-copy-status');
    const icon = button.querySelector('.contact-copy-icon');
    const confirmation = button.querySelector('.contact-copy-confirmation');
    const manual = row.querySelector('.contact-copy-manual');
    let resetTimer;
    let pending = false;

    manual.value = value;
    row.classList.add('is-copy-ready');
    button.hidden = false;

    manual.addEventListener('focus', () => manual.select());

    button.addEventListener('click', async (event) => {
      event.preventDefault();
      if (pending) return;
      pending = true;
      button.setAttribute('aria-busy', 'true');
      window.clearTimeout(resetTimer);
      icon.removeAttribute('hidden');
      confirmation.setAttribute('hidden', '');
      status.textContent = '';
      status.classList.add('sr-only');
      manual.hidden = true;

      try {
        if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
          throw new Error('Clipboard unavailable');
        }
        await navigator.clipboard.writeText(value);
        icon.setAttribute('hidden', '');
        confirmation.removeAttribute('hidden');
        status.textContent = wechatId ? 'WeChat ID copied' : 'Number copied';
        resetTimer = window.setTimeout(() => {
          icon.removeAttribute('hidden');
          confirmation.setAttribute('hidden', '');
          status.textContent = '';
        }, 2000);
      } catch {
        status.classList.remove('sr-only');
        status.textContent = 'Please select and copy manually.';
        manual.hidden = false;
      } finally {
        pending = false;
        button.removeAttribute('aria-busy');
      }
    });
  });
})();
