# SPESIFIKASI REPLIKA — Vespera 92

- URL: https://vespera92.example
- JENIS SITUS: Situs perusahaan — firma efektivitas kepemimpinan untuk private equity
- Tanggal observasi: 27 Nov 2026 (12:26–12:27 +03)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Vespera 92
- URL: https://vespera92.example (tanpa redirect)
- Judul tab homepage: "About | Vespera 92" — homepage adalah halaman About situs ini.
- Bahasa: Inggris.
- Jenis: situs perusahaan B2B — firma efektivitas kepemimpinan (leadership effectiveness) untuk private equity.

## §2. PETA SITUS

- / (homepage — identik dengan /about).
- /pricing — 404. Heading "Page Not Found".
- /about — redirect ke homepage (identik).
- /blog — 404. Heading "Page Not Found".
- /contact — ke-load (trailing slash). Heading "Contact".
- /careers — 404. Heading "Page Not Found".

## §3. PALET WARNA

- Navy gelap ke teal untuk banner gradien dan footer (perkiraan #0B2A4A → #0E7C7B).
- Biru gelap untuk tombol "Accept" cookie dan tombol "Submit" form.
- Latar putih; teks hitam.
- Semua hex di atas adalah perkiraan visual, bukan nilai dari stylesheet.

## §4. TIPOGRAFI

- Headline terbesar putih di atas banner gradien.
- Status H1 TIDAK terkonfirmasi dari markup (heading level tidak berlabel di tampilan) — headline terbesar dibangun sebagai h1 + anotasi.
- Teks isi regular.

## §5. LAYOUT UMUM

- Header putih sticky: wordmark "Vespera 92" kiri, nav kanan ("About" digarisbawahi).
- Strip 4 foto full-width di atas banner gradien.
- Intro 2 paragraf di atas putih, satu link, footer.
- Halaman hanya sedikit lebih tinggi dari viewport.
- Dialog cookie TENGAH di semua halaman.

## §6. URUTAN SECTION PER HALAMAN

Homepage (dari atas ke bawah):
1. Header putih sticky: kiri wordmark navy gelap "Vespera 92"; kanan nav "About" (digarisbawahi — halaman aktif), "Expertise", "Team", "Contact". TANPA tombol/CTA.
2. Strip 4 foto full-width (tanpa teks): orang-orang membungkuk di atas meja di kantor; wanita berambut keriting berkacamata blazer biru menatap keluar jendela; pria bersetelan jas dari belakang menatap keluar jendela gedung tinggi ke arah kota; pria tersenyum berbicara dengan wanita berambut gelap panjang, terlihat lewat kaca. Satu foto (kanan atas) masih loading saat pertama kali disampel; di tampilan berikutnya semua gambar ter-decode.
3. Banner gradien navy gelap ke teal: headline terbesar "Everyone benefits from great leadership." + "Our purpose is to get you there, faster."
4. Intro 2 paragraf: "To achieve an ambitious business strategy ~ you need the right leaders. And the better the leaders, and the more aligned they are, the faster you can achieve it." + "We help you make better leadership decisions, accelerate team dynamics, and ultimately drive business performance."
5. Satu link (biru gelap, bergaris bawah): "Find more about our leadership advisory services >"
6. Footer: band abu pucat dengan ikon LinkedIn "in" biru gelap bulat di kiri (TANPA label teks); band abu pucat dengan di kiri "Vespera 92 is a Private Equity leadership effectiveness firm that advises investors, boards and CEOs on leadership, talent and teams." dan di kanan tautan bertumpuk "Cookie Policy" / "Privacy Policy"; lalu band gradien navy-ke-teal; lalu bar hitam dengan teks putih di tengah "© Vespera 92" (TANPA tahun). TANPA alamat/email/telepon.

Dialog cookie: muncul TENGAH di setiap halaman/tab dan muncul lagi setelah reload. Teks: "We use essential cookies to make our site work. With your consent, we may also use non-essential cookies to improve user experience and analyze website traffic. By clicking "Accept," you agree to our website's cookie use as described in our Cookie Policy. You can change your cookie settings at any time by clicking "Preferences."" Tautan "Cookie Policy" + dua tombol: "Preferences" (putih, outline) dan "Accept" (biru gelap solid). Dialog menutupi tengah banner hero dan sebagian baris pertama intro di screenshot.

/pricing, /blog, /careers: SATU 404 identik. Heading "Page Not Found". Teks: "The page you are looking for does not exist, or it has been moved. Please try searching using the form below." Field pencarian kosong + tombol hitam "Search" (TIDAK dipakai). Header dan footer sama seperti homepage.

/about: redirect ke homepage (identik).

/contact: Heading "Contact". Teks: "Thank you for your interest." + "If you would like to know more about our leadership advisory services or join our growing firm, please get in touch using the contact form. We'll respond to you within 48 business hours." Form di kanan: field "First name", "Surname", "Company name", "Location", "Email address", "Phone number"; kotak pesan besar ("Message(Required)", "0 of 600 max characters"); selector "How did you hear about us?" menampilkan "Existing relationship" dengan opsi "Referral", "Social media", "Online search"; kotak verifikasi manusia "Please verify you are human" dengan checkbox "I'm not a robot"; tombol biru "Submit". TANPA email/telepon/alamat ditampilkan di halaman ini. Header dan footer sama seperti homepage.

## §7. PER SECTION

Detail per section ada di §6 di atas. Tidak ada harga, statistik, atau testimoni di situs ini.

## §8. KOMPONEN & INTERAKSI

- Header putih sticky (tetap di atas saat scroll).
- Dialog cookie tengah — muncul di semua halaman dan setelah reload; tidak diinteraksi.
- Form kontak: tidak diisi/dikirim (di luar aturan observasi).
- Pencarian di 404: tidak dipakai.
- TIDAK ADA loader; TIDAK ADA pop-up/modal lain; TIDAK ADA animasi yang terlihat; TIDAK ADA announcement bar.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header sticky | Scroll | Header tetap terlihat di atas viewport di setiap langkah scroll, tanpa perubahan isi/urutan/warna | header sticky tanpa nilai transisi di CSS; tombol menu mobile all 250ms ease-out | Terverifikasi |
| 2 | Dialog cookie tampil di tengah semua halaman | Load | Dialog cookie muncul di tengah setiap halaman/tab dan muncul lagi setelah reload; menutupi tengah banner hero | tidak ada elemen cookie di HTML mentah (hanya link /cookie-policy/ di footer; dialog diinjeksikan JS) | Terverifikasi |
| 3 | Pencarian di halaman 404 | Klik | Field pencarian + tombol "Search" TIDAK dipakai — perilaku pencarian tidak terverifikasi | kolom search tanpa transisi/animasi di CSS | BELUM terverifikasi |
| 4 | Loader / splash screen | Load | Tidak ada loader, spinner, atau layar loading yang terlihat | tidak ada elemen loader di HTML mentah; .loader Bulma (spinAround .5s infinite linear) hanya komponen library, tidak dipakai di homepage | TIDAK ada |
| 5 | Pop-up / modal lain | Load / Scroll | Tidak ada pop-up/modal selain dialog cookie | tidak ada elemen dialog/modal di HTML mentah | TIDAK ada |
| 6 | Animasi saat scroll / load | Load / Scroll | Tidak ada animasi yang terlihat: tidak ada yang bergerak, fade, atau berubah saat scroll atau load | tidak ada animasi scroll/load di CSS; keyframe WP-core (lightbox-zoom .4s, overlay-menu fade .1s, turn-on-visibility .25–.4s) hanya kode library, tidak dipakai di homepage | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 2 gerakan. Belum teramati: 1 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §9. ALUR

- Form kontak: tidak diisi/dikirim (di luar aturan observasi).
- Pencarian 404: tidak dipakai.

## §10. RESPONSIF

- Hanya viewport desktop ~1920×1000 yang diobservasi. Perilaku tablet/mobile belum terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada loader, pop-up/modal selain dialog cookie, announcement bar.
- Tidak ada animasi yang terlihat saat scroll/load.
- Tidak ada harga, statistik, atau testimoni.
- Tidak ada halaman /pricing, /blog, /careers yang live (404).
- Tidak ada alamat/email/telepon di halaman mana pun.

## §12. YANG BELUM PASTI

- Status H1 TIDAK terkonfirmasi dari markup (heading level tidak berlabel di tampilan) — headline terbesar dibangun sebagai h1 + anotasi.
- Tanda "~" setelah kata "strategy" di intro TIDAK terverifikasi visual (tertutup dialog cookie) — ditulis "~" + anotasi.
- Bacaan awal kalimat intro berbeda ("you need to get the most from your people") vs 2 bacaan kemudian + screenshot ("you need the right leaders") — dipakai yang terakhir + catat perbedaan di sini.
- Tujuan tautan header ("About", "Expertise", "Team", "Contact"), link "Find more about our leadership advisory services > ", tautan footer "Cookie Policy" / "Privacy Policy", dan ikon LinkedIn TIDAK diklik — tujuannya tidak terverifikasi.
- Opsi dropdown form di luar yang tercantum, perilaku verifikasi manusia, dan apakah form berhasil terkirim TIDAK diuji.
- Perilaku pencarian di halaman 404 tidak terverifikasi.
