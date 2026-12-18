# Laporan Beda — Iris Lindholm One

- **URL:** https://irislindholmone.example (dialihkan ke https://irislindholmone.example)
- **JENIS SITUS:** Company profile / Portofolio — studio/agensi kreatif (homepage + halaman About)
- **Tanggal observasi:** Kamis 26 Nov 2026
- **Tanggal build:** Kamis 26 Nov 2026

## Perbedaan yang diketahui

1. **Video hero diganti panel placeholder deskriptif berlabel.** Video full-screen di situs asli (hitam dulu, lalu pria minum dari botol saat matahari terbenam di tepi air) tidak bisa dipakai ulang; di build, hero adalah panel hitam dengan label "[Video — man drinking from a bottle at sunset by the water]". Kata "CREATE" tetap fade/scale in saat scroll.
2. **Tiga video disciplines diganti panel placeholder deskriptif berlabel.** Setiap kolom disciplines di build adalah panel abu-abu gelap dengan label "[Video]" + deskripsi rekaman; label berganti dari rekaman pertama ke rekaman kedua saat kolom di-scroll ke tampilan (sesuai observasi: video berganti rekaman saat scroll).
3. **Marquee footer memakai 4 instance.** Di data halaman, teks marquee "NEW BUSINESS INQUIRIES: hello@irislindholmone.example" berulang karena duplikasi loop; di layar, satu instance terlihat pada satu waktu. Di build, marquee memakai 4 instance yang sama dalam loop animasi CSS — bukan puluhan duplikasi.
4. **Doodle hewan line-art diganti label teks.** Doodle hewan line-art putih kecil di kanan bawah footer diganti label "[line-art animal doodle]" — gambar aslinya tidak bisa dipakai ulang.
5. **Seksi Recent Work TIDAK ada di build.** MARTY SUPREME, HINT, FIGS ada di data halaman tapi scrolling tidak mencapai mereka secara visual (disciplines pinned/sticky sangat tinggi); sesuai aturan, hanya dicatat di spek §12, tidak dirender.
6. **Paragraf SEO "CAPABILITIES" tidak dilengkapi.** Paragraf SEO BRANDING hanya dirender sampai awal yang dikutip di laporan ("…solve existential business challenges…"); paragraf SEO ADVERTISING dan RETAIL TIDAK dirender (BELUM TERAMATI, tidak dikutip di laporan).
7. **Sparkle empat titik diganti karakter "✦".** Sparkle kecil sebelum seksi saat ini (sebelum WORK di homepage, sebelum ABOUT di halaman About) direproduksi dengan karakter bintang empat titik "✦" dan berpindah saat ganti view.
8. **Panah "Go to next section" diganti karakter "↓".** Panah bawah tipis di hero direproduksi sebagai karakter "↓" + teks "Go to next section", data-dead (efek kliknya BELUM TERAMATI).
9. **Video dan foto asli tidak dipakai ulang.** Semua video/foto asli diganti placeholder deskriptif berlabel; tidak ada aset eksternal di build.

## Verifikasi

- §8A spek ↔ prompt: identik byte-per-byte, 17 baris (4 Terverifikasi / 13 BELUM TERAMATI); durasi terukur dari inspeksi terminal: baris 10 (panah "Go to next section" 3 detik ease-in-out infinite); durasi lain masih "tidak tercatat".
- `node --check` JS inline: lolos.
- Nol kode hex, nol rgba/rgb, nol nama font di semua 4 file (hanya font generik sans-serif / serif).
- Verbatim spot-check: spek 64/64, build 58/58.

## Yang belum terverifikasi

- Seksi Recent Work di layar (MARTY SUPREME, HINT, FIGS — hanya data halaman).
- Sisa paragraf SEO BRANDING setelah "…solve existential business challenges…".
- Paragraf SEO ADVERTISING dan RETAIL (tidak dikutip di laporan).
- Kutipan bio "PEOPLE" yang terpotong dengan "…" (ditulis sampai titik terpotong).
- Halaman WORK, INDEX, NEWS, CONTACT (tidak dibuka).
- Efek klik panah "Go to next section", tombol "View All Work", kartu Recent Work, "Find Us", email/telepon/sosial, pill About, nama klien, dan nama PEOPLE.
- Perilaku responsif tablet/mobile.
