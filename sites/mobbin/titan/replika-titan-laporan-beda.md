# LAPORAN PERBEDAAN — Replika vs Situs Asli: BeaconStack Group (beaconstackgroup.example)
# URL live site (per catatan Tole): https://beaconstackgroup.example
# URL HALAMAN OBSERVASI FASE 0: https://beaconstackgroup.example (halaman generik galeri layar
# "Explore site designs" — BUKAN URL layar BeaconStack Group yang spesifik; tidak ada URL layar BeaconStack Group di galeri layar)
# JENIS SITUS: Company profile / landing page (fintech / wealth management untuk tech professionals)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:22 WIB | Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex dan nama font adalah THIRD-PARTY REPORTED, bukan dari BeaconStack Group dan bukan dari
# observasi visual. Hex lain adalah perkiraan visual dari preview card galeri layar.
#
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 10 belum teramati).
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/galeri/27-beaconstack/BeaconStack Group/index.html) terhadap dokumen
# spesifikasi Fase 2 (replika-beaconstack-spesifikasi.md) dan kedua berkas sumber (prompt.md Tole +
# galeri-fase-0-batch3-2026-11-22.md, item 7), termasuk parse HTML dan pengecekan string
# verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE (replika vs situs asli
# dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan yang
# tercatat di bawah (item 14). Semua perbedaan di bawah ini adalah hasil pemeriksaan
# terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: BeaconStack Group/index.html (satu layar hero desktop 1440×900, 11 KB)
- Parse HTML: bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di index.html
  (header "BeaconStack Group", "Offerings", "About", "Blog", "Login", "Join BeaconStack Group"; "NEW How BeaconStack Group is helping
  Big Tech Employees"; headline "Wealth managed from the palm of your hand"; tombol "JOIN BeaconStack Group >"
  dan "SEE WHY"; sub-copy "The modern wealth advisor, built for the age of acceleration";
  statistik "Assets Under Management $1.1B", "All-in Advisory Fee 0.4%", "Awards Won 10",
  "See Disclosures").
- Cek negatif lolos: tidak ada tombol "Book a 20-minute intro call" (0×); tidak ada catatan fee
  "0.40% of assets under management" (0×); tidak ada toggle "Disclosures" (0×); tidak ada caption
  "Our clients work at…" (0×); tidak ada headline "The wealth manager for tech professionals"
  (0× — build mengikuti Fase 0); tidak ada angka "$1.2 Billion" / "10,000+" (0× — build mengikuti
  Fase 0); tidak ada hex third-party reported (#FDFEFA, #12100E, #171717) di build (0× — build
  mengikuti warna Fase 0: putih/hitam).
