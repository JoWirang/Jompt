# SPESIFIKASI REPLIKA — Bramble Labs 11

- URL: https://bramblelabs11.example (tidak ada redirect di homepage; semua sub-page redirect ke homepage)
- JENIS SITUS: Personal site satu halaman — homepage teks polos + semua sub-page redirect ke homepage
- Tanggal observasi: 28 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Bramble Labs 11
- URL: https://bramblelabs11.example
- Judul tab homepage: "Bramble Labs 11" — judul yang sama di setiap halaman yang dikunjungi, termasuk setelah reload dan di setiap sub-page.
- Meta description (HTML mentah): "Bramble Labs 11 is a design engineer building brands, systems, and products."
- Bahasa: Inggris.
- Jenis: satu halaman pendek teks polos, muat satu viewport (1919 × 998 px); tidak ada nav konvensional, tidak ada gambar (0 gambar HTML di-decode di homepage), tidak ada harga.

## §2. PETA SITUS

- / (homepage) — LOADED: Intro (H1 "Bramble Labs 11" + H2 "Design Engineer") / About / Latest / Connect / Footer.
- /pricing — REDIRECT ke https://bramblelabs11.example (homepage). Tidak ada 404, tidak ada konten pricing sendiri.
- /about — REDIRECT ke https://bramblelabs11.example (homepage). Tidak ada konten about sendiri.
- /blog — REDIRECT ke https://bramblelabs11.example (homepage). Tidak ada daftar blog / post.
- /contact — REDIRECT ke https://bramblelabs11.example (homepage). Tidak ada form kontak / alamat email sendiri.
- /careers — REDIRECT ke https://bramblelabs11.example (homepage). Tidak ada konten jobs/careers sendiri.

## §3. PALET WARNA

