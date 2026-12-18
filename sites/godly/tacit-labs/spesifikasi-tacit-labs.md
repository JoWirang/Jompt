# SPESIFIKASI REPLIKA — ClearLedger Plus

- URL: https://clearledgerplus.example
- JENIS SITUS: Lab riset terapan — AI dan life sciences; homepage satu layar
- Tanggal observasi: 27 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: ClearLedger Plus
- URL: https://clearledgerplus.example (tidak ada redirect)
- Judul tab homepage: "ClearLedger Plus"
- Bahasa: Inggris.
- Jenis: situs lab riset satu layar, tanpa footer di homepage.

## §2. PETA SITUS

- /pricing → 404 platform (bukan halaman pricing ClearLedger Plus). Judul tab "404: NOT_FOUND". H1 "This page doesn’t exist". Copy "It may have been moved, removed, or never existed." / "404 NOT_FOUND" / "iad1::s992p-1795789414607-d0aa56441fea". Tombol "VIEW DOCUMENTATION" dan "COPY DEBUG PROMPT".
- /about → 404 platform, template identik. Judul tab "404: NOT_FOUND". H1 "This page doesn’t exist". Debug string "iad1::7m4wd-1795789416624-459cbc89f7c6". Tombol "VIEW DOCUMENTATION" dan "COPY DEBUG PROMPT".
- /blog → termuat. Judul tab "ClearLedger Plus". TIDAK ADA H1 — label atas "Blog" (serif italic kecil) dan judul postingan adalah H2 "Introducing ClearLedger Plus" / "June 09, 2026". Footer "CONTACT" / "hello@clearledgerplus.example" / "San Francisco, CA"; "SOCIALS" / "LinkedIn" / "X.COM"; "JOBS" / "hello@clearledgerplus.example". Gambar Headshot pending / tidak legible → panel kosong + anotasi.
- /contact → 404 platform, template identik. Judul tab "404: NOT_FOUND". H1 "This page doesn’t exist". Debug string "iad1::9fkkz-1795789421690-1a9ddb9e8d3b". Tombol "VIEW DOCUMENTATION" dan "COPY DEBUG PROMPT". Tidak ada form kontak di URL ini.
- /careers → 404 platform, template identik. Judul tab "404: NOT_FOUND". H1 "This page doesn’t exist". Debug string "iad1::9dx8q-1795789423704-7392334e7333". Tombol "VIEW DOCUMENTATION" dan "COPY DEBUG PROMPT".

## §3. PALET WARNA

- Latar pale off-white; teks gelap; pola dekoratif karakter abu-abu sangat pucat di sisi kanan.
- Mark logo spiral hitam.
- Hex adalah perkiraan visual.

## §4. HEADER

- Kiri atas: mark logo spiral / lingkaran konsentris hitam (alt gambar di page text: "ClearLedger Plus" — page-text-only, lihat §12).
- Nav, kiri ke kanan: "TEAM", "BLOG", "CAREERS" — huruf kecil uppercase sans-serif, spasi lebar di bagian atas.
- Tidak ada tombol header, kotak pencarian, atau teks header lain yang legible.

## §5. URUTAN SECTION HOMEPAGE

1. Header (di atas).
2. Hero — H1 "ClearLedger Plus" di kiri bawah + tiga paragraf + baris tautan "Read more ↗ and/or join us ↗", di atas latar pale off-white; sisi kanan diisi pola dekoratif karakter pucat membentuk pita diagonal lebar.
3. Tidak ada section lain — scroll ~0,7 layar tiga kali tidak memunculkan kartu, statistik, testimoni, form, pricing, logo, atau footer. TIDAK ADA footer di homepage.

## §6. DETAIL HOMEPAGE

- H1 persis: "ClearLedger Plus".
- Paragraf hero, lengkap dan verbatim:
  - "ClearLedger Plus is an applied research lab at the intersection of AI and the life sciences."
  - "The shape of company that will bring the next generation of drugs to market will be model-centric, massively parallelized, and increasingly autonomous. ClearLedger Plus is working across the ecosystem to design the blueprint for this kind of company."
  - "We are a team of researchers, engineers, scientists, and operators who have trained frontier language models, designed and scaled experimental platforms, and brought drugs to the clinic."
- Baris tautan hero: "Read more ↗ and/or join us ↗" — "Read more" dan "join us" adalah tautan bergaris bawah dengan panah north-east; keduanya tidak diklik.
- Pola dekoratif: karakter kecil termasuk "#", "%", "=", ":", "+", "N" membentuk pita diagonal lebar di sisi kanan, warna abu-abu sangat pucat. Susunan pola tampak sedikit berbeda setelah reload, tetapi gerak kontinu TIDAK terverifikasi dari screenshot — dibangun sebagai panel karakter dekoratif statis + anotasi.
- Tidak ada gambar, ilustrasi, atau foto lain yang legible di homepage.

## §7. HARGA & STATISTIK

