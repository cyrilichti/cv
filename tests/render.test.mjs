import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

test('renders the CV in Node with deterministic theme and no inactive controls', async () => {
  const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
  try {
    const { default: OneColumn } = await vite.ssrLoadModule('/src/features/one-column/OneColumn.tsx');
    const html = renderToString(createElement(OneColumn));
    assert.match(html, /cyril/i);
    assert.match(html, /data-theme="light"/);
    assert.match(html, /href="mailto:/);
    assert.match(html, /href="tel:/);
    assert.match(html, /href="https:\/\/www\.google\.com\/maps\/place\/Agde"/);
    assert.match(html, /aria-label="Agde \(ouvre dans un nouvel onglet\)"/);
    assert.match(html, /<span[^>]*>Agde<\/span>/);
    const { executiveData } = await vite.ssrLoadModule('/src/features/one-column/data/executive.ts');
    assert.equal('address' in executiveData.identity, false, 'public identity omits street data');
    assert.doesNotMatch(html, /<button/);
    assert.equal(renderToString(createElement(OneColumn)), html);
  } finally {
    await vite.close();
  }
});
