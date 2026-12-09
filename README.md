<div align="center">

<img src="public/icons/icon-512.png" alt="Logo SnapTiktok" width="120" height="120" />

# SnapTiktok

**Unduh video TikTok tanpa watermark — cepat, gratis, tanpa akun.**

Unduh video (MP4) dan ekstrak audio (MP3) langsung dari browser, dengan tampilan modern, responsif, serta mode gelap/terang.

![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-ready-5A0FC8?logo=pwa&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)
![License](https://img.shields.io/badge/License-All_Rights_Reserved-red)

[Fitur](#-fitur) · [Cara Pakai](#-cara-menggunakan) · [Tech Stack](#-tech-stack) · [Peringatan Fork](#-peringatan-untuk-fork--clone) · [Keamanan](#-keamanan--etika) · [Lisensi](#-lisensi) · [Pembuat](#-pembuat)

</div>

---

> [!IMPORTANT]
> SnapTiktok **tidak berafiliasi dengan TikTok Inc.** Unduh hanya konten milikmu atau yang sudah mendapat izin dari pemiliknya.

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

## ⚠️ Peringatan untuk Fork / Clone

> [!WARNING]
> **Membuat fork, meng-clone, atau mengambil kode repositori ini TIDAK memberi hak untuk memakainya sebagai layanan publik atau produk sendiri.**

Jika kamu mengambil repositori ini untuk tujuan apa pun di luar evaluasi pribadi, kamu **wajib** memperhatikan hal berikut:

**1. Dapatkan izin tertulis terlebih dahulu**
Penggunaan, modifikasi, distribusi, maupun hosting ulang memerlukan izin tertulis dari pembuat. Hubungi [mkdircup di GitHub](https://github.com/mkdircup).

**2. Identitas merek HARUS diganti** (jika sudah mendapat izin)
- [x] Nama **SnapTiktok** di seluruh berkas (HTML, `manifest.json`, meta tag, judul halaman).
- [ ] Logo dan seluruh ikon di `public/icons/`.
- [ ] Desain, tata letak, dan aset visual khas proyek ini.
- [ ] Domain, URL kanonik, dan tag Open Graph / Twitter Card.

**3. Atribusi TIDAK boleh dihapus**
Catatan hak cipta dan atribusi pembuat harus tetap dipertahankan sesuai berkas [LICENSE](LICENSE).

**4. Ganti seluruh konfigurasi milikmu sendiri**
- [ ] Environment variable, kunci API, dan rahasia (jangan pernah memakai atau meng-commit milik orang lain).
- [ ] Proyek Vercel dan domain — gunakan akun serta deployment sendiri.
- [ ] Analytics, tracker, dan integrasi pihak ketiga.
- [ ] Batas rate limiting sesuai kapasitasmu.

**5. Tanggung jawab hukum ada pada kamu**
Pembuat tidak bertanggung jawab atas penyalahgunaan, pelanggaran hak cipta, pelanggaran ketentuan layanan TikTok, atau kerugian apa pun akibat penggunaan salinan kode ini.

> [!CAUTION]
> Pelanggaran terhadap ketentuan di atas dapat berujung pada **laporan DMCA / takedown** dan tindakan hukum yang berlaku.

## 🔒 Keamanan & Etika

- Rate limiting aktif pada seluruh endpoint `/api/` untuk mencegah penyalahgunaan.
- Layanan bergantung pada provider pihak ketiga tidak resmi, sehingga ketersediaannya dapat berubah sewaktu-waktu.
- Hormati hak cipta kreator; jangan unggah ulang konten orang lain tanpa izin.
- Seluruh merek dagang adalah milik pemiliknya masing-masing.

Menemukan celah keamanan? Laporkan secara privat lewat [GitHub](https://github.com/mkdircup), bukan di issue publik.

## 📜 Lisensi

**© 2026 mkdircup — All Rights Reserved.**

Kode sumber SnapTiktok dapat dilihat untuk keperluan pribadi dan evaluasi non-komersial. Tanpa izin tertulis dari pembuat, dilarang:

- menyalin, memodifikasi, atau membuat karya turunan;
- mengunggah ulang, mendistribusikan, menjual, atau meng-host ulang sebagai situs/aplikasi;
- memakai nama, logo, atau desain **SnapTiktok**;
- menghapus atau mengubah atribusi pembuat.

Detail lengkap ada di berkas [LICENSE](LICENSE). Untuk permintaan izin, hubungi pembuat lewat [GitHub](https://github.com/mkdircup).

## 👤 Pembuat

**SnapTiktok** dibuat oleh [**mkdircup**](https://github.com/mkdircup).

---

<div align="center">

Jika proyek ini membantu, beri ⭐ di GitHub

© 2026 SnapTiktok — Made with ♥ by **mkdircup**

</div>

## Google AdSense

Integrasi AdSense bersifat opsional dan **nonaktif secara default**. Aktifkan dengan environment variable (lokal: `.env`, Vercel: Project Settings → Environment Variables):

| Variable | Contoh | Keterangan |
|---|---|---|
| `ADSENSE_CLIENT` | `ca-pub-XXXXXXXXXXXXXXXX` | Publisher ID asli. Memasang script di `<head>` dan membuat `/ads.txt` otomatis. |
| `ADSENSE_SLOT_1` | `1234567890` | ID unit iklan (di antara Riwayat & Features). |
| `ADSENSE_SLOT_2` | `0987654321` | ID unit iklan (di antara Features & FAQ). |

Tanpa `ADSENSE_CLIENT` yang valid: tidak ada script iklan, tidak ada slot, dan `/ads.txt` mengembalikan 404.
Tanpa `ADSENSE_SLOT_*`: hanya script AdSense yang dimuat (cukup untuk verifikasi situs), belum ada iklan tampil.
