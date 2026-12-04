import { copyFile, writeFile } from 'node:fs/promises';
import { legacyRedirects } from '../src/app/route-migrations.ts';

const browser = new URL('../dist/xpsys-site/browser/', import.meta.url);
await copyFile(new URL('404/index.html', browser), new URL('404.html', browser));
const redirects = Object.entries(legacyRedirects).flatMap(([from, to]) => [
  '/' + from + ' /' + to + ' 301',
  '/' + from + '/ /' + to + ' 301',
]).join('\n');
await writeFile(new URL('_redirects', browser), redirects + '\n');
