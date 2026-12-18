# SPESIFIKASI REPLIKA — BriefcaseOps North

- URL: https://briefcaseopsnorth.example
- JENIS SITUS: Situs perusahaan — platform IP / "BriefcaseOps North" di era AI (single hero scroll-driven)
- Tanggal observasi: 27 Nov 2026 (11:06–11:09 +03)
- Catatan: hex adalah perkiraan visual.

### §8A — ANIMASI & GERAKAN

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header hilang saat scroll | Scroll | Header (logo "BriefcaseOps North", Home, Mission, pill "Contact") terlihat penuh di atas halaman, lalu hilang sepenuhnya dari screenshot begitu halaman di-scroll; kembali terlihat saat kembali ke atas (Home) | Tidak ditiming | Terverifikasi |
| 2 | Pernyataan hero berganti saat scroll | Scroll | Satu hero pinned full-screen; tiap langkah scroll mengganti pernyataan putih di kiri bawah dengan pernyataan berikutnya: 1 "IP has a problem in the age of AI." &rarr; 2 "Replication means infinite copies." &rarr; 3 "BriefcaseOps North turns IP into living systems." &rarr; 4 "Where BriefcaseOps North can be seen." &rarr; 5 "Where BriefcaseOps North lives." | Tidak ditiming | Terverifikasi |
| 3 | Bentuk hitam di tengah berubah bentuk | Scroll | Bentuk hitam besar di tengah layar berubah seiring pernyataan: dua lingkaran besar terpisah (seperti sepasang mata) &rarr; bergabung menjadi bentuk jam pasir/dumbbell vertikal &rarr; blob hitam bercabang yang lebih besar | Tidak ditiming | Terverifikasi |
| 4 | Teks hero muncul setelah delay singkat | Load / Reload | Segera setelah load pertama dan setelah reload, area hero hanya menampilkan gradient dan bentuk hitam; teks pernyataan belum terlihat, lalu muncul setelah delay singkat / pada scroll pertama | Tidak ditiming | Terverifikasi |
| 5 | Gradient latar bergeser tone | Scroll | Latar gradient pink-ke-ungu bergeser halus nadanya seiring sequence pernyataan maju | Tidak ditiming | Terverifikasi |
| 6 | Bentuk hitam mengikuti kursor / auto-play | Scroll / Waktu | Tidak terukur apakah bentuk hitam mengikuti kursor, berjalan otomatis tanpa scroll, atau hanya berubah karena scroll | Tidak ditiming | BELUM terverifikasi |
| 7 | Durasi / easing transisi pernyataan & morph | Scroll | Tidak ada durasi, easing, atau frame timing yang diukur untuk pergantian teks, morph bentuk, dan pergeseran gradient | Tidak ditiming | BELUM terverifikasi |
| 8 | Perilaku link "Continue" ke /mission | Klik | Link "Continue" ada di page (href /mission, teks berulang "Continue Continue Continue") tapi TIDAK terlihat di screenshot mana pun — bentuk visual, posisi, dan perilakunya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Loader / splash screen | Load | Tidak ada spinner, splash screen, atau layar loading yang terlihat di homepage, reload, maupun kelima path | Tidak ada | TIDAK ada |
| 10 | Cookie dialog / banner | Load | Tidak ada banner cookie atau dialog persetujuan yang muncul di halaman mana pun | Tidak ada | TIDAK ada |
| 11 | Pop-up / modal | Load / Scroll | Tidak ada pop-up newsletter, modal, atau dialog lain yang muncul selama observasi | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 3 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §1. IDENTITAS

- Nama situs: BriefcaseOps North (wordmark "BriefcaseOps North" + mark nodes-and-dots)
- URL: https://briefcaseopsnorth.example (tanpa redirect; trailing slash)
- Judul tab homepage: "Home | BriefcaseOps North"
- Bahasa: Inggris.
- Jenis: situs perusahaan — platform yang mengubah IP menjadi "living systems" lewat BriefcaseOps North, di era AI.

## §2. PETA SITUS

