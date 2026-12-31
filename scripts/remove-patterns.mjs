import fs from 'node:fs';

const catalogPath = 'content/catalog.json';
const baselinePath = 'tests/legacy-baseline.json';

const catalog = JSON.parse(
  fs.readFileSync(catalogPath, 'utf8')
);

const shouldRemove = (entry) =>
  entry.id === 'patterns' ||
  entry.id === 'antipatterns' ||
  entry.parent === 'patterns' ||
  entry.parent === 'antipatterns' ||
  entry.file?.startsWith('patterns/') ||
  entry.file?.startsWith('anti-patterns/');

const removed = catalog.filter(shouldRemove);

const updated = catalog.filter(
  entry => !shouldRemove(entry)
);

const removedIds = new Set(
  removed.map(entry => entry.id)
);

// Backup original catalog
fs.copyFileSync(
  catalogPath,
  catalogPath + '.bak'
);

// Update catalog
fs.writeFileSync(
  catalogPath,
  JSON.stringify(updated, null, 2) + '\n'
);

// Update test baseline
if (fs.existsSync(baselinePath)) {
  const baseline = JSON.parse(
    fs.readFileSync(baselinePath, 'utf8')
  );

  fs.copyFileSync(
    baselinePath,
    baselinePath + '.bak'
  );

  baseline.routes = baseline.routes.filter(
    id => !removedIds.has(id) &&
      !/^patterns(?:-|$)/.test(id) &&
      !/^antipatterns(?:-|$)/.test(id)
  );

  for (const id of Object.keys(baseline.notes)) {
    if (
      removedIds.has(id) ||
      /^patterns(?:-|$)/.test(id) ||
      /^antipatterns(?:-|$)/.test(id)
    ) {
      delete baseline.notes[id];
    }
  }

  fs.writeFileSync(
    baselinePath,
    JSON.stringify(baseline, null, 2) + '\n'
  );
}

console.log(`Removed ${removed.length} catalog entries.`);

// Check for other missing content files
const missing = updated.filter(
  entry =>
    entry.file &&
    !fs.existsSync(`content/${entry.file}`)
);

if (missing.length) {
  console.log('\nOther missing files:');

  console.table(
    missing.map(({ id, file }) => ({
      id,
      file
    }))
  );
} else {
  console.log('All remaining content files exist.');
}