import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { buildCatalog } from '../public/catalog-parser.js';
import { sites } from '../public/sites.js';
import { summaries } from '../public/plain.js';
import { logos } from '../public/logos.js';

const readme = await readFile(new URL('../README.md', import.meta.url), 'utf8');
const catalog = buildCatalog(readme);
const { projects } = catalog;
const byRepo = repo => projects.find(project => project.repo === repo);

test('curated descriptions, websites and local logos match the catalog', async () => {
  const slugs = new Set(projects.map(p => p.slug));
  for (const slug of [...Object.keys(sites), ...Object.keys(summaries), ...logos]) {
    assert.ok(slugs.has(slug), slug);
  }
  for (const url of Object.values(sites)) assert.equal(new URL(url).protocol, 'https:');
  for (const text of Object.values(summaries)) assert.doesNotMatch(text, /[\u2196-\u2199]/);
  for (const logo of logos) {
    const image = await readFile(new URL('../public/logos/' + logo + '.webp', import.meta.url));
    assert.equal(image.toString('ascii', 8, 12), 'WEBP');
  }
  assert.match(byRepo('minio/minio').status, /archived/);
});

test('every repository appears once, all categories are in table order, and dates stay current', () => {
  const listed = [...readme.matchAll(/^- \*\*Repo:\*\* \[([^\]]+)\]/gm)].map(match => match[1]);
  assert.ok(listed.length >= 110);
  assert.deepEqual(projects.map(project => project.repo), listed);
  assert.equal(new Set(projects.map(project => project.slug)).size, listed.length);
  assert.deepEqual(catalog.categories, [...readme.matchAll(/^\| \[(.+?)\]\(#/gm)].map(match => match[1]));
  assert.equal(catalog.updated, projects.map(project => project.added).sort().at(-1));
  for (const project of projects) {
    assert.ok(catalog.categories.includes(project.category));
    assert.equal(project.url, 'https://github.com/' + project.repo);
    assert.ok(project.stars === null || Number.isSafeInteger(project.stars));
    for (const link of [project.website, project.source].filter(Boolean)) {
      assert.equal(new URL(link).protocol, 'https:');
    }
    for (const text of [project.description, project.hosting, project.why, ...project.features]) {
      assert.doesNotMatch(text, /\]\(https?:|<[^>]*>|https?:\/\/|[\u2196-\u2199]/);
      assert.ok(text.length <= 200);
    }
  }
});

test('read both older feature lists and newer entries with source links', () => {
  const cal = byRepo('calcom/cal.diy');
  assert.equal(cal.slug, 'cal-diy');
  assert.equal(cal.stars, 40500);
  assert.ok(cal.features.includes('Webhook support and API'));
  assert.match(cal.stack, /Next\.js/);
  const vikunja = byRepo('go-vikunja/vikunja');
  assert.equal(vikunja.stars, 6348);
  assert.equal(vikunja.category, 'Project Management');
  assert.equal(vikunja.source, 'https://vikunja.io/');
  assert.match(vikunja.hosting, /PostgreSQL/);
  assert.deepEqual(vikunja.features, []);
  assert.equal(vikunja.stack, '');
  assert.equal(byRepo('firefly-iii/firefly-iii').slug, 'firefly-iii');
});

const fixture = [
  '| [New category](#new-category) | One & Two |',
  '## New category',
  '### One &amp; Two',
  '- **Repo:** [example/tool](https://github.com/example/tool)',
  '- **License:** MIT',
  '- **What it does:** <b>Read</b> [books](https://example.org) &amp; notes.',
  '- **Self-host:** [Docker](https://example.org/setup)',
  '- **Added:** 2031-12-31',
].join('\r\n');

test('a new Markdown entry and category need no manual JSON edit', () => {
  const future = buildCatalog(readme + '\n' + fixture);
  assert.equal(future.projects.length, projects.length + 1);
  assert.equal(future.categories.length, catalog.categories.length + 1);
  assert.equal(future.updated, '2031-12-31');
  const added = future.projects.at(-1);
  assert.equal(added.slug, 'one-two');
  assert.equal(added.description, 'Read books & notes.');
  assert.equal(added.website, 'https://example.org/setup');
  assert.equal(added.stars, null);
});

test('invalid entries cannot silently change the catalog', () => {
  const bad = entry => () => buildCatalog(readme + '\n' + entry);
  assert.throws(bad(fixture.replaceAll('example/tool', 'CALCOM/cal.DIY')), /Duplicate project/);
  assert.throws(bad(fixture.replace('One &amp; Two', 'Cal.diy')), /Duplicate project/);
  assert.throws(bad(fixture.replace('2031-12-31', '2031-02-30')), /Invalid added date/);
  assert.throws(bad(fixture.replace('https://github.com', 'https://example.org')), /GitHub repository/);
  assert.throws(bad(fixture.slice(fixture.indexOf('## New category'))), /Unindexed category/);
});