- / (homepage — SATU hero pinned full-screen; konten lebih lanjut di balik link "Continue" ke /mission yang TIDAK diklik).
- /pricing — 404 bermerek (satu 404 bersama dengan /about, /blog, /careers).
- /about — 404 bermerek (satu 404 bersama dengan /pricing, /blog, /careers).
- /blog — 404 bermerek (satu 404 bersama dengan /pricing, /about, /careers).
- /contact — LOADS (headline visual "Share the vision?" + "Let's connect.", email hello@briefcaseopsnorth.example, form).
- /careers — 404 bermerek (satu 404 bersama dengan /pricing, /about, /blog).
- /mission — disebut di header dan sebagai tujuan "Continue", TIDAK diobservasi (bukan salah satu dari lima path, link tidak diklik).
- Navigasi header: mark nodes-and-dots putih + "BriefcaseOps North" kiri; "Home", "Mission" kanan + pill "Contact" (ungu-biru solid).

## §3. DESAIN GLOBAL

- Latar: gradient lembut pink-ke-ungu (pink kiri atas/tengah, ungu bawah dan kanan) dengan band diagonal pink di bagian atas; bentuk hitam besar di tengah.
- Teks: putih untuk pernyataan hero; hitam untuk teks di atas gradient pada halaman 404.
- Font: sans-serif modern, besar untuk pernyataan hero.
- Layout: hero pinned full-screen; tidak ada footer di homepage.
- Radius sudut: besar untuk pill "Contact" dan tombol "Send".

## §4. HEADER / NAVIGASI

- Header TIDAK sticky: terlihat penuh di atas halaman; begitu halaman di-scroll (scroll atau PageDown), header hilang sepenuhnya dari screenshot; kembali terlihat saat kembali ke atas (Home).
- Isi: mark nodes-and-dots + "BriefcaseOps North" kiri; "Home", "Mission", pill "Contact" kanan. Tidak ada search box, menu button, atau sign-in link.

## §5. URUTAN SECTION HOMEPAGE

1. Hero pinned full-screen (SATU-SATUNYA section yang terjangkau dengan scroll) — scrolling memajukan sequence 5 pernyataan putih di kiri bawah, satu demi satu:
   1. "IP has a problem in the age of AI."
   2. "Replication means infinite copies."
   3. "BriefcaseOps North turns IP into living systems."
   4. "Where BriefcaseOps North can be seen."
   5. "Where BriefcaseOps North lives."
   - Bentuk hitam besar di tengah berubah seiring pernyataan: dua lingkaran besar terpisah (seperti sepasang mata) → bergabung menjadi bentuk jam pasir/dumbbell vertikal → blob hitam bercabang yang lebih besar. Gradient latar bergeser halus nadanya.
   - TIDAK ADA H1 di homepage — pernyataan hero adalah teks biasa, bukan heading.
   - TIDAK ADA paragraf hero, subheading, tombol CTA, harga, atau footer di homepage.
   - Link "Continue" (href /mission, teks berulang "Continue Continue Continue") ADA di page tapi TIDAK terlihat di screenshot mana pun — bentuk visual dan posisinya tidak terverifikasi.
   - Scroll berulang, PageDown, dan End semuanya berhenti di pernyataan kelima "Where BriefcaseOps North lives." — tidak ada section, heading, gambar, atau footer lain yang muncul.

## §6. HARGA & STATISTIK

- TIDAK ADA harga, mata uang, atau paket di mana pun di homepage maupun kelima path.
- TIDAK ADA statistik, angka hitung, atau persentase di mana pun.

## §7. DETAIL HOMEPAGE

- Hero: gradient pink-ke-ungu + band diagonal pink; bentuk hitam besar di tengah; 5 pernyataan (§5). Teks pernyataan muncul setelah delay singkat setelah load/reload (awalnya hanya gradient + bentuk hitam).
- TIDAK ADA footer di homepage — tidak ada elemen footer, email, telepon, alamat, atau copyright di page text homepage. Footer ADA di /contact dan halaman 404 (§8).

## §8. SUBPAGE

