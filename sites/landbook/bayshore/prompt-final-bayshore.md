Bangun ulang website ClearLedger Systems agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.
# SPESIFIKASI REPLIKA — ClearLedger Systems

- URL: https://clearledgersystems.example (termbuat sebagai https://clearledgersystems.example — redirect ke www.)
- JENIS SITUS: Company profile / AI platform untuk legal & compliance
- Tanggal observasi: 27 Nov 2026 (09:45–09:46 +03)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: ClearLedger Systems
- URL: https://clearledgersystems.example — termuat sebagai https://clearledgersystems.example (redirect ke www.)
- Judul tab homepage: "ClearLedger Systems | The AI Foundation for Legal and Compliance"
- Bahasa: Inggris seluruhnya. Tidak ada pemilih bahasa.
- Jenis: company profile / AI platform — "The AI Foundation for Legal and Compliance".

## §2. PETA SITUS

- Banyak halaman.
- / (homepage) — termuat.
- /pricing — 404 (identik dengan keempat path lainnya; satu 404 bersama).
- /about — 404 (identik).
- /blog — 404 (identik).
- /contact — 404 (identik).
- /careers — 404 (identik).
- Footer menautkan "Careers", "Manifesto", "LinkedIn", "Imprint", "Privacy Policy" — tujuan tautan TIDAK diklik saat observasi; kelima path yang diuji semuanya 404, jadi tautan footer kemungkinan juga mengarah ke halaman yang belum ada / 404.

## §3. DESAIN GLOBAL

