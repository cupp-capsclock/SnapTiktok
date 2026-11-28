<div align="center">

<img src="public/icons/icon-512.png" alt="Logo TikTokSnap" width="120" height="120" />

# TikTokSnap

**Download video TikTok tanpa watermark — cepat, gratis, tanpa akun.**

Unduh video (MP4) dan ekstrak audio (MP3) langsung dari browser, dengan tampilan modern, responsif, dan mode gelap/terang.

![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-ready-5A0FC8?logo=pwa&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)

[Fitur](#-fitur) · [Cara Pakai](#-cara-menggunakan) · [Tech Stack](#-tech-stack) · [Memulai](#-memulai-lokal) · [API](#-api) · [Keamanan](#-keamanan--etika) · [Pembuat](#-pembuat)

</div>

---

> [!IMPORTANT]
> TikTokSnap **tidak berafiliasi dengan TikTok Inc.** Unduh hanya konten milikmu atau yang sudah mendapat izin pemiliknya.

## ✨ Fitur

<table>
<tr>
<td width="50%" valign="top">

### Unduhan
- **Video tanpa watermark** — format MP4.
- **Ekstraksi audio** — simpan sebagai MP3.
- **Preview** — cover, judul, author, dan durasi sebelum mengunduh.
- **Riwayat unduhan** — akses cepat ke link sebelumnya.

</td>
<td width="50%" valign="top">

### Pengalaman Pengguna
- **Tempel dari clipboard** dengan satu klik.
- **Validasi URL** TikTok langsung di sisi klien.
- **Mode gelap/terang** dengan tampilan glassmorphism.
- **Responsif** untuk ponsel, tablet, dan desktop.
- **PWA** — dapat dipasang ke layar utama.

</td>
</tr>
</table>

**Stabil by design** — rate limiting bawaan pada endpoint API menjaga layanan tetap andal.

## 📖 Cara Menggunakan

1. Buka video TikTok, lalu salin link-nya.
2. Tempel link di kolom yang tersedia (atau klik tombol tempel).
3. Pilih unduhan: **MP4 tanpa watermark** atau **MP3**.

Tanpa instalasi dan tanpa akun — langsung pakai lewat browser.

## 🧰 Tech Stack

| Bagian | Teknologi |
|---|---|
| Backend | Node.js, Express |
| Frontend | HTML, Tailwind CSS, JavaScript vanilla |
| Hosting | Vercel |
| Font | Poppins (display) + Inter (body) |
| Ekstraksi | Provider pihak ketiga (tikwm.com) |

## 🚀 Memulai (Lokal)

**Prasyarat:** Node.js 18 atau lebih baru.

```bash
git clone https://github.com/mkdircup/tiktoksnap.git
cd tiktoksnap
npm install
npm start
```

Buka [http://localhost:3000](http://localhost:3000). Untuk mode pengembangan dengan auto-reload, gunakan `npm run dev`.

**Konfigurasi opsional** (lewat environment variable atau `.env`)

| Variabel | Default | Fungsi |
|---|---|---|
| `PORT` | `3000` | Port server. |
| `RATE_LIMIT_WINDOW_MS` | `60000` | Jendela waktu rate limit (ms). |
| `RATE_LIMIT_MAX` | `30` | Maksimum request per jendela waktu. |
| `TIKTOK_API_BASE` | `https://www.tikwm.com/api/` | Alamat provider ekstraksi. |

## 🔌 API

| Method | Endpoint | Deskripsi |
|---|---|---|
| `GET` | `/api/health` | Cek status layanan. |
| `POST` | `/api/tiktok` | Ambil metadata dan link unduhan dari URL TikTok. |

**Contoh request**

```bash
curl -X POST http://localhost:3000/api/tiktok \
  -H "Content-Type: application/json" \
  -d '{"url":"https://www.tiktok.com/@user/video/123"}'
```

**Contoh respons**

```json
{
  "success": true,
  "data": {
    "id": "123",
    "title": "Judul video",
    "author": "Nama author",
    "cover": "https://...",
    "duration": 15,
    "videoNoWatermark": "https://...",
    "audio": "https://...",
    "originalUrl": "https://www.tiktok.com/@user/video/123"
  }
}
```

## 🔒 Keamanan & Etika

- Rate limiting aktif pada seluruh endpoint `/api/` untuk mencegah penyalahgunaan.
- Layanan bergantung pada provider pihak ketiga tidak resmi, sehingga ketersediaannya dapat berubah sewaktu-waktu.
- Seluruh merek dagang adalah milik pemiliknya masing-masing.

## 👤 Pembuat

**TikTokSnap** dibuat oleh [**mkdircup**](https://github.com/mkdircup).

---

<div align="center">

Jika proyek ini membantu, beri ⭐ di GitHub

© 2026 TikTokSnap — Made with ♥ by **mkdircup**

</div>
