# SPESIFIKASI REPLIKA — Solstice Works Plus

- URL: https://solsticeworksplus.example (tidak ada redirect yang teramati di homepage)
- JENIS SITUS: Whiteboard gratis (Excalidraw) — homepage pendek satu kolom + kelima sub-page redirect ke homepage
- Tanggal observasi: 28 Nov 2026
- Catatan: hex adalah perkiraan visual; nilai CSS terukur ada di prompt-final (INSPEKSI TERMINAL).

## §1. IDENTITAS

- Nama situs: Solstice Works Plus (Solstice Works Plus)
- URL: https://solsticeworksplus.example
- Judul tab homepage: "Solstice Works Plus: free Excalidraw whiteboard with sharing and live collaboration"
- Bahasa: Inggris.
- Jenis: homepage pendek satu kolom, di tengah (hero + gambar diagram + # features + # mcp + footer); kelima sub-page redirect ke homepage.

## §2. PETA SITUS

- / (homepage) — LOADED: Hero / Diagram image / # features / # mcp / Footer.
- /pricing — REDIRECT ke homepage (https://solsticeworksplus.example).
- /about — REDIRECT ke homepage.
- /blog — REDIRECT ke homepage.
- /contact — REDIRECT ke homepage.
- /careers — REDIRECT ke homepage.

## §3. PALET WARNA

- Latar: putih; teks hitam #121212; abu #868e96 / #adb5bd / #ced4da.
- Tombol utama: hitam ("Start drawing").
- Aksen Excalidraw: biru #1c7ed6 / #228be6 / #4dabf7, merah #fa5252 / #e03131, hijau #0fb884.
- Link: hitam/gelap; footer abu-abu.

## §4. HEADER

- Header di atas homepage: "Solstice Works Plus" di kiri, "sign in" di kanan. Tidak ada nav link lain, tombol menu, search, atau call-to-action lain di header yang terlihat.
- Sticky? Tidak — sejauh yang terlihat. Setelah scroll ke bawah ~0,7 layar header tidak lagi terlihat di atas viewport; konten hero/features mencapai tepi atas. Header juga tidak ada saat scroll ke footer.
- Tidak ada announcement bar.

## §5. URUTAN SECTION HOMEPAGE

Homepage pendek dan satu kolom, di tengah. Footer tercapai setelah sekitar 1,4 layar scroll (dua langkah ~0,7 layar); langkah scroll ~0,7 layar ketiga tidak menghasilkan gerakan lebih lanjut.
1. Hero — eyebrow di atas H1: "[ excalidraw · free · multiplayer ]". H1 persis: "Excalidraw, saved, shared and multiplayer." Copy hero: "Keep canvases in your account, share them by email or link, and draw together in real time. Free." Tombol/link hero: tombol hitam "Start drawing", dan "Sign in" di sampingnya. Ada juga link "sign in" terpisah di kanan atas header. Small print di bawah tombol: "No account needed. Sign in later to keep and share it."
2. Diagram image — alt text "Diagram sketch". Menampilkan kotak dan panah bergaya hand-drawn: "browser" — "ws" → "api", yang bercabang ke "postgres" (atas) dan "redis" (bawah). Tidak ada caption atau teks lain yang menyertainya.
3. H2: "# features" — daftar lima baris, istilah di kiri dan copy di kanan:
   - "editor" — "Excalidraw canvas. Infinite, hand-drawn, keyboard-first."
   - "storage" — "Canvases saved to your account. Open them from any device."
   - "share" — "Invite anyone by email, free. Access starts when they sign in."
   - "multiplayer" — "Edit together in real time. Live cursors."
   - "mcp" — "Let agents read and draw on canvases. See below."
4. H2: "# mcp" — copy: "Let agents list, read and draw on your canvases. Add this URL to your agent as an MCP server. You approve access in the browser." Di bawah copy ada kontrol yang menampilkan URL "https://solsticeworksplus.example".
- Stats: tidak ada — tidak ada jumlah user, jumlah canvas, persentase, testimoni, logo, atau statistik lain yang ditampilkan.
- Link lain di konten utama: tidak ada, selain link "Sign in" hero dan kontrol URL MCP di atas.
- Footer: teks: "built on" diikuti link "excalidraw". Baris copyright: "©2026 COMMONSENSE IT LLC" (ditampilkan tanpa spasi setelah ©2026 di page text). Link footer: "terms" dan "privacy". Tidak ada alamat, email, telepon, link sosial, sitemap, form newsletter atau konten footer lain yang terlihat.

## §6. HARGA & STATISTIK

- Tidak ada harga. Tidak ada harga, simbol mata uang, jumlah, tabel pricing, nama plan atau tier berbayar di mana pun di homepage. Satu-satunya wording terkait harga adalah "Free." di copy hero, "free" di eyebrow, dan "free" di daftar fitur ("Invite anyone by email, free.").
- Tidak ada statistik.

## §7. DETAIL HOMEPAGE

- Hero: eyebrow "[ excalidraw · free · multiplayer ]"; H1 "Excalidraw, saved, shared and multiplayer."; copy; tombol "Start drawing" + "Sign in"; small print "No account needed. Sign in later to keep and share it."
- Diagram: panel gambar "Diagram sketch" — browser — ws → api → postgres (atas) / redis (bawah).
- Features: 5 baris (editor, storage, share, multiplayer, mcp) — lihat §5 butir 3.
- MCP: copy + kontrol URL "https://solsticeworksplus.example".
- Footer: "built on excalidraw"; "©2026 COMMONSENSE IT LLC"; link "terms" dan "privacy".
- Tidak ada video: tidak ada video player, tombol play, thumbnail dengan ikon play, atau elemen video di homepage atau di atas sub-page mana pun (tiap sub-page mendarat di homepage). Satu-satunya visual di bawah hero adalah gambar statis "Diagram sketch".
- Tidak ada loader/spinner: tidak ada di load awal, reload, atau navigasi sub-page. Tiap halaman tampil sudah loaded; tidak ada teks loading, spinner, skeleton atau layar "Just a moment".
- Tidak ada cookie dialog atau pop-up: tidak ada cookie banner, consent dialog, newsletter pop-up, modal atau overlay lain di titik mana pun — load pertama, saat scroll, setelah reload, atau di sub-page (yang masing-masing mendarat di homepage). Catatan: listing aksesibilitas halaman menyertakan region berlabel "Notifications alt+T" di akhir halaman. Region itu tidak terlihat sebagai dialog, banner atau toast di screenshot mana pun, dan tidak diinteraksikan.
- Reload: sekali, dari footer — URL dan judul sama; konten tidak berubah. Browser memulihkan posisi scroll di bagian bawah halaman setelah reload.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header (tidak sticky) | Scroll | Header tidak lagi terlihat di atas viewport setelah scroll ~0,7 layar; konten hero/features mencapai tepi atas | tanpa nilai durasi di CSS untuk header landing | Terverifikasi |
| 2 | Animasi / gerakan apa pun (landing) | Load | Tidak ada animasi atau gerakan yang terlihat. Di load pertama, langkah scroll ~0,7 layar, reload, dan kelima navigasi sub-page, teks hero, kotak dan panah diagram, daftar fitur dan section MCP tetap di posisi dan tampilan yang sama di tiap view; diagram tidak digambar ulang, panah tidak bergerak, dan tidak ada carousel, marquee, elemen berputar, tombol berdenyut, spinner, atau kursor bergerak. Satu-satunya gerakan adalah konten halaman yang bergerak di bawah scroll saya sendiri, yang bukan animasi halaman | Tidak ada | TIDAK ada |
| 3 | Loader / spinner | Load | Tidak ada loader, spinner, progress bar atau teks "loading" yang terlihat di halaman mana pun | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 1 gerakan. Belum teramati: 0 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §8. KOMPONEN & INTERAKSI

- Tombol "Start drawing", "Sign in", "Solstice Works Plus", "excalidraw", "terms", "privacy", kontrol "https://solsticeworksplus.example": tidak diklik — tujuan/perilaku tidak terverifikasi.
- Kontrol MCP: apakah menyalin URL, membuka halaman, atau melakukan hal lain — tidak terverifikasi.
- Region "Notifications alt+T": terdaftar di listing aksesibilitas di akhir halaman, tidak terlihat sebagai dialog/banner/toast — tidak diinteraksikan.
- Tidak ada field isian di homepage.
- Semua link/tombol tidak diklik — tujuan tidak terverifikasi.

## §9. SUBPAGE

- Kelima sub-page redirect ke homepage. Tidak ada yang menampilkan 404, halaman error, atau konten berbeda; tiap sub-page berakhir di homepage dengan judul homepage, H1 homepage, dan tanpa harga. URL akhir di semua kasus adalah https://solsticeworksplus.example
- /pricing — Requested https://solsticeworksplus.example final https://solsticeworksplus.example redirect ya ke homepage, tanpa 404. Judul tab homepage. H1: tidak ada H1 pricing yang berbeda; H1 yang ditampilkan adalah H1 homepage: "Excalidraw, saved, shared and multiplayer." Harga: tidak ada — homepage yang sama, tanpa harga. Konten kunci: identik dengan atas homepage (hero, "Start drawing" / "Sign in", gambar diagram, "# features").
- /about — Requested https://solsticeworksplus.example final https://solsticeworksplus.example redirect ya. Sama seperti /pricing.
- /blog — Requested https://solsticeworksplus.example final https://solsticeworksplus.example redirect ya. Sama; tidak ada post, tanggal atau daftar artikel.
- /contact — Requested https://solsticeworksplus.example final https://solsticeworksplus.example redirect ya. Sama; tidak ada form kontak, alamat email atau detail kontak lain.
- /careers — Requested https://solsticeworksplus.example final https://solsticeworksplus.example redirect ya. Sama; tidak ada jobs, role atau info hiring.

## §10. FOOTER

- Teks: "built on" diikuti link "excalidraw".
- Baris copyright: "©2026 COMMONSENSE IT LLC" (ditampilkan tanpa spasi setelah ©2026 di page text).
- Link footer: "terms" dan "privacy".
- Tidak ada alamat, email, telepon, link sosial, sitemap, form newsletter atau konten footer lain yang terlihat.

## §11. ALUR (FLOW)

- Homepage: load (tampil sudah loaded, tanpa loader) → scroll ~0,7 layar × 2 ke footer (langkah ketiga tidak bergerak lebih lanjut) → reload sekali dari footer (URL dan judul sama; posisi scroll dipulihkan di bagian bawah halaman) → sub-page dibuka via URL langsung, kelimanya redirect ke homepage.

## §12. YANG BELUM PASTI

- Apakah "Start drawing", "Sign in", "Solstice Works Plus", "excalidraw", "terms", "privacy" atau kontrol "https://solsticeworksplus.example" mengarah ke mana atau melakukan apa — tidak diklik, sesuai instruksi.
- Apakah kontrol MCP menyalin URL, membuka halaman, atau melakukan hal lain.
- Apakah loader/spinner atau fade-in muncul sangat singkat sebelum view pertama ter-render, atau apakah ada animasi hover, focus atau load yang terlalu halus atau singkat untuk tertangkap di view diam — tidak ada interaksi atau hover yang diuji; nilai di §8A berasal dari inspeksi terminal (animasi di CSS hanya milik editor Excalidraw, bukan landing).
- Mekanisme redirect persis atau status HTTP untuk /pricing, /about, /blog, /contact dan /careers (contoh 301 vs 302 vs client-side) — hanya perubahan URL akhir ke https://solsticeworksplus.example yang teramati; DevTools tidak dipakai.
- Apakah header sticky, atau layout berbeda, di ukuran viewport lain — hanya 1919 x 998 yang diobservasi.
- Sign-in, akun, saving, sharing, multiplayer, live cursors, atau perilaku MCP — tidak ada yang dipakai atau diuji, karena ini observasi saja.
- Apakah ada video, audio, cookie atau perilaku tracking tersembunyi di luar yang terlihat — tidak ada yang terlihat, dan DevTools / inspeksi source tidak dipakai.
- Literal "USD" hanya muncul di JSON-LD (priceCurrency) HTML mentah, bukan di copy yang terlihat; build menulis "Free" sesuai copy terlihat.
- H1 counts: 1/1/1/1/1/1. §8A: 1V / 0B / 2X.
