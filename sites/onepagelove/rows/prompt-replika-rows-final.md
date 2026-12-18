# PROMPT FINAL REPLIKA — Rows

- URL: https://clearway530.example
- Jenis situs: landing aplikasi list (shared list untuk melacak apa pun)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

Bangun ulang website Rows (https://clearway530.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Salin teks verbatim. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca, jangan perbaiki typo, jangan ubah angka atau harga. Jangan tambah section, halaman, tombol, form, popup, atau banner cookie yang tidak ada di spesifikasi di bawah. Jangan ubah model interaksi. Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli, JANGAN MENGARANG, dan catat di laporan perbedaan.

## §1. IDENTITAS

- Nama situs: Rows
- URL: https://clearway530.example
- Jenis situs: landing aplikasi list — aplikasi list bersama yang sengaja minimal untuk melacak apa pun yang berubah seiring waktu (projects, tasks, reading, a trip, whatever)
- Tanggal observasi: 26 Nov 2026
- Judul halaman: "Rows is an unapologetically simple way to track anything"
- Judul halaman /demo: "Try the live demo · Rows"

## §2. PETA SITUS

Situs BANYAK HALAMAN. Halaman utama adalah homepage (/). Halaman live lain yang teramati adalah /demo.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | logo "R", redirect /pricing, /about, /blog, /contact, /careers |
| Demo (live) | /demo | footer "Demo", link hero "Enjoy the demo →" |
| Privacy & terms | /privacy | footer "Privacy & terms" (hanya href terlihat; halaman TIDAK dibuka) |
| Agents | /llms.txt | footer "Agents" (hanya href terlihat; halaman TIDAK dibuka) |
| Pricing | /pricing | REDIRECT ke homepage — bukan 404, tanpa pesan 404 |
| About | /about | REDIRECT ke homepage — bukan 404, tanpa pesan 404 |
| Blog | /blog | REDIRECT ke homepage — bukan 404, tanpa pesan 404 |
| Contact | /contact | REDIRECT ke homepage — bukan 404, tanpa pesan 404 |
| Careers | /careers | REDIRECT ke homepage — bukan 404, tanpa pesan 404 |

Catatan peta situs:

- /pricing, /about, /blog, /contact, dan /careers masing-masing dibuka dan semuanya berakhir di https://clearway530.example yang menampilkan homepage, tanpa heading, teks, atau pesan 404 apa pun.
- Tidak ada halaman pricing, about, blog, contact, atau careers yang live; tidak ada informasi pricing di mana pun.
- "New pricing table" dan "Ship the pricing page" hanya muncul sebagai baris contoh task di panel demo, bukan sebagai konten pricing.
- "Sign in" (header), "Create a workspace", "Enjoy the demo", "Say hi on X", "hello@clearway530.example", "Agents" (/llms.txt), dan "Privacy & terms" (/privacy) hanya href-nya yang terlihat; tujuannya TIDAK dibuka saat observasi.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih off-white | #FAF9F5 | Latar halaman utama (screenshot pertama sebelum hero muncul juga off-white kosong) |
| Hitam | #000000 | Logo "R", tombol "Create a workspace", pill prompt AI, teks utama |
| Hitam / sangat gelap | #111111 | Teks utama |
| Abu-abu | #6B7280 | Teks sekunder |
| Putih | #FFFFFF | Latar panel demo / kartu |

## §4. TIPOGRAFI

- Font display / isi: sans-serif grotesque (teramati), berat medium (teramati) untuk judul besar; isi regular.
- H1 hero besar, rata kiri, beberapa baris.
- H2 section besar, rata kiri.
- Teks isi pendek, rata kiri, line-height longgar.
- Label kecil / chip: huruf kecil, mis. chip "NEW", kolom "pri / title / status / people / effort / due" huruf kecil.
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Container konten sejajar dengan kolom konten di atas hero; logo "R" sejajar dengan kolom konten.
- Satu kolom konten utama dengan panel demo live di samping section (panel demo di samping H2 pertama dan section lain).
- Ruang kosong besar antar section.
- Radius sudut kecil pada panel demo dan tombol; tombol hitam berbentuk pill / persegi membulat.
- Garis pemisah tipis antar baris di panel demo dan tabel demo.

## §6. URUTAN SECTION PER HALAMAN

### Homepage (/)

1. Header — logo "R" hitam + tombol "Sign in" (kanan atas)
2. Hero — cincin/arc partikel bertitik di atas H1, H1, subtext, "Create a workspace" + "Enjoy the demo →"
3. "Made for projects. Used for everything." (+ panel demo live "design tracker")
4. "There’s almost nothing to it."
5. "Nicer with other people in it." (+ kursor berwajah "Geoff", "Jay", "Pat")
6. "It knows what you missed." (+ baris bertanda "NEW")
7. "Finishing things feels good." ("Active 3" / "Archive 11", baris "Ship the release notes", tombol "complete")
8. "Killing things feels even better." (baris "Sunset the old nav", tombol "kill")
9. "It should feel good in the hand."
10. "Turn your sound on." (tombol "Hear a row’s life")
11. "Use the keyboard, or don’t."
12. "No AI inside. Agents welcome." (+ pill prompt hitam berputar)
13. CTA akhir — "That’s the whole thing. … Go make a list of something." + "Create a workspace" + "Enjoy the demo"
14. Footer — "Rows." / "Simple on purpose." / link / "© 2026 Rows. All rights reserved."

### /demo

1. Header — sama seperti homepage (logo "R" + "Sign in")
2. "the sandbox" + "Active 9 / Archive 2" + tombol "new row"
3. Tabel demo — kolom "pri / title / status / people / effort / due", 9 baris
4. Tooltip di atas avatar "You": "This is you" / "Your @handle pulls in your real photo. Tap to try."
5. Footer — sama seperti homepage

### /pricing, /about, /blog, /contact, /careers

- Masing-masing REDIRECT ke homepage: menampilkan homepage, tanpa konten sendiri dan tanpa pesan 404.

## §7. PER SECTION

### §7.1 Header / navigasi (semua halaman)

- Logo "R" hitam bergaya rows-mark (gambar "rows", bisa diklik, sejajar dengan kolom konten di atas hero).
- Hanya di kanan atas: tombol "Sign in".
- TIDAK ADA link nav lain yang terlihat.
- Perilaku header saat scroll tidak terverifikasi.

### §7.2 Hero (homepage)

- Cincin/arc partikel bertitik di atas H1 hero (lihat §8A baris 1).
- H1: "Rows is an unapologetically simple way to track anything."
- Subtext hero: "Rows is a shared list for tracking anything you’ve got going: projects, tasks, reading, a trip, whatever. Simple on purpose, and a genuine pleasure to use."
- Tombol hero, berurutan: tombol hitam "Create a workspace"; link teks "Enjoy the demo →".
- Keduanya muncul lagi sebelum footer (CTA akhir).

### §7.3 "Made for projects. Used for everything." (homepage)

- Copy: "It was built to track design work. Then someone used it for a reading list, someone else for an apartment hunt"
- Copy: "A name, a priority, a status, a person."
- Panel demo live di sampingnya, berjudul mis. "design tracker", dengan baris seperti "Onboarding flows, 1000 iterations", "Empty states for everything", "Audit the icons. All of them."
- Panel demo memutar daftar contohnya (lihat §8A baris 2): "design tracker" / "reading list" / "apartment hunt", dengan baris seperti "Finish Anna Karenina", "The one with the actual kitchen", "Ask about the smell".

### §7.4 "There’s almost nothing to it." (homepage)

- Copy: "No dashboards, no automations, no AI assistant offering to help you write “buy milk.” One button. It makes a new row."
- Copy: "Everything we left out was left out on purpose"

### §7.5 "Nicer with other people in it." (homepage)

- Copy: "Everyone in the workspace shows up as a cursor with their face on it."
- Copy: "It’s not “collaboration infrastructure.”"
- Panel menampilkan kursor/avatar bernama "Geoff", "Jay", "Pat" (lihat §8A baris 4).

### §7.6 "It knows what you missed." (homepage)

- Copy: "Be gone an hour or a week. Anything that happened while you were away wears a little New chip."
- Copy: "No unread counts, no digest email, no meeting to get you caught up."
- Baris bertanda "NEW", mis. "Ship the pricing page", "Pick a launch date".

### §7.7 "Finishing things feels good." (homepage)

- Copy: "Press complete and a fuse sweeps the row left to right"
- Angka statis: "Active 3" / "Archive 11" (statis — JANGAN dianimasikan sebagai counter, lihat §8A baris 14).
- Baris: "Ship the release notes", teks tombol "complete".

### §7.8 "Killing things feels even better." (homepage)

- Copy: "Some projects shouldn’t be finished. Press kill and the row burns to carbon"
- Copy: "The project itself is fine, by the way. It’s sitting in the archive, fully recoverable."
- Baris: "Sunset the old nav", teks tombol "kill".

### §7.9 "It should feel good in the hand." (homepage)

- Copy: "Grab a row and it lifts. The others step aside. Let go and it settles with a little spring."
- Copy: "every day it should feel nice in the hand."

### §7.10 "Turn your sound on." (homepage)

- Copy: "Every action in the app has its own sound: a row being born, keys ticking, an edit landing"
- Tombol: "Hear a row’s life" (juga dideskripsikan sebagai "Play the life of a row, with the app’s real sounds").
- Tombol TIDAK diputar saat observasi — replika tombolnya saja, tanpa audio (lihat §8A baris 8).

### §7.11 "Use the keyboard, or don’t." (homepage)

- Copy: "There’s a key for all of it: making a row, moving it around, completing it, killing it."

### §7.12 "No AI inside. Agents welcome." (homepage)

- Copy: "We still won’t put a chatbot in Rows."
- Copy: "It works the way agents work now (MCP, if that means anything to you)."
- Pill prompt hitam berputar, mis. "Add the Q3 audit and mark it blocked." (lihat §8A baris 3).

### §7.13 CTA akhir (homepage, tanpa heading)

- Copy: "That’s the whole thing. Rows is simple, it’s fun, and it’s a real pleasure to use, which is honestly all we were going for. Go make a list of something."
- Diikuti lagi: "Create a workspace" dan "Enjoy the demo".

### §7.14 Footer (semua halaman)

- Berurutan: "Rows." / "Simple on purpose." / link "Demo", "Agents", "Say hi on X", "hello@clearway530.example", "Privacy & terms" / "© 2026 Rows. All rights reserved."
- Target link footer yang terlihat: Demo = /demo, Agents = /llms.txt, Privacy & terms = /privacy.
- Tagline footer bervariasi antar tampilan: "Simple on purpose." di sebagian besar tampilan, "Fun on purpose." terlihat sekali — replika memakai "Simple on purpose." dan variasi dicatat di §12.

### §7.15 /demo — "the sandbox"

- Judul halaman: "Try the live demo · Rows".
- Heading: "the sandbox".
- Angka: "Active 9 / Archive 2".
- Tombol: "new row".
- Kolom tabel: "pri / title / status / people / effort / due".
- Sembilan baris, judul persis:
  1. "Late, on purpose" (Blocked, "3d late")
  2. "No signup. You’re in"
  3. "Those cursors are live"
  4. "Learn the keys"
  5. "Claim this row"
  6. "Complete me"
  7. "Delete me"
  8. "Break something"
  9. "Flip on dark mode"
- Detail per baris di luar baris 1 (status, people, effort, due) TIDAK tercatat saat observasi — replika menampilkan judul + sel yang tidak tercatat sebagai "—" (lihat laporan beda).
- Tooltip/popover hitam kecil di atas avatar "You": "This is you" / "Your @handle pulls in your real photo. Tap to try."
- Demo juga menampilkan kontrol baris interaktif (combobox priority/status/effort, tombol due-date, "new row"), yang tidak dipakai atau diisi saat observasi.

### §7.16 /pricing, /about, /blog, /contact, /careers — redirect ke homepage

- BUKAN 404 — semuanya REDIRECT ke homepage (membuka URL berakhir di https://clearway530.example yang menampilkan homepage, tanpa pesan 404).
- /contact TIDAK live, jadi tidak ada contact form dan tidak ada field form untuk dikutip. Padanan live terdekat: link kontak footer "hello@clearway530.example" dan "Say hi on X".
- /blog: tidak ada link blog atau konten blog yang terlihat di mana pun.
- /careers: tidak ada link careers atau konten careers yang terlihat.
- /pricing: tidak ada informasi pricing di mana pun.

## §8. KOMPONEN & INTERAKSI

- Panel demo homepage: daftar contoh berputar (design tracker / reading list / apartment hunt).
- Pill prompt AI hitam: teksnya berputar.
- Kursor berwajah bernama: "Geoff", "Jay", "Pat"; catatan aktivitas "Pat joined" muncul di satu tampilan.
- Section tampil (reveal) saat di-scroll ke viewport, dengan ruang kosong besar antar section.
- Judul tab browser berubah jadi "rows. still here." saat tab tidak aktif.
- Angka "Archive 11" / "Active 3" statis — bukan counter.
- Tombol audio "Hear a row’s life" tidak diputar — replika tombolnya saja.
- Tidak ada loader, tidak ada tag video, tidak ada cookie banner/form.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Cincin/arc partikel bertitik di atas H1 hero | Page load | Cincin/arc partikel bertitik muncul di atas H1; bentuk berbeda di setiap load; hilang saat scroll kembali ke atas belakangan — replika statis + catatan | tidak tercatat | V |
| 2 | Panel demo homepage memutar daftar contoh | Otomatis saat halaman terlihat | Panel demo berputar di antara daftar contoh "design tracker" / "reading list" / "apartment hunt" beserta baris-barisnya | tidak tercatat | V |
| 3 | Pill prompt AI hitam memutar teksnya | Otomatis saat section terlihat | Pill prompt hitam berputar teksnya, mis. "Add the Q3 audit and mark it blocked." | 640ms step-end infinite (caret blink swapCaretBlink, CSS); interval rotasi teks tidak ada di CSS | V |
| 4 | Kursor berwajah bernama bergerak + "Pat joined" | Otomatis saat panel terlihat | Kursor dengan wajah dan nama "Geoff", "Jay", "Pat" tampil di panel; catatan aktivitas "Pat joined" muncul di satu tampilan | 160ms ease-out (cursorIn, CSS) | V |
| 5 | Section tampil / reveal saat scroll | Scroll masuk viewport | Section muncul saat di-scroll ke viewport, dengan ruang kosong besar antar section | tidak tercatat | V |
| 6 | Judul tab browser berubah saat tab tidak aktif | Tab menjadi tidak aktif | Judul tab browser berubah menjadi "rows. still here." saat tab tidak aktif | tidak tercatat | V |
| 7 | Efek hover pada tombol / tautan | Hover | Efek hover tidak diuji saat observasi | 150–160ms (transisi umum, CSS) | B |
| 8 | Tombol audio "Hear a row’s life" memutar suara | Klik tombol "Hear a row’s life" | Tombol tidak diputar saat observasi; suara, panjang, dan autoplay tidak terverifikasi — replika tombolnya saja | tidak tercatat | B |
| 9 | Animasi complete — fuse menyapu baris kiri ke kanan | Klik "complete" pada baris | Hanya dideskripsikan di copy section ("Press complete and a fuse sweeps the row left to right"); gerakan tidak teramati | tidak tercatat | B |
| 10 | Animasi kill — baris terbakar jadi karbon | Klik "kill" pada baris | Hanya dideskripsikan di copy section ("Press kill and the row burns to carbon"); gerakan tidak teramati | tidak tercatat | B |
| 11 | Drag baris — terangkat, baris lain menggeser, kembali dengan spring | Drag baris | Hanya dideskripsikan di copy section ("Grab a row and it lifts. The others step aside. Let go and it settles with a little spring."); drag tidak dipakai saat observasi | tidak tercatat | B |
| 12 | Loader / preloader muncul | Page load | TIDAK ADA loader di situs asli — screenshot pertama hanya halaman off-white kosong sebelum hero muncul, bukan loader | tidak tercatat | X |
| 13 | Video / video player | Page load / scroll | TIDAK ADA tag video atau video player di homepage maupun /demo | tidak tercatat | X |
| 14 | Counter berdetak (Active 3 / Archive 11) | Scroll masuk viewport | TIDAK ADA counter — angka "Active 3" / "Archive 11" statis di tampilan; jangan dianimasikan sebagai counter | tidak tercatat | X |
| 15 | Cookie banner / pop-up / modal muncul | Page load | TIDAK ADA cookie banner, pop-up, atau modal di homepage; hanya tooltip kecil "This is you" di /demo | tidak tercatat | X |

Ringkasan §8A: Documented: 6 movement(s). Not observed: 9 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearway530.example — dicek terminal 27 Nov 2026, homepage 69.719 byte, CSS 3 file, total 125.834 karakter (235vfmhn7n00-.css 88.263; 28u7w4jvee_gy.css 24.478; 3m22q55q4_dga.css 13.090).
- Font: Suisse Intl (sans) + Suisse Int'l Mono; woff2 /fonts/SuisseIntl-Book/Medium/Regular.woff2.
- Warna token: #fff, #1a1a1a, #000, #1a191d, #f8f8f7, #7c7c7c, aksen #d33a2f / #ef0d0d, #0072db, #11a967, #fcba02.
- Prompt box / elemen utama: tombol "Create a workspace" — wipe clip-path 1.15s cubic-bezier(.16, 1, .3, 1) (--btn-wipe-dur), hover wipe .56s cubic-bezier(.1, 1, .2, 1); theme fade .62s cubic-bezier(.22, .61, .36, 1) (--theme-fade-ms); theme flash 1.1s (themeFlashDark/Light, ganti tema).
- Durasi & easing: cursorIn .16s ease-out (LiveCursors); swapCaretBlink .64s step-end infinite (caret pill prompt AI); rrNewPillEnter .36s cubic-bezier(.22, 1, .36, 1) both (badge NEW kecil, bukan pill prompt); demoArrowShakeSoft .34s / Hard .4s ease-in-out (panah link demo, saat shake); agentEditStrobe .66s linear both; moltenFlow 2.4s linear infinite; passwordShimmerSweep 3.2s cubic-bezier(.4, 0, .2, 1) infinite; spin .7s linear infinite (logo/applicant/signup); transisi umum .15/.16s (tersering); easing tersering ease (24×), cubic-bezier(.16, .84, .28, 1) (9×), cubic-bezier(.2, .72, .25, 1) (8×); prefers-reduced-motion: reduce ada (14 aturan).
- Layout & mobile: H1 .Home-module__2ZWC9G__title font-size 27px, line-height 1.08, letter-spacing -.04em, weight 450; 24px ≤380px; breakpoint max-width 380/480/560/600/620/720/760/900/1060px; radius tersering 999px (pill), 8/9px.
- Yang BELUM TERAMATI: durasi cincin partikel hero (tidak ada di CSS — canvas/JS); interval rotasi panel demo & pill prompt (JS; hanya caret blink .64s yang terukur); durasi section reveal (tidak ada keyframe reveal di CSS); durasi fuse complete & burn kill (fuseTrail stroke-dashoffset 100px ada di CSS tapi tanpa durasi transisi; tidak ada "burn"/"carbon" di CSS); durasi drag spring (tidak ada "drag"/"spring" di CSS).

## §9. ALUR

### Sign in / Create a workspace

1. Klik "Sign in" (header) atau "Create a workspace" (hero / CTA akhir).
2. Tujuan dan perilaku TIDAK diklik — tidak terverifikasi (lihat §12).

### Demo

1. Klik "Enjoy the demo →" (hero / CTA akhir) atau "Demo" (footer) → /demo ("the sandbox").
2. Klik "new row", combobox priority/status/effort, atau tombol due-date.
3. Aksi di demo TIDAK dipakai atau diisi saat observasi — tidak terverifikasi (lihat §12).

### Kontak

1. Tidak ada halaman /contact yang live (redirect ke homepage).
2. Kontak terdekat: footer "hello@clearway530.example" dan "Say hi on X" — tidak diklik, tidak terverifikasi.

## §10. RESPONSIF

- Layout mobile TIDAK terverifikasi — hanya viewport desktop yang diamati; jangan ditebak.
- Layout tablet TIDAK terverifikasi.
- Observasi dilakukan pada tampilan desktop (live, 26 Nov 2026).

## §11. YANG TIDAK ADA

- TIDAK ADA link nav selain logo "R" dan tombol "Sign in".
- TIDAK ADA harga di mana pun (tidak ada simbol mata uang, jumlah, atau harga).
- TIDAK ADA loader / preloader.
- TIDAK ADA tag video atau video player.
- TIDAK ADA cookie banner, pop-up, modal, atau form di homepage.
- TIDAK ADA halaman /pricing, /about, /blog, /contact, /careers yang live (semuanya redirect ke homepage).
- TIDAK ADA dashboard, automasi, atau chatbot di dalam app (dinyatakan eksplisit di copy section).
- TIDAK ADA counter berdetak (angka Active/Archive statis).
- TIDAK ADA halaman blog atau konten careers.

## §12. YANG BELUM PASTI

- Tagline footer bervariasi antar tampilan ("Simple on purpose." di sebagian besar tampilan, "Fun on purpose." di satu screenshot footer) — kata-kata stabilnya tidak terverifikasi; replika memakai "Simple on purpose."
- Tujuan/perilaku "Sign in", "Create a workspace", "Enjoy the demo" (target link, meskipun /demo sendiri dibuka langsung), "Say hi on X", "hello@clearway530.example", "Agents" (/llms.txt), dan "Privacy & terms" (/privacy) — hanya href, halamannya tidak dibuka.
- Isi lengkap /privacy dan /llms.txt — tidak dibuka saat observasi; replika hanya halaman catatan (privacy.html) dan file teks catatan (llms.txt).
- Audio "Hear a row’s life" — tidak diputar, jadi tidak ada suara, panjang, atau autoplay yang terverifikasi.
- Keyboard shortcut, drag, complete, atau kill baris di demo — tidak dipakai.
- Apakah redirect /pricing dst. itu server-side atau client-side — tidak terverifikasi.
- Durasi rotasi panel demo dan pill prompt AI — tidak tercatat.
- Bentuk persis cincin/arc partikel hero tiap load — berbeda tiap load; replika statis.
- Kata-kata lengkap persis dari paragraf yang lebih panjang di section suara/keyboard/AI — teks yang diekstrak dan screenshot berbeda di akhirannya; hanya string pendek yang dikutip di §7 yang dipakai.
- Detail per baris demo di luar judul (status, people, effort, due per baris) — tidak tercatat, kecuali baris "Late, on purpose" (Blocked, "3d late").
- Layout mobile/tablet — tidak terverifikasi.
- Nilai hex dan berat font persis — perkiraan visual, bukan nilai stylesheet.
- Angka non-uang lain yang terlihat (bukan harga): "1000 iterations", "Active 3", "Archive 11", "Active 9", "Archive 2", "3d late", tanggal "Aug 14", "Nov 23, 2026", "Nov 30, 2026", "Dec 4, 2026", "Dec 7, 2026", "Dec 9, 2026".

## ATURAN BUILD

- Bangun dari spesifikasi di atas saja. Jangan buka situs asli lagi untuk menambah-nambah.
- Teknologi: HTML + CSS + JS.
- Halaman: index.html (homepage), demo.html (/demo), pricing.html, about.html, blog.html, contact.html, careers.html (kelimanya redirect ke homepage — meta refresh ke index.html, tanpa konten sendiri dan tanpa pesan 404), privacy.html (halaman catatan: teks lengkap belum terverifikasi), llms.txt (file catatan: isi belum terverifikasi) + style.css + script.js.
- Cincin/arc partikel bertitik di atas H1 hero WAJIB statis (CSS dots) + catatan durasi tidak tercatat; JANGAN dianimasikan berputar.
- Panel demo homepage memutar daftar contoh (design tracker / reading list / apartment hunt) beserta baris-barisnya; pill prompt AI hitam memutar teksnya; kursor berwajah bernama "Geoff", "Jay", "Pat" + catatan "Pat joined".
- Section reveal saat scroll (IntersectionObserver / scroll). Judul tab browser berubah jadi "rows. still here." saat tab tidak aktif (JS visibilitychange).
- Angka "Active 3" / "Archive 11" dan "Active 9" / "Archive 2" WAJIB statis — JANGAN dianimasikan sebagai counter.
- Tombol "Hear a row’s life" hanya tombol, tanpa audio dan tanpa pemutaran.
- 0 preview (jangan generate gambar apa pun). 0 tag video di build. Tidak ada harga di mana pun.
