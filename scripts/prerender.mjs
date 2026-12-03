// Puts the rendered page into dist/index.html so search engines, AI crawlers and
// link previews see the full content without running JavaScript. The browser then hydrates it.
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const dist = resolve('dist/index.html');
const ssr = resolve('dist-ssr/entry-server.js');
const { render } = await import(pathToFileURL(ssr).href);

const html = readFileSync(dist, 'utf8');
if (!html.includes('<!--app-html-->')) throw new Error('dist/index.html has no <!--app-html--> placeholder');
writeFileSync(dist, html.replace('<!--app-html-->', render()));
rmSync(resolve('dist-ssr'), { recursive: true, force: true });
console.log('prerendered dist/index.html');
