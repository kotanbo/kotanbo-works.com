import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import type { SiteData } from './src/site-data';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  for (const key of ['GH_API_TOKEN', 'QIITA_API_TOKEN', 'PUBLIC_URL']) {
    if (process.env[key] === undefined && env[key] !== undefined) process.env[key] = env[key];
  }
  return {
    plugins: [
      react(),
      {
        name: 'static-page',
        configureServer(server) {
          let dataPromise: Promise<SiteData> | undefined;
          server.middlewares.use(async (req, res, next) => {
            const pathname = req.url?.split('?')[0];
            if (req.method !== 'GET' || !['/', '/index.html'].includes(pathname ?? ''))
              return next();
            try {
              const template = await readFile(new URL('./index.html', import.meta.url), 'utf8');
              const transformed = await server.transformIndexHtml(req.url!, template);
              const { render, loadSiteData } = await server.ssrLoadModule('/src/render.tsx');
              dataPromise ??= (loadSiteData() as Promise<SiteData>).catch((error: unknown) => {
                dataPromise = undefined;
                throw error;
              });
              res.setHeader('Content-Type', 'text/html; charset=utf-8');
              res.end(await render(transformed, await dataPromise));
            } catch (error) {
              const failure =
                error instanceof Error
                  ? error
                  : new Error('Failed to load page data.', { cause: error });
              server.ssrFixStacktrace(failure);
              next(failure);
            }
          });
        }
      }
    ],
    resolve: {
      alias: {
        constants: fileURLToPath(new URL('./constants', import.meta.url)),
        components: fileURLToPath(new URL('./components', import.meta.url)),
        lib: fileURLToPath(new URL('./lib', import.meta.url))
      }
    }
  };
});
