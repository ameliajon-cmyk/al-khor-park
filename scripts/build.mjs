import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { renderPage } from '../src/pages.mjs';

rmSync('dist', { recursive: true, force: true });
cpSync('public', 'dist', { recursive: true });
for (const lang of ['ar','en']) {
  for (const booking of [false,true]) {
    const dir = 'dist/' + (lang === 'en' ? 'en/' : '') + (booking ? 'booking/' : '');
    mkdirSync(dir, { recursive: true });
    writeFileSync(dir + 'index.html', renderPage(lang, booking));
  }
}
console.log('Built Arabic and English home and booking pages in dist/.');
