# Spesifikasi Replika 1:1 — Metrik Co — https://metrikco.example

Gabungan No. 760 (DPS batch 112, Landbook). Observasi PARTIAL, 29 Nov 2026, browser cloud Env 1, desktop, homepage dimuat 2×. Observasi berhenti sesuai aturan saat panel besar menutupi 3/5 bawah viewport setelah reload — panel BUKAN cookie (lihat §11 dan §12). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login yang diklik, tidak ada cookie yang diklik, panel tidak ditutup.

## 1. Identitas

- Nama situs: Metrik Co
- URL: https://metrikco.example
- Jenis: situs produk SaaS — platform tenancy deposit untuk agen, landlord, dan tenant (alternatif deposit: No Deposit, Tenant Guarantor, Deposit Boost, Tenant Shield).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; panel newsletter biru gelap menutupi 3/5 bawah halaman setelah reload (lihat §12) — BUKAN cookie.

## 2. Struktur

- Header putih: logo biru gelap "Metrik Co" di kiri atas, tautan navigasi kecil di tengah ("Agent" — "BTR" — "Landlord" — "Tenant" — "Our Products" — "Company" — "Help & Support" — "Login"), tombol biru "Request a demo" di kanan atas.
- Hero putih: headline besar biru gelap bergaya serif di kiri "Simplifying deposits, providing choice", subheadline "Streamline your tenancy deposits with our all in one platform to reduce admin while offering more choice to" [terpotong], ilustrasi besar di kanan menampilkan layar dashboard, kunci besar, centang dalam lingkaran, dan seseorang.
- Panel biru gelap besar kemudian menutupi 3/5 bawah viewport — observasi berhenti di sini; konten di bawah hero tidak teramati.
- Halaman kedua tidak dikunjungi (tertunda, lihat §11).
- Urutan halaman (yang tertangkap): header — hero — [panel menutupi sisa halaman].

## 3. Warna

- Halaman putih dengan teks biru gelap dan logo biru gelap di kiri atas. Tombol "Request a demo" biru. Panel yang menutupi halaman biru gelap.
- Warna dideskripsikan dengan kata-kata saja, described, no hex published; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Headline hero besar, bergaya serif; teks isi kecil.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Hero full-width putih dengan headline besar di kiri dan ilustrasi besar di kanan.
- Panel biru gelap menutupi 3/5 bawah viewport setelah reload.

## 6. Komponen

- Header: "Metrik Co" / "Agent" / "BTR" / "Landlord" / "Tenant" / "Our Products" / "Company" / "Help & Support" / "Login" / "Request a demo".
- Hero: "Simplifying deposits, providing choice" / "Streamline your tenancy deposits with our all in one platform to reduce admin while offering more choice to" [terpotong].

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot (teks yang terpotong di tepi screenshot ditandai [terpotong] dan tidak dilengkapi):

- Header: "Metrik Co" / "Agent" / "BTR" / "Landlord" / "Tenant" / "Our Products" / "Company" / "Help & Support" / "Login" / "Request a demo"
- Hero: "Simplifying deposits, providing choice" / "Streamline your tenancy deposits with our all in one platform to reduce admin while offering more choice to" [terpotong]

## 8. Animasi

- Tidak ada hover yang diuji — panel muncul setelah reload sebelum hover sempat diuji.
- Panel muncul menutupi halaman setelah reload; pembukaan tanpa slide/fade yang teramati.

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Reload / time on page | Panel newsletter biru gelap besar | Panel muncul menutupi 3/5 bawah halaman; pembukaan tanpa slide/fade yang teramati | BELUM | tidak tercatat | Panel muncul setelah reload; durasi tidak terukur |

Terverifikasi: 0 animasi. BELUM: 1 animasi.

## 9. Halaman kedua

