# Spesifikasi Replika 1:1 — Elena Vance Systems — https://elenavancesystems.example

Gabungan No. 617 (DPS batch 84, CSSDA; DPS #417). Diobservasi live 28 Nov 2026, browser cloud Env 1, desktop, homepage dimuat 2× (termasuk 1× reload), di-scroll penuh atas–bawah, hover 2×, satu halaman kedua dibuka (/cases/prometey). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada tombol cookie yang diklik. Cookie box kecil non-covering terlihat di kanan bawah (homepage dan halaman kedua); teks cookie hanya di §12. Beberapa foto gagal decode di screenshot — lihat §11.

## 1. Identitas

- Nama situs: Elena Vance Systems (elenavancesystems.example)
- URL: https://elenavancesystems.example
- Jenis: situs portofolio/konsultan pemasaran B2B, satu homepage panjang + halaman kedua case study Prometey (internal).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; cookie box kecil non-covering, tidak diklik.

## 2. Struktur

- Header: nama, navigasi atas, tombol TG dan WA.
- Hero putih: H1 besar hitam, foto potret bundar, bentuk asterisk biru tiga dimensi di tengah, tombol "+" biru.
- Section hitam "IF YOU NEED TO" — daftar kebutuhan dengan foto laptop di tengah.
- Section statement di latar putih ke abu-abu.
- "HOW IT WORKS" — kolom kiri pinned dengan kartu case study yang di-scroll di kanan.
- Section biru melengkung/membulat.
- Section statement tentang koordinasi tim.
- Footer/kontak.
- Halaman kedua Prometey: kolom kiri putih + foto besar di kanan.
- Urutan halaman: header — hero — IF YOU NEED TO (hitam) — statement — HOW IT WORKS — section biru melengkung — statement koordinasi tim — footer/kontak.

## 3. Warna

- Putih dominan, hitam, abu-abu, dan aksen biru terang (asterisk, tombol, dot hover) serta hijau pada tombol WA.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Judul utama memakai huruf sans-serif condensed sangat besar, tebal, hitam.
- Isi memakai huruf sans-serif biasa.
- Label memakai huruf kecil.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Hero satu layar penuh, latar putih.
- Section "IF YOU NEED TO" berlatar hitam, daftar di kiri/kanan dengan foto laptop di tengah.
- "HOW IT WORKS": kolom kiri (judul) pinned/sticky sementara kartu case study di-scroll di kanan.
- Section biru melengkung/membulat.
- Halaman kedua: kolom kiri putih dengan judul dan teks, foto besar di kanan.

## 6. Komponen

- Navigasi atas: "SERVICES" / "WORK" / "ABOUT" / "CONTACT", tombol bundar biru "TG" dan hijau "WA".
- Hero: foto potret bundar "Elena Vance Systems" (kiri bawah), bentuk asterisk biru tiga dimensi di tengah, tombol persegi biru dengan "+" putih.
- Daftar "IF YOU NEED TO": 5 item; item aktif tampil putih, item lain abu-abu redup.
- Kartu case study: Case 1 "NPO PROMETEY" lengkap; Case 2 "BRAISON TECHNOLOGY" sebagian terlihat.
- Footer: kontak email, navigasi, tautan layanan, baris copyright.
- Halaman kedua Prometey: H1, blok "ABOUT THE COMPANY:", "INITIAL BRIEF:", "THE REAL TASK:", foto besar close-up chuck mesin bubut / bagian logam dengan tangan bersarung.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- H1: "I HELP YOU BECOME THE OBVIOUS CHOICE — EVEN WHEN COMPETITORS ARE CHEAPER"
- Hero: "Elena Vance Systems" / "WEBSITES, POSITIONING AND MARKETING TOOLS FOR COMPLEX PRODUCTS WITH LONG SALES CYCLES" / "SERVICES" / "WORK" / "ABOUT" / "CONTACT" / "TG" / "WA" / "+"
- "IF YOU NEED TO" / "To explain a complex product simply and convincingly — so that the customer understands why it costs that much" / "To build trust before the first contact — because in long B2B deals, the website is the first filter" / "To sell to people who don't know the difference yet — and explain it in plain language" / "To systematize marketing — so that results don't depend on one person or one channel" / "To reach a new level — enter a new market, product segment, or price category"
- Statement: "YOU DON'T HAVE TO COORDINATE DIFFERENT TEAMS — I RUN THE WHOLE PROJECT AND TAKE RESPONSIBILITY FOR EVERY STAGE. EACH STEP IS SET UP SO THE RESULT ACTUALLY SERVES YOUR GOAL RATHER THAN JUST GETTING DONE."
- "HOW IT WORKS" / Case 1: "NPO PROMETEY" / "A COMPANY WITH ITS OWN ENGINEERING OFFICE AND PRODUCTION WAS MISTAKEN FOR A MIDDLEMAN" / "INDUSTRY DIVERSIFIED B2B MULTIPLE SECTORS" / "VIEW CASE STUDY" / Case 2 (sebagian): "BRAISON TECHNOLOGY" / "INDUSTRY SAAS B2B"
- Footer: "TELL ME WHAT YOU WANT TO CHANGE" / "hello@elenavancesystems.example" / "SERVICES" / "WORK" / "ABOUT" / "CONTACT" / "WANT MORE DETAIL? TAKE A LOOK AT MY SERVICES" / "VIEW SERVICES" / "©2026 Elena Vance Systems" / "BASED IN SERBIA" / "TAX ID 113516099" / "PRIVACY POLICY"
- Halaman kedua Prometey: "A COMPANY WITH ITS OWN ENGINEERING OFFICE AND PRODUCTION WAS MISTAKEN FOR A MIDDLEMAN" / "ABOUT THE COMPANY:" / "Prometey is a contract manufacturing and engineering company with its own engineering office, production facilities and warehousing." / "Revenue of over $10M, up 64.8% in three years. Clients come from the shipbuilding, defense, mechanical engineering and nuclear industries." / "INITIAL BRIEF:" / "Update an outdated website." / "THE REAL TASK:" / "Turn the website into a tool that answers questions from procurement teams, auditors and technical specialists at large corporations."

## 8. Animasi

- Load: reveal lambat bentuk asterisk biru di hero.
- Scroll: highlight item aktif di daftar "IF YOU NEED TO" (putih); kolom "HOW IT WORKS" pinned sementara kartu case study di-scroll.
- Hover: pill navigasi — dot biru kecil muncul di kiri label; pill tetap abu-abu pucat dengan teks hitam.
- Tidak ada durasi animasi yang terukur dari observasi browser — durasi terisi hanya dari inspeksi terminal untuk baris yang terpetakan (baris 2).

### 8A. Daftar per-animasi

1. Load — hero asterisk slow reveal — BELUM — tidak tercatat — Tidak tertangkap dua state
2. Scroll — "IF YOU NEED TO" highlight item aktif (putih) — Terverifikasi — color + transform 400ms cubic-bezier(0.4,0,0.2,1) — Item aktif judul berubah warna ke putih dari abu-abu redup; deskripsi opacity 0→1 400ms easing sama; gambar transform 400ms easing sama
3. Scroll — kolom "HOW IT WORKS" pinned — BELUM — tidak tercatat — Sticky saja
4. Hover — nav pill, dot biru muncul — BELUM — tidak tercatat — Hover reveal tanpa gerakan

Terverifikasi: 1 animasi. BELUM: 3 animasi.

## 9. Halaman kedua

- Prometey — internal: https://elenavancesystems.example — judul "Prometey — Case Study | Elena Vance Systems", dicapai dari tautan "VIEW CASE STUDY" di Case 1.
- Isi halaman: teks di §7 (halaman kedua Prometey); layout kolom kiri putih dengan judul condensed hitam dan teks isi biasa, foto besar close-up chuck mesin bubut / bagian logam dengan tangan bersarung di kanan.
- Cookie box yang sama (kanan bawah) tampil di halaman ini, tidak diklik.
- Halaman kedua ini dibangun di build sebagai view kedua (klik "VIEW CASE STUDY" di Case 1; tombol kembali ke homepage).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Beberapa foto gagal decode di screenshot (tampil kosong/rusak di pemeriksaan gambar browser), tapi layout tetap seperti dideskripsikan — di build semua foto memakai placeholder berlabel, bukan foto asli: foto potret bundar hero, bentuk asterisk biru (digambar dengan CSS), foto laptop di section "IF YOU NEED TO", foto pekerja menggerinda baja dengan percikan api (Case 1), foto close-up chuck mesin bubut / bagian logam dengan tangan bersarung (halaman Prometey).
- Section biru melengkung/membulat (§2 urutan ke-5) — tidak ada teks yang dikutip dari section ini di laporan; di build section biru melengkung tampil tanpa teks.
- Section statement tentang koordinasi tim — teksnya adalah statement di §7 ("YOU DON'T HAVE TO COORDINATE DIFFERENT TEAMS…").
- Daftar "IF YOU NEED TO" (§8A baris 2, Terverifikasi) — di build item aktif berubah mengikuti scroll dengan color + transform 400ms cubic-bezier(0.4,0,0.2,1); item pertama tampil putih (aktif) saat awal.
- Hover nav (§8A baris 4, BELUM) — di build dot biru muncul di kiri label saat hover, tanpa durasi.
- Kolom "HOW IT WORKS" (§8A baris 3, BELUM) — di build kolom kiri memakai sticky, tanpa durasi.
- Case 2 "BRAISON TECHNOLOGY" hanya sebagian terlihat — sisanya tidak dibangun (lihat §12).
- Tidak ada form yang diisi.

## 12. Yang TIDAK direplika / tidak teramati

- Cookie box kecil kanan bawah — teks hanya di sini, TIDAK dibangun: "This website uses cookies, including analytics cookies that show how visitors use the site. Learn more in the Privacy Policy." / "ACCEPT" / "DECLINE".
- Teks yang tertutup cookie box di beberapa posisi scroll (misalnya sebagian baris klien case study) — tidak dilengkapi.
- Case 2 "BRAISON TECHNOLOGY" — hanya "BRAISON TECHNOLOGY" dan "INDUSTRY SAAS B2B" yang terlihat; sisanya tidak teramati — tidak dibangun.
- Foto yang gagal decode — dibangun sebagai placeholder berlabel (§11), bukan foto asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 187.441 B (181.896 karakter). JS: Lenis terdeteksi.

- CSS: 12 file, total 185.067 karakter: `tt_default_styles.css` 53.340 B; `ms_site_default.css` 5.486 B; `shared-design-styles.css` 54.501 B; `animation-design-styles.css` 3.484 B; `design-iqgziwc29-1794837120_styles.css` 56.047 B; `symbol-i4jo324hb_styles.css` 8.139 B; `symbol-ij7mo5zh6_styles.css` 1.700 B; `symbol-iq3qpdhxz_styles.css` 1.261 B; `symbol-iudapc78y_styles.css` 49 B; `lenis.css` (unpkg) 513 B.
- Gagal/kosong (HTTP 200 tapi 0 B): `symbol-i9jdbygqf_styles.css` dan `symbol-iui5ot80e_styles.css` — balasan kosong, dicatat, tidak di-retry.
- Durasi terukur (file CSS eksternal): `transition-duration: 200ms`, `400ms`, `1ms`; `animation: 1s linear infinite spin` (`@keyframes spin` satu-satunya). Tidak ada cubic-bezier di file CSS eksternal.
- Nilai kunci — inline `<style>` di homepage (blok `.svc`, 18 blok `<style>`, 16.729 karakter): `.svc { --svc-on: #FFFFFF; --svc-off: rgba(162,163,163,0.64); --svc-time: 400ms; --svc-ease: cubic-bezier(0.4, 0, 0.2, 1); }`; `.svc .svc-item .svc-title { color: var(--svc-off) !important; transition: color var(--svc-time) var(--svc-ease), transform var(--svc-time) var(--svc-ease) !important; }` → color + transform 400ms cubic-bezier(0.4,0,0.2,1); `.svc .svc-item.is-active .svc-title { color: var(--svc-on) !important; }` (putih #FFFFFF saat aktif); `.svc .svc-item .svc-desc { opacity: 0; transition: opacity var(--svc-time) var(--svc-ease), color var(--svc-time) var(--svc-ease) !important; }` / `.is-active .svc-desc { opacity: 1; }`; `.svc.svc-ready .svc-pic { transition: transform var(--svc-time) var(--svc-ease) !important; }`; `.svc .svc-pic .svc-img { opacity: 0; transition: opacity var(--svc-time) var(--svc-ease) !important; }` / `.is-active { opacity: 1; }`; hover (mouse, no-preference): `.svc .svc-item:hover .svc-title { transform: translateX(0.5rem); }`; aturan lain: `transition: max-width 400ms ease, padding 400ms ease, opacity 400ms ease`; `transition: opacity 400ms ease`; `background-color 400ms var(--dock-ease)`; `transform 400ms var(--cookie-ease)`; `--dock-ease/--cookie-ease/--drawer-ease: cubic-bezier(0.4, 0, 0.2, 1)`.
- Font: `'m Druk'` (weight 500), `'m InterTight'`, `Inter, sans-serif`, Arial fallback. Font dimuat sebagai TTF (bukan woff2): `/t/images/mosaic/fonts/m Druk-500-normal-1.ttf` (`@font-face` + preload di HTML). Tidak ada URL woff2 di CSS.
- Warna: #fff (31x), #f5f5f5, #e5e5e5, #2bbbdc (24x), #333, #1a1a1a, #000, #0d70ff, #9c9c9c, #0c0c0c, #6b7280.
- Breakpoint: max-width 479/767/991px; min-width 480–767 / 768–991 / 992 / 992–1279 / 1280–1439 / 1440–1919 / 1920px; prefers-reduced-motion.
- Radius: 0, 3px, 4px, 5px, 6px, 8px, 10px, 12px, 50%.
- Font-size: 10/12/13/14/15/16/18/20/22/24/28/32px; 0.69rem, 0.88rem, 1rem, 1.75rem, 2.25rem, 2.5rem, 2.75rem, 3.5rem, 5rem.
- H1: `<h1 class='text t-h1 text--u-i1wi60jfr text--s1-i1wi60jfr text--s2-i1wi60jfr' id='i1wi60jfr_0'>` — teks "I help you become the obvious choice — even when competitors are cheaper". Grid: `1fr`, `1fr 1fr`, `1fr 1fr 1fr`, `1fr 1fr 1fr 1fr`, `1fr 1fr 1fr 1fr 1fr`, `12rem 1fr`, `24.25rem 1fr`. Max-width container: 720px, 960px.
- CATATAN PEMETAAN §8A: r2 (scroll "IF YOU NEED TO" highlight item aktif putih): TERPETAKAN — r2. Blok `.svc` di homepage adalah persis section "If you need to" (`<h2 …>If you need to</h2>` diikuti `<div class='div svc-list …'>` berisi `.svc-item`): item aktif (`.is-active`) judul berubah warna ke putih `#FFFFFF` (`--svc-on`) dari `rgba(162,163,163,0.64)` (`--svc-off`) dengan `transition: color 400ms cubic-bezier(0.4,0,0.2,1)` + `transform 400ms` yang sama; deskripsi `opacity 0→1` 400ms easing sama; gambar `.svc-pic` `transform 400ms` easing sama.
