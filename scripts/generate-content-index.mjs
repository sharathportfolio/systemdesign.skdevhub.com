import fs from 'node:fs/promises';
import path from 'node:path';
import MarkdownIt from 'markdown-it';
import { evaluate } from '@mdx-js/mdx';
import * as jsxRuntime from 'react/jsx-runtime';
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { pathToFileURL } from 'node:url';
const root = process.cwd(),
  base = path.join(root, 'content');
const md = new MarkdownIt({ html: false, linkify: true });
const esc = (s) =>
  s.replace(
    /[&<>"']/g,
    (c) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[
        c
      ],
  );
const slug = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
const catalog = JSON.parse(
  await fs.readFile(path.join(base, 'catalog.json'), 'utf8'),
);
const known = new Set(catalog.map((e) => e.file).filter(Boolean));
async function walk(dir) {
  for (const f of (await fs.readdir(dir, { withFileTypes: true })).sort(
    (a, b) => a.name.localeCompare(b.name),
  )) {
    const file = path.join(dir, f.name);
    if (f.isDirectory()) {
      await walk(file);
      continue;
    }
    if (!/\.(md|mdx|txt)$/.test(file)) continue;
    const rel = path.relative(base, file).replaceAll('\\', '/');
    if (known.has(rel)) continue;
    const name = slug(path.basename(file, path.extname(file)));
    const id = 'custom-' + slug(rel.replace(/\.[^.]+$/, ''));
    const top = rel.split('/')[0];
    const parents = {
      framework: 'framework',
      concepts: 'concepts',
      'system-designs': 'case-library',
      technologies: 'technologies',
      patterns: 'patterns',
      'anti-patterns': 'antipatterns',
      infrastructure: 'infrastructure',
      custom: 'custom-notes',
    };
    catalog.push({
      id,
      title: name,
      path: '/' + rel.replace(/\.[^.]+$/, '') + '/',
      category: top,
      parent: parents[top] || 'custom-notes',
      file: rel,
    });
  }
}
await walk(base);
const notes = {},
  ids = new Set(),
  paths = new Set();
for (const e of catalog) {
  if (ids.has(e.id) || paths.has(e.path))
    throw Error('Duplicate content entry ' + e.id + ' ' + e.path);
  ids.add(e.id);
  paths.add(e.path);
  if (!e.file) continue;
  const file = path.resolve(base, e.file);
  if (!file.startsWith(base + path.sep)) throw Error('Invalid content path');
  let text = await fs.readFile(file, 'utf8');
  if (/^step-[0-5]$/.test(e.id)) {
    text +=
      '\n\n## Selected original blueprint notes\n\n' +
      (await fs.readFile(
        path.join(root, 'docs/framework-blueprint', e.id + '.md'),
        'utf8',
      ));
  }
  let body = text;
  let first = body.match(/^#\s+(.+)\r?\n/);
  if (first) {
    e.title = first[1].trim();
    body = body.slice(first[0].length);
  }
  let html;
  if (file.endsWith('.mdx')) {
    const mod = await evaluate(body, {
      ...jsxRuntime,
      baseUrl: pathToFileURL(file),
    });
    html = renderToStaticMarkup(createElement(mod.default));
  } else if (file.endsWith('.txt')) html = '<pre>' + esc(text) + '</pre>';
  else html = md.render(body);
  let i = 0;
  html = html.replace(/<h([234])>/g, (_, n) => `<h${n} id="heading-${i++}">`);
  notes[e.id] = { title: e.title, html, text };
  e.text = text;
}
await fs.mkdir('src/generated', { recursive: true });
await fs.writeFile('src/generated/catalog.json', JSON.stringify(catalog));
await fs.writeFile('src/generated/notes.json', JSON.stringify(notes));
console.log(
  `Compiled ${Object.keys(notes).length} notes across ${catalog.length} canonical pages.`,
);
