# LAPORAN PERBEDAAN — Replika vs Situs Asli: Northstack Plus (Northstack Plus)
# URL: https://northstackplus.example
# JENIS SITUS: microsite game-like / WebGL interaktif — TERVERIFIKASI (observasi live)
# Tanggal observasi live: 22 Nov 2026 (sesi 1, 22:45–23:00 WIB, parsial) + 23 Nov 2026
#   (sesi 2, 05:24–05:39 WIB, lengkap — ketiga dunia selesai, finale tercapai)
# Tanggal observasi replika lama: 22 Nov 2026, 22:45–22:50 WIB (localhost:5507)
# Tanggal verifikasi: 23 Nov 2026
# Catatan: hex adalah perkiraan visual.
#
# REVISI 23 Nov 2026: laporan ini DITULIS ULANG dari observasi live sesi 1+2.
# Versi sebelumnya (22 Nov 2026) dibuat saat situs asli tidak bisa dibuka sama sekali
# (Fase 0: redirect ke /unsupported, WebGL unsupported) dan hanya membandingkan replika
# terhadap spesifikasi/capture. Sekarang situs asli SUDAH diamati live secara lengkap
# untuk alur utama — perbandingan di bawah ini adalah REPLIKA LAMA vs SITUS ASLI LIVE.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari (a) observasi replika lama di
# https://northstackplus.example (cyera-replika-observasi-2026-11-22.md, 22 Nov 2026 22:45–22:50 WIB,
# file ~/workspace/replika-website/awwwards/07-Northstack Plus-ai-guardian/secure-the-unknown-Northstack Plus-com/index.html,
# satu halaman ~12 KB, self-contained, inline CSS+JS) dan (b) observasi live situs asli
# sesi 1 (cyera-live-observasi-2026-11-22.md) + sesi 2 (cyera-live-observasi-lanjutan-2026-11-23.md).
# Perbandingan berdampingan live KEDUA (replika HASIL REBUILD vs situs asli) BELUM dilakukan —
# rebuild sedang berjalan (worker terpisah); setelah rebuild, Jo perlu reload localhost:5507
# dan menilai, lalu perbandingan berdampingan dilakukan dan laporan ini diperbarui lagi.
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap observasi live, bukan tebakan.

## Ringkasan
- File replika lama: index.html (satu halaman, ~12 KB, self-contained, inline CSS+JS).
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Situs asli live: microsite WebGL 11-stage pinned journey — loader → hero → cinematic
  intro 5 langkah → worlds carousel (scroll-driven, looping) → world intro card →
  title zoom → planet exploration (mouse-look) → briefing card → challenge →
  world-complete card → end cards → finale "Mission complete!". Tiga dunia: Discover
  (constellation), Govern (compass), Protect (defense).
- Replika lama: halaman statis 4 section satu layar penuh dengan snap-scroll
  (Introduction/hero → Constellation Challenge → Navigation Challenge → Defense
  Challenge) + loader + header. Bukan journey, bukan game WebGL.
- Yang paling merusak kemiripan: STRUKTUR salah total (4 section datar vs 11 stage
  yang di-pin), GAME salah total (klik node/shard/steer vessel vs drag konstelasi,
  compass timing, shield mengikuti sudut mouse), HERO salah (tanpa vessel, tanpa
  planet, teks karangan), HEADER salah (anchor dalam halaman + modal demo karangan
  vs tombol demo yang membuka tab baru ke northstackplus.example), LOADER salah (tanpa garis
  progres, memudar vs memotong), COUNTER lama (NODES LINKED / GATES CLEARED /
  THREATS GUARDED) tidak ada di situs asli.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli (live, sesi 1+2) | Yang di replika lama | Perbaikan yang diperlukan | Prioritas

