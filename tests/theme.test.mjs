import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { resolveTheme } from '../src/hooks/theme.ts';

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

// Execute the real pre-paint script independently of the React module.
const template = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

for (const saved of ['light', 'dark', null, 'invalid', 'unavailable']) {
  test(`pre-paint initialization handles stored preference: ${saved}`, () => {
    const script = template.match(/<script id="cv-theme-init">([\s\S]*?)<\/script>/);
    assert.ok(script, 'blocking theme script exists in the head');
    assert.ok(template.indexOf(script[0]) < template.indexOf('</head>'));
    const attributes = {};
    runInNewContext(script[1], {
      localStorage: { getItem(key) {
        assert.equal(key, 'cv-theme');
        if (saved === 'unavailable') throw new Error('Storage denied');
        return saved;
      } },
      document: { documentElement: { setAttribute(key, value) { attributes[key] = value; } } },
    });
    assert.equal(attributes['data-theme'], ['light', 'dark'].includes(saved) ? saved : undefined);
  });
}
