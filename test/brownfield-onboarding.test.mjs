import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));

function resolveRelativeLinks(markdown, baseFile) {
  const links = [...markdown.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)].map((m) => m[1]);
  for (const target of links) {
    if (/^(?:https?:|mailto:|#)/i.test(target)) continue;
    const resolved = path.resolve(path.dirname(baseFile), target.split('#')[0]);
    assert.ok(fs.existsSync(resolved), `broken link ${target} in ${path.relative(ROOT, baseFile)}`);
  }
}

test('package manifest ships every allowlisted file', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  assert.equal(pkg.name, 'brownfield-onboarding');
  assert.equal(pkg.license, 'Apache-2.0');
  for (const relative of pkg.files) {
    assert.ok(fs.existsSync(path.join(ROOT, relative)), `missing file: ${relative}`);
  }
});

test('SKILL.md and README.md frontmatter and links are valid', () => {
  const skillPath = path.join(ROOT, 'SKILL.md');
  const readmePath = path.join(ROOT, 'README.md');
  const skill = fs.readFileSync(skillPath, 'utf8');
  const readme = fs.readFileSync(readmePath, 'utf8');
  assert.match(skill, /^---\r?\n[\s\S]*?^name:\s*brownfield-onboarding\s*$[\s\S]*?\r?\n---/m);
  resolveRelativeLinks(skill, skillPath);
  resolveRelativeLinks(readme, readmePath);
});

test('brownfield templates define explicit gap boundaries', () => {
  const progress = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/brownfield-progress.json'), 'utf8'));
  const doc = fs.readFileSync(path.join(ROOT, 'assets/unit-understanding-template.md'), 'utf8');
  assert.equal(progress.schemaVersion, 1);
  assert.equal(progress.status, 'scanned-baseline');
  assert.ok(Array.isArray(progress.units) && progress.units.length > 0);
  assert.ok(doc.includes('## Evidence-reviewed behavior'));
  assert.ok(doc.includes('## Gaps and unverified items'));
});

test('no personal home paths or private emails appear in shipped files', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  for (const relative of pkg.files) {
    const content = fs.readFileSync(path.join(ROOT, relative), 'utf8');
    assert.doesNotMatch(content, /\/Users\/|C:\\Users\\|@gmail\.com|@yahoo\.com/i, relative);
  }
});