| 1 | Semua | Semua — arsitektur | 11-stage pinned journey: loader → hero → cinematic intro → carousel → intro card → title zoom → exploration → briefing → challenge → world-complete → end cards → finale; scroll memajukan sebagian stage, klik memicu stage lain; progres satu arah dan terkunci | 4 section satu layar penuh dengan snap-scroll (Introduction → Constellation → Navigation → Defense); heading muncul langsung utuh saat mendarat | Bangun ulang sebagai 11-stage journey (sedang berjalan — worker rebuild); jangan pertahankan struktur 4 section | Critical |
| 2 | Semua | Semua — game | Tiga challenge yang bisa dimainkan: compass (tap-to-stop jarum di zona ungu, 3 ronde), constellation (drag bintang-ke-bintang, 3 ronde), defense (shield arc mengikuti sudut mouse, batu terbang, kristal retak + "Failed") | Mini-game 2D yang salah: klik node 1→5 (garis lime, counter NODES LINKED), steer vessel vertikal melewati ring (counter GATES CLEARED), klik shard (counter THREATS GUARDED) | Ganti ketiga game dengan mekanik live (compass/constellation/defense) — sedang berjalan di rebuild | Critical |
| 3 | Semua | Hero | Langit gradien violet→magenta→lilac, terrain berbatu ungu gelap, bongkahan hijau besar kiri bawah, batu/kristal melayang; vessel pod kaca bulat besar ungu-violet (cincin putih bercahaya, fin/antena, kursi terlihat) mengambang kanan atas, bergoyang lembut; teks fade-in berurutan "AI is uncharted territory." lalu "Know Your Data. Control Your AI. Northstack Plus." + pill hitam "Begin Your Mission"; tombol "Skip" kanan bawah | Langit gradien ungu-ke-pink, bukit ungu gelap, diamond/kristal translusen; TIDAK ADA planet dan TIDAK ADA vessel; teks KARANGAN: eyebrow "PLANET EXPLORATION", H1 "AI Security, Reimagined", subtext "Protecting AI agents in real time with interactive threat modeling & guarded observability.", link "Explore the microsite →" dan "How it works", baris "• Interactive WebGL experience · Zero-trust monitoring · Real-time risk detection" | Hapus semua teks karangan; bangun hero live (vessel + teks fade-in berurutan + Begin Your Mission) — sedang berjalan di rebuild | Critical |
| 4 | Semua | Header — tautan | "Visit our website" dan "Request a demo" adalah elemen <button> (bukan link <a>); "Request a demo" membuka TAB BARU ke https://northstackplus.example (form "Protect your data in minutes"); URL "Visit our website" TIDAK TERAMATI (tidak diklik) | "Visit our website": href #planet-exploration (anchor dalam halaman, BUKAN situs eksternal); "Explore the microsite →": href #planet-exploration; "How it works": href #navigation-challenge; logo header href #intro; kedua tombol "Request a demo" membuka MODAL demo karangan (backdrop ungu blur, field "Full Name", "Work Email", "Company / Organization", tombol "Submit Request →") | Hapus modal demo karangan dan semua href karangan; "Request a demo" → buka tab baru ke URL demo yang terverifikasi; "Visit our website" → <button> tanpa navigasi (URL tidak teramati — jangan dikarang) — sedang berjalan di rebuild | Critical |
| 5 | Semua | Loader | Background ungu/violet medium, wordmark "Northstack Plus", shard kristal melayang, teks kecil "Loading", garis progres tipis (~40% terisi dalam satu capture, tanpa angka %); beberapa detik, lalu langsung MEMOTONG ke hero tanpa fade | Overlay ungu menutupi viewport; wordmark "Northstack Plus"; TIDAK ada progress line, spinner, atau angka persen di kedua capture; loader MEMUDAR menampilkan hero | Tambah teks "Loading" + garis progres tipis; ganti fade dengan potong langsung ke hero — sedang berjalan di rebuild | High |
| 6 | Semua | Counter lama | TIDAK ADA counter NODES LINKED / GATES CLEARED / THREATS GUARDED di situs asli. Progres challenge = tiga lingkaran checkmark per game; progres misi = indikator progres tipis tengah bawah + 3 dot carousel | "NODES LINKED: 0 / 5", "GATES CLEARED: 8" (nilai pertama teramati 8, mulai dari berapa tidak teramati), "THREATS GUARDED: 0 / 4" | Hapus ketiga counter karangan; ganti dengan tiga lingkaran checkmark per challenge + indikator progres tipis + 3 dot — sedang berjalan di rebuild | High |
| 7 | Semua | Worlds carousel | Tiga kartu dunia (Discover / Govern / Protect) meluncur horizontal saat scroll, satu per ~½–1 halaman, LOOPING; scroll tidak keluar dari stage — hanya klik "Explore" yang keluar; "Three worlds await" / "Select a world"; 3-dot indicator; framing kokpit vessel (tiga jendela membulat, dinding lavender, konsol ungu gelap, "Swipe to explore the worlds") | TIDAK ADA carousel — replika langsung menampilkan 3 section challenge sebagai halaman datar | Bangun carousel scroll-driven + looping dengan 3 kartu dunia — sedang berjalan di rebuild | Critical |
| 8 | Semua | World intro / title zoom / exploration | Fly-through zoom ke kartu putih tengah (teks intro per dunia + 3 label lokasi); title zoom ke judul raksasa translusen; camera descend ke permukaan; "Find the data particle" / "Move your mouse to look around."; mouse-look menggeser panorama ~4 detik per arah; stage terkunci sampai klik objek bercahaya | TIDAK ADA — replika tidak punya intro card, title zoom, atau exploration; langsung section challenge | Bangun stage 5–7 per dunia — sedang berjalan di rebuild | Critical |
| 9 | Semua | Briefing card | Kartu putih meluncur naik setelah vessel fly-over + beam/spotlight; teks per lokasi (lihat spesifikasi §7.8); Begin/Skip Game — atau Close-only untuk briefing info-only Protect (AI Specific Attacks, Leaking Data in Public AI); pertukaran judul: lokasi "Agent Abuse" (Govern) → "Identify Blind Spots", lokasi "Identify Blind Spots" (Protect) → "Agent Abuse" | TIDAK ADA briefing card — replika hanya menampilkan heading + instruksi karangan per section | Bangun briefing card dengan teks verbatim + perilaku Begin/Skip/Close yang benar — sedang berjalan di rebuild | High |
| 10 | Semua | World-complete + end cards + finale | "Governance Complete" / "AI security must keep up with innovation. AI Warden helps you scale."; end cards 3 kartu per dunia (Discover: "One Platform to Discover All AI" + quote Motorline/Devon Ashby + "AI Security Field Guide"; Govern: "Approve AI Confidently" + quote TELENOVA/Hal Brenner + whitepaper; Protect: "Real Time Blocking" + quote Cass/Owen Marsh + report "When AI Security Risks Become Reality" — perhatikan typo "let's" di kartu Protect, salin apa adanya); "Explore other terrains" (fly-back); finale "Mission complete!" / "Ready to see it live?" / "Sign up for a demo" / "← Discover another planet" | TIDAK ADA — replika berakhir di section Defense Challenge (4 tombol shard + tombol "Request a demo"); tidak ada footer, tidak ada credits, tidak ada end cards, tidak ada finale | Bangun world-complete, end cards per dunia, dan finale — sedang berjalan di rebuild | High |
| 11 | Semua | Nav dot samping | TIDAK ADA nav dot samping di situs asli — navigasi antar stage lewat scroll/klik dan indikator progres tipis + 3 dot carousel | Nav vertikal 4 dot di tepi kanan (dot aktif terisi hijau lime); dot 2 "Constellation Challenge" href #planet-exploration — CACAT: mendarat di hero, bukan di section Constellation | Hapus nav dot samping karangan (termasuk dot 2 yang cacat) — sedang berjalan di rebuild | Medium |
| 12 | Semua | Judul halaman | "Northstack Plus | Northstack Plus" (huruf C kapital, pemisah pipe "|") | "Northstack Plus — Northstack Plus" (huruf c kecil, pemisah em dash "—") | Samakan judul persis dengan yang live — sedang berjalan di rebuild | Low |
| 13 | Semua | Sound | TIDAK ADA audio dalam dua sesi listen (10 detik hero, 15 detik finale); tidak ada kontrol mute/unmute, ikon speaker, atau toggle suara di tampilan mana pun (caveat: tool listen mungkin tidak meregistrasi suara ambient murni) | Tidak ada audio; tidak ada tombol mute/unmute, ikon speaker, dan tidak ada penyebutan sound/audio/music di mana pun di teks halaman | Sudah sama — tidak ada perbaikan; jangan tambah elemen audio atau kontrol suara | — |
| 14 | Semua | Footer | TIDAK ADA footer konvensional di stage mana pun yang teramati | Tidak ada footer dan tidak ada credits; halaman berakhir di section Defense Challenge | Sudah sama — tidak ada perbaikan; jangan tambah footer | — |
| 15 | Semua | Warna | Hex yang dipublikasikan Awwwards hanya #441363 dan #6D2D93; semua warna lain deskripsi kata-kata dari observasi live | Replika memakai HANYA kedua hex itu + nama warna CSS (lavender/plum/pink/yellowgreen) untuk pastel — tidak ada hex karangan | Tidak ada perbaikan — ini sudah sesuai aturan spesifikasi; jangan klaim nama warna CSS sebagai nilai asli | Low |
| 16 | Semua | Tipografi | Sans lowercase membulat, kecil dan tenang; tidak ada nama font yang dipublikasikan | Font sistem (Helvetica Neue/Helvetica/Arial) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 17 | Semua | Responsif | Layout desktop TERVERIFIKASI (fullscreen pinned journey); tablet/mobile BELUM TERVERIFIKASI | Replika punya fallback responsif dasar (media query ≤640 px: padding header mengecil, tautan "Visit our website" disembunyikan, planet mengecil) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet/mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |

