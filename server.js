
const http = require('http');
const fs = require('fs');
const path = require('path');

// Membaca konfigurasi .env untuk localhost
try {
  const envText = fs.readFileSync(
    path.join(__dirname, '.env'),
    'utf8'
  ).replace(/^\uFEFF/, '');

  for (const line of envText.split(/\r?\n/)) {
    const match = line.match(
      /^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/
    );

    if (!match || line.trim().startsWith('#')) continue;

    const value = match[2].replace(/^(['"])(.*)\1$/, '$2');

    if (process.env[match[1]] === undefined) {
      process.env[match[1]] = value;
    }
  }
} catch (error) {
  // File .env tidak ditemukan
}

// Memanggil Snifox AI
const { ask } = require('./ai.js');

const PORT = Number(process.env.PORT || 3000);
const PUBLIC_DIR = path.join(__dirname, 'public');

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

const server = http.createServer(async (req, res) => {
  const url = (req.url || '/').split('?')[0];

  // Endpoint chatbot Snifox AI
  if (req.method === 'POST' && url === '/api/chat') {
    try {
      let body = '';

      for await (const chunk of req) {
        body += chunk;

        if (body.length > 30000) {
          throw new Error('Permintaan terlalu besar.');
        }
      }

      const payload = JSON.parse(body || '{}');

      const reply = await ask(
        payload.messages,
        payload.context,
        req.socket.remoteAddress
      );

      res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8'
      });

      return res.end(JSON.stringify({ reply }));

    } catch (error) {
      console.error('[Snifox AI]', error.message);

      const status = error.publicMessage ? 400 : 500;

      res.writeHead(status, {
        'Content-Type': 'application/json; charset=utf-8'
      });

      return res.end(JSON.stringify({
        error: error.publicMessage
          ? error.message
          : 'Snifox gagal menghubungi SnifoxAI.'
      }));
    }
  }

  // Menampilkan halaman website
  if (req.method !== 'GET') {
    res.writeHead(405);
    return res.end('Metode tidak diizinkan.');
  }

  const file = FILES[url];

  if (!file) {
    res.writeHead(404);
    return res.end('Halaman tidak ditemukan.');
  }

  fs.readFile(path.join(PUBLIC_DIR, file), (error, content) => {
    if (error) {
      res.writeHead(404);
      return res.end('File tidak ditemukan.');
    }

    res.writeHead(200, {
      'Content-Type': MIME[path.extname(file)] ||
        'application/octet-stream'
    });

    res.end(content);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Rumah Lingkaran berjalan di http://localhost:${PORT}`);

  console.log(
    process.env.SNIFOXAI_API_KEY
      ? 'Konfigurasi SnifoxAI aktif.'
      : 'SNIFOXAI_API_KEY belum diatur.'
  );
});
