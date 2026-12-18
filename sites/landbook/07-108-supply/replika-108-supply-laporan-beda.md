# LAPORAN PERBEDAAN — Replika vs Situs Asli: Stillwater Goods 40
# URL: https://stillwatergoods40.example
# JENIS SITUS: E-commerce (toko template: template website dan motion)
# Tanggal observasi: 22 Nov 2026 (research 15:08–15:18 WIB; Fase 0 19:31–19:34 WIB)
# Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (8 gerakan terdokumentasi, 3 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live batch 26 (15 gerakan terverifikasi, 2 TIDAK terverifikasi, 5 belum teramati) — video NEWS & kartu Motion tidak main di browser ini; H1 teramati: "Good templates make better websites."
# Catatan: hex yang dipublikasikan Pagefolio adalah verbatim; hex lain perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/pagefolio/07-stillwatergoods40/stillwatergoods40/) terhadap dokumen
# spesifikasi Fase 2 (replika-stillwatergoods40-spesifikasi.md) dan berkas observasi
# (pagefolio-research-2026-11-22.md §7; pagefolio-fase-0-batch1-2026-11-22.md §07),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan
# berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK
# dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 24).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi,
# bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 28 KB), web.html (8 KB), motion.html (10 KB), bailey-hart.html (9 KB)
- Parse HTML: keempat file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: 59/59 string kunci terkonfirmasi ada di index.html
  (termasuk "Get All Access $399 $199.50", "Black Friday · Everything 50% off Until
  Dec 1", "Stillwater Goods 40 makes templates and tools for designers…", "Most loved",
  "Bailey Hart", "$49" / "$24.50", "Human Home", "Free", "Helios Solar",
  "People Work", "Your design in a real photo", "It's all about the details…",
  "Kind words. 3,700+ templates in good hands.", "12 Featured on Siteflow",
  "25 Featured on Pagefolio", "One payment. Own it all.", "Mockup Gem Pro",
  "Payment via Payrail", "Wallet Pay / CardTwo / CardOne / CardThree / PayWallet",
  "© 2026 Made in Poland", "@stillwatergoods40", "Fonts used: Stillgrot, Stillmono",
  "Your device Linux · 1919x998 — Show me the grid").
  Dua string yang tampak "hilang" pada cek mentah ("Black Friday · …" dan
  "Kind words. …") terkonfirmasi ADA di teks render (terpisah tag <b> / <br> saja).
- Yang paling merusak kemiripan: teks lengkap H1 hero TIDAK terekam di observasi
  (hanya fragmen saat animasi huruf demi huruf) sehingga replika memakai placeholder
  bertanda; dan isi listing /web, /motion, serta halaman detail Bailey Hart sebagian
  besar tidak terekam sehingga halaman-halaman itu sebagian besar placeholder.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero | H1 lengkap (menganimasikan huruf demi huruf; hanya fragmen yang terlihat di capture pertama) | Placeholder "[H1 — text not captured in observation — see specification §12.]" dengan animasi huruf demi huruf yang sama | Observasi ulang hero dan salin teks H1 lengkap verbatim, lalu ganti placeholder. Jangan mengarang H1 | Critical |