- Tidak ada halaman kedua yang dikunjungi. Observasi berhenti saat panel besar menutupi konten utama setelah load kedua, sebelum halaman kedua bisa dibuka.
- Halaman kedua tertunda — didokumentasikan di sini dan di §11, tidak dibangun sebagai view.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Panel newsletter (§8A baris 1, BELUM): panel muncul menutupi 3/5 bawah halaman setelah reload — teks panel hanya di §12, TIDAK dibangun; durasi tidak tercatat.
- PENTING (dari inspeksi terminal): panel yang teramati BUKAN komponen popup form milik situs. Teks panel ("Take it to your inbox", "First name *", dst.) dan chat bubble ("Hi. Need any help?") tidak ada di HTML homepage — keduanya disuntikkan runtime oleh HubSpot. Satu-satunya popup form milik situs adalah kotak putih terpusat dengan lebar maksimum 600px — komponen berbeda dari panel biru gelap yang teramati — dan itupun tanpa aturan transisi/animasi apa pun di CSS. Jadi tidak ada durasi kemunculan panel yang terukur; baris §8A tetap BELUM dan nilai .07 detik milik dropdown nav dicatat terminal-only, TIDAK dipetakan ke panel ini.
- Chat bubble "Hi. Need any help?" di kanan bawah — teksnya hanya di §12, TIDAK dibangun.
- Hover tertunda: tidak ada hover yang diuji karena panel muncul sebelum pengujian hover.
- Halaman kedua tertunda: tidak ada halaman kedua yang dikunjungi karena observasi berhenti saat panel menutupi konten.
- Panel ini BUKAN grup cookie — situs ini tidak masuk grup cookie yang menunggu keputusan Jo.
- Tidak ada stand-in di situs ini — baris §8A BELUM dan build tidak memakai durasi pengganti.
- Teks [terpotong] ("Streamline your tenancy deposits with our all in one platform to reduce admin while offering more choice to" [terpotong]) tidak dilengkapi di mana pun.

## 12. Yang TIDAK direplika / tidak teramati

- Panel newsletter biru gelap — teksnya yang terlihat di screenshot: "Take it to your inbox." / "Get occasional emails with expert advice." / "First name *" / "Last name" / "Email *" / "Email address" / "I'm signing up as... *" / "Please Select" / "I'm interested in..." / "Select which products you want to hear about" / "No Deposit" / "Tenant Guarantor" / "Deposit Boost" / "Tenant Shield" / "Would you like a call back?" / "Our team are on hand to answer any questions! Select yes if you'd like more information over the phone" / "Yes" / "No" / "Submit" — TIDAK dibangun; teksnya hanya dicatat di sini. Panel menutupi 3/5 bawah viewport dan menutupi konten utama.
- Chat bubble kecil di kanan bawah — "Hi. Need any help?" — TIDAK dibangun; teksnya hanya dicatat di sini.
- Tidak ada banner cookie atau dialog cookie yang terlihat di situs ini.
- Teks yang terpotong di tepi screenshot ("Streamline your tenancy deposits with our all in one platform to reduce admin while offering more choice to" [terpotong]) — tidak dilengkapi.
- Konten di bawah hero tidak teramati karena tertutup panel — tidak dibangun.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 (cara Moy: curl homepage + unduh CSS/JS + bedah python3). Homepage HTTP 200, 164.797 B, ~0,69 detik (curl 1×, UA Mozilla/5.0 … Chrome/120.0). Cek silang curl: "Simplifying deposits" 200, 164.797 B, 1×. File mentah hanya di /tmp/flatfair-cek, sudah dihapus setelah selesai.

