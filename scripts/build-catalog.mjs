import { readFile, writeFile } from 'node:fs/promises';
import { buildCatalog } from '../public/catalog-parser.js';

const root = new URL('../', import.meta.url);
const catalog = buildCatalog(await readFile(new URL('README.md', root), 'utf8'));
await writeFile(new URL('public/catalog.json', root), JSON.stringify(catalog) + '\n');
console.log('Built', catalog.projects.length, 'projects in', catalog.categories.length, 'categories.');
