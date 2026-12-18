# Prompt Final — Cinder Works 42 (cinderworks42.example)

Replika 1:1 situs Cinder Works 42 (https://cinderworks42.example → https://cinderworks42.example), berdasarkan observasi visual langsung Agot via browser, 28 Nov 2026.

## Halaman utama
- Redirect ke /en-us/home. Tab title: "Home | Cinder Works 42".
- TIDAK ADA H1 di homepage. H2 sesuai urutan: "Let your style speak"; "Get 10% off your first order with code FIRST10"; "What are you looking for?"; "Gift a design classic"; "How are you sitting?"; "Products for the Contract market"; "Visit the Cinder Works 42 Circle"; "Explore inspirations"; "From the magazine". H3: "Cinder Works 42 Newsletter".
- Produk dengan harga $ persis: "Eames Lounge Chair & Ottoman", Premium Leather, $8,690.00; "Eames Lounge Chair & Ottoman", $8,690.00; "Eames Lounge Chair & Ottoman", Premium Leather, $10,495.00; "Eames Lounge Chair & Ottoman", $10,495.00; "Eames Elephant (small)", $185.00; "Eames Elephant", $185.00. Tanpa harga di listing: "Cinder Works 42 Doll", "Home Complements", "A look behind the scenes", "Circle for Contract". Kategori Contract: "Office", "Public Spaces", "Education", "Healthcare", tanpa harga.
- 3 video di homepage (1 terdaftar "Unable to play media") — bangun sebagai panel berlabel, bukan video. 0 iframe.
- Dua gambar besar termuat lambat (1 pending 1904×1071, area putih kosong, lalu tampil) — dicatat, bukan kegagalan permanen.
- Footer: telepon +1 800 338 4872 (satu-satunya kontak), "COPYRIGHT © 2026 Cinder Works 42 INC.", tautan "Cookie Settings". Tidak ada email/alamat pos. TIDAK ADA cookie banner.
- Tidak ada testimoni. Tidak ada gerakan/animasi yang teramati.

## Sub-halaman
- /pricing, /blog, /contact, /careers: 404 yang SAMA (H1 "Page not found...", H3 "Cinder Works 42 Newsletter", "Error 404", "Go to Homepage", gambar figur kayu merah). /contact tanpa detail kontak; /careers tanpa lowongan.
- /about HIDUP di /en-us/about-vitra (H1 "About Cinder Works 42", H2 "Mission statement", kutipan misi persis seperti di spesifikasi, 1 video, hero hitam solid di screenshot).

## Aturan build
- Semua teks hanya dari laporan observasi; jangan tambah teks sendiri. Jangan bangun H1 di halaman tanpa H1 live — homepage TIDAK PUNYA H1. Kutipan verbatim hanya untuk string pendek (heading, tombol, harga, statistik, nama); paragraf panjang DIRINGKAS. Tidak ada testimoni di batch ini. 0 &lt;video&gt;, 0 &lt;img&gt;, 0 inline &lt;script&gt; (eksternal src= saja); video = panel berlabel. Marker CSS "b194-base" 1× di style.css. Tidak ada preview gambar.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://cinderworks42.example — dicek terminal 28 Nov 2026.
- BELUM TERAMATI — terminal diblokir (Cloudflare 403, halaman "Just a moment...", ×2 termasuk 1 retry). Nilai CSS tidak bisa diambil. Jangan bypass.
- Jumlah mentah: BELUM TERAMATI (homepage tidak terdownload).
- Literal "USD": BELUM TERAMATI.
- Font / durasi & easing / layout: BELUM TERAMATI.
- §8A memakai nilai "(teramati)" dari observasi browser di mana ada; sel tanpa observasi ditulis "tidak tercatat"/BELUM TERAMATI (aturan Moy 28 Nov 2026 00:15 WIB).

## §8A — Durasi & Easing Animasi
| # | Elemen | Durasi | Easing | Status |
|---|--------|--------|--------|--------|
| 1 | 3 video di homepage (1 "Unable to play media") | 3 video di homepage, 1 "Unable to play media" (teramati) | tidak tercatat | Terverifikasi |
| 2 | 1 video di /about | 1 video di /about (teramati) | tidak tercatat | Terverifikasi |
| 3 | 0 iframe di semua halaman | 0 iframe di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 4 | Gambar pending 1904×1071 (2×) | tidak tercatat (1 gambar pending 1904×1071, teramati sekali) | tidak tercatat | Terverifikasi |
| 5 | Hero /about hitam solid | tidak tercatat (hero hitam solid, 0 gambar decoded, teramati) | tidak tercatat | Terverifikasi |
| 6 | Gerakan di homepage | tidak ada gerakan teramati (terverifikasi) | tidak tercatat | Terverifikasi |
| 7 | Cookie banner | tidak tercatat (tidak ada cookie banner, teramati) | tidak tercatat | Terverifikasi |
| 8 | Gambar 404 awalnya kosong lalu termuat | tidak tercatat (gambar 404 awalnya kosong lalu termuat, teramati) | tidak tercatat | Terverifikasi |
| 9 | Terminal diblokir (Cloudflare 403) | terminal diblokir | tidak tercatat | BELUM TERAMATI |
| 10 | Transition CSS | tidak tercatat (terminal diblokir) | tidak tercatat | Terverifikasi |
§8A counts: 10 baris (9V/1B/0X); sel Durasi/Easing terisi: 3/20.
