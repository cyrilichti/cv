import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { gzipSync } from 'node:zlib';
import { readFile, access } from 'node:fs/promises';

test('production build publishes the CV content and assets under /cv/', async () => {
  execFileSync('npm', ['run', 'build'], { stdio: 'pipe' });
  const html = await readFile('dist/index.html', 'utf8');
  const body = html.split('<body>')[1];
  assert.ok(/<h1[^>]*>cyril<!-- --> <!-- -->ichti<\/h1>/.test(body), 'name in body');
  for (const heading of ['À propos', 'Expériences', 'Compétences', 'Certifications', 'Formations']) {
    assert.ok(new RegExp(`<h2[^>]*>${heading}</h2>`).test(body), `${heading} in body`);
  }
  assert.ok(body.includes('href="mailto:cyril.ichti@gmail.com"'));
  const phone = body.match(/href="tel:([^"]+)"/)?.[1];
  assert.match(phone ?? '', /^\+[1-9]\d{1,14}$/, 'phone link uses international format');
  const structuredData = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
  assert.ok(structuredData, 'structured data is present');
  assert.equal(phone, JSON.parse(structuredData).telephone, 'phone matches the structured data');
  assert.match(body, /<div[^>]*data-cv-actions=""[^>]* hidden=""/, 'toolbar starts hidden');
  const script = html.match(/<script type="module"[^>]+src="([^"]+)"/)?.[1];
  assert.ok(script?.startsWith('/cv/assets/'), 'browser entry uses public base');
  const entry = await readFile(`dist/${script.slice('/cv/'.length)}`);
  assert.ok(gzipSync(entry).length < 10 * 1024, 'production entry stays small enough for three controls');
  const portrait = body.match(/<img[^>]*src="([^"]+)"/)?.[1];
  const stylesheet = html.match(/<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"/)?.[1];
  for (const asset of [portrait, stylesheet]) {
    assert.ok(asset?.startsWith('/cv/assets/'), 'asset uses public base');
    await access(`dist/${asset.slice('/cv/'.length)}`);
  }
});
