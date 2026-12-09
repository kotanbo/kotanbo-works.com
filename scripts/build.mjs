import { readFile, writeFile } from 'node:fs/promises';
import { build, createServer } from 'vite';

await build();
const server = await createServer({
  mode: 'production',
  server: { middlewareMode: true, ws: false },
  appType: 'custom'
});
try {
  const { render } = await server.ssrLoadModule('/src/render.tsx');
  const template = await readFile('dist/index.html', 'utf8');
  await writeFile('dist/index.html', await render(template));
} finally {
  await server.close();
}
