# Spesifikasi Replika 1:1 — Margin Works Collective — https://marginworkscollective.example

Gabungan No. 1058 (DPS batch 172, Godly; 200-Tambahan-2 #58). Diobservasi live 29 Nov 2026, browser cloud Environment 1, desktop, load 2x + scroll penuh homepage + hover 2x + halaman kedua Information (internal) + reload akhir. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, tidak ada cookie Accept/Reject yang diklik. Tidak ada banner atau modal cookie yang terlihat di screenshot mana pun.

## 1. Identitas

- Nama situs: Margin Works Collective
- URL: https://marginworkscollective.example
- Jenis: situs studio produksi kreatif — creative production studio (proyek creative, production, dan studio).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada banner/modal cookie yang terlihat.
- Atas halaman hampir seluruhnya gelap di load pertama dan di reload akhir (lihat §11); video tidak bermain sebagai video di environment ini (lihat §11).

## 2. Struktur

- Header: "Margin Works Collective" / "CREATIVE PRODUCTION STUDIO" / "INFORMATION" / "ARCHIVE".
- Homepage: urutan panjang layar-layar proyek penuh (full-screen), masing-masing dengan satu gambar diam besar dan label proyek; halaman berakhir di layar proyek — TIDAK ada footer konvensional.
- Halaman kedua Information (internal, dibangun sebagai view kedua): panel dengan teks "CREATIVE" / "PRODUCTION" / "STUDIO" + tombol "CLOSE".
- Urutan halaman: header — layar atas yang hampir seluruhnya gelap — layar-layar proyek (scroll) — berakhir di layar proyek, tanpa footer.

## 3. Warna

- Halaman sangat gelap, hampir hitam, di bagian atas; huruf kapital kecil putih untuk nama studio dan label "INFORMATION" / "ARCHIVE"; setiap proyek mengisi layar dengan latar berbeda — merah gelap, abu-abu, abu-abu ungu, ungu-pink — di belakang satu foto besar di tengah; halaman Information berupa panel biru-lavender pucat dengan teks biru gelap dan bilah sisi biru gelap.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di prompt.md.

## 4. Tipografi

- Huruf kapital kecil untuk nama studio dan label navigasi; label proyek dalam huruf kapital.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL di prompt.md.

## 5. Layout

- Header satu baris di atas dengan nama kiri dan label kanan.
- Setiap proyek mengisi satu layar penuh dengan satu gambar besar di tengah dan label proyek.
- Halaman Information: panel pucat dengan teks di kiri dan bilah sisi gelap.
- Hanya ukuran desktop yang dicek (lihat §10).

## 6. Komponen

- Header: "Margin Works Collective" / "CREATIVE PRODUCTION STUDIO" / "INFORMATION" / "ARCHIVE".
- Layar-layar proyek yang terlihat saat scroll, masing-masing dengan satu gambar diam besar:
  - "CREATIVE Meek Mill for Spotify"
  - "CREATIVE STAR for Golden Goose"
  - "PRODUCTION Marshall X Patta with High Snobiety"
  - "STUDIO A King on Nowness"
  - "STUDIO Gaga on Donatella on CNN Style"
  - "The Craft Trilogy for NEIT"
  - "CREATIVE La Ruta de Neit for NEIT"
  - "CREATIVE SS26 Campaign for Sportmax"
  - "STUDIO Man Of The Cave on Nowness"
  - "STUDIO I Guess on Nowness" (tampilan ini yang terlihat setelah reload load kedua)
- Halaman kedua Information: "Margin Works Collective" / "INFORMATION" / "CLOSE" / "ARCHIVE" / "CREATIVE" / "PRODUCTION" / "STUDIO" + paragraf-paragraf (lihat §7).

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot (teks terpotong di tepi screenshot dibiarkan terpotong, tidak dilengkapi):

- Header: "Margin Works Collective" / "CREATIVE PRODUCTION STUDIO" / "INFORMATION" / "ARCHIVE"
- "CREATIVE Meek Mill for Spotify" / "CREATIVE STAR for Golden Goose" / "PRODUCTION Marshall X Patta with High Snobiety" / "STUDIO A King on Nowness" / "STUDIO Gaga on Donatella on CNN Style" / "The Craft Trilogy for NEIT" / "CREATIVE La Ruta de Neit for NEIT" / "CREATIVE SS26 Campaign for Sportmax" / "STUDIO Man Of The Cave on Nowness" / "STUDIO I Guess on Nowness"
- Halaman kedua Information: "Margin Works Collective" / "INFORMATION" / "CLOSE" / "ARCHIVE" / "CREATIVE" / "We partner with brands from idea to execution. Launching a campaign or refining a vision, we ensure tailored results under the creative guidance of Ivan Olita. Through our sister company, NETWORK, we offer access to the industry's leading freelance creatives." / "PRODUCTION" / "We deliver end-to-end production and post-production solutions for agencies and media outlets. We curate bespoke teams through our extensive global connections, ensuring each project benefits from specialized expertise." / "STUDIO" / "We champion original short-form content," (terpotong di tepi screenshot)

## 8. Animasi

- Hover "INFORMATION": tidak ada perubahan terlihat (BELUM).
- Hover "ARCHIVE": tidak ada perubahan terlihat (BELUM).
- Scroll layar-layar proyek: proyek berbeda mengisi layar saat halaman di-scroll (BELUM — scroll mengubah viewport, bukan gerak satu elemen).
- Load / reload atas homepage: load pertama menampilkan layar gelap kosong; reload load kedua menampilkan proyek tengah halaman ("STUDIO I Guess on Nowness") bukan atas halaman (BELUM — perbedaan antar dua load terpisah, bukan antar dua screenshot dalam satu load).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Hover | "INFORMATION" | Hover state | BELUM | tidak tercatat | Hover diterapkan, tapi screenshot sebelum dan sesudah dalam load itu tidak menunjukkan perubahan |
| 2 | Hover | "ARCHIVE" | Hover state | BELUM | tidak tercatat | Hover diterapkan, tapi screenshot sebelum dan sesudah dalam load itu tidak menunjukkan perubahan |
| 3 | Scroll | Layar-layar proyek | Proyek berbeda mengisi layar saat halaman di-scroll | BELUM | tidak tercatat | Scroll mengubah viewport; tidak ada perubahan pada satu elemen yang tertangkap antara dua screenshot dalam satu load |
| 4 | Load / reload | Atas homepage | Load pertama menampilkan layar gelap kosong; reload load kedua menampilkan proyek tengah halaman ("STUDIO I Guess on Nowness") bukan atas halaman | BELUM | tidak tercatat | Perbedaan antar dua load terpisah, bukan antara dua screenshot dalam satu load |

Terverifikasi: 0 animasi. BELUM: 4 animasi.

## 9. Halaman kedua

- Information — https://marginworkscollective.example (internal).
- "Margin Works Collective" / "INFORMATION" / "CLOSE" / "ARCHIVE" / "CREATIVE" / "We partner with brands from idea to execution. Launching a campaign or refining a vision, we ensure tailored results under the creative guidance of Ivan Olita. Through our sister company, NETWORK, we offer access to the industry's leading freelance creatives." / "PRODUCTION" / "We deliver end-to-end production and post-production solutions for agencies and media outlets. We curate bespoke teams through our extensive global connections, ensuring each project benefits from specialized expertise." / "STUDIO" / "We champion original short-form content," (terpotong di tepi screenshot).
- Halaman kedua ini dibangun di build sebagai view kedua di file index.html yang sama (dibuka lewat "INFORMATION" di header; kembali ke homepage lewat "CLOSE").

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Atas halaman hampir seluruhnya gelap di load pertama dan di reload akhir; di build, layar atas dibangun apa adanya — layar gelap dengan hanya nama studio dan label "INFORMATION" / "ARCHIVE" yang terlihat.
- Video TIDAK bermain sebagai video di environment ini — tampil sebagai gambar diam (still image); di build, setiap layar proyek dibangun sebagai gambar diam dengan label placeholder, bukan video yang diputar.
- Scroll naik 10 halaman TIDAK kembali ke atas halaman; dicatat di §11 ini (build tidak mereplika perilaku scroll naik tersebut sebagai animasi; §8A r3 tetap BELUM).
- TIDAK ada footer konvensional — halaman berakhir di layar proyek; di build tidak ada footer.
- Paragraf "STUDIO" di halaman Information terpotong di tepi screenshot ("We champion original short-form content,"); dibangun persis seperti tertangkap, tanpa dilengkapi.
- §8A: 0/4 — semua baris BELUM; semua Durasi "tidak tercatat". TIDAK ADA stand-in §11 untuk situs ini.
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba; tidak ada banner/modal cookie yang terlihat atau diklik.

## 12. Teks cookie / privasi

- Tidak ada teks cookie / privasi yang terlihat di screenshot mana pun. Tidak ada banner, strip, panel, atau modal cookie yang muncul selama observasi; tidak ada kontrol cookie yang diklik.
