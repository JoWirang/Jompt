# SPESIFIKASI REPLIKA — BriefcaseOps House

- URL: https://briefcaseopshouse.example
- JENIS SITUS: Situs lab riset AI — BriefcaseOps House, lab riset AI untuk ilmu biologi
- Tanggal observasi: 27 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: BriefcaseOps House
- URL: https://briefcaseopshouse.example (tidak ada redirect)
- Judul tab homepage: "BriefcaseOps House — An AI research lab for the biological sciences."
- Bahasa: Inggris.
- Jenis: situs lab riset satu halaman pendek — TIDAK ada H1 di homepage; satu-satunya heading yang terlihat adalah H2 "Recent research".

## §2. PETA SITUS

- /pricing → 404 hitam polos. Judul tab "404: Not Found". H1 "404: Not found" (huruf "found" kecil). Copy "Path: /pricing". Tidak ada header, navigasi, footer, tombol, atau copy lain.
- /about → 404 hitam polos identik. H1 "404: Not found". Copy "Path: /about".
- /blog → 404 hitam polos identik. H1 "404: Not found". Copy "Path: /blog".
- /contact → 404 hitam polos identik. H1 "404: Not found". Copy "Path: /contact".
- /careers → 404 hitam polos identik. H1 "404: Not found". Copy "Path: /careers".
- Perhatikan perbedaan kapitalisasi: judul tab "404: Not Found" (F besar) sedangkan heading di halaman "404: Not found" (f kecil).

## §3. PALET WARNA

- Putih dominan di homepage; teks gelap; logo mark putih/merah muda di halaman 404 hitam.
- Halaman 404: latar hitam polos, teks putih, logo mark putih/merah muda di tengah.
- Tombol "Get in touch" berupa pill gelap.

## §4. HEADER

- Kiri: logo mark BriefcaseOps House dengan kata "BriefcaseOps House".
- Tengah/kanan nav: "Research", "Careers", "Newsroom", "Team".
- Kanan: tombol pill gelap "Get in touch".
- Tidak ada tombol header lain.

## §5. URUTAN SECTION HOMEPAGE

1. Header (seperti §4).
2. Hero — ribosome ASCII-art besar (rendering canvas/gambar) + caption "Fig. 1: An E. coli 70S ribosome rendered in ASCII." TIDAK ada H1.
3. Paragraf intro — enam paragraf verbatim (lihat §6).
4. "Recent research" — H2 + tiga item (Odyssey, Consensus, Athena).
5. Footer — "© 2026 BriefcaseOps House" + "X", "LinkedIn", "GitHub", "Privacy", "Terms".

## §6. DETAIL HOMEPAGE

- Hero: ribosome ASCII-art besar di atas halaman; karakter ASCII-nya sendiri tidak legible sebagai teks dan tidak dikutip. Caption di bawahnya: "Fig. 1: An E. coli 70S ribosome rendered in ASCII."
- Tidak ada tombol hero.
- Enam paragraf intro, dikutip penuh:
  - "Science has always run on people noticing things. The microscope, the germ theory of disease, the structure of DNA: each began as a human observation that rearranged what everyone thought they knew."
  - "But human observation does not scale. A person can read a few thousand papers in a lifetime. The world's research literature adds that many every week. The tools we use to look at biology are still, mostly, looking by hand."
  - "BriefcaseOps House is an AI research lab for the biological sciences. We are building systems that can read the literature, design experiments, and reason about biology at a scale no person or team could match — not to replace scientists, but to give every scientist a far larger mind to think with."
  - "We are starting with the questions closest to human health. For the past year we have been quietly building the foundations of that work: the datasets, the benchmarks, and the first generation of models. We now have early results we think the field should see."
  - "Today we are publishing the first three of those results. We are also opening our doors: we are hiring across research, engineering, and operations. If you want to help build the future of biology, we would like to hear from you."
  - "— The BriefcaseOps House team"
- "Recent research" — H2 + tiga item:
  - "Odyssey" — "A new benchmark for agentic biology research."
  - "Consensus" — "An open platform for reproducible AI biology."
  - "Athena" — "An agentic AI model for biological research."
  - Di screenshot tengah halaman, baris "Odyssey" dikelilingi outline persegi gelap; penyebabnya tidak terverifikasi.
- Footer: kiri "© 2026 BriefcaseOps House"; kanan "X", "LinkedIn", "GitHub", "Privacy", "Terms". Tidak ada alamat, email, field newsletter, atau copy footer lain.
- Tidak ada statistik, counter, testimoni, harga, form, gambar orang, atau section lain di homepage.

## §7. HARGA & STATISTIK

