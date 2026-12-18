# LAPORAN PERBEDAAN — Replika vs Situs Asli: Tidewater Goods Studio
# URL: https://tidewatergoodsstudio.example
# JENIS SITUS: Company profile / landing page (perusahaan bangunan/interior di Marche, Italia, multi-page)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 6 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live Fase 2 batch 11 (4 gerakan terverifikasi, 4 belum teramati, 3 klaim lama tidak terverifikasi di observasi; koreksi identitas: perusahaan bangunan/interior Marche, Italia — bukan restoran London).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/cssda/01-tidewater-tidewater/tidewatergoodsstudio-example/)
# terhadap dokumen spesifikasi Fase 2 (replika-tidewatergoodsstudio-example-spesifikasi.md),
# berkas observasi Fase 1 (~/workspace/design-prompts/cssda-research-2026-11-22.md,
# bagian 1) dan Fase 0 (~/workspace/replika-website/cssda-fase-0-batch1-2026-11-22.md,
# bagian 01), termasuk parse HTML dan pengecekan string verbatim otomatis.
# Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser)
# TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 12).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi,
# bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 15 KB), azienda.html, reparti.html, marchi.html
- Parse HTML: keempat file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua string kunci yang terekam terkonfirmasi ada di
  index.html — judul section (Chi Siamo, Progetti, Designer, Materiali, Materiali
  Library, News, Contatti), keempat nama desainer (Wren Plattner, Tobio Scarlo,
  Marco Bellano, Gian Sarvo), keenam kategori material (Marble, Wood, Metals,
  Glass, Leather, Fabric), "Furniture, tailored for you", "Explore the world of
  design", "Let us show you around", "Let's stay in touch — design inspiration,
  news and stories", "Tidewater Goods Studio", "Cerca", nav 9 item, sub-menu Reparti/Marchi/
  Realizzazioni, footer (Privacy, Cookie, Terms, press, Credits, Instagram,
  Facebook, LinkedIn). Reparti (6 departemen) dan Marchi (10 merek) lengkap di
  halaman masing-masing.
- Batasan terbesar pass ini: isi teks (paragraf, caption, alamat, harga/tanggal)
  untuk hampir semua section TIDAK terekam verbatim dalam observasi Fase 1/Fase 0,
  sehingga replika memakai penanda "[non registrato]" dan BUKAN teks karangan.
  Itu disengaja dan sesuai aturan Moy — tapi artinya replika ini masih jauh dari
  1:1 secara isi.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Semua section (Chi Siamo, Progetti, Materiali, Materiali Library, News, Contatti, dll.) | Paragraf isi, caption, dan teks lengkap dalam Bahasa Italia | Hanya judul section + penanda "[Testo della sezione non registrato verbatim…]" | Observasi ulang homepage, scroll section demi section, salin tiap paragraf verbatim, lalu isi section | Critical |
