# Laporan Beda — Cinder Press 51 (replika vs situs asli)

- **URL:** https://cinderpress51.example
- **JENIS SITUS:** Portfolio design director
- **Tanggal observasi:** 26 Nov 2026
- **Sumber:** laporan inspeksi batch-14-siteinspire (laporan-inspeksi-batch-14.md) + replika-kalokyeung-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman proyek i-D Magazine sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Feed proyek | Gambar / video proyek asli (di screenshot tampil sebagai blok piksel kasar besar) | 7 blok placeholder berwarna deskriptif dengan label — gambar / video asli tidak disalin | Ganti placeholder dengan media asli bila tersedia | Medium |
| 2 | Homepage | Feed | Feed vertikal berputar — 7 artikel terdaftar berkali-kali di struktur halaman (feed berputar) | 7 blok proyek ditampilkan sekali secara berurutan (pengulangan loop tidak direplika) | Amati perilaku loop feed dari situs asli dan samakan | Low |
| 3 | Homepage | Kotak "Feed" | Thumbnail kecil kiri bawah: kotak abu-abu kecil di load 1, gambar pixelated warna-warni di load 2 | Kotak thumbnail abu-abu statis (perbedaan antar load dicatat sebagai catatan) | Amati isi thumbnail dari situs asli dan samakan | Low |
| 4 | Homepage | Semua | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 5 | Homepage | Tombol "Next slide" | Tombol "Next slide" ada di halaman (aksinya tidak teramati) | Tombol ditampilkan tetapi tidak mengubah feed (aksinya BELUM TERAMATI) | Klik tombol di situs asli, amati aksinya, lalu samakan | Low |
| 6 | Semua | Semua | Homepage + halaman proyek sebagai halaman terpisah (URL berbeda) | Satu file index.html; halaman proyek i-D sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 7 | Homepage | Feed | Durasi / easing pergerakan feed dan pengisian progress bar persis | Nilai transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Sidebar fixed abu-abu sangat muda: "Cinder Press 51" (h1) + "Designing playful, functional digital experiences for a better internet." + 7 proyek ("i-D Magazine / Titles / See You Later / Artistic / Micaiah Carter / Nado / No Fear") + tombol "hello@cinderpress51.example" (biru terang) + kotak "Feed" (progress bar + thumbnail).
- Area tengah berlatar hitam: feed vertikal gambar / video proyek; scroll menggerakkan gambar tengah secara vertikal; sidebar tetap fixed.
- Pixelasi homepage dicatat APA ADANYA seperti di screenshot, bukan sebagai niat desain yang terkonfirmasi.
- Halaman proyek i-D Magazine: "i-D Magazine – Cinder Press 51", sidebar diperluas dengan teks proyek ("The new i-D.co adopts a visually-driven approach, embodying the essence of what has always stood for. The new digital platform simplifies the publication's structure by concentrating on five core areas: fashion, culture, music, art and film." — kalimat "what has always stood for" tanpa subjek disalin persis), "Client / i-D Magazine", "Credits / Design: Cinder Press 51, Flavien Guilbaud / Development: Baptiste Briel, Paul Bouisset, Gwen Bogaert, Basile Lecouturier / Strategy: Aneta Junkova / Project Management: Quentin Briel-Duchâtel / Studio: Antinomy Studio", "Links / Website ↗", tombol "Close", kotak "Feed"; foto besar jelas di kanan (orang berbaju pink berbaring, logo "i-D" hitam-putih besar, headline "Can You Do What Adéla Does?", top bar "i-D Fashion Culture Music Art Film / Instagram TikTok YouTube EN Search").
- Tidak ada teks homepage lain, tidak ada footer, tidak ada harga; tidak ada form, cart, atau sign-in; tidak ada pembelian.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Apakah pixelasi / blok piksel kasar di homepage adalah niat desain atau artefak render screenshot (foto cover i-D baru jelas di halaman proyek).
- Thumbnail "Feed" berbeda antar load (kotak abu-abu kecil di load 1, gambar pixelated warna-warni di load 2).
- Isi 6 halaman proyek lain ("Titles", "See You Later", "Artistic", "Micaiah Carter", "Nado", "No Fear") — tidak dibuka.
- Aksi tombol "Next slide", pengisian progress bar "Feed", dan pemutaran video di feed (tidak diklik / tidak teramati).
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Durasi / easing semua animasi: tidak tercatat.
