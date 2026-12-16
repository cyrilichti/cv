import { readFile, writeFile, rm } from 'node:fs/promises';
import { build } from 'vite';

// The prerender emits the assets used only by the static CV markup.
const serverDir = new URL('../dist/server/', import.meta.url);
try {
  await build({
    build: {
      ssr: 'src/entry-server.tsx',
      outDir: 'dist',
      emptyOutDir: false,
      copyPublicDir: false,
      emitAssets: true,
      rollupOptions: {
        output: {
          entryFileNames: 'server/entry-server.mjs',
          chunkFileNames: 'server/[name]-[hash].mjs',
        },
      },
    },
  });
  const { render } = await import(new URL('entry-server.mjs', serverDir));
  const index = new URL('../dist/index.html', import.meta.url);
  const template = await readFile(index, 'utf8');
  const outlet = '<div id="root"></div>';
  if (!template.includes(outlet)) throw new Error('Missing prerender root in built HTML');
  await writeFile(index, template.replace(outlet, () => `<div id="root">${render()}</div>`));
} finally {
  // GitHub Pages needs only the static browser files.
  await rm(serverDir, { recursive: true, force: true });
}
