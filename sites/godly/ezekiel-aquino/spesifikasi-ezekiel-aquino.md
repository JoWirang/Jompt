# SPESIFIKASI REPLIKA — Baseline Studio Nine

- URL: https://baselinestudionine.example (tidak ada redirect yang teramati)
- JENIS SITUS: Studio for Programmatic Design — satu layar generatif + lima sub-page 404
- Tanggal observasi: 27 Nov 2026 (18:28–18:29 +03)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Baseline Studio Nine
- URL: https://baselinestudionine.example (tidak ada redirect)
- Judul tab homepage: "Baseline Studio Nine"
- Bahasa: Inggris.
- Jenis: satu layar generatif (musik) + lima sub-page 404 dengan presentasi yang sama.

## §2. PETA SITUS

- / (homepage) — LOADED, satu layar: H1 "Baseline Studio Nine" / H2 "Studio for Programmatic Design" / "presents" / "a generative impromptu" / "Undulations in C" / "Op.1 No.1" / grafik partitur / "Play" / "Information" / "©2026".
- /pricing — 404 (presentasi 404: H1 "Baseline Studio Nine", H2 "Studio for Programmatic Design", "presents" / "a 404 page", link "→ Homepage" / "→ Old site (2019)" / "→ Instagram"). BUKAN halaman pricing.
- /about — 404, presentasi IDENTIK dengan /pricing.
- /blog — 404, presentasi IDENTIK dengan /pricing.
- /contact — 404, presentasi IDENTIK dengan /pricing.
- /careers — 404, presentasi IDENTIK dengan /pricing.

## §3. PALET WARNA