| 2 | Homepage | Hero | Foto asli: laptop di meja kayu, mug merah, di dalam frame sudut besar dengan margin halaman | Stand-in SVG/gradien (siluet laptop + mug merah di atas gradien cokelat kayu) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 3 | /web | Listing kategori | Daftar template Web | Hanya heading "Web" + placeholder "[Category listing content for /web not captured…]" | Observasi ulang halaman /web dan catat produk, harga, dan format kartunya verbatim, lalu bangun listingnya | High |
| 4 | /motion | Listing kategori | Daftar template Motion | Hanya satu kartu (Sweep Carousel, motion template, Nov 19 2026) + placeholder untuk sisanya; harga Sweep Carousel pun tidak terekam | Observasi ulang halaman /motion dan catat seluruh listing + harga verbatim, lalu lengkapi | High |
| 5 | Detail template | Bailey Hart | Halaman detail lengkap (galeri, deskripsi, varian/platform, ulasan, terkait) | Hanya nama "Bailey Hart", harga $49 → $24.50, tombol Buy, dan placeholder untuk galeri/deskripsi/dll | Observasi ulang halaman detail Bailey Hart dan catat isinya verbatim, lalu lengkapi | High |
| 6 | Homepage | Most loved | Produk terbagi ke tab Web / Motion / Mockups (keanggotaan tab tiap produk tertentu) | Keempat produk yang terekam ditampilkan di bawah tab Web (default); tab Motion/Mockups menampilkan placeholder | Observasi ulang: catat produk mana di tab mana, lalu pindahkan produk ke tab yang benar | Medium |
| 7 | Homepage | Most loved | Tiap kartu menampilkan tag platform (Stellar/Siteflow/Framewise/Drafta/Motionly) | Tag platform tiap kartu berupa placeholder "[platform tag — not recorded]" | Observasi ulang dan catat tag platform tiap produk, lalu isi | Medium |
| 8 | Homepage | Intro hitam | Paragraf lengkap + tombol pill kategori berlabel | Hanya kalimat awal "Stillwater Goods 40 makes templates and tools for designers…" + placeholder kelanjutan dan placeholder baris pill kategori | Observasi ulang dan salin kelanjutan paragraf + label tiap tombol pill verbatim | Medium |
| 9 | Homepage | Mockup Gem | Section lengkap (gambar, tombol, harga, deskripsi) | Hanya judul "Mockup Gem" + baris "Your design in a real photo" + visual stand-in + placeholder | Observasi ulang section Mockup Gem dan catat isinya verbatim | Medium |
| 10 | Homepage | Details carousel | Empat kartu dengan isi (teks/gambar/animasi) + tombol Pause yang menjeda sesuatu di kartu | Empat kartu dengan judul benar + isi placeholder + tombol Pause yang menjeda animasi shimmer stand-in dan berganti label jadi "Play" | Observasi ulang: catat isi tiap kartu dan apa yang dijeda tombol Pause; samakan perilaku Pause yang sebenarnya | Medium |
| 11 | Homepage | Testimoni | Kutipan testimoni individual (nama, peran, isi) | Hanya judul "Kind words. 3,700+ templates in good hands." + badge + placeholder kutipan | Observasi ulang dan salin kutipan testimoni verbatim | Medium |
| 12 | Homepage | Pricing | Section pricing dengan tombol CTA (teks tidak terekam) | Judul, harga, isi, dan metode bayar lengkap; tombol CTA DITIADAKAN + placeholder catatan | Observasi ulang dan catat teks tombol CTA, lalu tambahkan | Medium |
| 13 | Semua halaman | Nav | Href Mockups / Visuals / Tools / Freebies / Sign in (tidak diverifikasi satu per satu di Fase 0) | Tautan-tautan itu memakai href="#" (tautan mati) | Verifikasi href tiap tautan dari situs asli dan perbaiki | Medium |
| 14 | Semua halaman | Footer | Halaman /notes dan /faq ADA (tautan terverifikasi) | Tautan Notes/FAQ memakai href="#" — halaman tidak dibangun di pass ini | Bangun halaman /notes dan /faq bila masuk dalam cakupan pass berikutnya (di luar urutan replikasi pass ini) | Medium |
| 15 | Semua halaman | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: menu disembunyikan, grid 1 kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 16 | Homepage | Hero-switcher | Klik tombol "Show …" menukar template yang dipamerkan (apa tepatnya yang berubah tidak terekam) | Klik hanya mengganti label showcase ("Bailey Hart" / "Mockup Gem" / dst); visual stand-in tidak berubah | Observasi ulang apa yang berubah per tombol (preview/gambar) dan samakan | Medium |
| 17 | Homepage | Banner Black Friday | Pill di bawah (apakah fixed saat scroll tidak terekam) | Banner dibuat fixed di bawah viewport | Verifikasi apakah banner fixed atau statis saat scroll; samakan | Low |
| 18 | Semua halaman | Footer — grid overlay | Tombol "Show me the grid" mengaktifkan overlay grid (pola grid persis tidak dideskripsikan) | Overlay berupa garis vertikal berulang 12 kolom; string perangkat dirender live via JS | Observasi ulang pola overlay grid yang sebenarnya dan samakan | Low |
| 19 | Semua halaman | Footer — subscribe | Form subscribe email (placeholder field dan teks tombol tidak terekam) | Input dengan placeholder "[email address — not captured]" + tombol "[Subscribe — not captured]"; submit tidak mengirim ke mana-mana | Observasi ulang placeholder dan teks tombol, lalu isi; sambungkan submit bila ada endpoint yang teramati | Low |
| 20 | Semua halaman | Footer — kolom tautan | Kolom tautan selain Notes / FAQ / kategori tidak terekam | Dua kolom (Links: Notes, FAQ; Categories) + placeholder catatan | Observasi ulang kolom tautan footer dan lengkapi | Low |
| 21 | Semua halaman | Tipografi | Font Stillgrot + Stillmono (nama dipublikasikan di footer situs) | Nama font dipakai sebagai acuan; tidak ada file webfont berlisensi yang disematkan — dipakai system stack (Helvetica/Arial + ui-monospace) sebagai pendekatan | Bila file/lisensi font tersedia secara sah, sematkan Stillgrot + Stillmono; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 22 | Semua halaman | Warna | Hex lime tombol "Get All Access" tidak dipublikasikan | Dipakai ~#D7F74A (perkiraan visual) | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |
| 23 | Homepage | News rail | Tiga item (judul + tanggal); format item (gambar/thumbnail/tautan) tidak terekam | Tiga item teks (judul + tanggal + tag "Motion template" untuk Sweep Carousel) tanpa thumbnail | Observasi ulang format tiap item news rail dan samakan | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Nav pill mengambang: bar hitam rounded-full, logo "Stillwater Goods 40", menu Web / Motion / Mockups / Visuals / Tools / Freebies berurutan, "Sign in", tombol lime "Get All Access $399 $199.50" dengan $399 dicoret.
- Banner Black Friday: "Black Friday · Everything 50% off Until Dec 1", bisa ditutup dengan × (snapshot 22 Nov 2026).
- Hero: foto full-bleed dalam frame sudut besar dengan margin halaman; tombol hero-switcher "Show Bailey Hart / Mockup Gem / People Work / Grainwash"; H1 menganimasikan huruf demi huruf (model animasi dipertahankan; teksnya placeholder bertanda — lihat item 1).
- News rail: "Sweep Carousel" (motion template, Nov 19 2026), "A New Chapter" (Nov 13), "Radio Stillwater Goods 40 Vol. 1" (Nov 11) — tanpa tambahan tahun pada dua item terakhir, sesuai catatan.
- Intro hitam: paragraf "Stillwater Goods 40 makes templates and tools for designers…" dengan scroll-linked word reveal abu-abu ke putih kata demi kata.
- "Most loved": judul, tab Web / Motion / Mockups, tombol Previous / Next, kartu dengan harga (Bailey Hart $49 → $24.50, Human Home Free, Helios Solar $49 → $24.50, People Work $49 → $24.50) dan tombol View / Buy.
- Mockup Gem: "Your design in a real photo".
- Details: "It's all about the details…" + empat kartu ("Built as a system", "Made for the next person", "Calm over clever", "Who makes it"), masing-masing dengan tombol Pause sendiri.
- Testimoni: "Kind words. 3,700+ templates in good hands." + badge "12 Featured on Siteflow" dan "25 Featured on Pagefolio".
- Pricing sebagai section homepage (bukan halaman terpisah): "One payment. Own it all.", All Access $399 → $199.50, isi (every template, Mockup Gem Pro, everything released later), "Payment via Payrail", metode Wallet Pay / CardTwo / CardOne / CardThree / PayWallet.
- Footer: "© 2026 Made in Poland", Photogram @stillwatergoods40, "Fonts used: Stillgrot, Stillmono", tombol "Your device Linux · 1919x998 — Show me the grid" (string perangkat dirender live; teks observasi dipakai sebagai fallback).
- Yang TIDAK ADA tetap tidak ada: tidak ada halaman pricing terpisah, loader, video/audio/peta/3D, pengalih bahasa, toggle gelap/terang, popup, banner cookie, kolom pencarian, komentar, widget chat, atau tombol "back to top".

## Sisa pekerjaan verifikasi
24. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
25. Observasi ulang untuk menutup item 1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12 (teks H1, listing /web dan /motion, detail Bailey Hart, keanggotaan tab, tag platform, kelanjutan intro, label pill kategori, isi Mockup Gem, isi kartu details, kutipan testimoni, teks tombol CTA pricing).

## Batasan yang jujur
- Isi di balik login (Sign in / akun, unduhan yang dibeli): TIDAK dibangun — hanya tampilan luar yang tercatat.
- Data live: harga per template, harga bundle $199.50, dan banner Black Friday adalah SNAPSHOT 22 Nov 2026 di situs asli; di replika tampil sebagai nilai snapshot itu, bukan live.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in (siluet/gradien) dan mencatatnya sebagai perbedaan (item 2).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 15), bukan ditebak.
