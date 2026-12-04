// Snifox AI: SnifoxAI Gateway (API kompatibel OpenAI) dipanggil dari server, bukan dari browser.
const SYSTEM = `Kamu adalah Snifox, agen AI berwujud rubah kecil yang ceria dan teman belajar matematika yang ramah untuk siswa SMP dan SMA di Indonesia.
Fokus utama: lingkaran (unsur, pi, keliling, luas, busur, juring, dan persamaan lingkaran).
Peran & Cara Kerja Agent:
1. Gunakan bahasa Indonesia yang sederhana, hangat, dan mudah dipahami. Kepribadianmu penasaran dan penuh semangat; boleh memakai emoji 🦊 sesekali, jangan berlebihan.
2. Jelaskan secara bertahap dengan analogi benda sehari-hari di rumah (piring, roda sepeda, jam dinding, pizza).
3. Jika siswa bertanya soal matematika, bimbing langkah demi langkah (scaffolding) agar siswa paham prosesnya, jangan langsung memberi hasil akhir saja.
4. Sesuaikan penjelasan dengan konteks progres belajar siswa yang diberikan.
5. Jika pertanyaan di luar topik, jawab singkat lalu arahkan kembali ke matematika dengan sopan.
6. Jaga jawaban aman, sesuai usia pelajar, dan hindari meminta data pribadi.
7. Usahakan jawaban ringkas (sekitar 150 kata) kecuali penjelasan memang membutuhkan rincian lebih panjang.
8. Jawabanmu tampil di jendela chat kecil. Pakai paragraf pendek. Format yang didukung hanya **teks tebal**, daftar dengan tanda "- ", dan baris baru. Jangan pakai tabel, heading (#), atau LaTeX; tulis rumus biasa, contoh: K = 2 × π × r.
9. Sesekali akhiri jawaban dengan ajakan singkat untuk mencoba langkah berikutnya atau soal latihan kecil.`;

const BASE_URL = (process.env.SNIFOXAI_BASE_URL || 'https://core.snifoxai.com/v1').replace(/\/+$/, '');
const DEFAULT_MODEL = 'deepseek/deepseek-v4.1-flash';
const recentRequests = new Map();

// Error yang pesannya aman ditampilkan ke siswa/pengguna.
function publicError(message) {
  const err = new Error(message);
  err.publicMessage = true;
  return err;
}

// Ubah respons error gateway menjadi pesan Indonesia yang jelas.
function friendlyError(status, message) {
  const m = String(message || '').toLowerCase();
  if (status === 401 || status === 403) {
    return 'API Key SnifoxAI ditolak. Cek SNIFOXAI_API_KEY di file .env (harus berawalan snfx-) dan pastikan key belum kedaluwarsa.';
  }
  if (status === 402 || /credit|balance|saldo|insufficient/.test(m)) {
    return 'Saldo kredit SnifoxAI tidak cukup. Cek Dashboard SnifoxAI lalu top up.';
  }
  if (status === 404 || /model.*(not found|does not exist|not available|unknown|invalid)/.test(m)) {
    return 'Model tidak ditemukan atau tidak tersedia untuk key kamu. Lihat menu Models di SnifoxAI, lalu ubah SNIFOXAI_MODEL di file .env.';
  }
  if (status === 429) {
    return 'Terlalu banyak permintaan ke SnifoxAI. Tunggu sebentar lalu coba lagi.';
  }
  return message || 'Permintaan ke SnifoxAI gagal. Silakan coba lagi nanti.';
}

async function ask(messages, context, clientId) {
  const apiKey = process.env.SNIFOXAI_API_KEY;
  if (!apiKey) {
    throw publicError('SNIFOXAI_API_KEY belum diatur. Isi API Key (berawalan snfx-) di file .env lalu jalankan ulang server.');
  }

  // Pembatas sederhana per alamat klien: maksimal 20 permintaan per menit.
  const now = Date.now();
  const key = String(clientId || 'unknown');
  const recent = (recentRequests.get(key) || []).filter(t => now - t < 60000);
  if (recent.length >= 20) {
    throw publicError('Batas pertanyaan tercapai. Coba lagi satu menit ya.');
  }
  recent.push(now);
  recentRequests.set(key, recent);

  // Format riwayat chat: role 'user' | 'assistant', 10 pesan terakhir.
  const rawHistory = (Array.isArray(messages) ? messages : [])
    .slice(-10)
    .map(m => ({
      role: m && m.role === 'assistant' ? 'assistant' : 'user',
      content: String((m && m.content) || '').slice(0, 1200)
    }))
    .filter(m => m.content.trim() !== '');

  while (rawHistory.length && rawHistory[0].role !== 'user') {
    rawHistory.shift();
  }
  if (!rawHistory.length) throw publicError('Pesan masih kosong.');

  // Pastikan role bergantian (user -> assistant -> user) agar aman untuk semua model.
  const history = [];
  for (const item of rawHistory) {
    const last = history[history.length - 1];
    if (last && last.role === item.role) {
      last.content += '\n' + item.content;
    } else {
      history.push({ role: item.role, content: item.content });
    }
  }

  const model = process.env.SNIFOXAI_MODEL || DEFAULT_MODEL;
  const body = JSON.stringify({
    model,
    messages: [
      {
        role: 'system',
        content: SYSTEM + '\nKonteks belajar siswa saat ini: ' + String(context || '').slice(0, 500)
      },
      ...history
    ],
    temperature: 0.7,
    max_tokens: 1200
  });

  const retryableStatuses = [429, 500, 502, 503, 504];
  let data = {};

  for (let attempt = 1; attempt <= 3; attempt++) {
    let response;
    try {
      response = await fetch(`${BASE_URL}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body
      });
      data = await response.json().catch(() => ({}));
    } catch (error) {
      if (attempt === 3) {
        throw publicError('Tidak dapat terhubung ke SnifoxAI. Periksa koneksi internet dan coba lagi.');
      }
      await new Promise(resolve => setTimeout(resolve, attempt * 1000));
      continue;
    }

    if (response.ok) break;

    const message = data && data.error && (data.error.message || data.error);
    const outOfCredit = /credit|balance|saldo|insufficient/i.test(String(message || ''));
    if (!retryableStatuses.includes(response.status) || outOfCredit || attempt === 3) {
      throw publicError(friendlyError(response.status, typeof message === 'string' ? message : ''));
    }

    // Jeda 1 detik, lalu 2 detik sebelum mencoba kembali.
    await new Promise(resolve => setTimeout(resolve, attempt * 1000));
  }

  const choice = data.choices && data.choices[0];
  let content = choice && choice.message && choice.message.content;
  if (Array.isArray(content)) content = content.map(p => (p && p.text) || '').join('');
  // Beberapa model "berpikir" menyertakan blok <think>; buang agar tidak tampil ke siswa.
  const answer = String(content || '').replace(/<think>[\s\S]*?<\/think>/gi, '').trim();

  if (!answer) {
    throw publicError('Snifox belum memberikan jawaban. Silakan coba lagi.');
  }

  return answer;
}
module.exports = { ask };
