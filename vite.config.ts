import { execFile } from 'node:child_process';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const cmsContentSync = (): Plugin => ({
  name: 'cms-content-sync',
  configureServer(server) {
    let debounce: ReturnType<typeof setTimeout> | undefined;
    const syncContent = () => {
      if (debounce) clearTimeout(debounce);
      debounce = setTimeout(() => {
        execFile('npm', ['run', 'cms:build'], { cwd: server.config.root }, (error) => {
          if (error) {
            server.config.logger.error(`CMS content refresh failed: ${error.message}`);
            return;
          }
          server.ws.send({ type: 'full-reload' });
        });
      }, 120);
    };

    server.watcher.add(`${server.config.root}/.v0-cms/**/*.md`);
    server.watcher.on('add', syncContent);
    server.watcher.on('change', syncContent);
    server.watcher.on('unlink', syncContent);
    server.httpServer?.once('close', () => {
      if (debounce) clearTimeout(debounce);
    });
  },
});

export default defineConfig({
  plugins: [react(), cmsContentSync()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  server: {
    host: '0.0.0.0',
    port: 5000,
    allowedHosts: true,
  },
});
