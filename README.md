# Rumah Lingkaran — Snifox AI

Website edukasi lingkaran untuk siswa SMP dan SMA. Asisten AI **Snifox** 🦊 tampil sebagai popup chat interaktif di pojok kanan bawah dan terhubung ke **SnifoxAI Gateway** (API kompatibel OpenAI) melalui backend Node.js.

## Persiapan
- Node.js versi 18 atau lebih baru.
- API Key dari dashboard SnifoxAI (berawalan `snfx-`) dengan saldo kredit.

## Cara termudah: simpan API Key di file `.env`
1. Salin file contoh: `copy .env.example .env` (PowerShell) atau `cp .env.example .env` (Mac/Linux).
2. Buka file `.env` di VS Code, lalu ganti isi `SNIFOXAI_API_KEY=` dengan API Key kamu (tanpa spasi).
3. Cek menu **Models** di dashboard SnifoxAI, lalu pastikan `SNIFOXAI_MODEL` berisi ID model yang tersedia untuk key kamu.
4. Jalankan `node server.js`. Tulisan "Konfigurasi SnifoxAI aktif" berarti key terbaca.
5. Buka http://localhost:3000, klik tombol 🦊 di pojok kanan bawah (atau tab **Snifox**), lalu kirim pertanyaan.

File `.env` sudah masuk `.gitignore`, jadi tidak ikut terunggah ke GitHub. Perlakukan key seperti kata sandi. Jika bocor, buat key baru lewat tombol **Rotate** di dashboard.

## Atau lewat terminal (sementara, hilang saat terminal ditutup)
```powershell
$env:SNIFOXAI_API_KEY="snfx-API_KEY_KAMU"
$env:SNIFOXAI_MODEL="deepseek/deepseek-v4.1-flash"
node server.js
```

Untuk menghentikan server, tekan `Ctrl + C` di terminal.

## Fitur Snifox
- Tombol rubah mengambang dengan sapaan kecil dan lencana pesan baru saat popup tertutup.
- Popup chat dengan animasi buka/tutup, ekspresi saat berpikir, dan tombol mulai obrolan baru.
- Saran pertanyaan otomatis yang menyesuaikan halaman yang sedang dibuka.
- Tombol **Tanya Snifox** di setiap materi dan **Minta Snifox jelaskan** saat jawaban kuis salah.
- Tekan `Esc` untuk menutup popup, `Enter` untuk mengirim pesan.
