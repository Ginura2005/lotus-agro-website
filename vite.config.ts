import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import vitePrerender from 'vite-plugin-prerender';
import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      vitePrerender({
        staticDir: path.join(__dirname, 'dist'),
        routes: [
          '/',
          '/about',
          '/technology',
          '/marketplace',
          '/contact',
          '/agriculture',
          '/waste-management',
          '/solutions'
        ],
        postProcess(renderedRoute) {
          renderedRoute.html = renderedRoute.html.replace(
            /id="root"/i,
            'id="root" data-server-rendered="true"'
          );
          return renderedRoute;
        }
      })
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});