- Homepage: latar abu-abu muda (#E8E8E8 perkiraan), teks hitam, grafik partitur hitam di atas abu-abu muda.
- Halaman 404: latar hitam (#000000), teks putih.
- Tidak ada warna aksen lain yang legibly visible.

## §4. HEADER

- Homepage: tidak ada menu navigasi konvensional. Kiri atas: blok teks "Baseline Studio Nine" (juga link) / "Studio for Programmatic Design" / "presents" (italic script) / "a generative impromptu" / "Undulations in C" (italic script) / "Op.1 No.1".
- Bawah kiri: tombol "Play". Bawah kanan: "Information". Bawah tengah: "©2026".
- Halaman 404: blok heading yang sama di kiri atas + tiga link di kiri ("→ Homepage", "→ Old site (2019)", "→ Instagram") + "Information" kanan bawah + "©2026" tengah bawah.

## §5. URUTAN SECTION HOMEPAGE

1. Hero / generative piece — satu-satunya section: blok teks kiri atas + grafik partitur di tengah + kontrol "Play" / "Information" / "©2026".
2. Tidak ada section lain. Scroll tidak memunculkan konten tambahan.

## §6. HARGA & STATISTIK

- TIDAK ADA harga di situs ini: tidak ada harga, mata uang, atau statistik yang legibly visible di homepage maupun sub-page.

## §7. DETAIL HOMEPAGE

- H1: "Baseline Studio Nine" (kiri atas, struktural).
- H2: "Studio for Programmatic Design" (tepat di bawah H1).
- Copy hero di bawah H2: "presents" (italic script), "a generative impromptu", "Undulations in C" (italic script), "Op.1 No.1".
- Tengah halaman: grafik partitur musikal besar hitam di atas abu-abu muda, berbentuk zigzag / octagonal loop, dengan staves, notes, dan musical markings. Notasi individual tidak ditranskrip note per note → dibangun sebagai panel grafik styled dengan label, tanpa transkripsi notasi.
- Kontrol: tombol "Play" di kiri bawah (tidak diklik — perilaku, perubahan label, suara, dan playback tidak terverifikasi); "Information" di kanan bawah (tidak diklik — tujuan dan panel/halaman yang dibukanya tidak terverifikasi); "©2026" di tengah bawah.
- Tidak ada announcement bar, menu navigasi, search box, sign-in, cart, loader, cookie dialog, atau pop-up.
- Scroll dua langkah ~0,7 layar tidak mengubah apa pun; reload tidak mengubah teks, layout, atau posisi kontrol (perubahan detail generatif notasi tidak dapat dikonfirmasi/disangkal — lihat §8A baris 7).

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Scroll tidak mengubah tampilan homepage | Scroll | Dua langkah scroll ~0,7 layar tidak mengubah posisi teks, grafik partitur, "Play", "©2026", atau "Information"; tidak ada section tambahan yang muncul | 0 transition/animation di CSS; gerakan digerakkan JS (canvas generatif) | Terverifikasi |
| 2 | Reload tidak mengubah teks, layout, atau posisi kontrol | Load | Setelah reload, teks, judul tab, URL, layout, posisi "Play"/"Information"/"©2026", dan bentuk grafik partitur tampak tidak berubah | 0 transition/animation di CSS; perubahan digerakkan JS | Terverifikasi |
| 3 | Grafik partitur tampak ter-render penuh di screenshot | Load | Grafik partitur hitam di atas abu-abu muda tampak ter-render penuh; 0 gambar HTML decoded/pending/unavailable dilaporkan browser | Grafik partitur adalah <canvas> position:fixed (di-render JS); 0 animasi di CSS | Terverifikasi |
| 4 | Tombol "Play" | Klik | Tombol "Play" tidak diklik — apakah memutar audio, mengubah label, atau memutar grafik tidak terverifikasi | Tombol Play <button> tanpa aturan transition di CSS | BELUM terverifikasi |
| 5 | Link "Information" | Klik | "Information" tidak diklik — tujuan dan panel/halaman yang dibukanya tidak terverifikasi | Link /information tanpa aturan transition di CSS | BELUM terverifikasi |
| 6 | Link "Baseline Studio Nine" (header) dan link 404 ("→ Homepage" / "→ Old site (2019)" / "→ Instagram") | Klik | Tidak satu pun link diklik — tujuannya tidak terverifikasi | Link header/404 tanpa aturan transition di CSS | BELUM terverifikasi |
| 7 | Perubahan detail generatif partitur antar reload | Load | Notasi individual tidak ditranskrip atau dibandingkan note per note, jadi perubahan detail generatif tidak dapat dikonfirmasi atau disangkal | Notasi generatif digerakkan JS; 0 animasi di CSS | BELUM terverifikasi |
| 8 | Panel informasi tersembunyi di balik "Information" | Klik | Apakah ada panel/menu/konten tersembunyi di balik kontrol tidak terverifikasi | Link Information mengarah ke /information (bukan panel); 0 <dialog> di HTML mentah | BELUM terverifikasi |
| 9 | Loader / spinner | Load | Tidak ada loader, cookie dialog, consent, atau pop-up yang terlihat | 'loader' hanya string 'scriptLoader' di data Next.js; 0 elemen loader di HTML mentah | TIDAK ada |
| 10 | Menu navigasi konvensional | Load | Tidak ada menu navigasi, search box, sign-in, atau cart yang legibly visible | 0 <nav> di HTML mentah; 0 elemen menu/search/sign-in/cart | TIDAK ada |
| 11 | Section tambahan di bawah hero | Scroll | Tidak ada section kedua/ketiga — homepage hanya satu layar | 0 <section> di HTML mentah; homepage hanya 1 layar | TIDAK ada |
| 12 | Video di homepage | Load | Tidak ada video yang terverifikasi di homepage | 0 <video> di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 5 gerakan. Tidak ada: 4 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §8. KOMPONEN & INTERAKSI

- Tombol "Play": statis, tidak diklik.
- "Information": statis, tidak diklik.
- Link "Baseline Studio Nine" (header) dan link 404 ("→ Homepage", "→ Old site (2019)", "→ Instagram"): statis, tujuan tidak terverifikasi.
- Tidak ada form, menu, atau kontrol lain.

## §9. SUBPAGE

- Kelima sub-page (/pricing, /about, /blog, /contact, /careers) menampilkan presentasi 404 yang SAMA: latar hitam, teks putih, blok heading kiri atas yang sama (H1 "Baseline Studio Nine", H2 "Studio for Programmatic Design", "presents" / "a 404 page"), tiga link di kiri ("→ Homepage", "→ Old site (2019)", "→ Instagram"), "Information" kanan bawah, "©2026" tengah bawah. Tidak ada konten pricing/about/blog/contact/careers yang legibly visible.

## §10. FOOTER

- Tidak ada footer terpisah. Baris "©2026" di tengah bawah homepage dan halaman 404 adalah satu-satunya teks footer.

## §11. ALUR (FLOW)

- Homepage: load → scroll dua langkah (tidak ada perubahan) → tunggu 5 detik → reload → tidak ada perubahan legible.
- Sub-page: navigasi langsung via URL → presentasi 404 yang sama di kelima path.

## §12. YANG BELUM PASTI

- Deskripsi gambar yang terpotong ("This composition is entitled ‘Undulations in C, Op.1 No.1’. This never-ending generative piece is no…") hanya page text, tidak legibly visible di layar → TIDAK dibangun sebagai copy.
- Wording link lengkap "About the studio Information" hanya page text; di layar hanya "Information" yang legibly visible → TIDAK dibangun.
- Apa yang dilakukan tombol "Play" (apakah memutar audio, mengubah label) tidak terverifikasi.
- Tujuan link "Information", "→ Homepage", "→ Old site (2019)", "→ Instagram" tidak terverifikasi.
- Apakah ada panel informasi/menu/konten tersembunyi di balik kontrol tidak terverifikasi.
- Cara render grafik partitur (canvas, SVG, atau lainnya) dan loading state internalnya tidak terverifikasi; notasi individual tidak ditranskrip.
- Durasi load, animasi generatif, dan perubahan skor dari waktu ke waktu tidak diukur.
- Konten di bawah top view halaman 404 (jika ada) tidak diobservasi (hanya top view).
- H1 counts: 1/1/1/1/1/1. §8A: 3V / 5B / 4X.
