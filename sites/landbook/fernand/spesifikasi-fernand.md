# SPESIFIKASI REPLIKA — Stackline House

- URL: https://stacklinehouse.example
- Jenis situs: Web app SaaS — HANYA layar login (login-only app untuk pengunjung yang belum masuk)
- Tanggal observasi: 27 Nov 2026 (08:04–08:06 +03), viewport desktop 1919×998; homepage discroll lalu direload sekali; kelima path dibuka di tab terpisah — observasi visual live desktop via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Stackline House
- URL: https://stacklinehouse.example
- Jenis situs: Web app SaaS (customer support) — untuk pengunjung yang belum masuk, situs ini HANYA menampilkan layar login; TIDAK ADA homepage marketing, pricing, about, blog, contact, atau careers yang terlihat tanpa sign-in
- Bahasa: Inggris
- Tanggal observasi: 27 Nov 2026 (08:04–08:06 +03), viewport desktop 1919×998

## §2. PETA SITUS

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | REDIRECT ke /auth/login ("Welcome back") |
| Pricing | /pricing | REDIRECT ke /auth/login?disconnected=true + toast "You have been disconnected." |
| About | /about | REDIRECT ke /auth/login?disconnected=true + toast |
| Blog | /blog | REDIRECT ke /auth/login?disconnected=true + toast |
| Contact | /contact | REDIRECT ke /auth/login?disconnected=true + toast |
| Careers | /careers | REDIRECT ke /auth/login?disconnected=true + toast |

- TIDAK ADA 404 di path mana pun. Semua path berakhir di halaman login yang sama.
- Replika HANYA membangun layar login (satu halaman index.html) — seperti situs gate : hanya gate yang direplikasi. Isi di balik login TIDAK bisa diamati dan TIDAK dibangun.

## §3. DESAIN GLOBAL