- Situs HubSpot (template + modul). CSS utama: `template_main.min.css` (28.042 B) + `template_theme-overrides.min.css` (26.090 B) + `slick.css` (1.776 B) + inline `<style>` 12 blok (22.528 B). `template_main.min.js` (2.399 B) hanya menangani toggle header (nav/lang/search/close) — tidak ada logika panel newsletter.
- Teks panel newsletter ("Take it to your inbox", "First name *", dst.) dan chat bubble ("Hi. Need any help?") tidak ada di HTML homepage — keduanya disuntikkan runtime oleh HubSpot (`web-interactives-embed.js`, `hsforms`, Zendesk snippet). Panel biru gelap yang menutupi 3/5 bawah viewport itu BUKAN komponen `.flatfairFormPopup` milik situs (lihat bawah).
- Header — TERUKUR: `.header { background-color: #fff; position: fixed; width: 100%; z-index: 3; }`; `.blogCategoryMenu { position: sticky; position: -webkit-sticky; top: 68px; z-index: 2; }`.
- Dropdown nav — TERUKUR: `.header .headerNavCentral .subNav { padding-top: 20px; position: absolute; text-align: left; transition: all .07s ease-in-out; width: 315px; will-change: auto; z-index: 5; }` — nilai `.07s` tulis persis (0,07 detik, BUKAN 7 detik). Hover item: `.header .headerNavCentral a.subNavItem:hover h5 { color: #496af0 !important; }`.
- Form popup milik situs — TERUKUR (tanpa durasi): `.flatfairFormPopup { background-color: #fff; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,.1); box-sizing: border-box; left: 50%; max-height: 80%; max-width: 600px; overflow-y: auto; padding: 20px; position: fixed; top: 50%; transform: translate(-50%,-50%); width: 90%; z-index: 1001; }` dan `.flatfairOverlay { background-color: rgba(0,0,0,.5); height: 100%; left: 0; position: fixed; top: 0; width: 100%; z-index: 1000; }` — tidak ada `transition`/`animation` pada kedua aturan ini di semua file CSS (kemunculan instan menurut CSS). Media: `@media (max-width: 600px) { .flatfairFormPopup { max-height: 90%; padding: 24px; } }`. Scrollbar: `::-webkit-scrollbar { width: 8px }`, thumb `#888`, hover `#555`, track `#f1f1f1`.
- Transisi lain (template): `transition: all 0.15s linear` (2×), `background-color 0.3s` (6× `0.3s`), `opacity 0.3s`, `transition: 0.3s`; overrides: `color .2s ease-in-out` (3× `.2s`), `all .3s ease-in-out` (3× `.3s`), `all .07s ease-in-out`, `all .2s ease-in-out`, `transform .2s ease-in-out`. Keyframes: tidak ada di ketiga file CSS maupun inline `<style>`. `slick.css` tidak mengandung durasi (durasi autoplay/kecepatan Slick ada di JS pemanggil, bukan di aset yang diunduh — tidak terukur di sini).
- Font: `Sailec`, `Sailec, sans-serif`, `"Untitled Serif"`, `"Untitled Serif", serif`, `Lato, sans-serif`, `Merriweather, serif`, `Merriweather`.
- Warna token: `#1e437d`, `#001b55`, `#0048b8`, `#0270e0`, `#2a98ff`, `#496af0`, `#1a334e`, `#466ba5`, `#3c4155`, `#58667a`, `#cad1dd`, `#d1d6dc`, `#e6e8ec`, `#eaedf1`, `#f5f8fd`, `#f1f1f1`, `#EF6B51`, `#888`, `#555`, `#aaa`, `#fff`, `#000`.
- Breakpoint: `@media (min-width: 767px / 768px / 1024px / 1260px / 1351px / 1380px)`, `@media (max-width: 400px / 600px / 767px / 1023px / 1150px / 1350px)`, `@media screen and (min-width: 1380px)`, `@media (max-width: 1150px) and (min-width: 767px)`.
- Radius: `10px`, `6px`, `5px`, `4px`, `3px`, `100%`, `0`, `6px 6px 0 0`, `0 0 6px 6px`. Ukuran teks: 50px, 38px, 30px, 24px, 22px, 18px, 16px, 14px, 1.6em, 1.4em, 1.3em, 1.2em, 1.1em, 1.083rem, 1.167rem, 0.917rem, 0.875rem, 0.75rem, 0.583rem.
- CATATAN PEMETAAN §8A — semua terminal-only, TIDAK ADA fill (0/1 Terverifikasi):
  - r1 (panel newsletter — BELUM): tidak terpetakan. Panel biru gelap yang teramati (menutupi 3/5 bawah viewport, berisi form "First name * / Last name / Email *") tidak punya aturan CSS di aset homepage — teksnya tidak ada di HTML (disuntik HubSpot runtime). Satu-satunya popup form milik situs, `.flatfairFormPopup`, adalah kotak putih terpusat (max-width 600px, `translate(-50%,-50%)`) — komponen berbeda dari panel yang teramati — dan itupun tanpa `transition`/`animation` apa pun. Jadi tidak ada durasi kemunculan panel yang terukur; baris tetap BELUM. Nilai `.07s` milik dropdown nav (`.subNav`) dicatat terminal-only dan TIDAK dipetakan ke panel ini.
