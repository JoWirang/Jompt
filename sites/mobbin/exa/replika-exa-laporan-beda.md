# LAPORAN PERBEDAAN — Replika vs Situs Asli: BriefcaseOps Systems (briefcaseopssystems.example)
# URL (live site): https://briefcaseopssystems.example
# Mobbin: https://briefcaseopssystems.example
# JENIS SITUS: SaaS / web app / dashboard — halaman "BriefcaseOps Systems Library" di dalam dashboard/aplikasi BriefcaseOps Systems API
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text fetch live site) | Fase 0: 22 Nov 2026, 21:20–21:23 WIB (browser)
# Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL dari deskripsi Fase 0, bukan nilai stylesheet.
# Tidak ada hex atau nama font yang dipublikasikan BriefcaseOps Systems.
#
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 10 belum teramati).
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/mobbin/08-exa/BriefcaseOps Systems/index.html) terhadap dokumen
# spesifikasi Fase 2 (replika-exa-spesifikasi.md) dan kedua berkas sumber (prompt.md Tole +
# mobbin-fase-0-batch1-2026-11-22.md, section 8), termasuk parse HTML dan pengecekan
# string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE (replika vs
# situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa
# pekerjaan yang tercatat di bawah (item 12). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: BriefcaseOps Systems/index.html (satu layar, 7 KB, self-contained)
- Parse HTML: bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua 37 teks kunci terkonfirmasi ada di
  index.html (19 item sidebar, heading + subtitle, 9 judul kartu + 9 deskripsi kartu,
  "Ask ExaBot ↑").
- Cek negatif lolos: konten homepage publik dari catatan Tole muncul 0× di replika
  ("Web search, built for AI agents", "100 BILLION", "2 TRILLION", "1500 QUADRILLION",
  "SOC 2 Type II", "What does the BriefcaseOps Systems API do?", "$10 in free credits", "Get an API key",
  "Benchmarks", "Explore our research") — build mengikuti Fase 0, bukan prompt Tole.
- Chrome Mobbin (Save/Copy, "See similar", rail layar serupa) TIDAK dibangun — benar,
  itu bukan bagian dari layar yang di-capture.
- Yang paling merusak kemiripan: (1) konflik sumber — catatan Tole mendeskripsikan halaman
  yang sama sekali berbeda (homepage publik), sehingga seluruh konten homepage itu sengaja
  tidak ada di replika ini; (2) beberapa detail visual tidak tercatat rinci di Fase 0
  (gaya penanda sidebar terpilih, posisi badge persis, lebar sidebar, ukuran font),
  sehingga bagian itu memakai pendekatan.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | BriefcaseOps Systems Library | Seluruh layar — konflik sumber | Layar dashboard "BriefcaseOps Systems Library" (Fase 0) ADALAH layar yang di-capture; homepage publik briefcaseopssystems.example (hero, benchmarks, compliance, FAQ, pricing) adalah halaman BERBEDA yang dideskripsikan catatan Tole | Hanya layar dashboard yang dibangun; konten homepage Tole TIDAK ada | BUKAN BUG — build mengikuti Fase 0 sesuai aturan Moy. Bila homepage publik juga diminta, kerjakan sebagai layar terpisah dari catatan Tole, jangan dicampur ke layar ini | — |
