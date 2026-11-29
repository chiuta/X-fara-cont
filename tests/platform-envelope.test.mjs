// Teste v2.4.0: fără Nitter în niciuna din cele 8 limbi, rezumat „ce vede platforma / ce rămâne local” cu marcaj fragil + dată,
// plic .fff.json (SHA-256 + dată) și lipsa cererilor de rețea noi.
import {createRequire} from 'node:module';
import {createHash} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const require = createRequire(process.env.PW_ROOT || import.meta.url);
const {chromium} = require('playwright');
const here = path.dirname(fileURLToPath(import.meta.url));
const FILE = 'file://' + path.resolve(here, '..', 'index.html');
const SRC = fs.readFileSync(path.resolve(here, '..', 'index.html'), 'utf8');
let ok = 0, bad = 0;
const t = (n, c, x) => { if (c) { ok++; console.log('  ok  ' + n); } else { bad++; console.log('  FAIL ' + n + (x ? ' :: ' + JSON.stringify(x) : '')); } };
const sha = (s) => createHash('sha256').update(s, 'utf8').digest('hex');
const SNAP = {archived_snapshots: {closest: {available: true, url: 'http://web.archive.org/web/20250101000000/https://x.com/jack', timestamp: '20250101000000'}}};
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox']});
const ctx = await b.newContext({locale: 'ro-RO', acceptDownloads: true});
const hosts = new Set();
await ctx.route(/^https?:/, (r) => {
  const u = new URL(r.request().url()); hosts.add(u.hostname);
  if (u.hostname === 'archive.org') return r.fulfill({status: 200, contentType: 'application/json', headers: {'access-control-allow-origin': '*'}, body: JSON.stringify(SNAP)});
  return r.fulfill({status: 200, contentType: 'text/html', body: '<!doctype html><title>s</title>'});
});
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', (e) => errs.push(e.message));
p.on('console', (m) => { if (/Content Security Policy|Refused to/i.test(m.text())) errs.push(m.text()); });
await p.goto(FILE); await p.waitForTimeout(600);

console.log('Nitter scos');
t('sursa nu mai conține Nitter/XCancel', !/nitter|xcancel/i.test(SRC));
t('trei canale în DOM', await p.locator('#channels > article.channel').count() === 3);
const DATE = await p.evaluate(() => document.getElementById('txtPlatTag').textContent.match(/\d{4}-\d\d-\d\d/)[0]);
t('data verificării în marcaj (AAAA-LL-ZZ)', /^2026-11-29$/.test(DATE), DATE);

console.log('Rezumat vizibil în 8 limbi (și înainte de scanare)');
const seen = new Set();
for (const l of ['ro', 'en', 'fr', 'it', 'es', 'pt', 'de', 'hu']) {
  await p.click('.langbtn[data-lang=' + l + ']'); await p.waitForTimeout(150);
  const o = await p.evaluate(() => ['txtPlatH2', 'txtPlatTag', 'txtPlatSees', 'txtPlatThird', 'txtPlatLocal', 'txtPlatFragile'].map((i) => document.getElementById(i).textContent));
  seen.add(o[0]);
  t(l + ': rezumat vizibil, complet, cu data', await p.isVisible('#platform') && o.every((x) => x.length > 10) && o[5].includes(DATE) && o[1].includes(DATE), o);
  t(l + ': fără „Nitter” în pagina randată', !/nitter/i.test(await p.evaluate(() => document.body.innerText)));
}
t('8 titluri diferite (traduse)', seen.size === 8);
await p.click('.langbtn[data-lang=ro]');

console.log('Plic .fff.json');
await p.fill('#handleInput', 'https://mobile.twitter.com/jack/status/1700000000000000000'); await p.click('#txtScanBtn');
await p.waitForFunction(() => document.querySelector('#sheetText').textContent.length > 50); await p.waitForTimeout(800);
const sheet = await p.textContent('#sheetText');
const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#sheetEnv')]);
t('nume de fișier .fff.json', /\.fff\.json$/.test(dl.suggestedFilename()), dl.suggestedFilename());
const env = JSON.parse(fs.readFileSync(await dl.path(), 'utf8'));
t('plic compat: fff:1, type text/plain, app, created ISO', env.fff === 1 && env.type === 'text/plain' && env.app === 'x-fara-cont' && !isNaN(Date.parse(env.created)) && env.ts === env.created, env);
t('data în plic = data din fișă', sheet.includes('Generată (UTC): ' + env.created), env.created);
t('payload = fișa, neschimbată', env.data === sheet);
const mk = sheet.match(/^#SHA256-REPORT ([0-9a-f]{64})$/m);
t('source.id = sha256:<amprenta fișei>, recalculată independent', env.source.id === 'sha256:' + mk[1] && mk[1] === sha(sheet.slice(0, mk.index)));
t('source.url = link canonic', env.source.url === 'https://x.com/jack/status/1700000000000000000', env.source);
// validare cu codul canonic al hubului, dacă există lângă depozit (opțional)
const hubEnv = '/home/claude/chiuta.github.io/tools/fff-envelope.js';
if (fs.existsSync(hubEnv)) {
  const vm = await import('node:vm');
  const sandbox = {console, TextEncoder, TextDecoder, URL, crypto: globalThis.crypto, setTimeout, btoa, atob}; sandbox.window = sandbox; sandbox.self = sandbox; sandbox.globalThis = sandbox;
  try {
    vm.createContext(sandbox); vm.runInContext(fs.readFileSync(hubEnv, 'utf8'), sandbox);
    const E = sandbox.FFF && sandbox.FFF.envelope;
    const n = E.normalize(env);
    t('validat de FFF.envelope.normalize din hub', n.fff === 2 && n.payload === sheet && n.app === 'x-fara-cont');
  } catch (e) { t('validat de FFF.envelope din hub', false, String(e.message).slice(0, 120)); }
} else console.log('  (hub absent: validarea cu FFF.envelope omisă)');

console.log('Rețea');
t('doar archive.org / web.archive.org contactate', [...hosts].every((h) => /(^|\.)archive\.org$/.test(h)), [...hosts]);
t('fără pageerror/CSP', errs.length === 0, errs);
await b.close();
console.log('\n' + ok + ' ok, ' + bad + ' eșuate');
process.exit(bad ? 1 : 0);
