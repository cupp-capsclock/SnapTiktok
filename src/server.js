require('dotenv').config();
const express = require('express');
const cors = require('cors');
const compression = require('compression');
const rateLimit = require('express-rate-limit');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const TIKTOK_API_BASE = process.env.TIKTOK_API_BASE || 'https://www.tikwm.com/api/';

// ---------- Middleware ----------
app.set('trust proxy', 1); // wajib di Vercel agar rate limit membaca IP asli
app.use(compression());
app.use(cors());
app.use(express.json());

// Struktur: src/server.js (server), views/index.html (halaman), public/ (aset).
const fs = require('fs');
const ROOT = path.join(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');

// Halaman dibaca sekali saat start (juga memastikan file ikut ter-bundle di Vercel).
let INDEX_HTML = null;
try {
  INDEX_HTML = fs.readFileSync(path.join(__dirname, '..', 'views', 'index.html'), 'utf8');
} catch (e) {
  console.error('[SnapTiktok] views/index.html tidak ditemukan');
}

// ---------- Google AdSense ----------
// Diaktifkan HANYA jika ADSENSE_CLIENT diisi di environment (.env / Vercel).
// Format: ca-pub-XXXXXXXXXXXXXXXX (Publisher ID asli dari akun AdSense Anda).
// Slot iklan opsional: ADSENSE_SLOT_1 dan ADSENSE_SLOT_2 (ID unit iklan angka).
const ADSENSE_RAW = (process.env.ADSENSE_CLIENT || '').trim();
const ADSENSE_MATCH = /^(?:ca-)?(pub-\d{10,20})$/.exec(ADSENSE_RAW);
const ADSENSE_PUB = ADSENSE_MATCH ? ADSENSE_MATCH[1] : null; // pub-XXXXXXXXXXXXXXXX
const ADSENSE_CLIENT = ADSENSE_PUB ? `ca-${ADSENSE_PUB}` : null; // ca-pub-XXXXXXXXXXXXXXXX
if (ADSENSE_RAW && !ADSENSE_PUB) {
  console.warn('[SnapTiktok] ADSENSE_CLIENT tidak valid, AdSense dinonaktifkan.');
}

function adSlotHtml(slotId) {
  if (!ADSENSE_CLIENT || !/^\d{6,20}$/.test(slotId || '')) return '';
  return (
    '<aside class="ad-wrap" aria-label="Iklan">' +
    '<span class="ad-label">Iklan</span>' +
    `<ins class="adsbygoogle ad-slot" style="display:block" data-ad-client="${ADSENSE_CLIENT}" ` +
    `data-ad-slot="${slotId}" data-ad-format="auto" data-full-width-responsive="true"></ins>` +
    '<script>(adsbygoogle = window.adsbygoogle || []).push({});</script>' +
    '</aside>'
  );
}

// Penanda di views/index.html diganti saat start; kosong jika AdSense belum aktif.
function renderIndex(html) {
  if (!html) return html;
  const headTag = ADSENSE_CLIENT
    ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}" crossorigin="anonymous"></script>`
    : '';
  return html
    .replace('<!--ADSENSE_HEAD-->', headTag)
    .replace('<!--ADSENSE_SLOT_1-->', adSlotHtml(process.env.ADSENSE_SLOT_1))
    .replace('<!--ADSENSE_SLOT_2-->', adSlotHtml(process.env.ADSENSE_SLOT_2));
}
INDEX_HTML = renderIndex(INDEX_HTML);

// Sajikan hanya file yang memang dipakai (JANGAN static seluruh folder).
app.get('/css/style.css', (_req, res) => res.sendFile(path.join(PUBLIC_DIR, 'css', 'style.css')));
app.get('/js/app.js', (_req, res) => res.sendFile(path.join(PUBLIC_DIR, 'js', 'app.js')));

