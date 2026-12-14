(() => {
  'use strict';

  document.querySelectorAll('.site-footer .footer-contact .footer-copy-button').forEach((button) => {
    const row = button.closest('.footer-contact-copy-row');
    const status = row.querySelector('.footer-copy-status');
    const icon = button.querySelector('svg');
    const confirmation = button.querySelector('.footer-copy-confirmation');
    const manual = row.querySelector('.footer-copy-manual');
    let resetTimer;
    let pending = false;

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
      confirmation.hidden = true;
      status.textContent = '';
      status.classList.add('sr-only');
      manual.hidden = true;

      try {
        if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
          throw new Error('Clipboard unavailable');
        }
        await navigator.clipboard.writeText(button.dataset.copyValue);
        icon.setAttribute('hidden', '');
        confirmation.hidden = false;
        status.textContent = 'Copied!';
        resetTimer = window.setTimeout(() => {
          icon.removeAttribute('hidden');
          confirmation.hidden = true;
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