- Latar: abu sangat terang / off-white (#fafafa).
- Teks: hitam (#0a0a0a / #171717) dan abu (#525252, #a1a1a1).
- Aksen di CSS mentah: #ffd7a8 dan #b9f8cf.
- H1 teks hitam polos di latar sangat terang.

## §4. HEADER

- Tidak ada bar navigasi atas konvensional dan tidak ada menu. Di atas kolom sempit di tengah adalah H1 "Bramble Labs 11" (link, accessible name "Navigate home"), dengan "Design Engineer" tepat di bawahnya.
- Satu-satunya elemen navigasi di halaman ada di area footer: link "X" dan "Github" dan tombol "Email". Tidak ada link ke Pricing, About, Blog, Contact atau Careers di mana pun di homepage.
- Sticky? Tidak dapat diverifikasi: seluruh halaman muat satu viewport, jadi tidak ada scrolling yang bisa menguji stickiness. Header tidak bergerak selama percobaan scroll, karena halaman itu sendiri tidak bergerak.
- Tidak ada announcement bar, banner, atau strip di atas homepage, setelah reload, atau di sub-page.

## §5. URUTAN SECTION HOMEPAGE

Halaman ini satu halaman pendek teks polos. Urutannya:
1. Intro — H1 "Bramble Labs 11"; H2 "Design Engineer".
2. "About" (H2) — copy, lengkap: "I'm a design engineer at Vercel, where I help make building for the web more enjoyable. Previously, I worked at Outerbase, Makelog, and DigitalOcean." Link di paragraf ini: "Vercel", "Outerbase", "DigitalOcean". "Makelog" adalah teks polos, bukan link.
3. "Latest" (H2) — copy: "On the side, I'm building [tombol 8 karakter yang tidak terbaca] and constantly redesigning my workspace." Kata dalam kurung adalah tombol yang labelnya tidak bisa dibaca (lihat §8A baris 1 dan §12). Link di paragraf ini: "workspace".
4. "Connect" (H2) — copy, lengkap: "You can find me on X, feel free to send a dm." Link di paragraf ini: "X".
- Stats: tidak ada — tidak ada angka, counter, metrik, atau statistik di mana pun.
- Tidak ada section, heading, gambar, atau kartu lain. Browser melaporkan 0 gambar HTML di-decode di homepage, dan tidak ada gambar, ilustrasi, atau foto yang terlihat di screenshot mana pun.
- Footer: kiri "© 2026" (tahun 2026, tanpa nama setelahnya); kanan "X", "Github", "Email" — X dan Github adalah link; Email adalah tombol. Tidak ada alamat, link sitemap, field newsletter, link legal, atau teks footer lain. Footer sudah terlihat di viewport pertama, di bawah halaman.

## §6. HARGA & STATISTIK

- Tidak ada. Tidak ada harga, mata uang, paket, "free", atau section pricing di mana pun di homepage.
- Tidak ada stats.

## §7. DETAIL HOMEPAGE

- Hero: H1 "Bramble Labs 11" (teks hitam polos, kiri atas kolom tengah); H2 "Design Engineer". Tidak ada paragraf hero, tagline, atau kalimat pengantar selain itu. Tidak ada tombol hero, gambar hero, atau video hero.
- About: copy lengkap seperti §5 butir 2, dengan link "Vercel", "Outerbase", "DigitalOcean" (tidak diklik).
- Latest: tombol 8 karakter yang labelnya TIDAK TERBACA — dibangun sebagai tombol berisi pola blok glyph seperti yang tertangkap di observasi ("▓░▓▒░░▓░" — salah satu pola yang terlihat; pola berubah di setiap view) + anotasi bahwa kata itu tidak dapat dibaca dan TIDAK dikarang. Link "workspace" (tidak diklik).
- Connect: copy lengkap seperti §5 butir 4, dengan link "X" (tidak diklik).
- Footer: seperti §5.
- Tidak ada loader/spinner, cookie dialog, atau pop-up di homepage, setelah reload, atau di sub-page.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Scrambled / dithered button text ("Latest") | Load | Label tombol 8 karakter di section "Latest" tampil sebagai blok halftone/dither kecil abu-abu/hitam; polanya berubah di setiap view baru selama ~2 menit dan tidak pernah menjadi kata yang terbaca | tidak ada keyframe scramble di CSS; pola blok ada di HTML mentah (span font-mono); gerakan digerakkan JS | Terverifikasi |
| 2 | Delayed redirect sub-page | Load | Alamat berubah dari URL sub-page (mis. /pricing, /blog, /careers) ke https://bramblelabs11.example setelah delay singkat; konten berubah dari blank shell, atau dari konten homepage di URL sub-page, ke homepage di "/" | redirect digerakkan JS (Next.js); tanpa nilai durasi di CSS/HTML mentah | Terverifikasi |
| 3 | Tidak ada gerakan lain | Load | Tidak ada fade, slide, carousel, marquee, parallax, spinner, hover effect, atau gerakan scroll yang teramati; header, section, dan footer statis | keyframe fade 0,3s / reveal 0,8s cubic-bezier(.3,0,0,1) / scaleFade 0,5s ada di CSS; tidak teramati dipakai di tampilan observasi | TIDAK ada |
| 4 | Loader / spinner | Load | Tidak ada loader, spinner, progress bar, atau teks loading di load awal, reload, atau sub-page; capture pertama /pricing, /about, /blog hanya blank shell (header + "Design Engineer" + footer, main kosong) — mungkin loading state singkat, tanpa grafik loader | 0 "loader"/"spinner"/"loading" di HTML mentah | TIDAK ada |
| 5 | Reload | Load | Halaman setelah reload identik — URL, judul, teks sama, tanpa loader, tanpa cookie dialog, tanpa perubahan; pola teks scrambled di tombol Latest berubah lagi | tanpa nilai durasi di CSS; reload tidak mengubah tampilan (halaman muat satu viewport) | Terverifikasi |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 0 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §8. KOMPONEN & INTERAKSI

- Tombol scrambled di "Latest": tidak di-hover / tidak diklik — kata di dalamnya tidak terverifikasi.
- Link "Vercel", "Outerbase", "DigitalOcean", "workspace", "X", "Github", tombol "Email": tidak diklik — URL tujuan tidak terverifikasi.
- Tidak ada hover effect yang diuji (hover tidak dilakukan di bawah aturan observe-only).
- Tidak ada field isian, toggle, atau kontrol lain di halaman.

## §9. SUBPAGE

Semua sub-page dibuka via URL langsung. Hasil akhirnya sama di semua kasus: tidak ada halaman 404, tidak ada pesan error, tidak ada konten sub-page yang berbeda — browser berakhir di homepage, https://bramblelabs11.example menampilkan konten homepage di atas. Timing redirect bervariasi antar kunjungan: kadang sudah selesai saat capture pertama, kadang capture pertama masih menunjukkan URL sub-page (dengan blank shell atau konten homepage di URL itu), dan observasi tertunda lalu menunjukkan https://bramblelabs11.example Judul tab tetap "Bramble Labs 11" sepanjang waktu. Tidak ada H1 yang berbeda untuk sub-page mana pun; satu-satunya H1 yang terlihat di mana pun adalah H1 homepage "Bramble Labs 11".

- /pricing — Requested: https://bramblelabs11.example — Settled final: https://bramblelabs11.example — Redirect: ya, ke homepage. 404: tidak. H1: tidak ada H1 pricing; hanya H1 homepage "Bramble Labs 11" setelah redirect. Harga: tidak ada. Konten: tidak ada konten sendiri; setelah redirect hanya konten homepage (About / Latest / Connect seperti di atas). Capture pertama hanya menunjukkan blank shell.
- /about — Requested: https://bramblelabs11.example — Settled final: https://bramblelabs11.example — Redirect: ya, ke homepage. 404: tidak. H1: tidak ada H1 about; hanya H1 homepage "Bramble Labs 11". Harga: tidak ada. Konten: tidak ada konten sendiri; setelah redirect hanya konten homepage.
- /blog — Requested: https://bramblelabs11.example — Settled final: https://bramblelabs11.example — Redirect: ya, ke homepage. 404: tidak. H1: tidak ada H1 blog; hanya H1 homepage "Bramble Labs 11". Harga: tidak ada. Konten: tidak ada daftar blog, post, atau tanggal; setelah redirect hanya konten homepage.
- /contact — Requested: https://bramblelabs11.example — Settled final: https://bramblelabs11.example — Redirect: ya, ke homepage; di kedua kunjungan redirect sudah selesai saat capture pertama. 404: tidak. H1: tidak ada H1 contact; hanya H1 homepage "Bramble Labs 11". Harga: tidak ada. Konten: tidak ada form kontak, alamat email, atau detail kontak sendiri; setelah redirect hanya konten homepage.
- /careers — Requested: https://bramblelabs11.example — Settled final: https://bramblelabs11.example — Redirect: ya, ke homepage; kunjungan pertama redirect sudah selesai saat capture, kunjungan kedua capture awalnya masih menunjukkan https://bramblelabs11.example dengan konten homepage, dan observasi tertunda lalu menunjukkan https://bramblelabs11.example 404: tidak. H1: tidak ada H1 careers; hanya H1 homepage "Bramble Labs 11". Harga: tidak ada. Konten: tidak ada jobs atau konten careers; setelah redirect hanya konten homepage.

## §10. FOOTER

- Kiri: "© 2026" (tahun 2026, tanpa nama setelahnya).
- Kanan: "X", "Github", "Email" — X dan Github adalah link; Email adalah tombol.
- Tidak ada alamat, link sitemap, field newsletter, link legal, atau teks footer lain.

## §11. ALUR (FLOW)

- Homepage: load → dua percobaan scroll ~0,7 layar tidak menghasilkan gerakan sama sekali (konten, termasuk footer, tidak berubah dan sudah sepenuhnya terlihat) → reload → halaman identik, pola tombol scrambled berubah lagi.
- Sub-page: dibuka via URL langsung → capture pertama kadang blank shell (hanya header, "Design Engineer", footer, main kosong) atau konten homepage di URL sub-page → setelah delay singkat redirect ke https://bramblelabs11.example

## §12. YANG BELUM PASTI

- Kata di tombol scrambled "Latest": tidak terbaca di setiap view selama ~2 menit; tidak pernah menjadi kata yang terbaca. Mungkin nama proyek yang terungkap saat hover, tetapi tidak di-hover / diklik, jadi tidak dapat dikatakan apa isinya atau apakah hover mengungkapkannya — TIDAK dikarang.
- Apakah header sticky: halaman tidak scroll di viewport ini, jadi tidak dapat diuji.
- Apakah redirect sub-page server-side atau client-side, dan berapa lama: delay bervariasi antar kunjungan dan tidak ada DevTools / inspeksi network yang dipakai, sesuai instruksi.
- Tujuan link (Vercel, Outerbase, DigitalOcean, workspace, X, Github, Email): tidak ada link yang diklik, jadi URL targetnya tidak terverifikasi.
- Apakah ada loader yang muncul sangat singkat di cold load pertama: capture pertama sudah fully loaded; tidak ada loader yang terlihat, tetapi loader sebelum capture pertama tidak dapat dikesampingkan.
- Timing persis animasi apa pun: tidak diukur, sesuai instruksi — hanya dideskripsikan.
- Apa pun di luar satu viewport desktop yang diobservasi (1919 × 998 px): layout mobile / lebih sempit, dark mode, dan perilaku dengan JavaScript atau setting lain yang berbeda dari browser ini tidak dicek.
- Apakah ada konten di bawah footer: tidak ada yang terjangkau — halaman tidak menunjukkan scrollable overflow dan footer terlihat di viewport pertama.
- H1 counts: 1/1/1/1/1/1. §8A: 3V / 0B / 2X.
