# Spesifikasi Replika 1:1 — UX Margin Journal Co — https://marginjournalco.example

Gabungan No. 582 (DPS batch 77, CSSDA; DPS #382). Diobservasi live 28 Nov 2026, browser cloud, desktop, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2×, reload 1×, satu halaman kedua dibuka (Privacy Policy, panel di URL yang sama). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie modal yang terlihat.

## 1. Identitas

- Nama situs: Margin Journal Co
- URL: https://marginjournalco.example
- Jenis: situs event UX/desain di London — satu homepage panjang + panel Privacy Policy di URL yang sama.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Halaman berlatar krem pucat dengan teks hitam, aksen oranye-merah sebagai aksen utama, kartu kuning, biru, dan ungu.
- Nav hitam berbentuk pill, hero dengan bola-bola hitam tersebar dan bentuk tengah empat lobus, kartu Event/tiket, section IDEA spiral hitam, section VALUES kartu horizontal, section ARCHIVE edisi lalu, section ABOUT, baris sponsor, blok CONTACT oranye-merah, footer hitam dengan field newsletter dan wordmark raksasa.
- Urutan halaman: nav pill — hero — Event/tiket — IDEA — VALUES — ARCHIVE — ABOUT — sponsor — CONTACT — footer.

## 3. Warna

- Latar krem pucat; teks hitam.
- Aksen oranye-merah sebagai aksen utama; kartu kuning, biru, dan ungu.
- Section IDEA berlatar hitam; blok CONTACT oranye-merah; footer hitam.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Heading memakai huruf tebal yang sangat besar.
- Isi memakai huruf polos yang kecil.
- "meets." pada H1 berwarna oranye-merah, sisanya hitam.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu kolom lebar penuh; section bertumpuk vertikal.
- Nav hitam berbentuk pill yang mengambang di atas.
- Hero dengan bentuk tengah empat lobus dan bola-bola hitam tersebar di sekelilingnya.
- Section VALUES berupa kartu-kartu horizontal; section ARCHIVE berupa kartu edisi lalu.
- Footer hitam dengan wordmark raksasa "UX Margin Journal Co".

## 6. Komponen

- Nav pill hitam: "Event", "Idea", "Values", "Archive", "About", "Contact" — dengan highlight oranye-merah yang bergeser ke section aktif.
- Kartu Event/tiket: "TBA", "The next one is in the works.", field email "Get notified first", "Ticket's available soon".
- Section IDEA: teks spiral yang mengelilingi foto tengah.
- Section VALUES: kartu "(PEOPLE)", "(PLACE)", "(TIME)".
- Section ARCHIVE: kartu edisi lalu yang bisa di-expand in-page.
- Blok CONTACT oranye-merah dengan field newsletter "Type in your e-mail address".
- Footer: "(USEFUL)" — "Format-3", "Gale & Co."; "(UPDATES)" — "Join our Slack", "LinkedIn"; "(LEGAL)" — "Terms & Conditions", "Cookies", "Privacy Policy"; wordmark raksasa "UX Margin Journal Co".
- Sponsor: "LLOYDS", "CodeRabbit", "monzo", "FORMAT-3", "Gale & Co."

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- H1: "Where it all meets." ("meets." berwarna oranye-merah, sisanya hitam)
- Hero copy: "New event is coming soon" / "UX Margin Journal Co is London's leading event sharing practical insights and honest conversations on UX, product design, research, AI, and digital craft."
- Nav: "Event", "Idea", "Values", "Archive", "About", "Contact"
- "Event" / "TBA" / "The next one is in the works." / "We're lining up the speakers, the venue and the date. Leave your email on the right and you'll be the first to know when tickets go live." / "Get notified first" / "Ticket's available soon"
- "(IDEA)"
- Teks spiral: "Bringing the best thinkers, speakers and leaders from across design together in intimate meet-up environments."
- "(VALUES)" / "What every UX Margin Journal Co is built on."
- "(PLACE)" — "Premium, and open to all" — "Considered venues that feel elevated, yet welcoming and easy to walk into."
- "(TIME)" — "Designed for dialogue" — "Time set aside for questions, open debate and the conversations afterwards."
- "(ARCHIVE)" / "Past editions." / "Explore past UX Margin Journal Co events and revisit the talks, insights, and discussions shared by our speakers."
- Kartu Archive: "Female Product Lead" / "Wed, 23 Sept 2026 · Lloyds Banking Group" / "Is AI pushing women and underrepresented groups out of tech?"
- "(ABOUT)" / "Small rooms."
- "(CONTACT)" / "Don't miss the next one." / "We'll let you know when the next event is on, who's speaking, and when we post something new. A few emails a year, nothing more." / "Type in your e-mail address"
- Sponsor: "LLOYDS", "CodeRabbit", "monzo", "FORMAT-3", "Gale & Co."
- Footer: "(USEFUL)" — "Format-3", "Gale & Co." / "(UPDATES)" — "Join our Slack", "LinkedIn" / "(LEGAL)" — "Terms & Conditions", "Cookies", "Privacy Policy" / "UX Margin Journal Co"

## 8. Animasi

- Load: preloader layar penuh oranye-merah — persentase naik, pesan berganti, layar terangkat.
- Load: bola hitam hero muncul/menyebar di sekitar bentuk tengah (ada di sebagian screenshot, tidak ada di lainnya).
- Scroll: section IDEA — layar fade ke hitam, teks fade in, huruf spiral/berputar mengelilingi foto tengah.
- Scroll: heading VALUES blur saat scroll + kartu slide in horizontal.
- Scroll: judul ARCHIVE blur + foto bergerak parallax.
- Scroll: nav pill hitam — highlight oranye-merah bergeser ke section aktif (Event/Values/Archive).
- Hover link nav "Archive"/"Event": tidak ada perubahan visual yang jelas.
- Tidak ada durasi animasi yang terukur dari observasi browser — durasi terisi hanya dari inspeksi terminal untuk baris 6 di §8A.

### 8A. Daftar per-animasi

1. Load — preloader layar penuh oranye-merah — persentase naik, pesan berganti, layar terangkat — BELUM — Durasi: tidak tercatat
2. Load — bola hitam hero — muncul/menyebar di sekitar bentuk tengah (ada di sebagian screenshot, tidak ada di lainnya) — Terverifikasi — Durasi: tidak tercatat
3. Scroll — section IDEA — layar fade ke hitam, teks fade in, huruf spiral/berputar mengelilingi foto tengah — Terverifikasi — Durasi: tidak tercatat
4. Scroll — heading VALUES dan kartu — heading blur saat scroll, kartu slide in horizontal — Terverifikasi — Durasi: tidak tercatat
5. Scroll — judul ARCHIVE dan foto — judul blur, foto bergerak parallax — Terverifikasi — Durasi: tidak tercatat
6. Scroll — nav pill hitam — highlight oranye-merah bergeser ke section aktif (Event/Values/Archive) — Terverifikasi — Durasi: 0.38 detik / 0.5 detik (delay 0.09 detik) / opacity 0.25 detik
7. Hover — link nav "Archive" / "Event" — tidak ada perubahan visual yang jelas — BELUM — Durasi: tidak tercatat

Terverifikasi: 5 animasi. BELUM: 2 animasi.

## 9. Halaman kedua

- Privacy Policy — panel layar penuh di URL yang sama (https://marginjournalco.example tidak ada perubahan URL).
- Heading: "Privacy Policy", "Last updated: November 2026", isi "(01)" sampai "(11)".
- Copy yang terlihat: "This Privacy Policy explains how Format-3 Studio Ltd, operating UX Margin Journal Co, collects, uses, and protects your personal data when you use marginjournalco.example or attend UX Margin Journal Co events." / "Who We Are" / "UX Margin Journal Co is operated by: Format-3 Studio Ltd" / "Website: marginjournalco.example" / "Email: hello@marginjournalco.example" / "Information We Collect" / "Information You Provide".
- Link Archive di nav men-scroll ke section edisi lalu di halaman yang sama; klik kartu edisi lalu meng-expand detailnya in-page (tidak navigasi ke halaman lain) — Privacy Policy adalah halaman kedua yang dilaporkan.
- Panel ini dibangun di build sebagai view kedua (klik "Privacy Policy" di footer; tautan kembali ke homepage).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Preloader (§8A baris 1, BELUM, loading counter): persentase yang terlihat "60%", "99%", "100%", "21%" saat reload, "59%" pada load kedua, dengan pesan berganti "Gathering crowd..." dan "Saving you a seat..." — di build preloader TIDAK dibangun sebagai counter live; hanya angka settled yang dicatat di sini.
- Bola hitam hero (§8A baris 2, Terverifikasi, tidak tercatat): ada di sebagian screenshot, tidak ada di lainnya — di build bola-bola hitam dibangun sebagai elemen statis di sekitar bentuk tengah; durasi tidak tercatat.
- Teks spiral IDEA (§8A baris 3): teks spiral lengkap dikutip verbatim di §7; versi terpotong di screenshot transisi ("Bringing the best thinkers,", "Indu[stry-leading] voic[es]", "World-class th[inkers]", "Big [terpotong]") TIDAK dipakai — lihat §12.
- Nav pill scroll-spy (§8A baris 6): highlight oranye-merah bergeser mengikuti scroll, transisi 0.38 detik / 0.5 detik (delay 0.09 detik) / opacity 0.25 detik — nilai TERPETAKAN dari inspeksi terminal; lihat section INSPEKSI TERMINAL pada prompt final.
- Hover link nav (§8A baris 7, BELUM, tidak ada perubahan jelas): di build link nav tidak diberi perubahan hover yang terlihat.
- Tiket TBA — tidak ada harga; tidak ada harga apa pun di situs ini.
- Kartu Archive expand in-page: di build kartu "Female Product Lead" bisa di-klik untuk meng-expand detailnya in-page (tanggal dan judul talk yang sama, verbatim); tidak ada halaman detail terpisah.
- Form newsletter "Type in your e-mail address" TIDAK diisi — di build dibangun statis.
- Foto tengah IDEA dan foto Archive tidak teramati detailnya — di build diganti placeholder berlabel "[Gambar] …".
- Tidak ada video yang main; tidak ada live clock; tidak ada form yang diisi.

## 12. Yang TIDAK direplika / tidak teramati

- Teks spiral terpotong di screenshot transisi: "Bringing the best thinkers," / "Indu[stry-leading] voic[es]" / "World-class th[inkers]" / "Big [terpotong]" — bagian yang terpotong tidak dilengkapi; dipakai teks spiral lengkap dari §7.
- Judul kartu VALUES "(PEOPLE)" — hanya terlihat "World-class th[inkers]" (terpotong di tepi) — tidak dilengkapi dan tidak dibangun sebagai judul lengkap.
- Judul ABOUT "Big [terpotong]" — tidak dilengkapi.
- Isi detail section Privacy Policy di luar yang dikutip di §9 (judul-judul isi (01)–(11) selain "Who We Are", "Information We Collect", "Information You Provide") — tidak teramati, tidak dibangun.
- Tidak ada cookie modal, pop-up, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
- Tidak ada harga (tiket "TBA"); tidak ada video yang main; tidak ada halaman detail event terpisah.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 410.540 byte. File mentah hanya di /tmp/uxcrunch-cek/ dan sudah dihapus setelah selesai.

- File CSS: TIDAK ada stylesheet eksternal — seluruh CSS ada di 2 blok inline `<style>` di HTML (total 92.901 karakter). Tidak ada file CSS eksternal untuk diunduh.
- Durasi (token terbanyak): 200ms (25×), 0s (12×), 160ms (10×), 300ms (9×), 0.5s (9×), 0.35s (9×), 360ms (7×), 420ms (7×), 0.3s (6×), 400ms (6×), 900ms (5×), 600ms (5×), 220ms (5×), 0.25s (5×), 80ms (5×), 700ms (5×), 120ms (5×), 0.38s (4×), 0.09s (4×), 60ms (4×), 500ms (4×), 250ms (4×), 1060ms (3×), 800ms (3×), 0.2s (2×), 280ms (2×), 560ms (2×), 620ms (2×), 640ms (2×), 380ms (2×), 680ms (2×), 180ms (2×), 0.16s (2×), 0.12s (2×), 140ms (2×), 45ms (2×), 240ms (2×), 260ms (2×), 1000ms (2×), 820ms (1×).
- Easing (variabel `:root`): `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`; `--ease-roll: cubic-bezier(0.65, 0, 0.25, 1)`; `--ease-bounce: cubic-bezier(0.34, 1.56, 0.64, 1)`; `--ease-lead: cubic-bezier(0.3, 1.25, 0.6, 1)`; `--ease-trail: cubic-bezier(0.55, 0, 0.2, 1)`; plus literal `cubic-bezier(0.23, 1, 0.32, 1)` (30×), `cubic-bezier(0.77, 0, 0.175, 1)` (8×), ease (77×), linear (11×).
- @keyframes (hanya 13): `dock-pop`, `dock-expand`, `dock-rise`, `dock-fade`, `dock-show`, `dock-circle-in`, `dock-widen`, `dock-label`, `dock-side`, `dock-pill-out`, `hero-arrive`, `hero-fade`, `news-pop`. TIDAK ada keyframe preloader/loader, spiral, atau parallax di CSS.
- Nilai terukur per animasi: Nav pill (`.dock__pill`): `transition: opacity 0.25s var(--ease-out)`; `[data-dir="right"] { transition: right 0.38s var(--ease-lead), left 0.5s var(--ease-trail) 0.09s, opacity 0.25s var(--ease-out); }`; `[data-dir="left"]` cerminannya (left 0.38s lead, right 0.5s trail 0.09s); `.dock__pill--active { background: var(--accent); }`; `.dock__pill--hover.is-visible { opacity: 1; }`. Intro nav (dock): `.dock.is-intro { animation: dock-pop 360ms ease both; }`, `.dock__menu { animation: dock-expand 820ms cubic-bezier(0.77, 0, 0.175, 1) 280ms both; }`, `dock-rise 560ms var(--ease-out) both`, `dock-show 0s linear 1060ms forwards`, `dock-fade 420ms ease 1060ms both` / `300ms ease 900ms both`, `dock-circle-in 460ms cubic-bezier(0.34, 1.4, 0.64, 1) 200ms both` + `dock-widen 620ms cubic-bezier(0.77, 0, 0.175, 1) 620ms both`, `dock-label 360ms ease 900ms both`, `dock-side 640ms cubic-bezier(0.77, 0, 0.175, 1) 600ms both`, `dock-pill-out 180ms ease forwards`; item tersembunyi: `opacity: 0; transform: translateY(8px); filter: blur(4px); transition-duration: 200ms; transition-timing-function: ease-in; transition-delay: calc((7 - var(--n, 0)) * 25ms)`. Hero H1: `.hero__intro.is-arriving .hero__word { animation: hero-arrive 700ms cubic-bezier(0.23, 1, 0.32, 1) both; animation-delay: calc(120ms + var(--i) * 45ms); }`; `@keyframes hero-arrive { from { opacity: 0; transform: translateY(10px); filter: blur(4px); } to { opacity: 1; transform: none; filter: none; } }`; reduced-motion: `hero-fade 300ms ease both`. Inline HTML: `<span class="hero__word" style="--i:0">Where</span>` dst (stagger per kata). Scroll reveal generik: `transition: opacity 700ms ease, filter 700ms ease, transform 900ms cubic-bezier(0.23, 1, 0.32, 1); transition-delay: calc(var(--i, 0) * 60ms)` (dari `opacity: 0; filter: blur(12px); transform: translateY(0.2em)`); juga `transition: opacity 600ms ease, translate 800ms cubic-bezier(0.23, 1, 0.32, 1), filter 600ms ease`. Archive: `.archive__head` memakai variabel JS `--hy` (translateY), `--hs` (scale), `--ho` (opacity), `--hb` (blur) — durasi TIDAK ada di CSS (digerakkan JS/scroll). IDEA section: kartu memakai `transform: rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)); transform-style: preserve-3d` — nilai rotasi dari JS, bukan keyframe. Modal: `transition: background-color 300ms ease, backdrop-filter 300ms ease`; backdrop blur 6px saat open.
- Font: `--font-sans: "Söhne", system-ui, sans-serif`; `--font-mono: "Söhne Mono", ui-monospace, Menlo, monospace`. Tidak ada @font-face di CSS yang diunduh (font dimuat di tempat lain / sistem).
- Warna: `--accent` oranye-merah `#f43d06` (juga `#ff5a26`, `#e5342b`, `#ff3b30`, `#ff6a61`); `--ink` `#050608`; `--paper` krem `#f7f6f0` / `#f0eee3` / `#fffdf2` / `#efefea`; `#ffd200` (kuning), `#5553ea` / `#6866ee` (ungu-biru), `#202122`, `#d9d4c4`, `#006A4D`, `#2fbf5b`, `#282929`, `#fff`.
- Breakpoint: max-width 760px (10×), min-width 761px (3×), min-width 1920px (1×); `@media (hover: hover) and (pointer: fine)` (14×), `(hover: hover)` (5×), `(pointer: coarse)` (1×), `prefers-reduced-motion: reduce` (6×).
- Border-radius: 999px (26×, pill/nav/kartu), 50% (5×), 32px (4×), 28px (2×), 16px (1×), 12px (1×); skala via `calc(999px * var(--uz, 1))`, `calc(48px * var(--uz, 1))`, dst; `--uz: 1`.
- Ukuran teks: H1 `.hero__title { font-size: calc(104px * var(--uz, 1)); line-height: 1.1; letter-spacing: -0.04em; font-weight: 500; }`; mobile: `.hero__title { font-size: clamp(48px, 14vw, 72px); }`. Body: 16px (20×) paling umum, 14px (14×), 12px (6×); section title archive `calc(140px * var(--uz, 1))`; H1 di HTML: `<h1 class="hero__title">` dengan kata per `<span class="hero__word" style="--i:N">`.
- CATATAN PEMETAAN §8A: (1) load — preloader oranye-merah, persentase naik + pesan berganti + layar terangkat → BELUM. Tidak terpetakan: tidak ada keyframe/aturan preloader, counter, atau "lift" di CSS yang diunduh — counter/pesan hampir pasti JS (durasi hitung tidak ada di CSS). (2) load — bola hitam hero muncul/menyebar → Terverifikasi, tidak tercatat. Kandidat: `hero-arrive` 700ms cubic-bezier(0.23, 1, 0.32, 1) both, delay 120ms + `--i`×45ms (opacity 0 → 1, translateY 10px, blur 4px → tajam). Bukti selector-nya `.hero__word` (kata H1), BUKAN bola/sphere — tidak ada keyframe bola di CSS. Jadi nilai ini milik reveal kata hero, bukan bola. (3) scroll — section IDEA: fade ke hitam, teks fade in, huruf spiral/berputar → Terverifikasi, tidak tercatat. Tidak terpetakan: tidak ada keyframe spiral/rotate di CSS; efek IDEA memakai variabel JS `--rx/--ry` (rotateX/rotateY) dan transisi generik — durasi spiral tidak ada di CSS. (4) scroll — heading VALUES blur saat scroll + kartu slide in horizontal → Terverifikasi, tidak tercatat. Kandidat: transisi reveal generik `opacity 700ms ease, filter 700ms ease, transform 900ms cubic-bezier(0.23, 1, 0.32, 1)`, delay `var(--i)*60ms` (dari blur 12px + translateY 0.2em) — selector pastinya tidak terisolasi ke VALUES, jadi kandidat, bukan TERPETAKAN. (5) scroll — judul ARCHIVE blur + foto parallax → Terverifikasi, tidak tercatat. Kandidat: variabel `--hb` (blur), `--hy`, `--ho` pada `.archive__head` + transisi `opacity 600ms ease, translate 800ms cubic-bezier(0.23, 1, 0.32, 1), filter 600ms ease` — tetapi nilai blur/translate digerakkan JS per scroll, bukan durasi CSS; jadi tidak terpetakan ke durasi pasti (kandidat hanya untuk transisi 600ms/800ms-nya). (6) scroll — nav pill hitam: highlight oranye-merah bergeser ke section aktif → Terverifikasi, tidak tercatat. TERPETAKAN: `.dock__pill[data-dir="right"] { transition: right 0.38s cubic-bezier(0.3, 1.25, 0.6, 1), left 0.5s cubic-bezier(0.55, 0, 0.2, 1) 0.09s, opacity 0.25s cubic-bezier(0.22, 1, 0.36, 1); }` (arah kiri cerminannya), `.dock__pill--active { background: var(--accent); }` (aksen #f43d06). Selector pill nav + arah geser cocok persis dengan efek yang diamati. (7) hover link nav "Archive"/"Event" — tidak ada perubahan jelas → BELUM. Kandidat (catatan saja): `.dock__pill--hover` punya `transition: opacity 0.25s var(--ease-out)` dan `.is-visible { opacity: 1; }` — hover pill memang ada di CSS, tetapi observasi tidak melihat perubahan jelas, jadi tidak dipetakan sebagai durasi baris ini.
- Nilai TERPETAKAN: 1 — §8A(6) nav pill: 0.38s / 0.5s (+ delay 0.09s) / 0.25s.
