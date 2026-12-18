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
