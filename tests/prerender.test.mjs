import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFile, access } from 'node:fs/promises';

test('production build publishes the CV content and assets under /cv/', async () => {
  execFileSync('npm', ['run', 'build'], { stdio: 'pipe' });
  const html = await readFile('dist/index.html', 'utf8');
  const body = html.split('<body>')[1];
  assert.ok(/<h1[^>]*>cyril<!-- --> <!-- -->ichti<\/h1>/.test(body), 'name in body');
  for (const heading of ['Temporary CI validation heading', 'Expériences', 'Compétences', 'Certifications', 'Formations']) {
    assert.ok(new RegExp(`<h2[^>]*>${heading}</h2>`).test(body), `${heading} in body`);
  }
  assert.ok(body.includes('href="mailto:cyril.ichti@gmail.com"'));
  assert.ok(body.includes('href="tel:06 58 66 55 14"'));
  assert.ok(!body.includes('<button'), 'no inactive controls');
  const portrait = body.match(/<img[^>]*src="([^"]+)"/)?.[1];
  const stylesheet = html.match(/<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"/)?.[1];
  for (const asset of [portrait, stylesheet]) {
    assert.ok(asset?.startsWith('/cv/assets/'), 'asset uses public base');
    await access(`dist/${asset.slice('/cv/'.length)}`);
  }
});
