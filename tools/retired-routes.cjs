// Only retired product URLs use Pages Functions. All live files stay static.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '../dist');
const retired = [
  "/collections/animal-yarn-holders",
  "/products/bohemian-woven-leaf-wall-hanging",
  "/products/cat-yarn-holder",
  "/products/highland-cow-yarn-holder",
  "/products/highland-cow-yarn-holder-style-b",
  "/products/jesus-cross-projection-light",
  "/products/owl-yarn-holder",
  "/products/sheep-yarn-holder",
  "/products/smiling-cat-yarn-holder"
];
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const save = (name, text) => fs.writeFileSync(path.join(root, name), text);
const include = retired.flatMap(s => [s, s+'/', s+'.html']);
const sitemap = read('sitemap.xml');
for (const url of retired) {
  assert(!sitemap.includes(url + '</loc>'));
  assert(!fs.existsSync(path.join(root, url+'.html')));
}
const policy = read('_headers').match(/Content-Security-Policy: ([^\n]+)/)[1];
const out = `const paths = new Set(${JSON.stringify(include)});
const gone = ${JSON.stringify(read('404.html'))};
export default {
  fetch(request, env) {
    if (!paths.has(new URL(request.url).pathname)) return env.ASSETS.fetch(request);
    return new Response(request.method === 'HEAD' ? null : gone, {
      status: 410,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Robots-Tag': 'noindex, follow',
        'Referrer-Policy': 'no-referrer',
        'X-Content-Type-Options': 'nosniff',
        'Content-Security-Policy': ${JSON.stringify(policy)}
      }
    });
  }
};
`;
save('_worker.js', out);
save('_routes.json', JSON.stringify({version:1, include, exclude:[]}, null, 2));

