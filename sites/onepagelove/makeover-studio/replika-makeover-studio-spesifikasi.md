# Spesifikasi Replika 1:1 — Kern & Measure Plus — https://kernmeasureplus.example

Gabungan No. 910 (DPS batch 142, OnePageLove). Diobservasi live 29 Nov 2026 ~15:14 Makkah, browser cloud Environment 1, desktop, homepage dimuat 2× (load pertama dan reload), scroll atas-bawah-kembali, hover 2×, halaman kedua X (403, tidak termuat). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie banner, pop-up, atau chat widget terlihat.

## 1. Identitas

- Nama situs: Kern & Measure Plus
- URL: https://kernmeasureplus.example
- Jenis: halaman placeholder "coming soon" satu viewport (bukan situs studio lengkap).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner terlihat.

## 2. Struktur

- Satu kolom sempit terpusat, logo, heading, dua paragraf, satu tombol, dua footnote; tidak ada navigasi, tidak ada section, tidak ada footer selain catatan kaki.
- Seluruh halaman muat dalam satu viewport desktop; scroll tidak mengubah apa pun.
- Halaman kedua = X (tidak termuat, HTTP 403) — hanya didokumentasikan, TIDAK dibangun.
- Urutan halaman: mark logo — heading — paragraf 1 — paragraf 2 — tombol "Reach out on X" — footnote ¹ — footnote ².

## 3. Warna

- Latar putih/abu-abu sangat pucat, heading dan tombol hitam, teks isi abu-abu gelap, footnote abu-abu pucat.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Heading tebal sans-serif, teks isi sans-serif reguler, footnote kecil abu-abu pucat.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu kolom sempit terpusat dalam satu viewport; logo di tengah atas; tombol pill hitam di tengah.

## 6. Komponen

- Mark tiga daun/semanggi hitam kecil di tengah atas (tautan "Kern & Measure Plus").
- Heading: "A new version of / Kern & Measure Plus is on its way¹"
- Paragraf 1: "We're preparing to release the next version of Kern & Measure Plus: a new site, a clearer way to work together, and a few things we've been building quietly in the background."
- Paragraf 2: "Until then, the studio is open. If you're working on an interface, a brand, or a product and want experienced, hands-on design help, we'd love to hear what you're building²."
- Tombol pill hitam: "Reach out on X" dengan mark X.
- Footnote abu-abu pucat kecil: "¹ Yes, Kern & Measure Plus is getting a Kern & Measure Plus." / "² DMs are open at x.example/kernmeasure."

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- "A new version of / Kern & Measure Plus is on its way¹"
- "We're preparing to release the next version of Kern & Measure Plus: a new site, a clearer way to work together, and a few things we've been building quietly in the background."
- "Until then, the studio is open. If you're working on an interface, a brand, or a product and want experienced, hands-on design help, we'd love to hear what you're building²."
- "Reach out on X"
- "¹ Yes, Kern & Measure Plus is getting a Kern & Measure Plus."
- "² DMs are open at x.example/kernmeasure."

## 8. Animasi

- Tidak ada loader; halaman langsung tampil.
- Hover "Reach out on X", logo, dan tautan footnote: tidak ada perubahan yang jelas; tautan footnote bergaris bawah saat hover.
- Satu viewport, tidak bisa scroll.
- Tidak ada video, slideshow, jam, mouse-follow, atau sticky yang terlihat.

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load | Halaman / loader | Tidak ada loader terlihat | BELUM | tidak tercatat | Tanpa loader |
| 2 | Hover | "Reach out on X", logo, dan tautan footnote | Tidak ada perubahan yang jelas; tautan footnote bergaris bawah saat hover | BELUM | tidak tercatat | Tanpa perubahan jelas |
| 3 | Scroll | Halaman | Tidak ada konten yang bisa di-scroll; halaman muat satu viewport | BELUM | tidak tercatat | Satu viewport |
| 4 | Tidak teramati | Video / slideshow / jam / mouse-follow / sticky | Tidak ada yang terlihat | BELUM | tidak tercatat | Tidak ada yang teramati |

Terverifikasi: 0 animasi. BELUM: 4 animasi.

## 9. Halaman kedua

- X — https://kernmeasureplus.example (terbuka di tab baru saat "Reach out on X" diklik).
- Halaman tidak termuat di browser ini: "Access to x.com was denied / You don't have authorization to view this page. / HTTP ERROR 403" dengan tombol "Reload". Itu satu-satunya halaman kedua yang ditawarkan homepage; tautan footnote menunjuk ke akun X yang sama.
- Halaman kedua ini TIDAK termuat — hanya didokumentasikan, TIDAK dibangun di build.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Situs ini adalah pemberitahuan "coming soon" satu layar, bukan homepage studio lengkap — build menampilkan persis itu.
- Tautan footnote x.example/kernmeasure adalah copy homepage — dipertahankan sebagai tautan di build + §11 ini.
- Hover tombol/logo (§8A baris 2, BELUM): nilai kandidat ada di kode (tombol `transition:opacity .2s`, hover opacity .86; logo `transition:transform .24s`, hover scale 1.08) — DITOLAK sebagai fill karena perubahannya tidak tertangkap di screenshot (terlalu halus); build menampilkan tombol dan logo tanpa perubahan hover yang terlihat, dan tautan footnote bergaris bawah saat hover seperti yang teramati; §8A tetap "tidak tercatat".
- Tidak ada cookie banner, pop-up, atau chat widget yang terlihat di situs ini.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Yang TIDAK direplika / tidak teramati

- Halaman kedua X (HTTP 403, tidak termuat) — hanya didokumentasikan (§9), TIDAK dibangun.
- Tidak ada banner cookie/privacy di situs ini.
