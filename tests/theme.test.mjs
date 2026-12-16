import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { createServer } from 'vite';

const vite = await createServer({ server: { middlewareMode: true, ws: false }, appType: 'custom' });
const { resolveTheme, THEME_STORAGE_KEY } = await vite
  .ssrLoadModule('/src/hooks/theme.ts')
  .finally(() => vite.close());

test('uses the device preference when no manual choice is saved', () => {
  assert.equal(resolveTheme(null, false), 'light');
  assert.equal(resolveTheme(null, true), 'dark');
});

test('manual choice takes precedence over the device preference', () => {
  assert.equal(resolveTheme('light', true), 'light');
  assert.equal(resolveTheme('dark', false), 'dark');
});

test('ignores an unsupported stored value', () => {
  assert.equal(resolveTheme('unknown', true), 'dark');
});

// Exercise the actual blocking script, including the browser storage boundary.

const template = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

for (const saved of ['light', 'dark', null, 'invalid']) {
  test(`initial HTML applies only a valid saved theme: ${saved}`, () => {
    const script = template.match(/<script id="cv-theme-init">([\s\S]*?)<\/script>/)?.[1];
    assert.ok(script, 'blocking theme script exists in the head');
    assert.ok(template.indexOf(script) < template.indexOf('</head>'));
    const attributes = {};
    runInNewContext(script, {
      localStorage: { getItem(key) { assert.equal(key, THEME_STORAGE_KEY); return saved; } },
      document: { documentElement: { setAttribute(key, value) { attributes[key] = value; } } },
    });
    assert.equal(attributes['data-theme'], saved === 'light' || saved === 'dark' ? saved : undefined);
  });
}

test('initial HTML falls back to CSS when storage is inaccessible', () => {
  const script = template.match(/<script id="cv-theme-init">([\s\S]*?)<\/script>/)?.[1];
  assert.ok(script);
  const attributes = {};
  assert.doesNotThrow(() => runInNewContext(script, {
    get localStorage() { throw new Error('Storage disabled'); },
    document: { documentElement: { setAttribute(key, value) { attributes[key] = value; } } },
  }));
  assert.deepEqual(attributes, {});
});
