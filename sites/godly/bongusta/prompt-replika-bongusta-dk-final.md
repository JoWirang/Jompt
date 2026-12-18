# Spesifikasi Replika 1:1 — Morrow Objects North — https://morrowobjectsnorth.example

Gabungan No. 781 (DPS batch 117, Godly). Diobservasi live 29 Nov 2026, browser cloud Env 1, desktop, homepage dimuat 2×, di-scroll, halaman /collections/news dibuka, tautan "Shop" di-hover 2×. Observasi PARTIAL — modal cookie fullscreen menutupi halaman di setiap load dan tidak diklik (cookie grup #27). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada sign-in yang diklik, tidak ada kontrol cookie yang diklik. Section homepage di bawah hero TIDAK teramati.

## 1. Identitas

- Nama situs: Morrow Objects North
- URL: https://morrowobjectsnorth.example
- Jenis: toko online perlengkapan rumah / tekstil (rugs, bed linen, blanket, duvet cover).
- Bahasa: EN (versi Morrow Objects North).
- Observasi PARTIAL (cookie #27); halaman kedua /collections/news (New Arrivals) sebagai view.

## 2. Struktur

- Thin announcement bar di paling atas (3 pesan berputar antar load/scroll).
- Header: navigasi kiri, wordmark di tengah, ikon bahasa/akun/search/bag di kanan.
- Hero foto dua panel besar (adegan interior hangat dan berwarna).
- Newsletter fly-out di kanan bawah (muncul setelah percobaan scroll).
- Modal cookie fullscreen menutupi tengah halaman di setiap load, meredupkan seluruh halaman.
- Urutan halaman: announcement bar — header — hero — (section di bawah hero tidak teramati) — newsletter fly-out.

## 3. Warna

- Halaman putih; modal putih; teks hitam; wordmark hitam tebal berat dan condensed; teks kecil polos gelap; foto hero adegan interior hangat dan berwarna (bathrobe pink, ubin bermotif, handuk bergaris).
- Described, no hex published. Nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini. Untuk situs ini inspeksi terminal terblokir (lihat §11).

## 4. Tipografi

- Wordmark "Morrow Objects North" hitam tebal berat dan condensed; teks kecil polos gelap; teks modal cookie polos.
- Described, no hex published; tidak ada nama font yang dicatat di observasi browser. Nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini. Untuk situs ini inspeksi terminal terblokir (lihat §11).

## 5. Layout

- Announcement bar satu baris tipis di atas.
- Header satu baris: navigasi kiri, wordmark di tengah, ikon di kanan.
- Hero foto dua panel besar berdampingan.
- Newsletter fly-out menempel di kanan bawah.
- Modal cookie fullscreen di tengah, menutupi halaman dan meredupkan sisanya.

## 6. Komponen

- Announcement bar (berputar): "Fri fragt over 499 kr." / "30 dags returret" / "Betal nemt med Klarna"
- Header: "Shop" / "New Arrivals" / "Soft gifts" / "Journals" / "Morrow Objects North" / "English"
- Newsletter fly-out: "Morrow Objects North NEWSLETTER" / "Sign up for 10% off your first order, early access, news and much more." / "First name" / "E-mail" / "SUBSCRIBE"
- Halaman kedua New Arrivals (https://morrowobjectsnorth.example terdim): "News" / "The latest additions. Fresh colours and new shapes for the everyday and the moments in between." / "Filter" / "NEW" / "Pinstripe Rug" / "Iris & bistre" / "From 950 kr." / "Percale Bed Linen Set" / "Ivory, lavender & mint" / "From 995 kr." / "Puffy Blanket" / "Wine" / "1,100 kr." / "Percale Duvet Cover" / "Creme & ink" / "From 799 kr."

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot. Daftar lengkap ada di §6; baris-baris kunci diulang di sini tanpa tambahan:

- "Fri fragt over 499 kr." / "30 dags returret" / "Betal nemt med Klarna"
- "Shop" / "New Arrivals" / "Soft gifts" / "Journals" / "Morrow Objects North" / "English"
- "Morrow Objects North NEWSLETTER" / "Sign up for 10% off your first order, early access, news and much more." / "First name" / "E-mail" / "SUBSCRIBE"
- "News" / "The latest additions. Fresh colours and new shapes for the everyday and the moments in between." / "Filter" / "NEW" / "Pinstripe Rug" / "Iris & bistre" / "From 950 kr." / "Percale Bed Linen Set" / "Ivory, lavender & mint" / "From 995 kr." / "Puffy Blanket" / "Wine" / "1,100 kr." / "Percale Duvet Cover" / "Creme & ink" / "From 799 kr."

## 8. Animasi

- Satu gerak terverifikasi: pesan announcement bar berganti antar load/scroll. Scroll tidak menimbulkan gerak yang teramati (halaman tetap di hero, terhalang modal). Hover "Shop" tidak teramati karena ditolak sebagai tertutup modal.

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Page load / time passing | Announcement bar | Teks berubah antar load: "Fri fragt over 499 kr." / "30 dags returret" / "Betal nemt med Klarna" | Terverifikasi | tidak tercatat | Perubahan teks diskret antar load (preseden carousel/slide); interval rotasi tidak terukur |
| 2 | Scroll | Homepage | Tidak ada gerak terlihat; halaman tetap di hero (terhalang modal cookie) | BELUM | tidak tercatat | Tidak adanya gerak bukan gerak; terminal terblokir, terminal-only |
| 3 | Hover ×2 | Tautan header "Shop" | Tidak ada efek teramati; hover ditolak karena tertutup modal cookie | BELUM | tidak tercatat | Terminal terblokir, terminal-only |
| 4 | Hover / scroll-reveal lain | — | Tidak teramati di balik modal | BELUM | tidak tercatat | Terminal terblokir, terminal-only |

Terverifikasi: 1 animasi. BELUM: 3 animasi.

## 9. Halaman kedua

- New Arrivals (https://morrowobjectsnorth.example) sebagai view terpisah di file yang sama: "News" — "The latest additions. Fresh colours and new shapes for the everyday and the moments in between." — "Filter" — "NEW" — "Pinstripe Rug" / "Iris & bistre" / "From 950 kr." — "Percale Bed Linen Set" / "Ivory, lavender & mint" / "From 995 kr." — "Puffy Blanket" / "Wine" / "1,100 kr." — "Percale Duvet Cover" / "Creme & ink" / "From 799 kr."

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- STAND-IN (Wajib): announcement bar berputar (r1, Terverifikasi) dibangun sebagai bar berputar dengan siklus JavaScript. NILAI INTERVAL STAND-IN: 5 detik per pesan (satu pesan tampil 5 detik lalu berganti ke pesan berikutnya, berputar di antara 3 pesan). Nilai 5 detik ini adalah pilihan drafting, BUKAN nilai terukur situs asli — durasi di §8A tetap "tidak tercatat".
- PARTIAL cookie #27: modal cookie fullscreen menutupi halaman di setiap load; section homepage di bawah hero TIDAK teramati dan TIDAK dibangun. Yang dibangun hanya yang tertangkap: announcement bar, header, foto hero, fly-out newsletter, halaman New Arrivals.
- KOREKSI dari inspeksi terminal: homepage terblokir di terminal — HTTP 403, halaman verifikasi Cloudflare ("Verifying your connection…"), STOP tanpa retry/bypass, tidak ada CSS situs yang berhasil diunduh dan tidak ada nilai CSS terukur. Padahal cek silang parent ~11:02 Makkah mendapat HTTP 200, 265.694 B ("Fri fragt" 1×, "Morrow Objects North" 11×). Perbedaan ini dicatat apa adanya — blokir terminal bersifat intermiten; tidak ada retry yang dilakukan.
- Rotasi announcement bar dan durasi modal Cookiebot/Usercentrics tidak dapat diperiksa dari terminal — keduanya hidup di balik challenge Cloudflare / SDK eksternal.
- Hover "Shop" di-hover 2× — ditolak sebagai tertutup modal cookie; tidak ada efek yang teramati.
- Scroll dicoba — halaman tidak bergerak (terhalang modal).

## 12. Yang TIDAK direplika / tidak teramati

- Modal cookie fullscreen — TIDAK dibangun sebagai modal/banner di build. Teks modal hanya dicatat di sini (§12 saja): "Morrow Objects North" / "Cookiebot" / "by Usercentrics" / "Consent" / "Details" / "About" / "This website uses cookies" / "We use cookies to personalise content and ads, to provide social media features and to analyse our traffic. We also share information about your use of our site with our social media, advertising and analytics partners who may combine it with other information that you've provided to them or that they've collected from your use of their services." / "Customize >" / "Allow all"
- Section homepage di bawah hero — tidak teramati di balik modal; tidak dibangun.
- Foto hero (adegan interior: bathrobe pink, ubin bermotif, handuk bergaris) — diganti placeholder berlabel "[GAMBAR — foto hero dua panel]".
- Teks yang hanya dari page-data/API — tidak ada yang dikutip; semua teks di atas dari screenshot.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 29 Nov 2026 (cara Moy: curl homepage 1× dengan browser user-agent Mozilla/5.0 … Chrome/120.0.0.0). **Homepage DIBLOKIR: HTTP 403, 10.463 B.** Isi balasan 403 adalah halaman verifikasi Cloudflare — `<title>Verifying your connection...</title>`, `<h1>Your connection needs to be verified before you can proceed</h1>`, `meta http-equiv="refresh" content="360"`. Ini halaman challenge bot, bukan homepage Morrow Objects North. **BLOKIR, STOP tanpa retry/bypass** sesuai metode. Tidak ada CSS situs yang berhasil diunduh, tidak ada nilai CSS terukur. File mentah hanya di /tmp/bongusta-cek, sudah dihapus setelah selesai.

- Catatan: cek silang parent ~11:02 Makkah mendapat HTTP 200, 265.694 B ("Fri fragt" 1×, "Morrow Objects North" 11×) — terminal kali ini ditolak; perbedaan ini dicatat apa adanya, tanpa retry. Blokir bersifat intermiten.
- Catatan: rotasi announcement bar (3 pesan: "Fri fragt over 499 kr." / "30 dags returret" / "Betal nemt med Klarna") dan durasi modal Cookiebot/Usercentrics tidak dapat diperiksa dari terminal — keduanya hidup di balik challenge Cloudflare / SDK eksternal.

### Nilai CSS terukur

- Tidak ada.

### CATATAN PEMETAAN §8A

- r1 announcement bar berputar (TERVERIFIKASI) — **bukan kandidat fill.** Tidak ada nilai terminal: homepage terblokir 403, interval rotasi tidak terukur.
- r2 scroll tanpa gerak (BELUM) — **terminal-only, bukan kandidat fill.** Tidak ada nilai terminal (terblokir).
- r3 hover Shop terhalang modal (BELUM) — **terminal-only, bukan kandidat fill.** Tidak ada nilai terminal (terblokir).
- r4 hover/scroll-reveal lain (BELUM) — **terminal-only, bukan kandidat fill.** Tidak ada nilai terminal (terblokir).
