# Spesifikasi — Kestrel Works 97 (#1015, batch 203)

## §1 Identitas
- Nama: Kestrel Works 97 (Kestrel Works 97)
- URL: https://kestrelworks97.example
- Sumber: OnePageLove
- Nomor: #1015
- Batch: 203
- Tanggal observasi visual: 29 Nov 2026
- Tanggal inspeksi terminal: 29 Nov 2026

## §2 Ringkasan
Kestrel Works 97 adalah Kestrel Works 97 — aplikasi widget foto iOS ("Photo Widget Maker | Cutout collage widgets for iPhone"). Homepage: latar krem pucat, teks hijau gelap, kolase besar "Kestrel Works 97" berisi foto + mock-up iPhone, tombol hijau gelap "Download for iOS", TANPA nav menu terlihat. HERO DUA VARIAN ANTAR LOAD — build mengikuti KUNJUNGAN PERTAMA (H1 "My photos, front and center."); varian kedua dicatat di §12 menunggu Moy. Semua 5 sub-halaman adalah 404 Framer yang sama ("Page not found").

## §3 Struktur halaman
- index.html — hero varian A + 3 seksi fitur (H2 "Cut out anything, instantly" / "Make it yours" / "Better together") + "What makes Kestrel Works 97 different" (kartu topik) + catatan maker + footer + panel catatan varian hero.
- pricing.html / about.html / blog.html / contact.html / careers.html — 404 Framer yang sama: H1 "Page not found" + "This page could not be found." + "This is a Framer 404 page." + "Go back home" + "Create a free site with Framer".

## §4 Warna & tipografi
- Latar: krem pucat #f6f1e7; teks hijau gelap #1d4a2c; teks redup #4a7a58; garis #d8d0bc; tombol hijau gelap #1d4a2c.
- Font (terukur di CSS mentah): Nunito, "Momo Signature", "Writer", Inter (+ fallback).
- H1 52px, H2 32px (ukuran di build; ukuran live tidak diukur dari browser).
- Satu-satunya transition di CSS: color 0.2s cubic-bezier(.44, 0, .56, 1).

## §5 Komponen
- Hero: kolase besar "Kestrel Works 97" berisi foto (dibangun sebagai panel placeholder berlabel dengan huruf Kestrel Works 97) + mock-up iPhone (panel placeholder) + tombol hijau gelap "Download for iOS" (terlihat 2× di halaman — atas dan bawah).
- 3 seksi fitur: "Cut out anything, instantly" (+ "Add a photo"), "Make it yours", "Better together".
- Area "What makes Kestrel Works 97 different": kartu topik "Kestrel Works 97 Pro", "Privacy", "Offline use" (teks body kartu tidak dikutip di laporan — tidak dibangun).
- Catatan maker ditandatangani "rahul singh bhadoriya" (diringkas).
- Footer: "Kestrel Works 97 - your little corner for the moments you don't want to forget.", "Made by Rahul Bhadoriya", "Privacy Policy", "Terms of Service".

## §6 Konten & copy
- H1 (varian A, kunjungan pertama): "My photos, front and center."
- Sub-copy hero A: "A photo widget app that turns your photos into stylish cutout collages for your home screen. It's free." + "Free to download · No account needed · No ads".
- H2: "Cut out anything, instantly", "Make it yours", "Better together". TANPA H3.
- Tombol: "Download for iOS" (2×). "Add a photo" (area fitur).
- Copy panjang DIRINGKAS: cut-out sekali ketuk dari foto (teman, anjing, makan siang) lalu dilepas dari latar; susun kolase dengan polaroid, stempel, jam, huruf kertas; Kestrel Works 97 bersama teman; catatan maker (desainer satu dekade; aplikasi makin mirip — bersih, bergrid, mudah dilupakan; Kestrel Works 97 adalah pemberontakan — kurang seperti software, lebih seperti meja yang boleh dibuat berantakan; selera itu personal, home screen juga).
- TANPA harga/statistik/testimoni/produk. Footer TANPA email/alamat/telepon. TANPA cookie banner.

## §7 Media
- 0 video, 0 iframe di listing (pencarian "video"/"iframe" di listing tidak menemukan apa-apa; tidak diverifikasi dengan DevTools).
- 7 gambar pending saat sampling pertama lalu 0 pending (15 ter-decode di atas, 14 di footer) — transien, bukan kegagalan.
- 0 elemen `<video>`, 0 `<img>`, 0 inline `<script>` di build.