## Yang dilakukan rebuild (23 Nov 2026, sedang berjalan — worker terpisah)
- Membangun ulang replika sebagai 11-stage pinned journey dari observasi live sesi 1+2 (bukan 4 section datar): loader (dengan "Loading" + garis progres, potong ke hero), hero (vessel + teks fade-in berurutan + "Begin Your Mission"), cinematic intro 5 langkah auto-play (Skip = satu langkah per klik), worlds carousel scroll-driven + looping (3 kartu dunia, 3-dot indicator), world intro card (fly-through), title zoom, planet exploration (camera descend + mouse-look + terkunci sampai klik objek), briefing card (Begin/Skip Game atau Close-only), tiga challenge dengan mekanik live (compass tap-to-stop, constellation drag, defense shield-sudut-mouse), "Governance Complete", end cards per dunia, fly-back "Explore other terrains", finale "Mission complete!".
- Menghapus semua karangan replika lama: teks hero karangan ("AI Security, Reimagined" dkk.), modal demo karangan, counter NODES LINKED / GATES CLEARED / THREATS GUARDED, nav dot samping (termasuk dot 2 yang cacat).
- Memperbaiki header: "Request a demo" membuka tab baru ke URL demo yang terverifikasi; "Visit our website" menjadi <button> tanpa navigasi (URL tidak teramati — tidak dikarang); judul halaman disamakan dengan live ("Northstack Plus | Northstack Plus").
- WebGL asli TIDAK bisa disalin 1:1 — rebuild memakai aproksimasi 2D/CSS/canvas sesuai deskripsi observasi (scene, vessel, dan game sebagai pendekatan 2D), dan itu dicatat sebagai perbedaan yang tersisa (lihat "Batasan yang jujur").