- Yang paling merusak kemiripan: (1) Fase 0 hanya melihat KARTU PREVIEW hero di halaman explore
  galeri layar, bukan satu layar BeaconStack Group yang berdedikasi — seluruh layar di bawah hero tidak terverifikasi
  secara visual dan tidak dibangun; (2) headline, statistik, dan warna KONFLIK antara catatan Tole
  dan Fase 0 — build mengikuti Fase 0, tapi salah satu sumber pasti berbeda dari live site saat ini.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage (hero) | Seluruh layar | TIDAK ADA satu layar BeaconStack Group yang berdedikasi yang dibuka di Fase 0 — yang teramati adalah KARTU PREVIEW hero di halaman explore galeri layar (https://beaconstackgroup.example) | Replika satu layar hero 1440×900 yang dibangun dari preview card + catatan Tole | Buka layar BeaconStack Group yang berdedikasi di galeri layar (atau live site https://beaconstackgroup.example) dan observasi ulang hero dari frame pertama; samakan replika dengan hasil observasi itu | Critical |
| 2 | Homepage (hero) | Headline | KONFLIK SUMBER: catatan Tole melaporkan (pihak ketiga, tidak tertangkap di fetch) "The wealth manager for tech professionals"; Fase 0 (preview card) membaca "Wealth managed from the palm of your hand" | Build mengikuti FASE 0: "Wealth managed from the palm of your hand" | Observasi ulang live site dan tentukan headline yang benar saat ini; ganti bila Fase 0 salah baca (kemungkinan preview card menampilkan versi lama/baru dari hero) | Critical |
| 3 | Homepage (hero) | Statistik | KONFLIK SUMBER: Fase 0 — "Assets Under Management $1.1B, All-in Advisory Fee 0.4%, Awards Won 10, See Disclosures"; Tole — "$1.2 Billion / assets under management, 10,000+ / Clients, SEC / Registered Investment Advisor, 2017 / Founded" + footnote "AUM and client count are as of 9/30/2026." (Tole sendiri mencatat konflik internal $1.1B vs $1.2B) | Build mengikuti FASE 0: $1.1B, 0.4%, 10, "See Disclosures" | Observasi ulang live site; tentukan angka AUM yang benar dan apakah baris stat hero memang berisi fee + awards (bukan 4 sel Tole) | Critical |
| 4 | Homepage (hero) | Warna | KONFLIK SUMBER: Fase 0 melihat latar putih + teks/ilustrasi hitam di preview card; Tole mendeskripsikan warm ivory paper + warm ink (hex third-party reported #FDFEFA / #12100E) | Build mengikuti FASE 0: putih (#ffffff) / hitam (#000000) | Observasi ulang live site; tentukan apakah canvas memang putih murni atau warm ivory | High |
| 5 | Homepage (hero) | Ilustrasi skyline | Ilustrasi skyline kota hitam-putih asli (gedung, pohon, burung) | Pengganti SVG yang digambar ulang menyerupai skyline hitam-putih (gedung, pohon, burung) — BUKAN ilustrasi asli | Tidak ada perbaikan tanpa gambar asli — ilustrasi berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: pakai ilustrasi asli berlisensi atau tangkapan observasi, dan catat tetap sebagai perbedaan | High |
| 6 | Homepage | Di bawah hero: logo strip, stats band, testimonial, journey, resources | Menurut catatan Tole: logo strip (Orchard, Microgrid, Metaform, CloudForce, Chatterly, Soundwave, Stayhub, Paywell), stats band, testimonial Priya Anand & Rohan Varma, "Your journey with BeaconStack Group" (4 langkah), "Resources" | TIDAK DIBANGUN pada pass ini — hanya hero yang terverifikasi di preview card Fase 0 | Observasi tiap section di live site (atau layar galeri layar yang berdedikasi) dan salin isinya verbatim, lalu bangun section yang masih hilang | High |
| 7 | Homepage (hero) | Nav — CTA | TIDAK ADA tombol pill "Book a 20-minute intro call" di nav yang teramati | TIDAK ADA tombol itu — SAMA dengan yang teramati | PENYIMPANGAN SADAR dari generation prompt Tole (format lama): prompt Tole merekomendasikan MENAMBAH CTA itu sebagai "fix" audit. Aturan Moy melarang menambah elemen — replika mengikuti yang teramati, bukan rekomendasi audit. Bukan bug; jangan "diperbaiki" dengan menambah tombol | — |
| 8 | Homepage | Journey / fee | TIDAK ADA catatan fee satu baris "0.40% of assets under management" sebagai copy yang teramati | TIDAK ADA catatan fee itu — SAMA dengan yang teramati | PENYIMPANGAN SADAR dari generation prompt Tole: rekomendasi audit, bukan elemen situs. Bukan bug; jangan ditambah | — |
| 9 | Homepage | Testimonial | Disclaimer tampil langsung di bawah kutipan (per catatan Tole); TIDAK ADA toggle "Disclosures" yang teramati | Testimonial tidak dibangun pada pass ini; tidak ada toggle yang dibuat | Bila testimonial dibangun nanti, tampilkan disclaimer apa adanya tanpa toggle, kecuali toggle terverifikasi di live site | — |
| 10 | Homepage (hero) | "See Disclosures" | Tercatat di Fase 0 di antara item statistik; posisi persisnya (di dalam baris stat atau terpisah) TIDAK tercatat | Ditampilkan sebagai item keempat di baris statistik, rata tengah vertikal | Observasi ulang dan samakan posisi persis "See Disclosures" (di baris stat, di bawahnya, atau di sudut layar) | Medium |
| 11 | Homepage (hero) | Video produk | Menurut catatan Tole, hero live menautkan video desktop product/desktop.mp4 dengan caption "For illustrative purposes only; not an actual client or actual client data." — video TIDAK ditonton, tidak terlihat di preview card Fase 0 | Tidak ada video di replika; tidak ada caption video | Tonton video / amati poster frame di live site; bila video adalah elemen hero yang terlihat, bangun poster frame + caption verbatim | Medium |
| 12 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#FDFEFA, #12100E, #171717, dst.) dan nama font (grotesque sans kustom) dari ANALISIS PIHAK KETIGA, bukan dari BeaconStack Group/stylesheet — TIDAK dipakai di build hero (build memakai putih/hitam Fase 0) | Tidak ada perbaikan tanpa sumber tepercaya — nilai third-party reported memang batasnya; jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 13 | Semua halaman | Responsif, loader, footer | Layout tablet/mobile, loader, dan isi footer live | Replika punya fallback responsif dasar (media query: nav merapat, kolom stat menumpuk) — layout ini ASUMSI, bukan hasil observasi; tidak ada loader; tidak ada footer | Amati situs asli di viewport tablet dan mobile, amati apakah ada loader (reload 2×, dari frame pertama), dan catat isi footer; bangun sesuai observasi; hapus asumsi fallback | Medium |
| 14 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header/nav: wordmark "BeaconStack Group", tautan "Offerings", "About", "Blog", "Login", "Join BeaconStack Group" (urutan persis Fase 0).
- Baris pengumuman: "NEW How BeaconStack Group is helping Big Tech Employees".
- Headline: "Wealth managed from the palm of your hand" (mengikuti Fase 0).
- Tombol: "JOIN BeaconStack Group >" dan "SEE WHY" (verbatim, mengikuti Fase 0).
- Sub-copy: "The modern wealth advisor, built for the age of acceleration".
- Statistik: "Assets Under Management $1.1B", "All-in Advisory Fee 0.4%", "Awards Won 10", "See Disclosures" (mengikuti Fase 0).
- Warna hero: latar putih, teks/ilustrasi hitam (mengikuti Fase 0).
- Yang TIDAK ADA tetap tidak ada: tidak ada tombol "Book a 20-minute intro call", tidak ada catatan fee, tidak ada toggle "Disclosures", tidak ada caption "Our clients work at…", tidak ada form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, newsletter, pemutar video/audio, pengalih bahasa, atau toggle tema.
- Perbaikan audit format lama Tole (tambah CTA, tambah catatan fee, toggle disclaimer, rekonsiliasi AUM ke $1.2B, server-render headline) SENGAJA tidak diterapkan — aturan Moy: tiru yang teramati, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
15. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
16. Observasi ulang untuk menutup item 1, 2, 3, 4, 6, 10, 11, 13 (layar BeaconStack Group yang berdedikasi, headline, statistik, warna, section di bawah hero, posisi "See Disclosures", video produk, layout tablet/mobile, loader, footer).

## Batasan yang jujur
- Fase 0 tidak membuka satu layar BeaconStack Group yang berdedikasi — replika bersandar pada kartu preview hero di halaman explore galeri layar + catatan Tole; status ini adalah item Critical pertama (item 1).
- Isi di balik login/paywall: area "Login" tidak dimasuki, tidak dibangun; hanya tautan nav-nya yang direplikasi.
- Data live: angka $1.1B / 0.4% / 10 adalah snapshot observasi 22 Nov 2026, bukan live; ada konflik $1.1B vs $1.2B antar sumber.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai ilustrasi skyline pengganti yang digambar ulang, dan mencatatnya sebagai perbedaan (item 5).
- Hex dan nama font adalah third-party reported — bukan nilai dari BeaconStack Group atau stylesheet, dan dicatat sebagai perbedaan (item 12), bukan diklaim terverifikasi.
- Perilaku animasi (scroll reveal, hero gelap yang berubah jadi ivory, logo fade-in, stat count-up) dideskripsikan di generation prompt Tole tetapi TIDAK teramati di browser yang ter-render — replika menampilkan keadaan akhir statis.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 13), bukan ditebak.
