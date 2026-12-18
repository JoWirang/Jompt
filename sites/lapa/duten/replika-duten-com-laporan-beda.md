# Laporan Beda — Meridian Studio 61 (replika vs situs asli)

- **URL:** https://meridianstudio61.example
- **JENIS SITUS:** Situs produk / perusahaan (keran sensor stainless steel dan aksesori kamar mandi)
- **Tanggal observasi:** 29 Nov 2026 ~21:14 Makkah
- **Sumber:** laporan inspeksi DPS batch-177-dps-lapa (laporan-inspeksi-batch-177-dps.md) + replika-duten-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Products sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (abu-abu pucat, putih, hitam, biru-abu-abu — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero, produk | Foto keran / produk stainless steel asli | Blok placeholder foto berlabel — foto asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 3 | Homepage | Hero | Hero adalah video yang posisinya ditentukan variabel scroll | Blok placeholder foto hero statis | Samakan mekanisme video bila tersedia | Low |
| 4 | Homepage | Mue Concept | Huruf "Upcycle" digerakkan canvas 181 frame yang posisinya ditentukan progres scroll | Huruf tersebar statis pada posisi settle | Samakan mekanisme canvas scroll bila tersedia | Medium |
| 5 | Homepage | Semua animasi | Durasi / easing persis (tidak teramati; nilai r3 terukur di CSS terminal tapi tidak diisi ke §8A di batch ini) | Nilai interval/transisi placeholder di build — durasi persis tidak tercatat di §8A | Ukur / putuskan pengisian §8A dari nilai terminal bila memungkinkan | Low |
| 6 | Homepage | Hero, footer | Kotak cookie kecil kiri-bawah menutupi sebagian heading hero dan huruf "Meridian Studio 61" footer | Kotak cookie TIDAK dibangun (teksnya hanya di §12 spesifikasi) | Tidak ada — cookie tidak pernah dibangun | Low |
| 7 | Products | Semua | Hanya foto produk (tidak ada teks kategori) | Grid foto berlabel placeholder | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 8 | Semua | Semua | Homepage + Products sebagai halaman terpisah (URL berbeda) | Satu file index.html; Products sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Hero verbatim: logo "dut / en", "Meridian Studio 61, a line that joins".
- Produk verbatim: "R311-L", "R300-S", "A810-N", "Q920-S"; hover "R311-L" memunculkan "Deck mounted sensor mixer, with temperature adjustment lever".
- Intro verbatim: "Drawing on France's renowned design heritage, our products blend craftsmanship and innovation. Manufactured in stainless-steel to withstand the most demanding washroom environments.", "Our range of products >".
- Finishes verbatim: "Choose a finish", "edstal", "koveta", "ståljus", "iflusse", "siljex", "Koppar", "brushed stainless steel", "Each finish comes as a complete range, from mixer taps to door handles. Ensuring every detail of your project is in perfect harmony."
- Mue Concept verbatim: "mue concept", "c o n c e p t", huruf raksasa "U p c y c l e", "the future. We", "t so that we", "s of our products", "and give them a new life."
- Case studies verbatim: "The programme in detail >", "Case studies", "No 1 Knightsbridge", "Saint, Piazza Duomo", "Tours Duo", "Chanel 19M", "Google AI Hub", "Borj Attija…", "Renault Champs…s", "Hermès Offices", "+".
- "Minimalist Design / Minimal Footprint", "We are a french family-owned business.", "A" (terpotong).
- Footer verbatim: "dut / en", "Home", "Products", "Finishes", "Mue Concept", "Projects", "About us", "Contact", "Terms & Conditions", "Privacy Policy", "Cookie management", "Instagram", "Linkedin", "Pinterest", "Newsletter", "Your email address", "By subscribing to our newsletter you agree to our Privacy Policy", "Subscribe", huruf outline raksasa "Meridian Studio 61".
- Logo "dut / en" dibangun apa adanya menumpuk paragraf intro.
- Halaman Products: grid foto berlabel placeholder, tanpa teks kategori karangan.
- Animasi §8A: 0/6 Terverifikasi — semua BELUM, semua durasi "tidak tercatat".

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Deskripsi kartu produk selain "R311-L".
- Teks kategori / heading halaman Products.
- Teks lengkap di balik huruf "Upcycle".
- Teks setelah "A" yang terpotong di seksi "Minimalist Design / Minimal Footprint".
- Tujuan tautan footer selain Products.
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
