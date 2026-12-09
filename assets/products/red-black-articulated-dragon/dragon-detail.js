(() => {
  'use strict';
  const page = document.querySelector('.dragon-detail-page');
  if (!page) return;

  const zoom = page.querySelector('[data-dragon-zoom]');
  const source = zoom.querySelector('source');
  const image = zoom.querySelector('img');
  const caption = page.querySelector('[data-dragon-caption]');
  const views = Array.from(page.querySelectorAll('[data-dragon-view]'));
  const selectView = link => {
    source.srcset = `${link.getAttribute('data-src-640')} 640w, ${link.getAttribute('data-src-1200')} 1200w`;
    image.src = link.dataset.jpg;
    image.alt = link.dataset.alt;
    zoom.href = link.href;
    caption.textContent = link.dataset.caption;
    views.forEach(view => {
      if (view === link) view.setAttribute('aria-current', 'true');
      else view.removeAttribute('aria-current');
    });
  };
  views.forEach((link, index) => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      selectView(link);
    });
    link.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? views.length - 1
        : (index + (event.key === 'ArrowRight' ? 1 : -1) + views.length) % views.length;
      selectView(views[next]);
      views[next].focus();
    });
  });

  const form = page.querySelector('[data-dragon-inquiry]');
  const status = page.querySelector('[data-dragon-status]');
  const button = form.querySelector('[type="submit"]');
  const label = form.querySelector('[data-dragon-submit-label]');
  const defaultLabel = label.textContent;
  let sending = false;

  const updateEmail = () => {
    const value = name => form.elements.namedItem(name).value.trim();
    const body = [
      `Product: ${value('interest')}`,
      `Product URL: ${value('product_url')}`,
      `Colour: ${value('product_colour')}`,
      'Size: 14 × 12 × 9 cm',
      'Approximate weight: 30 g per piece',
      '', `Name: ${value('name')}`, `Email: ${value('_replyto')}`,
      `Estimated quantity: ${value('quantity')}`,
      `Delivery destination: ${value('country')}`, '', value('message')
    ].join('\n');
    const query = new URLSearchParams({subject: `Wholesale enquiry: ${value('interest')}`, body});
    page.querySelectorAll('[data-dragon-email]').forEach(link => {
      link.href = `mailto:sales@gildngrove.com?${query.toString()}`;
    });
  };
  form.addEventListener('input', updateEmail);
  updateEmail();
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (sending) return;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    sending = true;
    button.disabled = true;
    label.textContent = 'Sending…';
    form.setAttribute('aria-busy', 'true');
    status.dataset.state = 'sending';
    status.textContent = 'Sending your dragon enquiry…';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 25000);
    try {
      const response = await fetch(form.action, {
        method: 'POST', body: new FormData(form), headers: {Accept: 'application/json'},
        signal: controller.signal
      });
      if (!response.ok) throw new Error('Inquiry submission failed');
      status.dataset.state = 'success';
      status.textContent = 'Thank you. Your dragon enquiry has been sent. We will reply by email.';
      form.reset();
      updateEmail();
    } catch (_) {
      status.dataset.state = 'error';
      status.textContent = 'Your enquiry could not be sent. Your details are still here. Please try again or use the dragon email enquiry link above.';
      updateEmail();
    } finally {
      clearTimeout(timeout);
      sending = false;
      button.disabled = false;
      label.textContent = defaultLabel;
      form.removeAttribute('aria-busy');
      status.focus({preventScroll: true});
      status.scrollIntoView({block: 'nearest', behavior: 'auto'});
    }
  });
})();