- Tidak ada harga di situs ini.
- Tidak ada statistik angka di homepage maupun sub-page.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Pola karakter latar belakang tampak tersusun sedikit berbeda setelah reload | Load | Pola dekoratif karakter pucat di sisi kanan tampak dalam susunan yang agak berbeda setelah reload dibanding load pertama; tidak ada gerak kontinu, durasi, atau keyframe yang teramati atau terukur dari screenshot | pola karakter adalah canvas ASCII digerakkan JS (data-ascii-image 150×148, rotate 20deg, opacity 30%); 0 aturan animation di CSS | Terverifikasi |
| 2 | Scroll tidak memunculkan konten baru (homepage satu layar) | Scroll | Tiga kali scroll ~0,7 layar tidak memunculkan section, kartu, statistik, testimoni, form, atau footer apa pun; teks hero dan header tidak tampak bergerak | 0 animation-timeline/scroll-timeline di CSS; nav position:fixed top-0 (terverifikasi di CSS) | Terverifikasi |
| 3 | Gambar logo dilaporkan pending setelah reload walau mark masih terlihat | Load | Segera setelah reload browser melaporkan 0 decoded dan 1 pending — gambar logo 28 × 28 di (15, 15) — walau mark spiral masih terlihat di screenshot reload | logo adalah <img> /favicon.svg 28×28 (data-logo); klik logo memicu logo-spin 0,6 detik ease-in-out (terverifikasi di CSS + JS inline) | Terverifikasi |
| 4 | Reload mengembalikan posisi scroll ke atas, konten tidak berubah | Load | Setelah reload, posisi scroll kembali / tetap di atas; header, H1, tiga paragraf, dan baris tautan yang sama tampil tanpa penambahan, penghapusan, atau perubahan kata | posisi scroll setelah reload digerakkan browser (scroll restoration); tanpa nilai durasi di CSS | Terverifikasi |
| 5 | Gambar Headshot /blog pending / tidak legible | Load | Browser melaporkan 1 decoded dan 1 pending — gambar 461 × 330 di (491, 252), gambar "Headshot" postingan; area di atas "Introducing ClearLedger Plus" tampak kosong/pucat | Tidak ditiming | Terverifikasi |
| 6 | Tautan hero "Read more" dan "join us" | Klik | Kedua tautan hero tidak diklik — tujuannya tidak terverifikasi | garis bawah tautan: transition transform 0,3 detik (hover scaleX 0→1, terverifikasi di CSS) | BELUM terverifikasi |
| 7 | Nav "TEAM", "BLOG", "CAREERS" | Klik | Tautan nav header tidak diklik — tujuannya tidak terverifikasi | garis bawah tautan: transition transform 0,3 detik (hover scaleX 0→1, terverifikasi di CSS) | BELUM terverifikasi |
| 8 | Tombol 404 "VIEW DOCUMENTATION" dan "COPY DEBUG PROMPT" | Klik | Kedua tombol di keempat halaman 404 tidak diklik — perilakunya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Tautan postingan /blog "Introducing ClearLedger Plus" | Klik | Tautan postingan tidak diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Tautan footer /blog (email, LinkedIn, X.COM, jobs) | Klik | Tautan footer /blog tidak diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 11 | Loader / spinner | Load | Tidak ada loader, spinner, atau layar loader yang terlihat di titik mana pun | 0 'loader' di HTML mentah | TIDAK ada |
| 12 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog atau pop-up yang terlihat | 0 'cookie' di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 5 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §8. KOMPONEN & INTERAKSI

- Header dan teks hero tidak tampak bergerak saat scroll.
- Pola latar tampak tersusun sedikit berbeda setelah reload — gerak kontinu tidak terverifikasi.
- Gambar logo dilaporkan pending sesaat setelah reload (28 × 28) walau mark masih terlihat.
- TIDAK ada loader, cookie dialog, atau pop-up.
- Semua tautan dan tombol tidak diklik.

## §9. ALUR

- Tidak ada alur yang terverifikasi (semua tautan dan tombol tidak diklik).

## §10. RESPONSIF

- Hanya desktop yang diobservasi. Tablet/mobile BELUM terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada footer di homepage.
- Tidak ada loader, cookie dialog, atau pop-up.
- Tidak ada H1 di /blog (judul postingan adalah H2).
- Tidak ada konten pricing / about / contact / careers — keempat URL tersebut adalah halaman 404 platform, bukan halaman bermerek ClearLedger Plus.
- Tidak ada form kontak di /contact (detail kontak hanya terlihat di footer /blog).

## §12. YANG BELUM PASTI

- Alt gambar logo "ClearLedger Plus" dan alt gambar postingan /blog "Headshot" hanya page-text-only (ada di page text, tidak legible di screenshot) — dicatat sebagai metadata, bukan copy terverifikasi.
- Debug string di tiap halaman 404 platform ("iad1::…") adalah string debug per-request; nilainya berbeda per halaman dan per permintaan — replika membangun nilai persis yang teramati per halaman + anotasi bahwa nilainya per-request.
- Gerak pola karakter latar TIDAK terverifikasi sebagai animasi (hanya perbedaan susunan antar screenshot).
- Konten di bawah bagian atas kelima sub-page tidak di-scroll atau diobservasi (instruksi top-only); /blog tampak halaman pendek yang footernya sudah terlihat, keempat halaman 404 hanya menampilkan pesan error di tengah.