- /pricing + /about + /blog + /careers — SATU 404 bermerek bersama (tanpa redirect; judul tab kosong di page — tab strip menampilkan "briefcaseopsnorth.example" dst):
  - Latar gradient pink-ke-ungu, header situs yang sama (logo "BriefcaseOps North", "Home", "Mission", pill "Contact").
  - Teks hitam di tengah: H1 "This page does not exist", dengan tautan bergaris bawah "Go to the home page" di bawahnya (tidak diklik).
  - Scroll ke bawah menampilkan footer situs (lihat bawah) di atas latar foto abstrak pink/ungu/teal.
  - TIDAK ADA konten pricing, about, blog, atau careers apa pun.
- /contact — LOADS (judul tab "Contact | BriefcaseOps North"):
  - Header dan gradient sama seperti homepage.
  - Kiri: garis putih pendek di atas, headline visual "Share the vision?" lalu "Let's connect.", dan email "hello@briefcaseopsnorth.example" di bawahnya. TIDAK ADA H1 di halaman ini.
  - Kanan: kartu form gelap semi-transparan membulat, judul "I'm interested in..." dengan 4 pilihan pill — "Partnership", "Technical", "Support", "Other" — lalu 3 field berlabel "Name", "Email", "Text", catatan privasi kecil (wording TERPOTONG di page extract: "…will be used solely for the purpose of respond…"), dan tombol pill gradient "Send" yang tampil disabled saat form kosong. TIDAK ADA yang diketik atau dikirim.
  - Footer sama seperti halaman 404 (lihat bawah).
- Footer (di /contact dan keempat halaman 404; identik di tiap halaman):
  - Kiri bawah: mark nodes putih besar dengan kata "BriefcaseOps North" di bawahnya.
  - Tengah bawah: "X @TasteLabsAI" dan "in taste-labs-ai" (LinkedIn).
  - Kanan bawah: daftar vertikal di samping tiga titik putih yang dihubungkan garis vertikal tipis: "Home", "Mission", "Contact", "Docs", "Privacy", "Terms".
  - TANPA email, telepon, alamat, atau copyright di footer.

## §9. KOMPONEN & INTERAKSI

- Hero scroll-driven: tiap langkah scroll mengganti pernyataan hero dan mengubah bentuk hitam di tengah (morph 2 lingkaran → jam pasir → blob).
- Header hilang saat scroll, muncul lagi saat kembali ke atas.
- Form /contact: 4 pill topik + 3 field + tombol "Send" disabled saat form kosong (perilaku form TIDAK terverifikasi — tidak diisi/dikirim).
- TIDAK ADA accordion, carousel, tab, atau pagination yang terverifikasi.

## §10. ALUR

- Tidak ada alur form/keranjang/checkout yang terverifikasi. Form /contact tidak diisi dan tidak dikirim saat observasi.

## §11. YANG TIDAK ADA

- TIDAK ADA H1 di homepage maupun /contact.
- TIDAK ADA section lain di homepage selain hero pinned (konten lebih lanjut ada di balik /mission yang tidak diobservasi).
- TIDAK ADA footer di homepage.
- TIDAK ADA harga, statistik, loader, cookie dialog, atau pop-up.
- /pricing, /about, /blog, /careers TIDAK ADA sebagai halaman konten — keempatnya 404 bermerek.

## §12. YANG BELUM PASTI

- Apakah ada section homepage lain dan isinya — hanya bisa dijangkau lewat "Continue" ke /mission yang TIDAK diklik; homepage yang di-scroll hanya berisi 5 pernyataan.
- Bentuk visual, posisi, dan perilaku link "Continue" (tidak terlihat di screenshot mana pun).
- Isi halaman /mission (tidak dibuka).
- Wording lengkap catatan privasi form /contact (terpotong di page extract dan terlalu kecil untuk dibaca di screenshot).
- Durasi, easing, dan pemicu (scroll vs waktu vs kursor) untuk pergantian teks hero, morph bentuk hitam, pergeseran gradient, dan hilangnya header.
- Warna gradient dan posisi elemen hanya dideskripsikan kualitatif dari screenshot; tidak ada nilai warna atau ukuran piksel yang diukur.
