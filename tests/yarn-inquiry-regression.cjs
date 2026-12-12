const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '../assets/products/yarn-holders/pla-20261212/yarn-inquiry.js'), 'utf8');
function setup({valid = true, fetchImpl = async () => ({ok: true})} = {}) {
  const status = {dataset: {}, textContent: ''};
  const button = {disabled: false};
  const label = {textContent: 'Send wholesale inquiry'};
  const fields = {interest: 'Owl Yarn Holder', product_id: 'owl-yarn-holder', product_url: 'https://www.gildngrove.com/products/owl-yarn-holder', message: 'Please confirm dimensions.'};
  let handler, ready;
  const calls = [];
  const form = {action: 'https://formspree.io/f/mrpbgwan', resetCount: 0,
    querySelector(selector) { return {'[data-yarn-status]': status, '[type="submit"]': button, '[data-yarn-submit-label]': label}[selector]; },
    addEventListener(type, fn) { if (type === 'submit') handler = fn; },
    checkValidity() { return valid; }, reportValidity() { this.reported = true; },
    setAttribute(name, value) { this[name] = value; }, removeAttribute(name) { delete this[name]; },
    reset() { this.resetCount++; fields.message = ''; }
  };
  vm.runInNewContext(source, {document: {addEventListener(type, fn) { ready = fn; }, querySelectorAll() { return [form]; }},
    AbortController, setTimeout, clearTimeout,
    FormData: class { constructor() { this.fields = {...fields}; } },
    fetch: async (...args) => { calls.push(args); return fetchImpl(...args); }
  });
  ready();
  return {form, status, button, label, fields, calls, submit: () => handler({preventDefault() {}})};
}
(async () => {
  let count = 0;
  let s = setup(); await s.submit();
  assert.equal(s.status.dataset.state, 'success'); assert.equal(s.calls.length, 1);
  assert.equal(s.calls[0][0], 'https://formspree.io/f/mrpbgwan');
  assert.equal(s.calls[0][1].body.fields.product_id, 'owl-yarn-holder');
  assert.equal(s.calls[0][1].body.fields.message, 'Please confirm dimensions.');
  assert.equal(s.fields.interest, 'Owl Yarn Holder'); assert.equal(s.form.resetCount, 1);
  assert.equal(s.button.disabled, false); assert.equal(s.label.textContent, 'Send wholesale inquiry'); count++;
  for (const fetchImpl of [async () => ({ok: false}), async () => { throw new Error('network'); }, async () => { throw new DOMException('aborted', 'AbortError'); }]) {
    s = setup({fetchImpl}); await s.submit(); assert.equal(s.status.dataset.state, 'error');
    assert.equal(s.fields.message, 'Please confirm dimensions.'); assert.equal(s.form.resetCount, 0);
    assert.equal(s.button.disabled, false); assert.equal(s.form['aria-busy'], undefined); count++;
  }
  s = setup({valid: false}); await s.submit(); assert.equal(s.calls.length, 0); assert.equal(s.form.reported, true); count++;
  let release; s = setup({fetchImpl: () => new Promise(resolve => { release = resolve; })});
  const first = s.submit(); await s.submit(); assert.equal(s.calls.length, 1); assert.equal(s.button.disabled, true);
  release({ok: true}); await first; assert.equal(s.button.disabled, false); count++;
  console.log(JSON.stringify({yarn_inquiry_regressions_passed: count, live_submissions: 0}));
})();
