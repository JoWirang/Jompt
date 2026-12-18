# Laporan Beda — Kestrel Works 39 (replika vs situs asli)

- **URL:** https://kestrelworks39.example
- **JENIS SITUS:** Company profile / landing page (katalog B2B — mobiliário urbano / urban furniture, Portugal)
- **Tanggal observasi:** 26 Nov 2026, 05:07–05:16 +03
- **Sumber:** laporan inspeksi batch-05-landbook (laporan-inspeksi-batch-05.md) + replika-floema-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Produtos sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero, kategori, perusahaan, koleksi, sustentabilidade, footer | Foto asli (kolase produk, foto full-bleed kategori, mesin CNC, foto berita, foto Fernando Pinto, foto Ilha das Berlengas, wireframe footer) | Blok placeholder berwarna deskriptif — foto asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (abu-abu hangat pucat, oranye, tan/beige, biru, hijau, hijau-teal gelap, kuning pucat — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Hero, kategori, grid produk | Durasi / easing fade-in hero, wipe panel, dan fade-in kartu persis | Nilai transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | Homepage | Kategori | Panel "05 Details" dengan foto | Panel "05 Details" dengan placeholder (fotonya tidak tertangkap dalam screenshot yang stabil) | Cek foto panel "05 Details" di situs asli | Medium |
| 5 | Homepage | Est 2007 | Paragraf perusahaan lengkap | Penanda "teks lengkap tidak tertangkap di laporan" (tidak dikarang) | Cek teks lengkap di situs asli | Medium |
| 6 | Homepage | As Coleções | Deskripsi pendek tiap koleksi | Penanda "deskripsi tidak tertangkap verbatim" (tidak dikarang) | Cek deskripsi koleksi di situs asli | Medium |
| 7 | Homepage | Est 2007 | Tanggal kartu berita "Mata Nacional do Bussaco" | Tidak ditampilkan (tanggal tidak tertangkap di laporan) | Cek tanggal di situs asli | Low |
| 8 | Produtos | Filter | Perilaku filter "Filtrar por Coleções" / "Filtrar por Produtos" / tombol "FILTRAR" | Filter ditampilkan statis (perilaku BELUM TERAMATI) | Uji filter di situs asli | Medium |
| 9 | Semua | Semua | Homepage + Produtos sebagai halaman terpisah (URL berbeda) | Satu file index.html; Produtos sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim dalam bahasa Portugis (tidak diterjemahkan), termasuk headline hero "Espaços pensados para viver e durar uma vida.", headline perusahaan "Vamos para lá do esperado com dedicação e perícia. Cada projeto é uma oportunidade de fazer mais pelo ambiente — e de ampliar a mensagem.", quote "Acreditamos num mobiliário urbano com design, conforto e impacto positivo no planeta.", heading Produtos "Explore as nossas coleções, desenhadas e produzidas em Portugal.", dan "A mostrar 233 de 233 resultados ↓".
- Header: floating pill bar dengan logo "Kestrel Works 39®", field search readonly "Procurar", nav "PRODUTOS", "SOBRE", "SUSTENTABILIDADE", "JORNAL", pill hitam "PT ⌄" dengan dropdown bahasa ("English", "Português" terpilih, "Español", "Français").
- Modal cookie Cookiebot: heading "This website uses cookies", tab "Consent / Details / About", toggle Necessary (on, disabled) / Preferences / Statistics / Marketing (off), tombol "Deny" (gelap), "Allow selection" (putih, border kuning), "Allow all" (kuning pucat); tombol cookie-settings lingkaran kuning-hijau di kiri bawah.
- Kategori: lima panel (01 Urban oranye, 02 Nature tan/beige, 03 RePlastic biru, 04 Golf hijau, 05 Details) dengan tombol "VER PRODUTOS …" dan kartu "Catálogo … / Descarregar"; label vertikal "Feito para durar"; hint "Scroll para Explorar ↓".
- Produtos Recentes: 8 kartu dengan nama dan tag koleksi persis; As Coleções: lima tile (Urban, Nature, Golf, RePlastic, Details).
- Footer kuning pucat: mark "F" hitam raksasa, tiga kolom alamat persis, 12 tautan persis, ikon sosial LinkedIn / Facebook / Instagram, "Made by Büro", badge "PME Líder '25", "Inovadora COTEC 2026", "COMPETE 2030", "CENTRO 2030", "PRR".
- TIDAK ADA harga di mana pun — sesuai aslinya (katalog B2B, 233 produk).
- Animasi §8A: hero fade-in lambat, wipe panel kategori, nav pill membalik, fade-in kartu produk — diterapkan; animasi panel "05 Details" — tidak ditebak.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Foto panel "05 Details".
- Teks lengkap paragraf perusahaan dan deskripsi koleksi.
- Tanggal kartu berita "Mata Nacional do Bussaco — Natureza em estado puro" dan caption foto Ilha das Berlengas (teks persis).
- Perilaku filter produk, kartu katalog "Descarregar", dan field search.
- Tujuan tautan nav "SOBRE", "SUSTENTABILIDADE", "JORNAL" dan tautan footer.
- Warna pill kategori "Details".
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
