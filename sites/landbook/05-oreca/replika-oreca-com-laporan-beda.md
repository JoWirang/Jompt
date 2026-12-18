# LAPORAN PERBEDAAN — Replika vs Situs Asli: Northbound 73
# URL: https://northbound73.example
# JENIS SITUS: Company profile / landing page (multi-page, grup motorsport/otomotif Prancis, 50 tahun)
# Tanggal observasi: 22 Nov 2026 (research 15:08–15:18 WIB; Fase 0 19:31–19:34 WIB)
# Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (9 gerakan terdokumentasi, 3 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live 23 Nov (12 gerakan terverifikasi, 8 belum teramati — klaim video hero ~15 detik TIDAK terverifikasi, hero hitam hanya ~5 detik; tombol pause awalnya tertutup banner cookie; count-up stats tidak tertangkap, bukan dibantah).
# Catatan: hex yang dipublikasikan Land-book adalah VERBATIM; hex lain adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/landbook/05-oreca/oreca-com/) terhadap dokumen spesifikasi
# Fase 2 (replika-oreca-com-spesifikasi.md) dan kedua berkas observasi
# (landbook-research-2026-11-22.md §5 dan landbook-fase-0-batch1-2026-11-22.md §05),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan
# LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini —
# itu sisa pekerjaan yang tercatat di bawah (item 14). Semua perbedaan di bawah ini adalah
# hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, 24 KB), constructeur.html, histoire.html,
  actualites.html (masing-masing ~7 KB) — total 4 file HTML.
- Parse HTML: keempat file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Nous concevons la performance.", "[NEWS] [16/09/26] Northbound 73 LANCE « BUILD TO WIN »",
  "[LE GROUPE]", "Deux piliers", "[PILIERS]", keenam statistik "+50 ans" … "05 sites",
  8 merek partner yang tercatat, tag "[GROUPE]" / "[EVENTS]" / "[MOTORSPORT]",
  "12 Nov 2026", "Northbound 73 Inside", "Site by Pam", "© 2026", semua nama footer dan legal).
- Yang paling merusak kemiripan: sebagian besar ISI situs tidak tercatat verbatim di
  sumber observasi (teks intro, isi kartu pilar, judul/tanggal kartu berita, isi tiga
  halaman sekunder) — replika menandai bagian itu "[… non capturé verbatim …]" dan
  TIDAK mengarang isinya. Selain itu: video hero asli diganti stand-in (berhak cipta),
  dan 18 dari 26 merek partner tidak tercatat namanya.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero | Video latar asli: mobil balap dibangun di workshop (video bergerak, ~15 detik untuk tampil, awalnya navy gelap solid) | Stand-in: gradien navy + siluet SVG mobil balap dengan animasi pan lambat; tombol pause menghentikan/menjalankan animasi pan | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa video asli — video berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan video pengganti berlisensi bebas yang paling mirip, dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | Intro ([LE GROUPE]) | Teks intro (isi tidak tercatat di observasi) | Penanda "[Texte d'introduction non capturé verbatim …]" — tidak ada teks isi | Observasi ulang homepage dan salin teks intro verbatim, lalu ganti penanda | High |
