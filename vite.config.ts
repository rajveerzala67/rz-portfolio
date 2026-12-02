import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

const MIME_TYPES: Record<string, string> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
  '.mp4': 'video/mp4',
};

/**
 * Serves the root-level `assets/` and `music/` folders directly in dev/preview
 * and copies them into `dist/` during production builds without duplicating files.
 */
function serveRootMediaPlugin(): Plugin {
  const rootDir = __dirname;
  const mediaDirs = ['assets', 'music', 'public_items'];

  const attachMiddleware = (
    middlewares: { use: (fn: (req: any, res: any, next: () => void) => void) => void }
  ) => {
    middlewares.use((req, res, next) => {
      if (!req.url) return next();
      const rawPath = decodeURIComponent(req.url.split('?')[0]);
      const matchedDir = mediaDirs.find((dir) => rawPath.startsWith(`/${dir}/`));
      if (!matchedDir) return next();

      const safeRelPath = path.normalize(rawPath.slice(1)).replace(/^(\.\.(\/|\\|$))+/, '');
      const fullPath = path.join(rootDir, safeRelPath);
      if (!fullPath.startsWith(path.join(rootDir, matchedDir)) || !fs.existsSync(fullPath)) {
        return next();
      }

      const stat = fs.statSync(fullPath);
      if (!stat.isFile()) return next();

      const ext = path.extname(fullPath).toLowerCase();
      const contentType = MIME_TYPES[ext] || 'application/octet-stream';
      const range = req.headers.range as string | undefined;

      // Support HTTP Range requests so MP3 scrubbing works smoothly in dev & preview
      if (range) {
        const match = /bytes=(\d+)-(\d*)/.exec(range);
        if (match) {
          const start = parseInt(match[1], 10);
          const end = match[2] ? parseInt(match[2], 10) : stat.size - 1;
          const chunkSize = end - start + 1;
          res.writeHead(206, {
            'Content-Range': `bytes ${start}-${end}/${stat.size}`,
            'Accept-Ranges': 'bytes',
            'Content-Length': chunkSize,
            'Content-Type': contentType,
          });
          fs.createReadStream(fullPath, { start, end }).pipe(res);
          return;
        }
      }

      res.writeHead(200, {
        'Content-Type': contentType,
        'Content-Length': stat.size,
        'Accept-Ranges': 'bytes',
      });
      fs.createReadStream(fullPath).pipe(res);
    });
  };

  return {
    name: 'serve-root-media',
    configureServer(server) {
      attachMiddleware(server.middlewares);
    },
    configurePreviewServer(server) {
      attachMiddleware(server.middlewares);
    },
    closeBundle() {
      const distDir = path.join(rootDir, 'dist');
      if (!fs.existsSync(distDir)) return;
      for (const dir of mediaDirs) {
        const src = path.join(rootDir, dir);
        const dest = path.join(distDir, dir);
        if (fs.existsSync(src)) {
          fs.cpSync(src, dest, { recursive: true });
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), serveRootMediaPlugin()],
  server: {
    port: 5173,
    host: true,
  },
});

