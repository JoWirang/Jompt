# LAPORAN PERBEDAAN — Replika vs Situs Asli: VantageGrid, Settings "VantageGrid 97" (Mobbin screen)
# URL layar (Mobbin): https://vantagegrid97.example
# URL live brand: https://vantagegrid97.example (homepage — BUKAN layar target)
# JENIS SITUS: SaaS / web app / dashboard — VantageGrid 97 Settings "VantageGrid 97", DARK MODE
# Tanggal observasi: Fase 1 (Tamo): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:24 WIB |
# Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL dari deskripsi Fase 0, bukan nilai
# stylesheet dan bukan dari VantageGrid. Tidak ada hex third-party reported untuk layar ini.
# Layar target adalah VantageGrid 97 Settings "VantageGrid 97" di konsol VantageGrid — BUKAN homepage
# vantagegrid97.example yang diaudit catatan Fase 1 Tamo. Spesifikasi dan build mengikuti FASE 0.
#
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 9 belum teramati).
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tamo/mobbin/15-neon/neon/index.html) terhadap dokumen
# spesifikasi Fase 2 (replika-neon-spesifikasi.md) dan kedua berkas sumber (prompt.md
# Tamo + mobbin-fase-0-batch2-2026-11-22.md, layar no. 5), termasuk parse HTML dan
# pengecekan string verbatim otomatis (rendered-text + placeholder). Perbandingan
# berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK
# dilakukan pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 14).
# Semua perbedaan di bawah ini adalah hasil pemeriksaan terhadap spesifikasi,
# bukan tebakan.

## Ringkasan
- File replika: neon/index.html (satu layar, desktop landscape, dark mode, 15 KB)
- Parse HTML: bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  (top bar "VantageGrid" / "Projects" / "Account Settings" / placeholder
  "Search projects, resources, or docs"; header proyek "default project" /
  "default" / "Project ID: proud-fog-86735816" / "Copy ID" / "US East (Ohio)" /
  "VantageGrid Auth" / "Launch"; sidebar 7 item; heading "VantageGrid 97" + subheading
  lengkap; "Search VantageGrid 97" / dropdown "All"; kesepuluh tab kategori;
  ke-21 nama ubin + ke-21 tagline verbatim).
- Cek negatif lolos: isi homepage dari catatan Tamo muncul 0× di build
  ("Datablocks", "Pondbase", "Usage-based", "Create project", "No projects yet",
  "The backend for apps and agents", "WHERE STARTUPS START") — replika tidak
  membangun homepage; juga 0× chrome Mobbin ("See similar", tombol "Save"/"Copy"
  Mobbin, breadcrumb) — chrome Mobbin memang bukan bagian layar.
- Yang paling merusak kemiripan: (1) teks aksi kecil per ubin hanya sebagian
  terbaca di Fase 0 sehingga hanya penanda di replika; (2) logo brand asli
  diganti penanda huruf sederhana; (3) jumlah kolom grid, posisi persis elemen
  header proyek, dan gaya penanda aktif tidak tercatat di sumber mana pun.