## Yang SUDAH SAMA (tidak ada perbedaan)
- Loader: bidang ungu gelap #441363, wordmark putih "Northstack Plus" + logo lingkaran bertitik, kristal/shard pastel mengambang — tanpa elemen tambahan (tanpa angka persen, tanpa teks lain yang tidak tercatat). (Perbedaan yang tersisa hanya: teks "Loading" + garis progres + perilaku potong-vs-fade — lihat item 5.)
- Header: "Northstack Plus" kiri atas, "Visit our website" + tombol pill putih "Request a demo" di kanan, persistent di semua layar.
- Tidak ada audio dan tidak ada kontrol suara (item 13).
- Tidak ada footer konvensional (item 14).
- Tidak ada hex karangan untuk lilac/pink/lime (item 15).
- Tidak ada sitemap/halaman tambahan yang dikarang: replika hanya SATU index.html.

## Sisa pekerjaan verifikasi
18. Perbandingan berdampingan live KEDUA (replika hasil rebuild vs situs asli dibuka bersamaan di browser) BELUM dilakukan. Setelah rebuild selesai: Jo reload localhost:5507 dan menilai apa yang masih berbeda; lalu lakukan perbandingan berdampingan section demi section dan perbarui laporan ini.
19. Item yang masih TIDAK TERAMATI di situs asli (lihat spesifikasi §12) dan karena itu tidak bisa diverifikasi di rebuild: constellation ronde 3 (+ sisa ronde 2), Defense "Success", briefing "Weak Access Controls" / "Data Overreach" (teks terpotong) / "Data Leakage" / "Shadow AI", kartu "Discovery Complete" dan completion Protect, URL "Visit our website", destinasi "Request asset" / "Sign up for a demo" / "← Discover another planet", scroll-back di carousel/intro. Observasi ulang diperlukan untuk menutup item-item ini.
20. Observasi situs asli di viewport tablet/mobile untuk menutup item 17.

## Batasan yang jujur
- WebGL asli TIDAK bisa direplikasi 1:1 — scene 3D, vessel, dan perjalanan kamera adalah pengalaman WebGL; rebuild memakai aproksimasi 2D/CSS/canvas. Ini keterbatasan yang tersisa dan harus dinyatakan apa adanya; visual adalah stand-in, bukan aset asli.
- Scene WebGL dan aset 3D asli berhak cipta / tidak bisa disalin mentah — replika memakai pengganti (gradien/CSS/canvas sederhana sesuai deskripsi) dan mencatatnya sebagai perbedaan.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 17), bukan ditebak.
- Keheningan absolut tidak bisa dibuktikan dari sesi listen saja (caveat §8A baris 25 spesifikasi) — replika tidak menambahkan audio apa pun, sesuai observasi.
- Replika lama (4 section datar) didokumentasikan di sini sebagai pembanding; setelah rebuild selesai dan perbandingan kedua dilakukan, laporan ini diperbarui lagi dengan hasil rebuild.
