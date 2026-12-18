# Spesifikasi Replika 1:1 — The Tessa Mercer Prime — https://tessamercerprime.example

Gabungan No. 488 (DPS #288, batch 58, SiteInspire). Diobservasi live 28 Nov 2026 (~02:28–02:38 +03, browser task, Env 1, desktop). Homepage dimuat 2× (identik), di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (About us). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie modal atau age gate yang teramati.

## 1. Identitas

- Nama situs: Tessa Mercer Prime
- URL: https://tessamercerprime.example
- Jenis: situs praktik arsitek, homepage + halaman kedua About us (/about-us/).
- Bahasa: Inggris.
- Tidak ada login gate untuk halaman yang dilihat.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar putih, teks hitam; logo "The" abu-abu pucat dan "Tessa Mercer Prime." hitam tebal.
- Judul dan teks isi polos, tanpa hiasan warna.
- Nama font heading tidak tercatat di terminal — jangan karang nama font; tidak ada kode hex yang dicatat.

## 3. Header dan navigasi

- Navigasi atas di kiri: "Projects", "About us", "Commercial", "Contact", "Instagram".
- Logo kanan atas: "Tessa Mercer Prime" — "The" abu-abu pucat, "Tessa Mercer Prime." hitam tebal.
- Tidak ada headline di homepage.

## 4. Hero

- Foto besar rumah bata dengan halaman rumput hijau dan taman.
- Tidak ada teks headline di hero — tidak ada headline yang teramati di homepage.

## 5. Isi homepage

- "What we do" — "We are a Guild Chartered architecture practice working on unique and beautiful new builds, extensions and renovations."
- "New Buildings" — "From one off houses to mews developments, we can help with feasibility studies and concept design, through to planning, construction and handover. We typically make extensive use of 3d models to offer clarity and co-ordination ahead of construction, to minimise changes on site and ensure high-quality building work."
- "Conservation and Consultancy" — "Whether your property is listed, within a conservation area, or you would simply like to retain heritage features, we have experience in adapting buildings sensitively."
- "Extensions and Renovations" — "Over the past 15 years, we have been helping people create extra space and transform their homes. We want to make spaces that look and feel great, responding better to your needs."
- "Detailed design and interiors" — "We can produce accurate construction drawings, co-ordinating technical details from other consultants. Most projects need a keen eye for the right finish, and we can navigate many options to find the right solution."
- "Co-ordinating costs and construction" — "Whether its finding the right contractor, progressing accurate cost estimates, or administering a building contract we can tailor services to suit each project, covering all Guild work stages." ["its" seperti di situs, tanpa apostrof.]

## 6. Footer

- "Guild Chartered Practice", "Architects Registration Council", "hello@tessamercerprime.example", "020 7946 0000", "London & South East".

## 7. Halaman kedua — About us (https://tessamercerprime.example)

- "About us"
- "Director Owen Hartley worked with a number of award winning studios before founding Tessa Mercer Prime Since then, the practice has been involved in projects throughout the UK, with a focus on London and the South East. His expertise spans a wide range of building types, from conservation to contemporary approaches to design."
- "People & Places" — "Creating unique, meaningful and beautiful projects follows the connections made with people and places. As the practice has developed so has the experience in finding solutions tailored to individual situations, from the simple to the complex."
- Keterangan foto: "Owen Hartley, director and lead architect".
- Potret dan gambar lain di halaman ini hanya tampil sebagai placeholder abu-abu pucat di screenshot dan tidak teramati termuat — lihat bagian 12.

## 8. Animasi

- Scroll: teks dan foto bagian terungkap saat masuk tampilan.
- Hover 2× (pada "Projects" dan "About us"): tidak ada perubahan yang terlihat.
- Tidak ada animasi timed lain yang teramati.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Scroll reveal — section text and photographs revealed as they entered view | Scroll, homepage sections | Terverifikasi | 0.3s ease-in-out |
| 2 | Hover (Projects, About us) | Hover, top navigation | BELUM TERAMATI (tidak ada perubahan yang terlihat) | tidak tercatat |

Terverifikasi: 1 animasi. Belum teramati: 1 animasi.

## 9. Alur

Homepage: nav ("Projects", "About us", "Commercial", "Contact", "Instagram") + logo "Tessa Mercer Prime" — foto hero rumah bata tanpa headline — "What we do" — "New Buildings" — "Conservation and Consultancy" — "Extensions and Renovations" — "Detailed design and interiors" — "Co-ordinating costs and construction" — footer ("Guild Chartered Practice", "Architects Registration Council", "hello@tessamercerprime.example", "020 7946 0000", "London & South East"). Halaman kedua About us: "About us" — teks Director Owen Hartley — "People & Places" — keterangan "Owen Hartley, director and lead architect".

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Tidak ada headline di homepage — build apa adanya, tanpa headline yang dikarang.
- Durasi scroll reveal 0.3s ease-in-out berasal dari satu-satunya aturan reveal kustom situs di terminal (`.custom-group {opacity:0; transition:0.3s ease-in-out}`); pemicu perubahan opacity-nya (class tambahan saat scroll/hover) tidak tercatat di file yang diperiksa — dicatat di sini apa adanya.
- Foto-foto halaman About us hanya teramati sebagai placeholder abu-abu pucat; di build diganti placeholder berlabel abu-abu (lihat bagian 12).
- Nama font heading tidak tercatat di terminal (variabel font heading hanya muncul sebagai referensi, nilainya tidak ditemukan) — tidak ada nama font yang dikarang di spesifikasi maupun build.
- Tidak ada cookie modal atau age gate yang teramati.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Foto About us: potret dan gambar lain hanya tampil sebagai placeholder abu-abu pucat di screenshot dan tidak teramati termuat — di build diganti placeholder berlabel abu-abu.
- Nama font heading tidak tercatat di terminal — variabel `--font-heading` hanya muncul sebagai referensi (13×), definisi nilainya tidak ditemukan di file yang diperiksa.
