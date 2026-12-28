import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
execFileSync(process.execPath,['build.mjs'],{env:{...process.env,SITE_URL:'https://example.com'}});
for(const f of ['dist/index.html','dist/en/index.html','dist/cyberradar.html','dist/en/cyberradar.html']){
 const h=readFileSync(f,'utf8');assert.match(h,/<h1>/);assert.match(h,/application\/ld\+json/);assert.match(h,/hreflang="pt-BR"/);assert.match(h,/joelbarbosa\.ads@gmail\.com/);assert.match(h,/id="contact-form"/);assert.match(h,/id="main"/);assert.match(h,/CyberRadar/);
}
for(const f of ['dist/assets/hero.webp','dist/assets/geocar.webp','dist/assets/site.js','dist/assets/site.css','dist/robots.txt','dist/sitemap.xml'])assert.ok(existsSync(f),f);
const homepage=readFileSync('dist/index.html','utf8');
for(const term of ['KidForge IDE','Cabrii','GeoCAR Intelligence','20 de maio de 2021','42.031.736/0001-77'])assert.ok(homepage.includes(term),term);
assert.match(readFileSync('dist/en/index.html','utf8'),/html lang="en"/);
assert.match(readFileSync('dist/index.html','utf8'),/html lang="pt-BR"/);
console.log('All static route, content, asset, language and SEO checks passed.');
