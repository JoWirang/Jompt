# PROMPT FINAL REPLIKA — Vespera 78

- URL: https://vespera78.example
- Jenis situs: katalog interaktif robot Vespera 78 satu viewport (direktori / indeks visual)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

Bangun ulang website Vespera 78 (https://vespera78.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Salin teks verbatim. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil, jangan ubah tanda baca, jangan perbaiki typo, jangan ubah angka atau harga. Jangan tambah section, halaman, tombol, form, popup, atau banner cookie yang tidak ada di spesifikasi di bawah. Jangan ubah model interaksi. Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli, JANGAN MENGARANG, dan catat di laporan perbedaan.

## §1. IDENTITAS

- Nama situs: Vespera 78
- URL: https://vespera78.example
- Jenis situs: katalog interaktif robot Vespera 78 satu viewport — indeks visual robot Vespera 78
- Tanggal observasi: 26 Nov 2026
- Judul halaman: "Vespera 78"
- H1 di DOM: "Vespera 78 — a visual index of Vespera 78 robots" — H1 ini TIDAK tampil sebagai heading di layar; teks besar yang terlihat di tengah adalah nama robot yang dipilih.

## §2. PETA SITUS

Situs SATU HALAMAN live (homepage /). Tidak ada halaman lain yang live.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage (katalog satu viewport) | / | — |
| Tampilan Grid | / (URL yang sama, switch "Grid" menyala) | switch "Grid" di kiri atas |
| 404 (template Next.js polos) | /pricing, /about, /blog, /contact, /careers | tidak ada tautan ke halaman-halaman ini di situs |

Catatan peta situs:

- /pricing, /about, /blog, /contact, dan /careers SEMUANYA 404 Next.js polos: heading "404" + "This page could not be found.", tanpa chrome situs atau link kembali.
- Tampilan Grid adalah URL yang sama (https://vespera78.example) dengan switch "Grid" menyala; klik kartu grid TIDAK menavigasi ke halaman robot terpisah — tampilan single-robot ditampilkan kembali.
- Tidak ada halaman about, blog, contact, atau careers yang live di mana pun.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar halaman utama |
| Hitam / sangat gelap | #111111 | Teks utama, nama robot besar |
| Abu-abu | #6B7280 | Teks sekunder, nama robot yang tidak dipilih |
| Abu-abu sangat muda | #F0F0F0 | Latar filter pill, panel "Compare" |

## §4. TIPOGRAFI

- Font display: sans-serif modern untuk nama robot besar di tengah (berat persis tidak terverifikasi dari stylesheet).
- Font isi: sans-serif, regular untuk label, filter pill, dan teks kartu info.
- Font mono/label: tidak terverifikasi.
- Alignment: nama robot besar rata tengah; daftar nama robot kiri rata kiri; filter pill rata tengah atas.
- Ukuran relatif: nama robot yang dipilih paling besar di tengah; nama robot di daftar kiri mengecil menjauhi yang dipilih; teks kartu info sedang; label toolbar dan footer kecil.

## §5. LAYOUT UMUM

- Satu viewport penuh (100vh), TANPA scroll halaman vertikal — scroll wheel tidak menggerakkan halaman.
- Layout: daftar nama robot di kiri, gambar robot besar di tengah, panel "Compare" kosong di kanan.
- Kiri atas: tombol logo kecil "Vespera 78" + switch "Grid".
- Tengah atas: filter pill "Vespera 78 27", "Semi 8", "Other 6".
- Tengah bawah: toolbar "Save", "Shuffle to a random Vespera 78", "Share this view", "Show info" / "Hide info".
- Kiri bawah: "Roy Jad © 2026", "Feedback".
- Tidak ada header/nav, hero, atau footer konvensional.
- Radius sudut: kecil pada pill, kartu info, dan tombol.
- Bayangan: kartu "Show info" memakai bayangan lembut (perkiraan visual).

## §6. URUTAN SECTION PER HALAMAN

### Homepage (/) — satu viewport, tidak ada section lanjutan

1. Kiri atas: tombol logo "Vespera 78" + switch "Grid".
2. Tengah atas: filter pill "Vespera 78 27", "Semi 8", "Other 6".
3. Kiri: daftar nama robot yang berputar/melengkung.
4. Tengah: nama robot besar yang dipilih + gambar robot besar.
5. Kanan: panel "Compare" kosong (tombol "+").
6. Tengah bawah: toolbar "Save", "Shuffle to a random Vespera 78", "Share this view", "Show info".
7. Kiri bawah: "Roy Jad © 2026", "Feedback".
8. Kartu "Show info" (hanya muncul saat tombol "Show info" diklik).
9. Modal "Submit feedback" (hanya muncul saat tombol "Feedback" diklik).

### Tampilan Grid (URL yang sama)

1. Kiri atas: tombol logo "Vespera 78" + switch "Grid" (menyala).
2. Kartu robot berbaris (nama, pembuat, tahun).

### Template 404 (/pricing, /about, /blog, /contact, /careers)

1. Halaman putih polos: heading "404" + "This page could not be found." — tanpa chrome situs, tanpa link kembali.

## §7. PER SECTION

### §7.1 Kiri atas — logo + switch Grid

- Tombol logo kecil: "Vespera 78".
- Switch: "Grid" (mati di tampilan single-robot, menyala di tampilan grid).
- Klik switch "Grid" mengganti tampilan single-robot ↔ grid, URL tetap https://vespera78.example

### §7.2 Filter pill tengah atas

- Tiga pill, berurutan: "Vespera 78 27", "Semi 8", "Other 6".
- Total 41 robot (27 + 8 + 6).
- Perilaku klik filter tidak terverifikasi (lihat §12).

### §7.3 Daftar nama robot (kiri)

- Daftar nama robot yang berputar/melengkung; nama yang dipilih paling besar dan paling jelas, nama di atas/bawahnya mengecil, memudar (opacity), dan miring (sudut berubah).
- Nama robot yang terlihat di daftar Vespera 78 (16 dari 27): "Lumi", "Oli", "K2", "Domo", "Domo Plus", "Figure 03", "R1", "IRON", "Yuanzheng A2", "Walker S2", "Neo", "Electric Atlas", "Figure 02", "G1", "Phoenix", "Tiangong".
- Daftar filter Semi (8) dan Other (6) TIDAK lengkap teramati — nama-namanya jangan invent (lihat §12).
- Scroll mouse wheel mengganti robot yang dipilih (mis. Lumi → Walker S2 → Figure 02 dalam tampilan berurutan); halaman TIDAK bergeser ke bawah.
- Klik nama robot di daftar memilih robot itu.

### §7.4 Tengah — nama besar + gambar robot

- Teks besar di tengah adalah nama robot yang dipilih (mis. "Lumi", "Walker S2", "Figure 02").
- Gambar robot besar di tengah (foto robot yang dipilih).
- Tidak ada subtext hero dan tidak ada tombol hero.

### §7.5 Panel "Compare" (kanan)

- Panel kosong dengan tombol "+".
- Judul panel: "Compare".
- Fungsi "Compare" tidak dipakai saat observasi — perilakunya tidak terverifikasi (lihat §12).

### §7.6 Toolbar tengah bawah

- Empat kontrol, berurutan (ikon dengan label di DOM): "Save", "Shuffle to a random Vespera 78", "Share this view", "Show info".
- "Show info" menjadi "Hide info" saat kartu info terbuka.
- Aksi "Save", "Shuffle", dan "Share" tidak dipakai saat observasi — perilakunya tidak terverifikasi (lihat §12).

### §7.7 Kartu "Show info" (muncul saat diklik)

- Kartu tengah yang muncul di atas gambar robot saat tombol "Show info" diklik.
- Isi kartu untuk Lumi (satu-satunya kartu yang dibaca lengkap):
  - "Lumi 2026"
  - "Lightberry"
  - "Lumi is built for conversation rather than chores. It sees the person in front of it, listens, and answers in the moment. At 137 cm and 37 kg, it is sized to stand in a…" (teks terpotong di tampilan — "…" seperti yang terlihat)
  - "More"
  - "Height 4'6"", "Weight 82 lb", "DOF 34", "Speed 4.5 mph", "Use case Social", "Drive Electric", "Status In Production", "Price $39.9K"
  - Tag: "USA", "Conversational AI", "Expressive", "YC F25"
  - "Shipping 2026"
  - Link: "Buy"
- Harga robot yang disampling via "Show info" (hanya 5 yang terverifikasi): Lumi "$39.9K"; Oli "$22K"; Electric Atlas "$100K"; Figure 02 "$90K"; Walker S2 "Enterprise only".
- Harga dan spesifikasi robot lain TIDAK terverifikasi — jangan invent (lihat §12).

### §7.8 Kiri bawah

- "Roy Jad © 2026" (berurutan dengan "Feedback").
- "Feedback" (membuka modal, lihat §7.9).

### §7.9 Modal "Feedback"

- Dibuka dengan mengklik "Feedback" (kiri bawah), ditutup dengan Escape.
- Heading: "Submit feedback".
- Satu textbox dengan placeholder/label: "What's on your mind?".
- Catatan: "Sends from your mail app".
- Tombol: "Send" (ditampilkan disabled).
- Tidak ada yang diketik atau dikirim saat observasi.

### §7.10 Tampilan Grid

- Kartu robot berbaris; tiap kartu menampilkan nama, pembuat, dan tahun (yang terlihat: "Lumi", "Lightberry", "2026"; "Oli", "Vigir"; "Electric Atlas", "Boston Dynamics"; "G1", "Unitree").
- Pembuat dan tahun robot lain di grid TIDAK tercatat — jangan invent (lihat §12).
- Klik kartu grid TIDAK menavigasi — URL tetap https://vespera78.example dan tampilan single-robot ditampilkan.
- Di tampilan grid, gambar robot ter-load progresif (beberapa masih pending di frame yang disampling).
- Grid TIDAK menampilkan harga.

### §7.11 Template 404

- Judul halaman: "404" (template Next.js polos).
- Heading: "404".
- Teks: "This page could not be found."
- Halaman putih polos, tanpa chrome situs, tanpa link kembali.
- Berlaku untuk /pricing, /about, /blog, /contact, /careers.

## §8. KOMPONEN & INTERAKSI

- Katalog satu viewport: scroll wheel mengganti robot yang dipilih, BUKAN menggerakkan halaman.
- Daftar nama robot kiri adalah carousel berputar — nama berubah ukuran, opacity, dan sudut saat robot yang dipilih berubah.
- Filter pill "Vespera 78 27" / "Semi 8" / "Other 6" — perilaku klik tidak terverifikasi.
- Switch "Grid" mengganti tampilan single-robot ↔ grid pada URL yang sama.
- Kartu "Show info" muncul di atas gambar tengah saat tombol "Show info" diklik; tombol berubah menjadi "Hide info".
- Modal "Feedback" muncul saat "Feedback" diklik; tombol "Send" disabled; ditutup dengan Escape.
- Panel "Compare" kosong statis dengan tombol "+".
- Gambar di tampilan grid ter-load progresif.
- Tidak ada loader, tidak ada video, tidak ada cookie banner.
- Hover tidak diuji.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Carousel nama robot berputar | Scroll wheel / ganti robot yang dipilih | Nama di daftar kiri berubah ukuran, opacity, dan sudut saat robot yang dipilih berubah | 280ms, cubic-bezier(.16, 1, .3, 1), delay 40ms (arc-text, CSS) | V |
| 2 | Gambar robot besar berganti | Scroll wheel / klik nama robot / klik kartu grid | Gambar robot besar di tengah berganti mengikuti robot yang dipilih | tidak tercatat | V |
| 3 | Kartu "Show info" muncul | Klik tombol "Show info" | Kartu tengah muncul di atas gambar robot; tombol berubah menjadi "Hide info" | 340ms, cubic-bezier(.22, 1, .36, 1) (v3-panel-in, CSS); konten fade 180ms (info-fade-in) | V |
| 4 | Modal "Feedback" muncul | Klik tombol "Feedback" | Modal "Submit feedback" muncul; ditutup dengan Escape | tidak tercatat | V |
| 5 | Gambar grid ter-load progresif | Masuk tampilan Grid | Gambar robot di kartu grid muncul bertahap (beberapa masih pending di frame yang disampling) | tidak tercatat | V |
| 6 | Transisi tampilan Grid ↔ single-robot | Klik switch "Grid" | Tampilan berganti antara grid kartu robot dan single-robot; gerak transisinya tidak di-timing | tidak tercatat | B |
| 7 | Efek hover pada tombol / tautan / kartu | Hover | Efek hover tidak diuji saat observasi | 150ms (transisi umum color/background/opacity .15s, CSS) | B |
| 8 | Aksi toolbar Save / Shuffle / Share | Klik tombol "Save", "Shuffle to a random Vespera 78", atau "Share this view" | Aksi-aksi ini tidak dipakai saat observasi; perilakunya tidak teramati | 520ms, cubic-bezier(.22, 1, .36, 1) (dice-roll-a — Shuffle, CSS) | B |
| 9 | Autoplay carousel | — | Tidak ada autoplay carousel di situs asli | tidak tercatat | X |
| 10 | Marquee / ticker | — | Tidak ada marquee atau ticker di situs asli | tidak tercatat | X |
| 11 | Animated counter | — | Tidak ada animated counter di situs asli | tidak tercatat | X |
| 12 | Loader / preloader | — | Tidak ada loader, preloader, spinner, atau teks loading di situs asli | tidak tercatat | X |

Ringkasan §8A: Documented: 5 movement(s). Not observed: 7 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vespera78.example — dicek terminal 27 Nov 2026, homepage 19.870 byte, CSS 3 file, total 154.004 karakter (0i_09ss454~9i.css 16.001; 0srvwiskfkbis.css 65.686; 0~dxqywss1ed-.css 72.314).
- Font: Exo 2, Albert Sans, Anta, Azeret Mono, B612 (+ fallback); file woff2 di /_next/static/media/ (mis. 03fc1b4a8d284b5e-s.p.09.f.n_ccld80.woff2).
- Warna token: #fff, #fafafa, #171717, #262626, #fcfcfc, #9ca3af.
- Prompt box / elemen utama: tidak ada form; panel info .v3-panel-wrap (sticky, top 92px, max-height calc(100vh - 140px)).
- Durasi & easing: duration classes 100/150/200/300/500ms; --duration-normal .2s, --ease-out-expo cubic-bezier(.16, 1, .3, 1); arc-text .28s cubic-bezier(.16, 1, .3, 1) delay 40ms (.animate-arc-text); v3-panel-in .34s cubic-bezier(.22, 1, .36, 1) both (.v3-panel-wrap); info-fade-in .18s cubic-bezier(.2, .8, .2, 1) both; expand-in .5s cubic-bezier(.16, 1, .3, 1) forwards; dice-roll-a/b .52s cubic-bezier(.22, 1, .36, 1); pill-flash .24s cubic-bezier(.2, .8, .2, 1) forwards; card-fade 86ms cubic-bezier(.16, 1, .3, 1) forwards; ping 1s cubic-bezier(0, 0, .2, 1) infinite; easing tersering ease-out (11×), cubic-bezier(.16, 1, .3, 1) (11×), cubic-bezier(.4, 0, .2, 1) (10×); intro logo .6s/.35s; prefers-reduced-motion: reduce ada (2 aturan).
- Layout & mobile: H1 sr-only (visually hidden, 1px — tidak tampil sebagai heading di layar, sesuai observasi); breakpoint min-width 640/768/960/1024/1280/1536/1600/2000/2400px; radius tersering 999px (pill).
- Yang BELUM TERAMATI: durasi ganti gambar robot (keyframe carousel-fade-in ada tapi tanpa pasangan duration di CSS); durasi modal Feedback (keyframe share-modal-fade/rise ada tanpa pasangan duration); durasi grid-card-in (keyframe tanpa pasangan duration); durasi transisi Grid ↔ single (keyframe scene-collapse tanpa pasangan duration).

## §9. ALUR

### Memilih robot

1. Scroll mouse wheel (halaman tidak bergeser) → robot yang dipilih berganti; nama besar tengah, gambar, dan daftar kiri ikut berubah.
2. Atau klik nama robot di daftar kiri → robot itu terpilih.
3. Klik "Show info" → kartu info robot muncul; tombol menjadi "Hide info".
4. Klik "Hide info" → kartu info tertutup.

### Tampilan Grid

1. Klik switch "Grid" (kiri atas) → tampilan grid kartu robot, URL tetap https://vespera78.example
2. Klik kartu grid → tampilan single-robot ditampilkan kembali (URL tetap sama).
3. Klik switch "Grid" lagi → kembali ke tampilan single-robot.

### Feedback

1. Klik "Feedback" (kiri bawah) → modal "Submit feedback" muncul.
2. Isi textbox "What's on your mind?" (tidak dilakukan saat observasi).
3. Tombol "Send" disabled; catatan "Sends from your mail app".
4. Tutup dengan Escape.
5. Tidak ada yang dikirim saat observasi — tidak terverifikasi.

### Beli robot

1. Klik "Show info" → kartu info robot.
2. Klik link "Buy" di kartu.
3. Tujuan link "Buy" tidak diklik — tidak terverifikasi (lihat §12).

## §10. RESPONSIF

- Layout mobile TIDAK terverifikasi — tidak diamati saat observasi; jangan ditebak.
- Layout tablet TIDAK terverifikasi.
- Observasi dilakukan pada tampilan desktop (viewport 1919×998).

## §11. YANG TIDAK ADA

- Tidak ada header/nav konvensional.
- Tidak ada hero konvensional (H1 di DOM tidak tampil sebagai heading di layar).
- Tidak ada footer konvensional (hanya "Roy Jad © 2026" dan "Feedback" di kiri bawah).
- Tidak ada section lanjutan — seluruh situs adalah satu viewport; scroll wheel tidak menggerakkan halaman.
- Tidak ada loader, preloader, spinner, atau teks loading.
- Tidak ada video atau elemen <video>.
- Tidak ada cookie banner.
- Tidak ada autoplay carousel, marquee, atau animated counter.
- Tidak ada halaman /pricing, /about, /blog, /contact, atau /careers yang live (semuanya 404 Next.js polos).
- Tidak ada form kontak (satu-satunya fitur seperti kontak adalah tombol "Feedback").
- Tidak ada harga di tampilan grid.

## §12. YANG BELUM PASTI

- ANOMALI LOAD: load pertama situs tetap putih kosong (hanya H1 di DOM, tidak ada yang terlihat) selama sekitar satu menit observasi berulang; baru tampil setelah reload. Kedua reload berikutnya tampil. Apakah layar putih load pertama berulang di jaringan/perangkat lain belum terverifikasi.
- Gambar flaky: di reload pertama dua gambar dilaporkan gagal load; setelah menutup dialog Feedback, gambar robot dilaporkan tidak tersedia lagi di frame itu, meskipun tampil di frame lain.
- Daftar filter Semi (8) dan Other (6) TIDAK lengkap teramati — nama robotnya belum terverifikasi; replika hanya menampilkan 16 nama Vespera 78 yang teramati.
- 11 nama Vespera 78 lainnya (27 − 16 yang terlihat) belum terverifikasi.
- Harga dan spesifikasi robot yang tidak disampling (hanya Lumi, Oli, Electric Atlas, Figure 02, dan Walker S2 yang dibaca harganya) belum terverifikasi — jangan invent.
- Pembuat dan tahun robot di tampilan grid selain Lumi/Lightberry/2026, Oli/Vigir, Electric Atlas/Boston Dynamics, dan G1/Unitree belum tercatat.
- Baris bawah tampilan grid (tidak di-scroll) belum terverifikasi.
- Perilaku klik filter pill "Vespera 78 27" / "Semi 8" / "Other 6" belum terverifikasi.
- Aksi toolbar "Save", "Shuffle", dan "Share" serta fungsi "Compare" belum terverifikasi (tidak dipakai saat observasi).
- Tujuan link "Buy" di kartu info (tidak diklik) belum terverifikasi.
- Link "More" di kartu info belum terverifikasi.
- Tujuan link "Roy Jad" (tidak diklik) belum terverifikasi.
- Deskripsi lengkap Lumi terpotong di tampilan ("…sized to stand in a…") — kelanjutan teks belum terverifikasi.
- Loader apa pun yang mungkin muncul antar frame saat reload belum terverifikasi.
- Layout mobile dan tablet belum terverifikasi.
- Berat font dan nilai hex persis — perkiraan visual, bukan nilai stylesheet.
- Apa pun di balik sign-in (tidak ada yang ditemui atau dicoba) belum terverifikasi.

## ATURAN BUILD

- Bangun dari spesifikasi di atas saja; jangan membuka situs asli lagi untuk menambah-nambah di luar spesifikasi.
- Satu viewport, tanpa scroll halaman: scroll wheel mengganti robot yang dipilih.
- H1 di DOM "Vespera 78 — a visual index of Vespera 78 robots" tidak tampil sebagai heading di layar.
- Halaman /pricing, /about, /blog, /contact, /careers adalah 404 Next.js polos ("404" + "This page could not be found."), tanpa chrome situs atau link kembali.
- 0 preview — jangan generate gambar preview apa pun.
- 0 elemen <video> di build.
- 0 "USD" standalone di build (tulis deskriptif, mis. "US dollar"; harga "$" ditulis "$" seperti aslinya).
- Foto robot berhak cipta: pakai pengganti yang paling mirip (panel siluet) dan catat sebagai perbedaan di laporan perbedaan.
- Hanya 16 nama robot Vespera 78 yang teramati dan 5 harga yang disampling yang boleh dipakai; jangan invent nama, harga, atau spesifikasi robot lain.