| 2 | Homepage | Hero | Foto interior terang, desaturasi (ruang makan, kursi kawat, pintu lengkung); nama perusahaan huruf putih besar; teks hero Italia tentang 40 tahun | Pengganti gradien + siluet pintu lengkung; nama "Tidewater Goods Studio"; teks hero diganti penanda (teks Italia persis tidak terekam) | Foto berhak cipta tidak bisa disalin mentah — pakai foto pengganti paling mirip yang berlisensi bebas. Teks hero: observasi ulang dan salin verbatim | High |
| 3 | Homepage | Hero | Di sesi live, hero tampil sebagai frame hitam (video/gambar tidak ter-paint) walau DOM termuat penuh | Replika menampilkan pengganti terang (sesuai capture CSSDA, bukan render live) | Catatan saja: replika mengikuti visual yang dimaksud (capture CSSDA), bukan frame hitam sesi live. Bila frame hitam itu perilaku asli yang konsisten, replika harus menirunya — verifikasi dengan membuka situs asli lagi | High |
| 4 | Azienda | Seluruh halaman | Isi halaman /azienda/ (teks, foto, section) | Hanya judul "Azienda" + penanda | Observasi ulang halaman Azienda dan bangun isinya dari spesifikasi | High |
| 5 | Reparti | Tiap reparto | Teks + foto tiap departemen (Cucine, Living, Camere da letto, Bagni, Outdoor, Ufficio) | Hanya nama 6 departemen + penanda per kartu | Observasi ulang /reparti/ dan halaman tiap reparto; isi teks dan foto | High |
| 6 | Marchi | Tiap merek | Teks + foto tiap merek; daftar lengkap merek ("dan lainnya" — jumlah/nama tambahan tidak terekam) | Hanya nama 10 merek + penanda; merek tambahan tidak dicantumkan | Observasi ulang /marchi/ dan halaman tiap merek; lengkapi daftar merek | High |
| 7 | Semua halaman | Header | Pill putih tengah (hamburger / logo Tidewater Goods Studio merah / search) di atas foto hero; perilaku saat scroll tidak terverifikasi | Pill fixed di tengah atas di semua halaman; perilaku scroll = fixed (asumsi) | Verifikasi perilaku header saat scroll (fixed? menyusut? hilang?) dan posisi pill di halaman non-homepage; samakan | Medium |
| 8 | Homepage | Pencarian ("Cerca") | Ada overlay pencarian; isi dan cara kerjanya tidak terekam | Overlay sederhana: judul "Cerca" + input + penanda; pencarian tidak memfilter apa pun | Observasi ulang overlay pencarian (field, hasil, perilaku) lalu bangun sesuai aslinya | Medium |
| 9 | Homepage | Sub-menu nav | Hierarki Reparti/Marchi/Realizzazioni terverifikasi; bentuknya (dropdown hover/klik vs halaman indeks) tidak terverifikasi | Menu overlay full-screen yang dibuka hamburger, berisi semua item + sub-item | Verifikasi bentuk sub-menu asli; bila dropdown, ganti overlay dengan dropdown | Medium |
| 10 | Semua halaman | Footer | Tautan Privacy, Cookie, Terms, press, Credits, Instagram/Facebook/LinkedIn terverifikasi; baris copyright, alamat, telepon, email TIDAK terekam | Tautan footer memakai href="#" (placeholder mati); baris bawah berupa penanda, tanpa copyright/alamat | Observasi ulang footer; salin baris copyright + kontak verbatim dan isi href persis | Medium |
| 11 | Semua halaman | Responsif | Tag CSSDA "Responsive"; layout tablet/mobile TIDAK diamati | Fallback responsif dasar (media query ≤640px: header lebih rapat, padding section mengecil) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 12 | Semua halaman | Tipografi & warna | Grotesque ringan, display putih besar di atas foto; merah logo; hex perkiraan visual | Font sistem (grotesque/Arial) light; merah #C8102E (perkiraan); gradien stand-in abu/krem | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; hex tetap perkiraan — jangan klaim sebagai nilai stylesheet | Low |
| 13 | Homepage | Newsletter | Teks "Let's stay in touch — design inspiration, news and stories" terverifikasi; ada/tidaknya form, placeholder, dan teks tombol TIDAK terverifikasi | Hanya teks verbatim + penanda; TIDAK ada form | Observasi ulang section newsletter; bila ada form, tambahkan field + tombol persis seperti aslinya | Low |
| 14 | Homepage | Smooth-scroll | Smooth-scroll behaviour; native scroll tidak menggerakkan halaman di sesi ini (penyebab tidak terverifikasi) | CSS scroll-behavior: smooth (halaman bisa di-scroll normal) | Verifikasi perilaku scroll asli; bila halaman asli memang menahan native scroll, catat sebagai perilaku yang harus ditiru | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Nav utama 9 item (Home, Azienda, Reparti, Marchi, Realizzazioni, Servizi, Formazione, Journal, Contatti) dengan URL /azienda/, /reparti/, /marchi/, /realizzazioni/, /servizi/, /formazione/, /journal/, /contatti/ — tautan ke halaman yang sudah dibangun (Azienda, Reparti, Marchi) berfungsi; sisanya memakai href="#" karena halamannya belum dibangun (bukan klaim URL palsu).
- Sub-menu: Reparti (Cucine, Living, Camere da letto, Bagni, Outdoor, Ufficio), Marchi (Arcwell, Polyframe, Lumo, B&C Casa, Flexline, Rimara, Salvino, Ceo Forma, Floro, Gesso Co), Realizzazioni (Cucine, Living, Camere, Bagni, Esterni, Uffici).
- Judul semua section homepage + string Inggris verbatim ("Furniture, tailored for you", "Explore the world of design", "Let us show you around", "Let's stay in touch — design inspiration, news and stories").
- Nama desainer (Wren Plattner, Tobio Scarlo, Marco Bellano, Gian Sarvo) dan kategori material (Marble, Wood, Metals, Glass, Leather, Fabric).
- Logo Tidewater Goods Studio merah di pill header putih + tombol "Cerca".
- Bahasa Italia saja; tidak ada toggle bahasa, tidak ada toggle gelap/terang, tidak ada video/audio/peta/3D, tidak ada keranjang/checkout, tidak ada popup/banner cookie, tidak ada form karangan, tidak ada teks karangan di mana pun.
- Halaman Azienda, Reparti, Marchi ada sebagai halaman terpisah (arsitektur multi-page dipertahankan, bukan dijadikan satu halaman).

## Sisa pekerjaan verifikasi
15. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
16. Observasi ulang untuk menutup item 1, 2, 4, 5, 6, 8, 9, 10, 13 (isi teks semua section, teks hero, isi Azienda/Reparti/Marchi, overlay pencarian, bentuk sub-menu, footer lengkap, form newsletter) dan item 11 (layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada yang teramati di situs ini — tidak berlaku.
- Data live: tidak ada yang teramati; konten bersifat statis.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in gradien/siluet dan mencatatnya sebagai perbedaan (item 2).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 11), bukan ditebak.
- Isi teks yang tidak terekam verbatim TIDAK dikarang — replika memakai penanda "[non registrato]" dan mencatatnya sebagai perbedaan Critical (item 1, 4, 5, 6). Replika ini baru bisa disebut mendekati 1:1 setelah observasi ulang menutup item-item tersebut.
