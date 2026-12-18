# LAPORAN PERBEDAAN — Replika vs Situs Asli: Rule & Space Studio
# URL: https://rulespacestudio.example
# JENIS SITUS: Company profile / landing page (studio digital experience; multi-page via menu popup kecil)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (11 gerakan terdokumentasi, 4 belum teramati).
# Catatan: dua hex (#000000, #EDEEE5) dipublikasikan Awwwards dan dipakai verbatim.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari PERBANDINGAN LANGSUNG situs live
# (https://rulespacestudio.example + https://rulespacestudio.example) vs replika (https://rulespacestudio.example)
# di browser Chrome, 22 Nov 2026, 22:42–22:54 WIB — laporan lengkap:
# ~/workspace/replika-website/awwwards/06-auge-experience/auge-perbandingan-live-2026-11-22.md
# — ditambah pemeriksaan file replika hasil rebuild
# (~/workspace/replika-website/awwwards/06-auge-experience/auge-xp-com/) terhadap
# spesifikasi Fase 2 yang sudah direvisi (replika-auge-xp-com-spesifikasi.md), termasuk
# parse HTML dan pengecekan string verbatim otomatis.
# BATASAN: perbandingan kedua (side-by-side SETELAH rebuild) BELUM dilakukan — replika
# hasil rebuild perlu dinilai Jo dengan reload localhost:5506 (lihat item 16).

## Ringkasan
- File replika: index.html (homepage), works.html, about.html — ketiganya self-contained (inline CSS+JS).
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis (works.html): ketujuh nama proyek muncul masing-masing 3 kali
  (21 entri = 7 × 3 salinan), "(001)"–"(007)" masing-masing 3 kali, "© 2026 - P.IVA 00000000962",
  "PRIVACY", "COOKIES", "LINKEDIN", "INSTAGRAM", "Let's talk", "Mute sound", "#000000", "#EDEEE5".
  "036" TIDAK ADA di works.html (benar — tidak ada counter di halaman Works live).
  "Lez'z zaix" 0×, "BEHANCE" 0×, "VIMEO" 0×, tidak ada filter blur pada judul.
- Yang paling merusak kemiripan SEBELUM rebuild: arsitektur gerak replika sebagian besar
  karangan — hero kosong bukan marquee gambar, daftar vertikal ber-blur di homepage (yang
  tidak ada di homepage live), counter scroll permanen bukan counter loader transient,
  preview hover greyscale bukan pill kuning "View project", menu fullscreen bukan popup kecil,
  kata serif italic yang tidak ada di statement live, dan halaman Works statis 4 proyek.
  Semua itu diperbaiki dalam rebuild ini dari laporan perbandingan live.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero | Marquee foto horizontal auto-scroll (4 kolom, ujung bertangga 55–70 px, drift kiri ~40–90 px/detik, loop 7 proyek); foto tajam, bukan <img> (canvas/WebGL) | Marquee dibangun (strip 4 kolom, drift kiri otonom, loop 7 proyek); foto memakai pengganti gradient netral — foto live tidak bisa disalin mentah | Tidak ada — kecuali bila foto asli tersedia; pengganti netral dicatat sebagai perbedaan | High |