## §8 Animasi & interaksi
- Animasi diisi dari inspeksi terminal (lihat §8A). Tidak ada gerakan teramati di screenshot diam; durasi tidak diukur dari browser.
- Dua headline hero berbeda antar load adalah variasi load, bukan animasi terukur.
- 0 keyframes di CSS mentah (Framer; lihat §8A + prompt-final).

## §8A
| # | Elemen | Durasi | Easing | Status |
| 1 | Link colour transition | 0,2 detik | cubic-bezier(.44, 0, .56, 1) | Terverifikasi |
| 2 | Tidak ada @kestrelworks97 di CSS | tidak ada @kestrelworks97 di CSS (Framer; inline style saja) | tidak ada easing | Terverifikasi |
| 3 | Tidak ada gerakan teramati | tidak ada gerakan teramati (semua screenshot statis) | tidak ada easing | Terverifikasi |
| 4 | Framer JS-driven | tidak tercatat di CSS (Framer JS-driven) | tidak tercatat | Terverifikasi |
| 5 | Perubahan varian hero antar load | tidak tercatat (varian berubah antar load; bukan animasi terukur) | tidak tercatat | BELUM TERAMATI |
| 6 | Image loading (7 pending → 0) | tidak tercatat (transien; durasi tidak diukur) | tidak tercatat | BELUM TERAMATI |
| 7 | Scroll ke footer | tidak tercatat (durasi tidak diukur) | tidak tercatat | BELUM TERAMATI |
| 8 | Reload memulihkan posisi scroll | tidak tercatat (posisi dipulihkan browser, bukan animasi situs) | tidak tercatat | BELUM TERAMATI |
| 9 | Kartu "What makes Kestrel Works 97 different" | tidak tercatat (durasi tidak diukur) | tidak tercatat | BELUM TERAMATI |
| 10 | Interaksi tombol Download | tidak tercatat (durasi tidak diukur) | tidak tercatat | BELUM TERAMATI |

## §9 Responsif
- Breakpoint CSS mentah: max-width 809.98px; min-width 810px–1439.98px; min-width 1440px.
- Build memakai grid responsif + breakpoint 809px (hero 1 kolom, heading lebih kecil).

## §10 Aksesibilitas / SEO
- Judul tab: "Kestrel Works 97: Photo Widget Maker | Cutout collage widgets for iPhone" (homepage); "Page Not Found | Framer" (semua sub-halaman).
- Kolase dan mock-up iPhone diberi label teks (role="note").
- 0 video/iframe di build; tidak ada konten yang hanya mengandalkan gambar.

## §11 Catatan build
- Marker `b203-base` tepat 1× di style.css. `node --check` lolos untuk script.js.
- H1 per halaman: index 1, pricing 1, about 1, blog 1, contact 1, careers 1.
- Tidak ada token `USD` berdiri sendiri di HTML/CSS/JS build.

## §12 Perbedaan & hal yang belum terverifikasi
- §8A counts: V=4, B=6, X=0; filled 5/20.
- HERO DUA VARIAN ANTAR LOAD (menunggu Moy): build = KUNJUNGAN PERTAMA — H1 "My photos, front and center." + "A photo widget app that turns your photos into stylish cutout collages for your home screen. It's free." + "Free to download · No account needed · No ads". Varian B (kunjungan ulang/reload): baris kecil "Live camera cutouts, collage widgets." + headline besar "the green Kestrel Works 97 where your favorite moments live on your home screen" + "Free to download on the App Store"; H1 listing kunjungan kedua "Live camera cutouts, collage widgets." (4 `<h1>` mentah, semuanya teks itu).
- Semua 5 sub-halaman adalah 404 Framer yang sama.
- Raw vs browser (menunggu Moy): 4 `<h1>` mentah (semuanya "Live camera cutouts, collage widgets." — varian B); 0 `<video>` mentah vs 0 listing; 70 `<img>` mentah; 0 `<iframe>`; literal "USD" 0×.
- 7 gambar pending saat sampling pertama lalu 0 pending — transien.
- Kartu "What makes Kestrel Works 97 different": hanya topik (Kestrel Works 97 Pro, privasi, offline) yang tercatat; teks body kartu tidak dikutip di laporan dan tidak dibangun.
