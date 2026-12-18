# Spesifikasi Replika 1:1 — Signal Press — https://signalpress.example

Gabungan No. 1013 (DPS batch 163, Awwwards; Awwwards 200-Tambahan-2 #13). Diobservasi live 29 Nov 2026 ~18:32 Makkah, browser cloud Env 1, desktop, homepage dimuat 2× + scroll penuh + hover 2× + halaman kedua + reload final. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login yang dipakai, tidak ada klik yang butuh akun.

## 1. Identitas

- Nama situs: Signal Press
- URL: https://signalpress.example
- Jenis: grup media / perusahaan produksi hiburan — beberapa label di seluruh dunia.
- Bahasa: EN.

## 2. Struktur

- Hero layar penuh: judul raksasa "Signal Press" / "MEDIA" / "GROUP" di atas background video/foto yang berganti adegan otomatis + daftar kota + "© 2026" / "ALL RIGHTS RESERVED" + "[/] MENU".
- Menu overlay: "ABOUT" / "COMPANIES" / "PROJECTS" / "NEWS" / "CONTACT" / "[/ CLOSE]" + daftar kota di kanan.
- Halaman kedua: About.
- Homepage praktis satu hero layar penuh; scroll tidak membuka section homepage lain — scroll menampilkan hero penuh lalu mengganti adegan background.

## 3. Warna

- Capture pertama berupa layar abu-abu pucat dengan huruf raksasa hitam; begitu background muncul, huruf raksasa putih yang sama berada di atas foto layar penuh, dengan huruf kecil polos putih untuk kota dan footer. Halaman About berlatar hitam dengan teks putih.
- Described, no hex published. Nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Judul hero sangat besar, huruf polos; kota dan footer berupa huruf kecil polos; halaman About memakai huruf besar polos untuk pernyataan pembuka dan label kecil bertanda kurung siku.
- Described, no hex published; tidak ada nama font yang dicatat di observasi browser. Nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Hero satu layar penuh: judul raksasa bertumpuk di kiri, daftar kota vertikal, footer kecil di bawah, tombol "[/] MENU" di kanan.
- Menu overlay layar penuh: tautan menu di kiri, daftar kota di kanan, "[/ CLOSE]" di atas.
- Halaman About: pernyataan pembuka besar, label bertanda kurung siku, daftar label jaringan, daftar nama orang.

## 6. Komponen

- Hero: "Signal Press" / "MEDIA" / "GROUP" — background video/foto yang berganti adegan — kota: "LOS ANGELES" / "NEW YORK" / "LONDON" / "AUSTIN" / "VANCOUVER" / "ABU DHABI" / "RIYADH" — "© 2026" — "ALL RIGHTS RESERVED" — "[/] MENU".
- Menu overlay: "ABOUT" / "COMPANIES" / "PROJECTS" / "NEWS" / "CONTACT" / "[/ CLOSE" + daftar kota di kanan.
- About: pernyataan pembuka — "[ABOUT]" — "[OUR PARTNERS]" — "[PMG NETWORK]" — daftar label jaringan — daftar nama orang dan jabatan.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Hero: "Signal Press" (terpotong di tepi bawah pada capture pertama) / "MEDIA" / "GROUP" / "LOS ANGELES" / "NEW YORK" / "LONDON" / "AUSTIN" / "VANCOUVER" / "ABU DHABI" / "RIYADH" / "© 2026" / "ALL RIGHTS RESERVED" / "[/] MENU"
- Menu overlay: "ABOUT" / "COMPANIES" / "PROJECTS" / "NEWS" / "CONTACT" / "[/ CLOSE]" + daftar kota diulang di kanan
- About: "Signal Press is one of the fastest-growing companies in entertainment. We operate multiple labels worldwide across all genres in all forms of content." / "[ABOUT]" / "Our labels produce first-in-class unscripted content in all formats and work with all buyers. With decades of experience and multiple Peabody and Emmy Awards, our labels set the benchmark for factual entertainment." / "At PMG, we pride ourselves on a story well-told and a positive collaborative experience for all." / "From idea to sale and every step in between, our labels possess the expertise, experience, and relationships to be a true full-service production company." / "[OUR PARTNERS]" / "Through our global network PMG brings authentic human narratives to life in unique and surprising ways, creating meaningful connections with audiences everywhere." / "[PMG NETWORK]" / "45LIVE" / "ASYLUM ENTERTAINMENT" / "AUDITY" / "DONE+DUSTED" / "FILM45" / "LADYWELL FILMS" / "SURPRISE INSIDE" / "TEXAS CREW PRODUCTIONS" / "TYLER PERRY STUDIOS" / "Melanie Kirk" / "HEAD OF FINANCE" / "Martha Chaput" / "SVP, PRODUCTION & OPERATIONS" / "DEVELOPMENT & CURRENT PROGRAMMING"

## 8. Animasi

- Background hero berganti adegan otomatis tanpa navigasi: pria berbaju bergaris, lalu dua wanita berbaju putih di dapur, lalu pria berjalan masuk arena kosong, lalu close-up bulu hewan; di load 2 pemain tenis berbaju ungu setelah menunggu lima detik tanpa scrolling.
- Hover pada "[/] MENU" tidak menunjukkan perubahan terlihat pada tombol.
- Hover pada "LOS ANGELES" tidak menunjukkan perubahan terlihat pada teks itu; background berubah bersamaan (perubahan video otomatis yang sama seperti baris 1).
- Menu overlay muncul di screenshot berikutnya setelah klik, tanpa slide atau fade tertangkap.

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Otomatis / waktu | Background hero layar penuh | Adegan berubah antar screenshot dalam satu load, tanpa navigasi: pria berbaju bergaris, lalu dua wanita berbaju putih di dapur, lalu pria berjalan masuk arena kosong, lalu close-up bulu hewan; di load 2 pemain tenis berbaju ungu setelah menunggu lima detik tanpa scrolling | Terverifikasi | 7 detik per video (interval rotasi — BUKAN durasi fade antar video) | Tiap video tampil 7 detik lalu berganti otomatis; transisi/fade antar video tidak terukur |
| 2 | Hover pada "[/] MENU" | Tombol menu | Tidak ada perubahan terlihat pada tombol di screenshot | BELUM | tidak tercatat | Hover tanpa gerak |
| 3 | Hover pada "LOS ANGELES" | Tautan kota | Tidak ada perubahan terlihat pada teks itu; background berubah bersamaan, yaitu perubahan video otomatis yang sama seperti baris 1 | BELUM | tidak tercatat | BELUM untuk hover itu sendiri |
| 4 | Klik pada "[/] MENU" | Overlay menu | Overlay muncul di screenshot berikutnya, tanpa slide atau fade tertangkap | BELUM | tidak tercatat | Dropdown/overlay tanpa slide/fade tertangkap |

Terverifikasi: 1 animasi. BELUM: 3 animasi.

## 9. Halaman kedua

- About, https://signalpress.example — dibuka lewat menu dan teramati (teks di §7).
- Halaman kedua dibangun sebagai view terpisah di file yang sama (index.html).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- §8A r1 (Terverifikasi): build memutar adegan background hero tiap 7 detik — interval rotasi terukur dari inspeksi terminal, BUKAN durasi fade antar video; transisi antar adegan di build berupa pergantian langsung, tanpa fade yang diklaim terukur.
- Menu overlay (§8A r4, BELUM): muncul tanpa slide/fade tertangkap — build menampilkan overlay langsung saat diklik, tanpa animasi buka.
- Reload final kembali ke layar abu-abu pucat yang sama dengan "Signal Press" terpotong di bawah — build memakai state hero dengan background tampil, bukan state load awal.
- Tidak ada stand-in durasi untuk situs ini — satu-satunya angka gerak di build (7 detik) adalah nilai Terverifikasi §8A r1, bukan stand-in.

## 12. Yang TIDAK direplika / tidak teramati

- Tidak ada teks cookie / privacy yang terlihat di screenshot mana pun untuk situs ini.
- Video background asli (29 video) — tidak bisa di-embed; build memakai placeholder adegan berlabel yang berganti tiap 7 detik.
- Isi halaman menu lain ("COMPANIES" / "PROJECTS" / "NEWS" / "CONTACT") — tidak dibuka; tautannya di build bersifat data-dead.
