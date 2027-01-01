// Writes index.html and the list inside nav.js from sites.json, and puts the "All sites" tab on every page.
// Run it after adding a site or replacing a site's files: node tools/build.mjs
import { readFileSync as read, writeFileSync as write, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, relative, dirname } from 'node:path';
const root = join(import.meta.dirname, '..'), groups = JSON.parse(read(join(root, 'sites.json'), 'utf8')), all = groups.flatMap(g => g.sites);
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const words = ['Zero','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen','Twenty','Twenty-one'];
const count = words[all.length] || all.length;

const pages = dir => readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? pages(join(dir, e.name)) : e.name.endsWith('.html') ? [join(dir, e.name)] : []);
let done = 0;
for (const s of all) for (const file of pages(join(root, s.path))) {
  const up = relative(dirname(file), root) + '/';
  let t = read(file, 'utf8').replace(/<script src="[./]*nav\.js" defer data-all-sites><\/script>|<link rel="icon" href="data:," data-all-sites>|<meta http-equiv="Content-Security-Policy" data-all-sites [^>]*>/g, '');
  const icon = /<link[^>]+rel="?(shortcut )?icon/i.test(t) ? '' : '<link rel="icon" href="data:," data-all-sites>';
  const tag = `${icon}<script src="${up}nav.js" defer data-all-sites></script>`;
  if (/<\/head>/i.test(t)) t = t.replace(/<\/head>/i, m => tag + m);
  else if (/<\/title>/i.test(t)) t = t.replace(/<\/title>/i, m => m + tag);
  else throw Error('No place for the tab in ' + file);
  // Tarnhold's box holds what visitors lock away, so only the scripts it was built with may run there, and it may talk to no other site.
  if (relative(root, file) === join('tarnhold', 'box', 'index.html')) {
    const hashes = [...t.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map(m => `'sha256-${createHash('sha256').update(m[1]).digest('base64')}'`);
    const rules = `default-src 'none'; script-src 'self' ${[...new Set(hashes)].join(' ')}; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; manifest-src 'self'; base-uri 'none'; form-action 'none'`;
    t = t.replace(/<head[^>]*>/, m => `${m}<meta http-equiv="Content-Security-Policy" data-all-sites content="${rules}">`);
  }
  write(file, t); done++;
}

const nav = join(root, 'nav.js');
write(nav, read(nav, 'utf8').replace(/\/\*sites\*\/[\s\S]*?\/\*end\*\//, () => '/*sites*/' + JSON.stringify(all.map(s => [s.path, s.name])) + '/*end*/'));

for (const s of all) if (!existsSync(join(root, 'home/shots', s.path + '.webp'))) console.warn('No picture yet: home/shots/' + s.path + '.webp');
write(join(root, 'index.html'), `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${count} websites</title>
<meta name="description" content="A portfolio of ${count.toLowerCase()} interactive websites: studios, shops, games and places. Every one opens and works.">
<link rel="icon" href="home/icon.svg" type="image/svg+xml">
<link rel="preload" href="home/anek-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="home/home.css">
<script src="home/home.js" type="module"></script>
</head>
<body>
<a class="skip" href="#work">Skip to the pictures</a>
<header class="open">
<div class="top"><h1>${count} websites to press, open and play. Pick a name.</h1><a href="#work">See the pictures</a></div>
<nav aria-label="Sites"><ul class="names">
${all.map(s => `<li><a href="${s.path}/" data-bg="${s.bg}" data-fg="${s.fg}">${esc(s.name)}</a></li>`).join('\n')}
</ul></nav>
<div class="peek" aria-hidden="true"><img alt="" width="1280" height="800"></div>
</header>
<main id="work">
${groups.map(g => `<section><h2>${esc(g.group)}</h2><ul class="wall">
${g.sites.map(s => `<li><a href="${s.path}/"><div class="shot" style="--c:${s.bg}"><img src="home/shots/${s.path}.webp" alt="" width="1280" height="800" loading="lazy" decoding="async"></div><h3>${esc(s.name)}</h3><p>${esc(s.line)}</p></a></li>`).join('\n')}
</ul></section>`).join('\n')}
</main>
<footer><p>Vistara is a real project in Hyderabad, and its pictures are artist’s impressions. The other studios, shops and companies here are invented. Nothing is for sale on this site, and nothing you type is sent to a shop.</p></footer>
</body>
</html>
`);
console.log(`${all.length} sites, ${done} pages`);