| 2 | Works | Seluruh halaman | Daftar vertikal auto-scroll ke atas sendiri (~1 proyek/4 detik, ~40 px/detik), loop 7 proyek 3×; thumbnail kiri, nomor "(001)"–"(007)", nama bold caps kanan; satu proyek aktif: gambar BESAR di tengah + nama besar di kanan gambar; nama tetap TAJAM (tanpa blur); black inversion band; tidak ada counter | Dibangun ulang total sebagai loop auto-scroll (JS rAF, ~35 px/detik ≈ 1 proyek/4 detik): 21 baris (7 × 3), thumbnail gradient, nomor, nama; preview besar proyek aktif di tengah + nama besar di kanan; black band bergerak dengan nama membalik putih di dalamnya; tanpa blur; tanpa counter; tanpa "036" | Perbandingan kedua setelah rebuild (item 16) untuk memastikan kecepatan dan perilaku band sama dengan live | High |
| 3 | Semua halaman | Menu | Popup hitam kecil membulat (~230×200 px) kanan bawah, 3 item: "Works", "About", "Let's talk" (ejaan normal); highlight kuning saat hover; tutup saat klik di luar; Escape tidak menutup; toggle kotak hitam kecil dua garis kuning, fixed kanan bawah | Popup kecil dibangun (230×200 px, hitam, membulat, 3 item, highlight kuning, tutup klik-di-luar, tanpa handler Escape); toggle kotak hitam dua garis kuning kanan bawah | Animasi buka popup tidak tertangkap detail live — replika memakai fade sederhana sebagai pendekatan; observasi ulang frame pembukaan bila perlu | High |
| 4 | Semua halaman | Menu — ejaan | "Lez'z zaix" TIDAK terlihat di situs live maupun replika — kemungkinan besar frame scramble huruf yang tertangkap di tengah animasi; menu live hanya 3 item, tanpa item keempat | "Lez'z zaix" 0× di semua file; menu memakai "Let's talk" (ejaan normal); konflik dicatat terpecahkan di spesifikasi §12 | Tidak ada perbaikan | — |
| 5 | Homepage | Loader | Intro ~2–3 detik: overlay off-white, "Rule & Space Studio" tengah (~430 px), "Experience" serif italic mengacak huruf menjadi bentuk final, counter tengah bawah naik (terlihat 012/015/018/022; nilai akhir tidak teramati) | Loader dibangun (overlay, Rule & Space Studio tengah, scramble "Experience", counter naik 000→036); nilai akhir 036 dicatat TIDAK terverifikasi live (maks teramati 022) | Verifikasi nilai akhir counter loader live bila tertangkap di observasi ulang | High |
| 6 | Semua halaman | Counter | Counter TRANSIENT: hanya saat loader dan transisi halaman (terlihat "018" di tengah transisi); tidak terlihat di homepage jadi maupun Works; bukan meteran scroll | Kotak counter permanen dihapus; counter hanya transient (loader + transisi); works.html tidak berisi "036" sama sekali | Tidak ada perbaikan | — |
| 7 | Homepage | Hero — hover | Hover gambar: pill kuning "View project" mengikuti cursor; nama + tipe proyek meluncur naik ke band di bawah gambar; nama tidak berubah warna; tanpa underline; tanpa thumbnail preview | Pill kuning + title slide-up dibangun; preview greyscale kiri bawah dihapus | Perbandingan kedua setelah rebuild (item 16) | Medium |
| 8 | Homepage | Hero — klik | Klik gambar: transisi fullscreen kuning pucat (gambar kecil tengah, judul raksasa terungkap lewat irisan horizontal, counter tengah bawah "018") | Transisi kuning pucat dibangun (gambar kecil, judul terungkap, counter transient) | Perbandingan kedua setelah rebuild (item 16) | Medium |
| 9 | Semua halaman | Statement | Paragraf sans kecil di kanan "Rule & Space Studio"; TIDAK ADA kata serif italic (verifikasi crop zoom 2×); heading "Rule & Space Studio©" mengacak hurufnya lagi saat proyek hover/aktif berubah atau navigasi | Statement sans kecil tanpa italic; scramble heading dibangun (mengacak saat proyek aktif berubah) | Tidak ada perbaikan | — |
| 10 | Semua halaman | Footer | Bar FIXED bawah viewport: kiri bawah "© 2026 - P.IVA 00000000962 \| PRIVACY \| COOKIES \| [ikon speaker]"; kanan bawah "LINKEDIN \| INSTAGRAM"; mark "A" kanan atas (warna bersiklus teal/ungu); tombol menu hitam kanan bawah; TIDAK ADA Behance/X/Vimeo | Footer fixed dibangun dengan layout dan link live (LINKEDIN/INSTAGRAM saja); tombol suara icon-only; mark "A" kanan atas dengan siklus warna teal/ungu (timing 4 detik = pendekatan); tombol menu hitam kanan bawah | Timing siklus warna "A" tidak tercatat — pendekatan 4 detik dicatat di spesifikasi §12 | Medium |
| 11 | Semua halaman | Suara | Tombol glyph speaker icon-only di footer fixed kiri bawah; label awal "Mute sound" (suara ON secara default); klik membalik ke "Unmute sound"; pilihan tidak selalu bertahan antar navigasi; audio aktual tidak terverifikasi | Tombol icon-only dibangun; state awal aria-pressed="true", label "Mute sound"; klik membalik label; tanpa elemen audio (audio tidak terverifikasi) | Dengarkan langsung di browser untuk memastikan ada/tidaknya audio | Medium |
| 12 | Works | Hover baris | Hover nama di Works: TIDAK ADA perubahan visual sama sekali — baris hanya bisa diklik | Baris tanpa efek hover (CSS hover kosong); baris berupa tautan (href="#" — URL case study tidak tercatat) | Verifikasi URL case study dan bangun halamannya bila tercatat | Medium |
| 13 | Semua halaman | Case-study anak | Banyak halaman case-study anak di bawah Works, ditaut dari baris proyek | Tidak dibangun — hanya penanda di works.html ("Case-study pages: URLs and content not recorded in observation — not built.") | Observasi ulang tiap case study (URL + isi) dan bangun halaman-halamannya | High |
| 14 | Semua halaman | Footer — PRIVACY / COOKIES | Tautan PRIVACY dan COOKIES ada; URL tujuan dan isi halamannya TIDAK tercatat | Tautan dengan href "#" (tautan mati, tidak dikarang tujuannya) | Verifikasi URL tujuan dan isi halaman Privacy/Cookies; bangun halamannya bila ada | Medium |
| 15 | Semua halaman | Responsif | Layout tablet/mobile belum terverifikasi | Replika punya fallback responsif dasar — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 16 | Semua halaman | Perbandingan kedua | — | — | Perbandingan berdampingan LIVE kedua (replika hasil rebuild vs situs asli, dibuka bersamaan, scroll section demi section, halaman demi halaman) BELUM dilakukan — lakukan sebelum menyatakan replika final; Jo perlu reload localhost:5506 dan menilai | High |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Palet: hanya `#000000` dan `#EDEEE5` (dipublikasikan Awwwards, verbatim) — kuning hanya sebagai highlight interaksi (pill, highlight menu, transisi), hex-nya perkiraan visual.
- Hero: marquee foto 4 kolom bertangga, drift kiri otonom, loop 7 proyek; "Rule & Space Studio" raksasa hitam kiri bawah; statement kecil kanan bawah; tanpa "Experience" serif italic di hero jadi; tanpa counter permanen; tanpa daftar proyek vertikal di homepage.
- Works: 7 proyek × 3 salinan (21 entri) dengan nomor "(001)"–"(007)" yang benar; auto-scroll ke atas sendiri; preview besar proyek aktif + nama besar di kanan gambar; nama tetap tajam tanpa blur; black inversion band; tanpa counter; tanpa "036".
- Loader: overlay off-white ~2–3 detik, "Rule & Space Studio" tengah, scramble "Experience", counter transient naik.
- Statement: teks lengkap verbatim — "Rule & Space Studio© — An award-winning digital experience studio partnering with ambitious brands to create distinctive experiences through design, technology and creative experimentation." — sans kecil, tanpa italic.
- Footer: "© 2026 - P.IVA 00000000962", PRIVACY, COOKIES, ikon speaker, LINKEDIN, INSTAGRAM, mark "A" kanan atas, tombol menu hitam kanan bawah; fixed di semua halaman.
- Menu: popup kecil 3 item (Works, About, Let's talk); highlight kuning; tutup klik-di-luar; tanpa item Home; tanpa "Lez'z zaix".
- Yang TIDAK ADA tetap tidak ada: tidak ada form, banner cookie, newsletter, login, keranjang, video player, peta, pengalih bahasa, toggle gelap/terang, pagination, atau tombol "back to top".

## Sisa pekerjaan verifikasi
17. Perbandingan berdampingan LIVE kedua (item 16) — terutama kecepatan marquee hero, kecepatan auto-scroll Works, perilaku black inversion band, dan animasi buka menu popup.
18. Observasi ulang untuk menutup item 13, 14 (case-study anak, halaman Privacy/Cookies), item 15 (layout tablet/mobile), dan nilai akhir counter loader (item 5) serta ada/tidaknya audio (item 11).
19. Perilaku scroll homepage live (mouse-wheel asli) masih BELUM TERAMATI — browser observasi tidak bisa scroll sintetis; perlu observasi dengan mouse-wheel asli.

## Batasan yang jujur
- Foto/gambar berhak cipta tidak disalin mentah — foto proyek live adalah canvas/WebGL, bukan elemen <img>; replika memakai pengganti gradient netral dan mencatatnya sebagai perbedaan (item 1, 2), bukan mengarang visual proyek.
- Nilai akhir counter loader (036) TIDAK terverifikasi live — maks teramati 022; dicatat di spesifikasi §12.
- Kecepatan marquee (~40–90 px/detik) dan auto-scroll Works (~40 px/detik, ~1 proyek/4 detik) adalah perkiraan dari capture berurutan, bukan pengukuran presisi; replika memakai ~35 px/detik.
- Animasi buka menu popup (fade sederhana), timing siklus warna logo "A" (4 detik), periode lintasan black inversion band (12 detik), dan durasi fade preview proyek aktif (0,25 detik) adalah pendekatan — tidak tercatat di observasi live; semuanya dicatat di spesifikasi §12.
- Isi di balik login/paywall: tidak ada di situs ini sejauh tercatat — tidak berlaku.
- Data live: tidak ada yang tercatat sebagai dinamis selain loader, marquee, auto-scroll Works, inversion band, scramble heading, dan siklus warna logo "A".
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 15), bukan ditebak.