- Latar abu-abu-biru pucat (#E9EDF2 perkiraan). Form login terpusat, satu kolom, muat dalam satu viewport.
- Tombol "Log in" biru terang, lebar penuh kolom form.
- Tipografi sans-serif; H1 "Welcome back".
- TIDAK ADA header, navigasi, footer, copyright, atau teks kontak di halaman mana pun.

## §4. LAYAR LOGIN (SATU-SATUNYA HALAMAN)

- Hasil: homepage load lalu redirect ke https://stacklinehouse.example Judul tab browser: "Login to Stackline House".
- Yang tampil: SATU form login terpusat di latar abu-abu-biru pucat. TIDAK ADA homepage marketing, headline, subheadline, hero, fitur, statistik, harga, testimoni, atau section lain.
- Logo / gambar: satu grafik kecil abu-abu-biru di atas heading — pria bergaya dengan kumis memakai topi/beret. TIDAK ADA teks wordmark di sampingnya.
- Heading persis (level 1): "Welcome back".
- Field dan kontrol, berurutan:
  - Textbox placeholder "Your work email" (wajib)
  - Textbox placeholder "Your password" (wajib), dengan ikon mata berlabel "Toggle preview your password"
  - Tombol "Log in" — biru terang, lebar penuh kolom form
  - Tautan di bawah tombol: "Create an account" • "Lost password?" (titik di tengah memisahkan kedua tautan)
- Header / navigasi: TIDAK ADA.
- Footer: TIDAK ADA — tanpa konten footer, detail kontak, tautan sosial, atau copyright.
- Urutan section: hanya satu section — form login. Halaman muat dalam satu viewport.
- Scrolling: lima langkah scroll kecil tidak menghasilkan gerakan dan tidak membuka konten tambahan.
- Loader: TIDAK ADA loader, spinner, atau teks loading di homepage. Form login sudah ter-render di screenshot pertama.
- Dialog cookie: TIDAK ADA.
- Animasi / gerakan: TIDAK ADA animasi atau gerakan di homepage.
- Harga: TIDAK ADA. TIDAK ADA jumlah "$" di mana pun.
- Statistik: TIDAK ADA.
- Reload: homepage direload sekali. Setelah reload kembali menampilkan https://stacklinehouse.example dengan form login "Welcome back" yang identik dan tanpa pesan tambahan. TIDAK ADA perubahan.

## §5. KELIMA PATH — SEMUANYA REDIRECT KE HALAMAN LOGIN YANG SAMA

- Tiap path pertama tertangkap sebagai halaman putih kosong tanpa teks dan tanpa elemen interaktif, lalu redirect ke halaman login. TIDAK ADA satu pun yang 404, dan TIDAK ADA pesan 404 untuk path mana pun. Masing-masing berakhir di https://stacklinehouse.example judul tab "Login to Stackline House", menampilkan form login "Welcome back" yang identik (field "Your work email" dan "Your password", tombol "Log in", tautan "Create an account" • "Lost password?"), ditambah toast di bawah.
- /pricing — https://stacklinehouse.example — Redirect ke https://stacklinehouse.example Termuat (sebagai halaman login). TIDAK ADA konten pricing, plan, atau harga.
- /about — Redirect ke https://stacklinehouse.example TIDAK ADA konten about.
- /blog — Redirect ke https://stacklinehouse.example TIDAK ADA konten blog.
- /contact — Redirect ke https://stacklinehouse.example TIDAK ADA konten kontak atau detail kontak.
- /careers — Redirect ke https://stacklinehouse.example TIDAK ADA konten careers.

## §6. TOAST / PEMBERITAHUAN DI PATH YANG DI-REDIRECT

- Teks persis: "You have been disconnected."
- Tampilan: kartu putih di kanan bawah viewport, dengan lingkaran oranye berisi tanda seru, diikuti teks "You have been disconnected."
- Kehadiran: tampil di kelima path yang di-redirect (/pricing, /about, /blog, /contact, /careers). TIDAK tampil di homepage, baik di load pertama maupun setelah reload, di mana URL-nya https://stacklinehouse.example tanpa "?disconnected=true".
- Animasi / gerakan: toast tampak lebih pucat/memudar di beberapa screenshot (terutama tab /about dan /contact) dibanding yang lain — diduga memudar. Durasi TIDAK diukur dan TIDAK dinyatakan di sini.

## §7. KOMPONEN & INTERAKSI

- Form login: field email + password, ikon mata toggle preview password, tombol "Log in", tautan "Create an account" dan "Lost password?". TIDAK ADA yang diklik saat observasi — tujuan dan perilaku tautan/tombol TIDAK terverifikasi.
- Toast: muncul hanya pada URL dengan "?disconnected=true"; tampak memudar (durasi tidak terukur).
- TIDAK ADA header/nav, loader, dialog cookie, footer, atau animasi lain.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Halaman putih kosong sesaat sebelum redirect ke login | Load path | Tiap subpath sempat tertangkap sebagai halaman putih kosong tanpa teks lalu redirect ke halaman login | Tidak ditiming | Terverifikasi |
| 2 | Toast "You have been disconnected." memudar | Redirect | Toast tampak lebih pucat di beberapa screenshot — diduga memudar; durasi TIDAK diukur | masuk bounceInRight 0.75 detik, keluar bounceOutRight 0.75 detik; bilah timeout var(--timeout-duration, 10s) linear forwards | BELUM terverifikasi |
| 3 | Loader / spinner saat load | Load | Tidak ada loader atau spinner | Tidak ada | TIDAK ada |
| 4 | Dialog cookie | Load | Tidak ada dialog cookie | Tidak ada | TIDAK ada |
| 5 | Header / navigasi sticky | Scroll | Tidak ada header atau navigasi di halaman mana pun | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 1 gerakan. Belum teramati: 1 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §8. ALUR

- Pengunjung belum masuk → homepage redirect ke /auth/login → isi "Your work email" + "Your password" → "Log in". TIDAK ADA sign-in yang dicoba saat observasi.

## §9. RESPONSIF

- Hanya viewport desktop 1919×998 yang diamati. Perilaku tablet/mobile BELUM terverifikasi.

## §10. YANG TIDAK ADA

- TIDAK ADA homepage marketing, headline, hero, fitur, statistik, harga, testimoni, atau section lain.
- TIDAK ADA header, navigasi, footer, detail kontak, copyright, atau dialog cookie.
- TIDAK ADA 404 di path mana pun.
- TIDAK ADA konten pricing/about/blog/contact/careers yang terlihat tanpa sign-in.

## §11. YANG BELUM PASTI

- Apakah /pricing, /about, /blog, /contact, atau /careers punya konten berbeda di balik dinding login; kelimanya redirect ke halaman login yang sama untuk pengunjung yang belum masuk.
- Apakah pengguna yang sudah masuk melihat homepage atau konten marketing yang berbeda; TIDAK ADA sign-in yang dicoba.
- Tujuan atau perilaku "Create an account", "Lost password?", ikon mata preview password, atau tombol "Log in"; TIDAK ADA yang diklik.
- Apakah toast "You have been disconnected." hilang otomatis, dan kalau ya setelah berapa lama; hanya terlihat lebih pudar di beberapa screenshot.
- Apakah halaman putih kosong yang terlihat sebentar di subpath adalah loader atau sekadar halaman sebelum redirect; TIDAK ADA teks loader, spinner, atau indikator lain yang terlihat.
- TIDAK ADA teks terpotong; TIDAK ADA yang tampak terpotong di halaman yang terlihat.