- TIDAK ada harga di mana pun.
- TIDAK ada statistik atau live counter yang teramati.
- Tidak ada literal "USD" di situs ini yang perlu penanganan deskriptif.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Fade-in setelah reload (paragraf blank lalu muncul kembali) | Load | Di screenshot segera setelah reload, area antara caption ribosome dan footer kosong putih: paragraf intro dan "Recent research" tidak terlihat; pada observasi berikutnya copy muncul kembali penuh tanpa perubahan | page-enter 1,5 detik cubic-bezier(.22,1,.36,1) both (opacity 0→1, translateY 10px→0) | Terverifikasi |
| 2 | Baris "Odyssey" dikelilingi outline gelap di screenshot tengah halaman | Load | Di screenshot tengah halaman, baris "Odyssey" dikelilingi outline persegi gelap sedangkan "Consensus" dan "Athena" tidak — penyebabnya (mis. focus/hover) tidak terverifikasi | baris research: transition border-color/background-color/box-shadow/transform .14s; outline hanya ada di canvas:focus-visible (1px solid #888) | Terverifikasi |
| 3 | Rendering ribosome tetap di tempat yang sama, terpotong atas saat scroll ke bawah | Scroll | Rendering ribosome muncul di tempat yang sama di tiap tampilan, dengan bagian atasnya terpotong saat halaman di-scroll ke bawah | ribosome adalah <canvas> (1 di HTML mentah, cursor:grab, transition opacity .25s); tanpa animasi scroll di CSS | Terverifikasi |
| 4 | Reload mempertahankan posisi scroll ~0,7 layar ke bawah | Load | Reload mempertahankan posisi scroll — halaman tetap sekitar 0,7 layar ke bawah, header tidak terlihat dan bagian atas ribosome terpotong | scroll restoration digerakkan browser; tanpa nilai durasi di CSS | Terverifikasi |
| 5 | Tautan "See our latest research" dan "We're hiring" | Klik | Dua tautan setelah "— The BriefcaseOps House team" hanya ada di page text dan tidak diklik — tujuannya tidak terverifikasi | tautan: transition text-decoration-color/color .12s (terverifikasi di CSS) | BELUM terverifikasi |
| 6 | Nav link "Research", "Careers", "Newsroom", "Team" | Klik | Tidak ada nav link yang diklik — tujuan dan perilakunya tidak terverifikasi | tautan: transition text-decoration-color/color .12s (terverifikasi di CSS) | BELUM terverifikasi |
| 7 | Tombol "Get in touch" | Klik | Tombol tidak diklik — perilakunya tidak terverifikasi | tanpa aturan transition spesifik tombol di CSS yang diunduh (hanya transisi umum .12s/.14s) | BELUM terverifikasi |
| 8 | Item "Recent research" (Odyssey, Consensus, Athena) | Klik | Ketiga item tidak diklik — tujuan dan perilakunya tidak terverifikasi | baris research: transition border-color/background-color/box-shadow/transform .14s (terverifikasi di CSS) | BELUM terverifikasi |
| 9 | Tautan footer (X, LinkedIn, GitHub, Privacy, Terms) | Klik | Tidak ada tautan footer yang diklik — tujuannya tidak terverifikasi | tautan: transition text-decoration-color/color .12s (terverifikasi di CSS) | BELUM terverifikasi |
| 10 | Loader / spinner | Load | Tidak ada loader, spinner, teks progress, atau layar loader yang terlihat di load pertama | 0 'loader' di HTML mentah dan CSS | TIDAK ada |
| 11 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog atau pop-up yang muncul | 0 'cookie' di HTML mentah dan CSS | TIDAK ada |
| 12 | Counter / video / section pinned | Load | Tidak ada video yang diputar, counter yang berubah, atau section pinned yang teramati di homepage | 0 <video> di HTML mentah; tanpa animasi scroll/counter di CSS | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 5 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §8. KOMPONEN & INTERAKSI

- Fade-in setelah reload: paragraf blank segera setelah reload lalu muncul kembali.
- Outline gelap di baris "Odyssey" (penyebab tidak terverifikasi).
- Rendering ribosome tetap di tempat yang sama; terpotong atas saat scroll.
- Reload mempertahankan posisi scroll.
- Semua tautan dan tombol TIDAK diklik — tujuan dan perilakunya tidak terverifikasi.

## §9. ALUR

- Tidak ada alur yang terverifikasi (semua tautan dan tombol tidak diklik).

## §10. RESPONSIF

- Hanya desktop 1919 × 998 yang diobservasi. Tablet/mobile BELUM terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada loader, cookie dialog, atau pop-up.
- Tidak ada H1 di homepage.
- Tidak ada harga, statistik, testimoni, atau form.
- Tidak ada konten pricing/about/blog/contact/careers (kelimanya halaman 404 hitam situs sendiri).

## §12. YANG BELUM PASTI

- Karakter ASCII ribosome itu sendiri tidak dikutip sebagai teks — replika memakai panel ASCII-art dekoratif + caption + anotasi.
- Page-text-only (ada di page text, tidak terverifikasi secara visual, TIDAK dibangun sebagai tautan terlihat): "See our latest research" dan "We're hiring" setelah "— The BriefcaseOps House team".
- Apakah ASCII art bergerak atau berubah tidak dapat diverifikasi dari screenshot (posisi scroll juga berubah antar tampilan).
- Bagian atas halaman setelah reload TIDAK dapat diverifikasi ulang di screenshot segar (tab homepage berulang kali gagal mengembalikan tampilan segar setelah percobaan scroll-up; kegagalan baca browser) — observasi pra-reload yang berlaku; dicatat jujur di laporan beda.
- Status HTTP halaman 404 tidak terverifikasi (tidak ada kode status yang ditampilkan).
- Sub-page hanya dilihat di bagian atas, sesuai instruksi; tidak ada yang di-scroll atau diperiksa di bawah heading 404.
