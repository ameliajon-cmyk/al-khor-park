import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { renderPage } from '../src/pages.mjs';

let checkout = '';
if (process.env.PAYMENT_URL?.trim()) {
  const url = new URL(process.env.PAYMENT_URL.trim());
  if (url.protocol !== 'https:' || url.username || url.password) throw new Error('PAYMENT_URL must be a public HTTPS checkout URL.');
  checkout = url.href.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
}
rmSync('dist', { recursive: true, force: true });
cpSync('public', 'dist', { recursive: true });
for (const lang of ['ar','en']) {
  for (const booking of [false,true]) {
    const dir = 'dist/' + (lang === 'en' ? 'en/' : '') + (booking ? 'booking/' : '');
    mkdirSync(dir, { recursive: true });
    writeFileSync(dir + 'index.html', renderPage(lang, booking, checkout));
  }
}
console.log('Built Arabic and English home and booking pages in dist/.');
