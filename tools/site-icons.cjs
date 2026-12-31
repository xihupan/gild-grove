// Add the approved A+ artwork to the built pages, before the 410 handler
// captures 404.html. The bird in the page header is a separate brand mark.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '../dist');
const links = [
  '<link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48">',
  ...[512, 192, 96, 48, 32, 16].map(n =>
    `<link rel="icon" type="image/png" sizes="${n}x${n}" href="/assets/icons/aplus-${n}.png">`),
  '<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">'
].join('\n');

for (const [, url] of links.matchAll(/href="([^"]+)"/g)) {
  assert(fs.statSync(path.join(root, url)).size > 0, `Empty icon: ${url}`);
}

function addIcons(dir) {
  for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      addIcons(file);
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      const html = fs.readFileSync(file, 'utf8');
      assert(html.includes('</head>'), `Missing head: ${file}`);
      assert(!/<link\b[^>]*\brel=["'][^"']*icon/i.test(html), `Conflicting icon: ${file}`);
      fs.writeFileSync(file, html.replace('</head>', '\n' + links + '\n</head>'));
    }
  }
}
addIcons(root);
