// Server lokal Rumah Lingkaran + penghubung aman ke SnifoxAI Gateway.
const http = require('http');
const fs = require('fs');
const path = require('path');

// Muat file .env (jika ada) tanpa library tambahan. Variabel dari terminal tetap diutamakan.
try {
  const text = fs.readFileSync(path.join(__dirname, '.env'), 'utf8').replace(/^\uFEFF/, '');
  for (const line of text.split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (!m || line.trim().startsWith('#')) continue;
    const value = m[2].replace(/^(['"])(.*)\1$/, '$2');
    if (process.env[m[1]] === undefined) process.env[m[1]] = value;
  }
} catch (error) { /* tidak ada .env: pakai variabel dari terminal */ }
const { ask } = require('./ai.js');

const PORT = Number(process.env.PORT || 3000);
const ROOT = __dirname;
const FILES = {
  '/': 'index.html',
  '/index.html': 'index.html',
  '/style.css': 'style.css',
  '/script.js': 'script.js'
};
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8'
};

http.createServer(async (req, res) => {
  const url = (req.url || '/').split('?')[0];

  if (req.method === 'POST' && url === '/api/chat') {
    try {
      let body = '';
      for await (const chunk of req) {
        body += chunk;
        if (body.length > 30000) throw new Error('Permintaan terlalu besar.');
      }
      const payload = JSON.parse(body || '{}');
      const reply = await ask(payload.messages, payload.context, req.socket.remoteAddress);
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ reply }));
    } catch (error) {
      const status = error.message === 'Unexpected end of JSON input' ? 400 : 500;
      console.error('[Snifox AI]', error.message);
      res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({
        error: error.publicMessage ? error.message : 'Snifox gagal menghubungi SnifoxAI Gateway. Periksa koneksi dan konfigurasi server.'
      }));
    }
    return;
  }

  const file = FILES[url];
  if (!file) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Halaman tidak ditemukan.');
  }
  fs.readFile(path.join(ROOT, file), (error, content) => {
    if (error) {
      res.writeHead(404);
      return res.end('File tidak ditemukan.');
    }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
    res.end(content);
  });
}).listen(PORT, '0.0.0.0', () => {
  console.log(`Rumah Lingkaran berjalan di http://localhost:${PORT}`);
  console.log(process.env.SNIFOXAI_API_KEY
    ? `Konfigurasi SnifoxAI aktif (Model: ${process.env.SNIFOXAI_MODEL || 'deepseek/deepseek-v4.1-flash'}).`
    : 'SnifoxAI belum aktif: isi SNIFOXAI_API_KEY di file .env lalu jalankan ulang server.');
});