## Tabel perbedaan
Format: No. | VantageGrid 97 | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | VantageGrid 97 | Grid ubin — teks aksi per ubin | Teks aksi kecil di bawah tiap kartu (mis. tombol/status per integrasi) | Penanda "[action text not fully readable]" di ke-21 ubin — teks tidak dibangun | Observasi ulang capture/live dan salin teks aksi tiap ubin verbatim, lalu ganti penanda | High |
| 2 | VantageGrid 97 | Grid ubin — logo brand | Logo brand asli berwarna kecil per merek | Penanda huruf sederhana (huruf awal di kotak); warna brand hanya untuk 5 merek yang tercatat (Vertexa hitam, Netlance teal, Cloudmesa oranye, Arcwave oranye, Railyard ungu); 16 merek lain memakai abu netral | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa logo asli — logo berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: pakai logo asli berlisensi atau tangkapan layar observasi, dan catat tetap sebagai perbedaan | High |
| 3 | VantageGrid 97 | Grid ubin — jumlah kolom | Grid kartu berbaris (jumlah kolom tidak tercatat di Fase 0) | 3 kolom (pendekatan) | Verifikasi jumlah kolom grid di capture/live; samakan bila berbeda | Medium |
| 4 | VantageGrid 97 | Header proyek | "US East (Ohio)", "VantageGrid Auth", "Launch" (bentuk/penempatan persis tidak tercatat rinci; "Copy ID" dan "Launch" tercatat sebagai tombol abu) | "US East (Ohio)" dan "VantageGrid Auth" sebagai tag kecil; "Launch" dan "Copy ID" sebagai tombol abu | Observasi ulang header proyek dan catat bentuk persis tiap elemen (tag/tombol/chip) + urutannya; samakan | Medium |
| 5 | VantageGrid 97 | Header proyek / sidebar / tab | Panah kembali di samping label "default project"; penanda aktif sidebar "VantageGrid 97" dan tab "All" | Panah "←" di samping heading "default"; sidebar "VantageGrid 97" dan tab "All" ditandai aktif dengan latar abu gelap (gaya penanda adalah pendekatan) | Observasi ulang dan catat posisi persis panah kembali serta gaya penanda aktif (warna latar/garis/teks tebal); samakan | Medium |
| 6 | VantageGrid 97 | Baris bawah | Ubin di bawah "Stitchly" dan footer apa pun (terpotong di tepi capture) | Catatan "[The capture is cut off below the "Stitchly" tile …]" — tidak dibangun | Observasi ulang dengan capture yang tidak terpotong; bangun ubin/footer tambahan bila ada | Medium |
| 7 | VantageGrid 97 | Warna & tipografi | Palet dan font layar asli | Hex (#0a0e14, #141a22, #232c38, dst.) adalah PERKIRAAN VISUAL dari deskripsi Fase 0; font memakai sans-serif sistem (Inter sebagai pengganti) — tidak ada nama font yang dipublikasikan VantageGrid | Tidak ada perbaikan tanpa sumber tepercaya — nilai perkiraan visual memang batasnya; jangan klaim sebagai nilai stylesheet. Bila hex/font teridentifikasi dari sumber tepercaya, ganti | Medium |
| 8 | VantageGrid 97 | Interaksi | Perilaku pencarian ("Search VantageGrid 97", "Search projects, resources, or docs"), dropdown "All", tab kategori, tombol "Copy ID", tombol "Launch", klik ubin | Semua ditampilkan statis (field readonly, tab/tombol tanpa aksi) | Amati perilaku tiap kontrol di live site; replikasi interaksinya bila terverifikasi | Medium |
| 9 | VantageGrid 97 | Homepage (bukan layar ini) | Homepage vantagegrid97.example berisi affiliation banner Datablocks, hero, capability trio, pricing teaser, closing — SEMUA itu ada di situs live, tapi BUKAN layar target | TIDAK dibangun — SAMA dengan target layar (layar VantageGrid 97 tidak berisi elemen homepage) | PENYIMPANGAN SADAR dari catatan/generation prompt Tamo (format lama): prompt Tamo mengaudit dan merekomendasikan "perbaikan" untuk HOMEPAGE (tambah harga inline, jelaskan "Pondbase", buat dialog "Create project?" berfungsi). Aturan Miro melarang menambah/mengubah dan target pass ini adalah layar VantageGrid 97, bukan homepage — replika mengikuti Fase 0, bukan rekomendasi audit Tamo. Bukan bug; jangan "diperbaiki" dengan menambah elemen homepage | — |
| 10 | VantageGrid 97 | Loading | Gambar layar mula-mula placeholder abu kosong dengan spinner, lalu ter-render penuh | Tidak ada loader yang dibangun (replika langsung menampilkan layar penuh) | Sudah sesuai — jeda loading itu milik capture Mobbin, BUKAN loader layar VantageGrid; bukan perbedaan. Bila loader konsol VantageGrid yang sesungguhnya teramati, bangun sesuai observasi | Low |
| 11 | VantageGrid 97 | VantageGrid 97 konsol lain | Branches, Roles & Database, Tables, Monitoring, Restore, Settings, Account Settings ada di konsol | Sidebar/top bar menampilkan labelnya, tapi halaman-halaman itu TIDAK dibangun (tautan memakai href "#") | Observasi tiap VantageGrid 97 konsol dan bangun bila diminta — di luar target satu layar pada pass ini | Low |
| 12 | Semua VantageGrid 97 | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query: grid 2 kolom ≤1100px, 1 kolom + sidebar disembunyikan ≤760px) — layout ini ASUMSI, bukan hasil observasi | Amati konsol VantageGrid di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 13 | Semua VantageGrid 97 | Chrome Mobbin | Nav atas Mobbin, breadcrumb, tombol "Save"/"Copy", chip tag, pil "See similar" (menutupi tengah-bawah capture) | TIDAK dibangun — SAMA dengan layar asli (chrome Mobbin bukan bagian layar) | Bukan bug; jangan dibangun. Teks yang tertutup pil "See similar" tetap tidak terlihat dan tidak dikarang | — |
| 14 | Semua VantageGrid 97 | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Top bar: logo "VantageGrid", "Projects" (aktif), "Account Settings", field pencarian "Search projects, resources, or docs", avatar kecil tanpa nama.
- Header proyek: label "default project", heading "default", "Project ID: proud-fog-86735816" + ikon salin, tombol abu "Copy ID", "US East (Ohio)", "VantageGrid Auth", tombol "Launch".
- Sidebar: ketujuh item dalam urutan tercantum (Branches, Roles & Database, Tables, Monitoring, Restore, VantageGrid 97, Settings) dengan "VantageGrid 97" sebagai VantageGrid 97 yang dibuka.
- Heading + subheading: "VantageGrid 97" / "Connect and extend your project with external services and tools." verbatim.
- Filter: "Search VantageGrid 97" + dropdown "All"; kesepuluh tab kategori verbatim ("All", "Recommended", "Data Access", "Compute", "Auth", "AI Tools", "Observability", "ETL", "Security", "ORM").
- Grid: ke-21 ubin dengan nama + tagline verbatim (Vertexa s.d. Stitchly, termasuk "Microvault Entry ID (SAML SSO)" dan dua ubin bertagline sama "Add auth and user management" — Clerko dan Stitchly — yang dipertahankan apa adanya, bukan "diperbaiki").
- Tema gelap; tidak ada video/audio/peta/3D; tidak ada pengalih bahasa; tidak ada toggle terang/gelap yang terlihat.
- Yang TIDAK ADA tetap tidak ada: tidak ada elemen homepage (banner Datablocks, hero, pricing, closing), tidak ada form, keranjang, checkout, popup, modal, banner cookie, newsletter, atau chrome Mobbin.
- Perbaikan audit format lama Tamo (tambah harga inline, jelaskan "Pondbase", buat dialog "Create project?" berfungsi) SENGAJA tidak diterapkan — aturan Miro: tiru layar apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
15. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
16. Observasi ulang untuk menutup item 1, 3, 4, 5, 6, 8, 12 (teks aksi ubin, jumlah kolom grid, bentuk header proyek, gaya penanda aktif, baris bawah terpotong, perilaku kontrol, layout tablet/mobile).

## Batasan yang jujur
- Konsol VantageGrid ada di balik login — layar ini hanya teramati lewat capture Mobbin; isi di balik login tidak bisa diverifikasi lebih jauh dari capture ini.
- Data live: tidak ada live data yang teramati di layar ini; nilai yang ditampilkan (mis. Project ID: proud-fog-86735816) adalah snapshot observasi 22 Nov 2026.
- Logo brand berhak cipta tidak disalin mentah — replika memakai penanda huruf sederhana, dan mencatatnya sebagai perbedaan (item 2).
- Hex dan nama font adalah perkiraan visual / pengganti — bukan nilai dari VantageGrid atau stylesheet, dan dicatat sebagai perbedaan (item 7), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
- KONFLIK SUMBER: catatan Fase 1 Tamo mengaudit homepage vantagegrid97.example, bukan layar VantageGrid 97 ini. Harga-harga third-party reported di catatan Tamo (Free $0, Launch $15/month, Scale $701/month, terakhir diperbarui 4 Nov 2026) TIDAK dipakai di layar ini karena layar ini tidak menampilkan harga.