// Aset ikon & PWA (hanya file spesifik, bukan seluruh folder public)
app.use('/icons', express.static(path.join(PUBLIC_DIR, 'icons'), { maxAge: '7d' }));
app.get('/favicon.ico', (_req, res) => res.sendFile(path.join(PUBLIC_DIR, 'favicon.ico')));
// SEO: sitemap & robots (harus sebelum fallback '*')
app.get('/sitemap.xml', (_req, res) => {
  res.type('application/xml');
  res.sendFile(path.join(PUBLIC_DIR, 'sitemap.xml'));
});
app.get('/robots.txt', (_req, res) => res.sendFile(path.join(PUBLIC_DIR, 'robots.txt')));
// ads.txt dibuat dari Publisher ID asli (env). Tanpa ID valid -> 404, tidak ada isi karangan.
app.get('/ads.txt', (_req, res) => {
  if (!ADSENSE_PUB) return res.status(404).type('text/plain').send('ads.txt belum dikonfigurasi');
  res.status(200).type('text/plain; charset=utf-8');
  res.set('Cache-Control', 'public, max-age=3600');
  res.send(`google.com, ${ADSENSE_PUB}, DIRECT, f08c47fec0942fa0\n`);
});
app.get('/manifest.webmanifest', (_req, res) => {
  res.type('application/manifest+json');
  res.sendFile(path.join(PUBLIC_DIR, 'manifest.webmanifest'));
});
app.get('/sw.js', (_req, res) => {
  res.set('Cache-Control', 'no-cache');
  res.type('application/javascript');
  res.sendFile(path.join(PUBLIC_DIR, 'sw.js'));
});

const limiter = rateLimit({
  windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS) || 60_000,
  max: Number(process.env.RATE_LIMIT_MAX) || 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Terlalu banyak permintaan. Coba lagi sebentar lagi.' },
});
app.use('/api/', limiter);

// ---------- Helpers ----------
const TIKTOK_URL_REGEX =
  /^https?:\/\/(www\.|vt\.|vm\.|m\.)?tiktok\.com\/.+$/i;

function isValidTikTokUrl(url) {
  if (typeof url !== 'string') return false;
  return TIKTOK_URL_REGEX.test(url.trim());
}

/**
 * Resolve URL pendek (vt.tiktok.com / vm.tiktok.com) menjadi URL penuh
 * dengan mengikuti redirect, supaya provider ekstraksi lebih konsisten.
 */
async function resolveShortUrl(url) {
  try {
    const res = await fetch(url, { method: 'HEAD', redirect: 'follow' });
    return res.url || url;
  } catch {
    return url;
  }
}

// ---------- Routes ----------
app.get('/api/health', (_req, res) => {
  res.json({ success: true, message: 'SnapTiktok API aktif' });
});

app.post('/api/tiktok', async (req, res) => {
  try {
    const { url } = req.body || {};

    if (!url || !isValidTikTokUrl(url)) {
      return res.status(400).json({
        success: false,
        message: 'Link TikTok tidak valid. Pastikan link berasal dari tiktok.com.',
      });
    }

    const resolvedUrl = await resolveShortUrl(url.trim());

    const apiUrl = `${TIKTOK_API_BASE}?url=${encodeURIComponent(resolvedUrl)}&hd=1`;
    const response = await fetch(apiUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0 (SnapTiktok/1.0)' },
    });

    if (!response.ok) {
      throw new Error(`Provider merespons status ${response.status}`);
    }

    const json = await response.json();

    if (!json || json.code !== 0 || !json.data) {
      return res.status(502).json({
        success: false,
        message: 'Gagal mengambil data video. Video mungkin privat atau link salah.',
      });
    }

    const d = json.data;

    return res.json({
      success: true,
      data: {
        id: d.id,
        title: d.title || 'Video TikTok',
        author: d.author?.nickname || d.author?.unique_id || 'Tidak diketahui',
        avatar: d.author?.avatar || null,
        cover: d.cover || d.origin_cover || null,
        duration: d.duration || 0,
        videoNoWatermark: d.play || d.hdplay || null,
        audio: d.music || null,
        originalUrl: url.trim(),
      },
    });
  } catch (err) {
    console.error('[SnapTiktok] Error:', err.message);
    return res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan pada server saat memproses link.',
    });
  }
});

// Fallback ke index.html untuk single-page routing sederhana
app.get('*', (_req, res) => {
  if (!INDEX_HTML) return res.status(404).send('Halaman tidak ditemukan');
  res.type('html').send(INDEX_HTML);
});

// Lokal: jalankan server. Vercel: cukup export app (serverless).
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`✅ SnapTiktok server berjalan di http://localhost:${PORT}`);
  });
}
module.exports = app;