- Latar: gradient biru (#1E3A8A → #3B82F6 perkiraan) untuk hero; putih (#FFFFFF) untuk section isi; hitam (#111111 perkiraan) untuk CTA dan footer.
- Teks: putih di atas gradient biru / hitam; hitam / gelap di atas putih.
- Font: sans-serif grotesque, berat regular–medium; H1 besar; heading section huruf kapital sebagian.
- Layout: konten tengah dengan padding sisi; kartu grid; footer dengan tautan.
- Radius sudut: kecil (8–12 px). Garis pemisah: tipis abu-abu.

## §4. HEADER / NAVIGASI

- Bar header: logo "ClearLedger Systems" + tautan navigasi (Manifesto, Careers, LinkedIn) + tombol CTA.
- Perilaku saat scroll: sticky / fixed — bar header tetap terlihat di atas saat scroll; teks putih di atas hero gradient biru berubah menjadi gelap saat masuk section terang.
- TIDAK ADA loader.

## §5. HOMEPAGE — HERO

- Visual: gradient biru dengan judul besar dua baris + teks pengantar + tombol CTA; tidak ada foto orang.
- H1 persis (2 baris): "The AI Foundation for Legal and Compliance".
- Teks pengantar (diringkas): AI untuk tim legal dan compliance — menjawab permintaan dalam hitungan detik, dengan keamanan enterprise.
- Tombol CTA: "Book a call" dan "Copy email" — alamat email di balik tombol "Copy email" TIDAK terlihat; TIDAK diklik.

## §6. HOMEPAGE — URUTAN SECTION

1. Header + hero (lihat §5).
2. "Your requests, answered in seconds." — contoh prompt (lihat §7).
3. "The AI Frontdoor: How it works." — 4 langkah (lihat §7).
4. Statistik (lihat §7).
5. "One Platform for All Rules." — 4 kolom (lihat §7).
6. Leadership (lihat §7).
7. "Safe and Secure" — 4 item (lihat §7).
8. CTA — "Move forward with confidence." (tombol "Book a call" + "Copy email").
9. Footer (lihat §9).

## §7. HOMEPAGE — DETAIL SECTION

- "Your requests, answered in seconds." — contoh prompt terlihat di screenshot, sebagian tertutup privacy dialog; contoh prompt TIDAK ada di page text — isi prompt TIDAK terverifikasi per kata.
- "The AI Frontdoor: How it works." — 4 langkah: "01 Intake", "02 Understanding", "03 Decision", "04 Resolution". Section ini HANYA terlihat di screenshot, TIDAK ada di page text — deskripsi langkah HANYA sebagian terbaca dan sebagian tertutup dialog. Di build, hanya heading + nama langkah yang dibangun, TANPA deskripsi yang dikarang.
- Statistik (ditulis APA ADANYA; TANPA sumber / tanggal — dicatat):
  - "30+ minutes saved per request"
  - "80% resolved instantly"
  - "90% less escalation"
  - "24/7 availability"
- "One Platform for All Rules." — 4 kolom: "All Enterprises", "Pharma", "Finance", "Defense".
- Leadership (3 orang):
  - "Paul F. Welter"
  - "Philipp Wiegand"
  - "Erik Krauter"
- "Safe and Secure" — 4 item: "ISO 27001", "Hosted in the EU", "Cloud or on-premise", "EU GDPR and AI Act".
- CTA: "Move forward with confidence." — tombol "Book a call" dan "Copy email" (email di balik tombol TIDAK terlihat — JANGAN dikarang).
- Harga: TIDAK ADA harga di mana pun. TIDAK ADA email, telepon, atau alamat di mana pun.

## §8. SUBPAGE

### /pricing, /about, /blog, /contact, /careers — SATU 404 bersama

- Kelima path: https://clearledgersystems.example /about, /blog, /contact, /careers — semuanya menampilkan halaman 404 yang IDENTIK, tanpa redirect.
- Judul tab: "Not Found".
- H1: "Page Not Found".
- Pesan: "The page you are looking for doesn't exist or has been moved".
- Visual: ikon dokumen hitam dengan tanda seru putih ("!").
- Header + footer + privacy dialog tampil normal (sama seperti homepage).
- Di build, kelima path memakai 404.html yang sama (satu 404 bersama).

## §9. FOOTER

- Footer hitam: tautan "Careers", "Manifesto", "LinkedIn", "Imprint", "Privacy Policy".
- "© ClearLedger Systems 2026 All Rights Reserved".
- TIDAK ADA alamat email, nomor telepon, atau alamat pos di footer. TIDAK ADA alamat kantor di halaman mana pun yang diamati.

## §10. KOMPONEN & INTERAKSI

- Header: sticky; teks putih di hero → gelap di section terang.
- Privacy dialog: kotak hitam bawah-tengah di SEMUA halaman, tetap saat scroll, menutupi tengah-bawah viewport; TIDAK diklik.
- Tombol "Copy email": TIDAK diklik — email TIDAK terlihat.
- Tombol "Book a call": TIDAK diklik.
- Contoh prompt / demo interaktif: TIDAK diklik.
- Navigasi header: TIDAK diklik.
- Loader: TIDAK ADA. Dialog cookie lain: TIDAK ADA.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header sticky (putih di hero → gelap di seksi terang) | Scroll | Bar header tetap terlihat di atas saat scroll; teks putih di atas hero gradient biru berubah menjadi gelap saat masuk section terang | .nav_component transition 300ms color ease, 300ms background ease (inline <style>) | Terverifikasi |
| 2 | Privacy dialog hitam bawah-tengah (tetap saat scroll) | Load | Kotak hitam "We use privacy-friendly, cookie-free analytics…" di bawah-tengah muncul di setiap halaman dan tetap di tempatnya saat scroll; menutupi tengah-bawah viewport (termasuk contoh prompt dan footer); TIDAK diklik | Tidak ditiming | Terverifikasi |
| 3 | Tombol "Copy email" di CTA | Klik | Tombol "Copy email" ada di CTA; alamat email di balik tombol TIDAK terlihat; TIDAK diklik — hasil klik TIDAK terverifikasi | tombol utama (.button_main_element): transition all .2s ease (CSS) | BELUM terverifikasi |
| 4 | Tombol "Book a call" di CTA | Klik | Tombol "Book a call" ada di CTA; TIDAK diklik — tujuan TIDAK terverifikasi | tombol utama (.button_main_element): transition all .2s ease (CSS) | BELUM terverifikasi |
| 5 | Navigasi header (Manifesto / Careers / LinkedIn) | Klik | Tautan header ada; TIDAK diklik — tujuan TIDAK terverifikasi | dropdown/menu buka-tutup 400ms; menuOpen 400ms ease-in-out (inline <style>) | BELUM terverifikasi |
| 6 | Contoh prompt / demo interaktif ("Your requests, answered in seconds.") | Klik | Section dan contoh prompt terlihat di screenshot; TIDAK ada di page text dan sebagian tertutup dialog; TIDAK diklik — perilaku TIDAK terverifikasi | visual produk (.product_visual_item): opacity 600ms (inline <style>) | BELUM terverifikasi |
| 7 | Loader / splash screen | Load | Tidak ada loader atau pesan "loading" yang terlihat di load pertama maupun reload homepage dan kelima path | Tidak ada | TIDAK ada |
| 8 | Dialog cookie / banner persetujuan (selain privacy dialog) | Load | Tidak ada dialog cookie lain; satu-satunya dialog adalah privacy dialog hitam bawah-tengah (lihat baris 2) | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 2 gerakan. Belum teramati: 4 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §11. ALUR

- Homepage: "Book a call" / "Copy email" — TIDAK diklik.
- TIDAK ADA form, sign-in, atau transaksi.

## §12. YANG BELUM PASTI

- Deskripsi langkah "The AI Frontdoor" (01 Intake / 02 Understanding / 03 Decision / 04 Resolution) — hanya sebagian terbaca di screenshot dan sebagian tertutup dialog; TIDAK dibangun sebagai deskripsi.
- Isi contoh prompt di "Your requests, answered in seconds." — tidak ada di page text, sebagian tertutup dialog.
- Alamat email di balik tombol "Copy email" — TIDAK terlihat.
- Tujuan tautan footer (Careers, Manifesto, LinkedIn, Imprint, Privacy Policy) — TIDAK diklik; kelima path yang diuji semuanya 404.
- Sumber / tanggal statistik ("30+ minutes saved per request", "80% resolved instantly", "90% less escalation", "24/7 availability") — TIDAK tercantum di halaman.
- Tampilan mobile / tablet TIDAK terverifikasi.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearledgersystems.example — dicek terminal 27 Nov 2026, homepage 107.997 byte, CSS 2 file, total 175.341 karakter (ClearLedger Systems.webflow...opt.css 136.723 + shared 38.628) + 8 blok <style> inline.
- Font: "Scto Grotesk A" (primary) + Cinzel (secondary), Arial, sans-serif; tidak ada woff2 di HTML mentah (font dimuat Webflow).
- Warna token: #1b1b1a, #2e558b (biru), #eacba6 (beige), #f2efeb (pale), #d5cdc1.
- Prompt box / elemen utama: H1 clamp(2.5rem → 4.5rem) = 40px HP → 72px desktop; `.nav_component` transition 300ms color ease, 300ms background ease; tombol utama `.button_main_element` transition all .2s ease.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Header/nav (.nav_component) | 300ms | color/background ease | inline <style> |
  | Tombol utama (.button_main_element) | .2s | ease | transition all .2s ease, CSS |
  | Dropdown/menu nav buka-tutup | 400ms | ease-in-out (menuOpen) | --nav--dropdown-open-duration / --nav--menu-open-duration, inline <style> |
  | Hero reveal | 1.6s, stagger .3s | linear(...) kurva panjang | [data-animate="hero"], inline <style>; keyframe hero-reveal: opacity 0 + blur 10px + translateY 20% → 1 |
  | Parallax marmer | scroll-driven (view-timeline, cover 0%–100%) | ease-in-out | animation: parallax, translateY 0% → -16%, inline <style> |
  | Visual produk (.product_visual_item) | 600ms | opacity | inline <style> |
  | Footer link underline | .3s | ease | .footer_bottom_link_wrap, inline <style> |
  | Spinner lightbox | .8s | linear infinite | .w-lightbox-spinner (bukan loader halaman) |
- Layout & mobile: breakpoint max-width 479/767/991px (Webflow); H1 40px HP → 72px desktop.
- Yang BELUM TERAMATI: durasi transisi dialog privasi (widget consentbanner/consentmanage, diinjeksikan JS); durasi demo interaktif prompt (selain opacity 600ms visual); 0 `<video>` di HTML mentah.
- Catatan: hero reveal 1.6s + parallax scroll-driven TIDAK punya baris §8A (tidak ada baris hero di tabel) — dicatat di sini saja, tidak ditambah baris baru; status §8A tidak diubah.