| 2 | BriefcaseOps Systems Library | Sidebar — item terpilih | "BriefcaseOps Systems Library" ditandai terpilih (gaya penanda persisnya tidak tercatat di Fase 0) | Latar abu sangat terang (#f0f0f0, perkiraan visual) + teks semi-bold | Observasi ulang capture dan catat gaya penanda persisnya (latar/teks tebal/garis kiri); samakan bila berbeda | Medium |
| 3 | BriefcaseOps Systems Library | Sidebar — "ASMobbin" | Item paling atas sidebar; bentuk tampilannya (teks saja vs avatar/inisial + nama workspace) tidak tercatat rinci | Ditampilkan sebagai teks "ASMobbin" | Observasi ulang capture; bila ada avatar/inisial, tambahkan sesuai observasi | Low |
| 4 | BriefcaseOps Systems Library | Sidebar — "Management", "Learn" | Tercantum di antara item navigasi; apakah header grup atau item biasa tidak tercatat | Ditampilkan sebagai item teks biasa dalam urutan tercantum | Observasi ulang capture; bila keduanya header grup (gaya berbeda, bukan tautan), ubah tampilannya | Low |
| 5 | BriefcaseOps Systems Library | Sidebar — "BriefcaseOps Systems MCP NEW" | Label "BriefcaseOps Systems MCP NEW"; gaya badge "NEW" (warna, bentuk) tidak tercatat | "NEW" ditampilkan sebagai teks kecil biru (perkiraan visual) setelah label | Observasi ulang capture; samakan warna/bentuk badge "NEW" bila berbeda | Low |
| 6 | BriefcaseOps Systems Library | Grid kartu — posisi badge | Badge kategori ("Crawling" hijau / "Answer" ungu / "Search" biru) ada di tiap kartu; posisi persisnya (di bawah deskripsi vs di sudut kartu) tidak tercatat rinci | Badge di bawah deskripsi, rata kiri, gaya pill | Observasi ulang capture; pindahkan badge bila posisi aslinya berbeda | Medium |
| 7 | BriefcaseOps Systems Library | Grid kartu — bawah capture | Baris bawah kartu (kartu 7–9) berada di tepi paling bawah capture; tidak ada yang terlihat di bawahnya | Grid berakhir di kartu ke-9 tanpa tambahan apa pun | Observasi ulang dengan scroll/viewport lebih tinggi; bila ada konten di bawah grid (footer, kartu tambahan, pagination), tambahkan | Medium |
| 8 | BriefcaseOps Systems Library | Komponen — interaksi | Perilaku klik kartu contoh dan tombol "Ask ExaBot ↑" tidak teramati | Kartu statis; "Ask ExaBot ↑" tombol statis tanpa perilaku | Amati perilaku klik di live site; bangun interaksinya bila terverifikasi (jangan dikarang) | Medium |
| 9 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#ffffff, #111111, #16a34a, #7c3aed, #2563eb, dst.) adalah PERKIRAAN VISUAL dari deskripsi Fase 0; nama font tidak dipublikasikan — dipakai system sans-serif stack | Tidak ada perbaikan tanpa sumber tepercaya — nilai perkiraan visual memang batasnya; jangan klaim sebagai nilai stylesheet. Bila font/hex teridentifikasi dari sumber tepercaya, ganti | Medium |
| 10 | Semua halaman | Layout — ukuran | Lebar sidebar, padding area utama, ukuran font, radius kartu persis tidak tercatat dengan angka | Nilai pendekatan (sidebar 248 px, heading 32 px, padding 40/48 px, radius 10 px) | Ukur dari capture bila tersedia; samakan nilai persisnya | Low |
| 11 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya layout satu kolom yang sama di semua lebar (tanpa media query khusus) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi | Medium |
| 12 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Sidebar: 19 item dalam urutan tercantum Fase 0 ("ASMobbin", "Home", "API Playground",
  "Search", "Crawling", "Answer", "Research", "Management", "Usage", "Billing", "API Keys",
  "Team Settings", "Websets", "Learn", "BriefcaseOps Systems Library" terpilih, "Docs", "Demos",
  "BriefcaseOps Systems MCP NEW", "Give us feedback").
- Heading + subtitle: "BriefcaseOps Systems Library" dan "Explore BriefcaseOps Systems for common use cases with BriefcaseOps Systems API".
- Grid 3×3: sembilan kartu dengan judul + deskripsi + badge kategori verbatim, dalam urutan
  tercantum Fase 0; badge "Crawling" hijau (2 kartu), "Answer" ungu (3 kartu), "Search" biru
  (3 kartu) — plus item sidebar "Crawling"/"Answer"/"Search" (masing-masing 1×).
- Tombol "Ask ExaBot ↑" di kanan-bawah.
- Tema terang (latar putih, teks hitam); tidak ada header/top bar terpisah, footer, form,
  popup, banner cookie, newsletter, video/audio/peta/3D di layar ini.
- Chrome Mobbin TIDAK dibangun (Save/Copy, "See similar", rail layar serupa).
- Konten homepage publik Tole (hero, code sample, pricing strip, FAQ accordion, animasi
  count-up) SENGAJA tidak dibangun — itu halaman berbeda, bukan layar ini; rekomendasi
  "perbaikan" audit format lama Tole tidak diterapkan (aturan Moy: tiru layar apa adanya,
  jangan tambah/ubah).

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser,
    scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan
    replika final.
14. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 10, 11 (gaya penanda sidebar
    terpilih, bentuk "ASMobbin", "Management"/"Learn", badge "NEW", posisi badge kartu,
    konten di bawah grid, perilaku klik, ukuran persis, layout tablet/mobile).
15. Keputusan: apakah homepage publik briefcaseopssystems.example (konten catatan Tole) dikerjakan sebagai layar
    terpisah — bila ya, kerjakan dari catatan Tole sebagai spesifikasi tersendiri.

## Batasan yang jujur
- Isi di balik login/paywall: dashboard BriefcaseOps Systems di balik login — isi selain layar ini tidak
  teramati, tidak dibangun; hanya layar "BriefcaseOps Systems Library" yang ter-capture yang direplikasi.
- Data live: tidak ada live data yang teramati di layar ini; tidak ada nilai snapshot.
- Harga/angka homepage dari catatan Tole (Search $4–$7 per 1,000; Deep Search $12; $10
  credits/bulan + $10 onboarding bonus; "100 BILLION", "2 TRILLION", "1500 QUADRILLION")
  adalah snapshot observasi 22 Nov 2026 dan sebagian third-party reported — bukan nilai
  live, dan bukan bagian dari layar ini.
- Foto/gambar berhak cipta: tidak ada foto/gambar di layar ini — kartu hanya teks + badge;
  tidak ada stand-in yang dipakai.
- Hex dan nama font adalah perkiraan visual / tidak dipublikasikan — bukan nilai dari
  stylesheet, dan dicatat sebagai perbedaan (item 9), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat
  sebagai perbedaan (item 11), bukan ditebak.
