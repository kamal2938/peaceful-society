import { defineConfig } from 'vite';
import { resolve } from 'path';

const root = resolve(__dirname);

export default defineConfig({
  root,
  publicDir: false,
  build: {
    outDir: resolve(__dirname, 'dist'),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        // Public website
        'index': resolve(root, 'front-end/index.html'),
        'program': resolve(root, 'front-end/program.html'),
        'notice': resolve(root, 'front-end/notice.html'),
        'gallery': resolve(root, 'front-end/gallery.html'),
        'about': resolve(root, 'front-end/about.html'),
        'contact': resolve(root, 'front-end/contact.html'),
        // Admin dashboard
        'admin/dashboard': resolve(root, 'admin/dashboard.html'),
        'admin/users': resolve(root, 'admin/users.html'),
        'admin/programs': resolve(root, 'admin/programs.html'),
        'admin/notices': resolve(root, 'admin/notices.html'),
        'admin/gallery': resolve(root, 'admin/gallery.html'),
        'admin/messages': resolve(root, 'admin/messages.html'),
        'admin/settings': resolve(root, 'admin/settings.html'),
      },
    },
  },
  server: {
    port: 5173,
    proxy: {
      // Proxy backend requests to the local PHP server
      '/back-end': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/back-end/, '/back-end')
      }
    }
  },
});
