// These product forms keep the existing inquiry service and homepage unchanged.
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-yarn-inquiry], [data-gg-inquiry]').forEach(form => {
    const status = form.querySelector('[data-yarn-status]');
    const button = form.querySelector('[type="submit"]');
    const label = form.querySelector('[data-yarn-submit-label]');
    const idleLabel = label.textContent;
    let sending = false;

    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (sending) return;
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      sending = true;
      button.disabled = true;
      label.textContent = 'Sending…';
      form.setAttribute('aria-busy', 'true');
      status.dataset.state = 'sending';
      status.textContent = 'Sending your inquiry…';
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 25000);
      try {
        const response = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
          headers: {Accept: 'application/json'},
          signal: controller.signal
        });
        if (!response.ok) throw new Error('submission-failed');
        status.dataset.state = 'success';
        status.textContent = 'Thank you. Your inquiry has been submitted. We will reply by email.';
        form.reset();
      } catch (_) {
        status.dataset.state = 'error';
        status.textContent = 'Your inquiry could not be sent. Your details are still here. Please try again or use the product email link.';
      } finally {
        clearTimeout(timeout);
        sending = false;
        button.disabled = false;
        label.textContent = idleLabel;
        form.removeAttribute('aria-busy');
      }
    });
  });
});
