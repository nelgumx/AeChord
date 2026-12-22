import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

const publicFiles = new Set([
  '/index.html',
  '/manifest.json',
  '/sw.js',
  '/icon.png',
  '/firebase-applet-config.json',
  '/app-firebase.js',
  '/hymns-catalog.js'
]);

function sendNoCache(res, filePath) {
  if (/\.(html|js|json)$/i.test(filePath)) {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    res.setHeader('Pragma', 'no-cache');
  }
  return res.sendFile(filePath);
}

app.get('/', (_req, res) => {
  return sendNoCache(res, path.join(__dirname, 'index.html'));
});

app.use((req, res) => {
  if (publicFiles.has(req.path)) {
    return sendNoCache(res, path.join(__dirname, req.path.slice(1)));
  }
  return sendNoCache(res.status(404), path.join(__dirname, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`AeChord running at http://0.0.0.0:${PORT}`);
});