| 3 | Homepage | Deux piliers | Dua kartu gambar besar Constructeur dan Agence dengan teks isi (teks isi tidak tercatat verbatim) | Kartu berisi judul + gambar stand-in SVG + penanda "[Texte des cartes … non capturé verbatim …]" | Observasi ulang dan salin teks isi kedua kartu verbatim; ganti gambar stand-in dengan deskripsi/pengganti yang sesuai | High |
| 4 | Homepage | Carousel berita | 6 kartu dengan judul + tanggal asli | 6 kartu dengan tag dan penanda "[Titre non capturé verbatim …]"; hanya satu tanggal (12 Nov 2026) dan satu tautan ("Northbound 73 Inside") yang tercatat | Observasi ulang carousel berita dan salin judul + tanggal keenam kartu verbatim, lalu isi kartu | High |
| 5 | Constructeur, Histoire, Newsroom | Seluruh halaman | Isi halaman (tidak tercatat di observasi) | Hanya judul halaman + penanda "[Contenu de la page … non capturé verbatim …]" + header/footer yang sama | Observasi ulang tiap halaman (/constructeur, /histoire, /actualites) dan bangun isinya dari catatan verbatim | High |
| 6 | Homepage | Carousel logo partner | 26 merek mobil | 8 merek yang tercatat namanya (Acura, Alfa Romeo, Alpine, Audi, Bugatti, Citroën, DS, Ferrari) + satu ubin penanda untuk 18 merek sisanya | Observasi ulang carousel dan catat 18 nama merek sisanya, lalu tambahkan sebagai logo teks | Medium |
| 7 | Homepage | Stats | Label bracket [0C] dan [0H] teramati di situs (section mana yang memakainya tidak tercatat) | [0C] dan [0H] ditempatkan di atas baris stats sebagai tebakan terbaik | Verifikasi penempatan [0C]/[0H] yang sebenarnya di situs asli dan pindahkan bila salah | Medium |
| 8 | Homepage | Carousel berita | Pembagian tag [GROUPE]/[EVENTS]/[MOTORSPORT] dan tanggal per kartu (tidak tercatat) | Tag dibagi bergiliran [GROUPE]/[EVENTS]/[MOTORSPORT] dan tanggal 12 Nov 2026 diletakkan di kartu pertama; satu kartu ditandai "Northbound 73 Inside — série YouTube" | Verifikasi tag + tanggal tiap kartu dan tautan YouTube yang sebenarnya, lalu perbaiki penempatannya | Medium |
| 9 | Semua halaman | Header — dropdown Groupe | Dropdown "Groupe" dengan isi yang tidak tercatat di Fase 0 | Dropdown diisi dari grup footer Groupe (Le groupe Northbound 73, Histoire, Nos engagements, Fonds de dotation) — asumsi, bukan hasil observasi | Verifikasi isi dropdown Groupe di situs asli dan samakan; hapus asumsi bila berbeda | Medium |
| 10 | Semua halaman | Header — Agence, Carrières, Contact; footer legal | Href persis tidak terverifikasi di Fase 0 | Tautan memakai href="#" (tidak ke mana-mana) | Verifikasi href tiap tautan dari situs asli dan ganti "#" dengan URL aslinya | Medium |
| 11 | Semua halaman | Header — pencarian, toggle FR/EN | Pencarian ada; konten bahasa Inggris (EN) ada di situs asli | Tombol pencarian tidak berfungsi (tidak ada perilaku yang tercatat); toggle FR/EN hanya mengganti status aktif, konten tetap Prancis karena EN tidak tercatat | Observasi perilaku pencarian dan salin konten EN, lalu bangun keduanya | Medium |
| 12 | Homepage | Kartu cookie | Kartu putih dengan sudut kanan-atas miring/chamfered; teks dan tombol tidak tercatat | Kartu putih dengan chamfered corner (clip-path) berisi penanda "[Texte du bandeau cookies non capturé …]" + tombol tutup × (tombol tutup adalah asumsi) | Observasi ulang kartu cookie dan salin teks + tombolnya verbatim | Low |
| 13 | Semua halaman | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: menu disembunyikan, kartu menumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 14 | Semua halaman | Tipografi & warna | Sans-serif (nama font tidak dipublikasikan); oranye tanpa hex yang dipublikasikan | Font sistem (Helvetica/Arial + ui-monospace) sebagai pendekatan; oranye ~#F26A1B (perkiraan visual) | Bila nama font / hex oranye teridentifikasi dari sumber tepercaya, ganti dengan nilai tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: logo bintang dengan ujung orange + wordmark Northbound 73, menu Groupe (dropdown) /
  Constructeur / Agence / Newsroom / Carrières / Contact, tombol pill orange "CONTACT",
  pencarian, toggle FR/EN.
- Hero: video latar full-bleed (stand-in), headline "Nous concevons la performance."
  kiri-atas, ticker "[NEWS] [16/09/26] Northbound 73 LANCE « BUILD TO WIN »" di bawah,
  tombol pause video.
- Intro: label "[LE GROUPE]". Deux piliers: judul "Deux piliers", label "[PILIERS]",
  dua kartu besar Constructeur dan Agence.
- Stats: keenam statistik verbatim dalam satu baris ("+50 ans", "+450 collaborateurs",
  "+300 événements par an", "+20 plateformes e-commerce", "+500 courses gagnées", "05 sites").
- Carousel partner: 26 merek (8 tercatat namanya); carousel berita: 6 kartu dengan tag
  "[GROUPE]" / "[EVENTS]" / "[MOTORSPORT]" — keduanya carousel dengan kontrol Previous/Next.
- Footer: wordmark Northbound 73 raksasa, grup Groupe (Le groupe Northbound 73, Histoire,
  Nos engagements, Fonds de dotation), Constructeur, Agence, Carrières, Newsroom, Contact,
  legal (CGU, Charte données personnelles, Politique cookies, Recueil des signalements),
  pemilih FR/EN, "Site by Pam", "© 2026".
- Kartu cookie: putih, sudut kanan-atas miring/chamfered.
- Yang TIDAK ADA tetap tidak ada: tidak ada pricing, tidak ada form/keranjang/checkout,
  tidak ada newsletter, tidak ada login/paywall, tidak ada toggle gelap/terang,
  tidak ada pagination/load more — dan tidak ada teks karangan: semua bagian yang
  tidak tercatat ditandai, bukan diisi.

## Sisa pekerjaan verifikasi
15. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser,
    scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini.
    Lakukan sebelum menyatakan replika final.
16. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13
    (teks intro, isi kartu pilar, judul/tanggal berita, isi halaman sekunder,
    18 merek partner, penempatan [0C]/[0H], isi dropdown Groupe, href yang belum
    terverifikasi, pencarian, konten EN, teks cookie, layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: feed berita bertanggal adalah bagian dinamis — nilai di replika adalah
  snapshot saat observasi 22 Nov 2026 (mis. item 12 Nov 2026, ticker 16/09/26), bukan live.
- Foto/video berhak cipta tidak disalin mentah — replika memakai stand-in (siluet/gradien
  SVG) dan mencatatnya sebagai perbedaan (item 1, 3, 4).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan
  dicatat sebagai perbedaan (item 13), bukan ditebak.
- Hex oranye (~#F26A1B) dan nama font adalah perkiraan/pendekatan — jangan klaim sebagai
  nilai stylesheet.
