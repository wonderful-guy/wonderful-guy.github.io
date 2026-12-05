import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { render404, renderPage } from '../src/render.js';

mkdirSync('dist', { recursive: true });
writeFileSync('dist/index.html', renderPage());
writeFileSync('dist/404.html', render404());
writeFileSync('dist/.nojekyll', '');
cpSync('shots', 'dist/shots', { recursive: true });
console.log('Built dist/index.html and dist/404.html');
