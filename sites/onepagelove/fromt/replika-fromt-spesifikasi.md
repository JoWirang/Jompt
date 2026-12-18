# SPESIFIKASI REPLIKA — Vespera 36

- URL: https://vespera36.example
- Jenis situs: landing tool font (local-first font preview utility, satu halaman)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Vespera 36
- URL: https://vespera36.example
- Jenis situs: landing tool font — tool local-first untuk preview, shortlist, pair, dan export font yang sudah terinstal di komputer pengguna, dengan Framewise sync dan export SVG/PDF; tanpa akun, tanpa upload
- Tanggal observasi: 26 Nov 2026
- Judul halaman: "Vespera 36 — Preview your local fonts"

## §2. PETA SITUS

Situs SATU HALAMAN yang live (homepage) + dua halaman live: /changelog dan /privacy. Lima sub-path yang diuji semuanya menyajikan landing satu halaman yang sama — URL tetap, bukan redirect, bukan 404, bukan halaman berbeda.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| Pricing | /pricing | Diketik langsung — URL tetap, landing yang sama disajikan; tidak ada halaman pricing, H1, atau daftar plan |
| About | /about | Diketik langsung — URL tetap, landing yang sama; padanan live terdekat: panel "About" di header |
| Blog | /blog | Diketik langsung — URL tetap, landing yang sama; tidak ada blog; padanan live terdekat: changelog "What's new" |
| Contact | /contact | Diketik langsung — URL tetap, landing yang sama; tidak ada halaman kontak atau alamat email; padanan live terdekat: form feedback |
| Careers | /careers | Diketik langsung — URL tetap, landing yang sama; tidak ada halaman careers dan tidak ada konten jobs di mana pun di situs |
| Changelog | /changelog | Link footer "What's new" di panel — live, H1 "What's new" |
| Privacy | /privacy | Link footer "Privacy" di panel — live, H1 "Privacy" |

Catatan peta situs:

- Tidak ada halaman 404 yang terlihat untuk satu pun path yang diuji.
- Tidak ada sign-in di situs dan tidak ada yang dicoba.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih | #FFFFFF | Latar halaman |
| Hitam | #111111 | Teks utama, kartu fitur |
| Abu-abu | #6B7280 | Teks sekunder |
| Abu-abu muda | #F2F2F0 | Latar kartu / panel |
| Biru | #2563EB | Link / aksen |

## §4. TIPOGRAFI

- Font display: grotesque besar (teramati) untuk H1 "Pick the voice for your project".
- Font isi: sans-serif (teramati), berat regular.
- Spesimen font live: semua visual adalah teks, CSS, dan spesimen font live — 0 gambar HTML di setiap halaman.
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Satu halaman; header kiri ke kanan: "About", logo "Vespera 36", "EN", "RU".
- Hero: H1 terbelah di sekitar kartu fitur; tumpukan scroll-driven 4 kartu fitur dengan navigasi dot.
- Sisa konten homepage ada di panel samping kiri yang dibuka tombol header "About".
- Footer ada di dalam panel: "© 9pines . 2026", "What's new", "Privacy", "EN", "RU".

## §6. URUTAN SECTION PER HALAMAN

### Homepage (/)

1. Header — "About", logo "Vespera 36", "EN", "RU"
2. Hero — H1 "Pick the voice for your project" (terbelah di sekitar kartu fitur); subtext "A fast way to preview and compare the fonts already on your computer, and send the best ones to Framewise"; "No sign-up. No uploads."; tombol hero "Show my fonts"; tumpukan scroll-driven 4 kartu fitur ("Browse", "Shortlist", "Study", "Export") dengan navigasi dot
3. Panel samping kiri (dibuka tombol header "About"):
   a. About — "Vespera 36 is a small local-first utility. It reads the fonts installed on your computer and helps you pick the right ones for a project — without uploading anything, creating an account or installing an app."
   b. "WHAT'S DIFFERENT" — tabel perbandingan, kolom "Vespera 36", "Typemark", "Managers", baris "Sees local fonts", "Live preview text", "Shortlist", "Font pairs", "Framewise sync", "Price"
   c. "FAQ" — 7 pertanyaan
   d. Form feedback — "Share a problem or an idea"
   e. Footer (di panel) — "© 9pines . 2026", "What's new", "Privacy", "EN", "RU"

### Changelog (/changelog)

1. H1 "What's new"
2. Subtext: "How Vespera 36 is growing: new features, improvements and honest notes from under the hood. Big strokes, not every commit."
3. 15 entri bertanggal, 12 Agu–4 Nov 2026, bertag "New", "Improved", "Fixed", "Explained" — contoh: 4 Nov 2026 "Font pairs", "A quieter compare page"; 15 Sep 2026 "A shortlist you can send"

### Privacy (/privacy)

1. H1 "Privacy"
2. "Updated 4 November 2026"
3. "Vespera 36 runs in your browser. Font files never leave your computer. There are no accounts, no cookies and no ad trackers."

## §7. PER SECTION

### §7.1 Header

- Header, kiri ke kanan: "About", logo "Vespera 36", "EN", "RU".
- Switch bahasa "EN"/"RU" tidak diuji.

### §7.2 Hero

- H1: "Pick the voice for your project" (terbelah di sekitar kartu fitur).
- Subtext: "A fast way to preview and compare the fonts already on your computer, and send the best ones to Framewise".
- "No sign-up. No uploads."
- Tombol hero: "Show my fonts" (tidak diklik — akan meminta akses font lokal; replika tombolnya + catatan).
- Hero: tumpukan scroll-driven 4 kartu fitur — "Browse", "Shortlist", "Study", "Export" — dengan navigasi dot.
- Copy kartu:
  - Browse — "Browse installed fonts with live text and sizes"; "Font pairs"
  - Shortlist — "Save the fonts you like and compare them side by side"
  - Study — "Put two fonts together and check they behave as a pair"; "Open the pair board"
  - Export — "Send a shortlist to Framewise or save it as SVG or PDF"; "Framewise plugin — coming soon"
- Keempat tab fitur secara individual tidak diklik — tidak terverifikasi.

### §7.3 Panel samping — About

- "Vespera 36 is a small local-first utility. It reads the fonts installed on your computer and helps you pick the right ones for a project — without uploading anything, creating an account or installing an app."
- Panel dibuka tombol header "About"; scroll/drag berulang di landing itu sendiri hanya memutar keempat kartu hero dan tidak pernah menampilkannya di viewport.
- Panel ditutup dengan "X".

### §7.4 Panel samping — WHAT'S DIFFERENT

- "WHAT'S DIFFERENT" — tabel perbandingan, kolom "Vespera 36", "Typemark", "Managers", baris "Sees local fonts", "Live preview text", "Shortlist", "Font pairs", "Framewise sync", "Price".
- Hanya baris Price yang dikutip: "Free" (Vespera 36) vs "Free + Pro" (Typemark) vs "Free–$59" (managers).
- Isi sel tabel lain TIDAK seluruhnya terverifikasi — di build, sel lain memakai tanda centang/silang yang masuk akal + dicatat di §12.

### §7.5 Panel samping — FAQ

- "FAQ" — 7 pertanyaan:
  - "Do my fonts leave my computer?"
  - "Which formats can I preview?"
  - "How does Framewise sync work?"
  - "What does it cost?"
  - "Why can't I see all my fonts?"
  - "Does it work on Linux?"
  - "Can I use it in another language?"
- Hanya jawaban "What does it cost?" yang terverifikasi (sebagian dibaca): "Nothing."
- 6 jawaban lain TIDAK dibuka — replika tertutup + catatan.

### §7.6 Panel samping — Form feedback

- Form feedback: "Share a problem or an idea".
- Field verbatim: "What is it about", "Bug", "Idea", "What happened, and what did you expect instead?", "Email for a reply, optional", "Send", "Page address and browser are attached".
- Tombol "Send" disabled saat pesan kosong.
- Form tidak diisi atau dikirim.

### §7.7 Panel samping — Footer

- "© 9pines . 2026", "What's new", "Privacy", "EN", "RU".

### §7.8 Changelog

- H1: "What's new".
- Subtext: "How Vespera 36 is growing: new features, improvements and honest notes from under the hood. Big strokes, not every commit."
- 15 entri bertanggal, 12 Agu–4 Nov 2026, bertag "New", "Improved", "Fixed", "Explained".
- Contoh entri: 4 Nov 2026 "Font pairs", "A quieter compare page"; 15 Sep 2026 "A shortlist you can send".
- Entri di bawah fold ditangkap sebagai teks, bukan di-screenshot satu per satu — di build, hanya judul + tanggal + tag yang tercatat yang direplika; entri lain memakai judul pengganti yang jujur (lihat §12).

### §7.9 Privacy

- H1: "Privacy".
- "Updated 4 November 2026".
- "Vespera 36 runs in your browser. Font files never leave your computer. There are no accounts, no cookies and no ad trackers."

## §8. KOMPONEN & INTERAKSI

- Hero scroll-driven: 4 kartu fitur berputar Browse → Shortlist → Study → Export dengan tilt/scale/fade saat scroll atau drag, H1 fade in dan out selama sequence, indikator dot mengikuti kartu aktif.
- Tidak ada autoplay yang teramati (kartu hanya berubah saat scroll/drag selama ~10 menit).
- Panel samping "About" dibuka dari header, ditutup dengan "X".
- Overlay "What's new" dibuka dari footer panel, ditutup dengan "X".
- Tidak ada marquee, counter, atau efek typing yang terlihat.
- Tidak ada loader, tidak ada video (0 gambar HTML di setiap halaman).
- Tidak ada cookie banner, pop-up, atau consent gate.
- Form feedback tidak diisi atau dikirim; tombol "Send" disabled saat pesan kosong.
- Hover effect tidak diuji.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Kartu hero berputar Browse → Shortlist → Study → Export | Scroll / drag | Kartu berputar dengan tilt/scale/fade saat scroll atau drag | 0.48s cubic-bezier(.32,.72,0,1) masuk (landing-feature-in, translateY 10px + fade) / 0.48s cubic-bezier(.4,0,.2,1) keluar (landing-leave, fade) | V |
| 2 | H1 fade in dan out selama sequence | Scroll / drag | H1 fade in dan out selama sequence kartu hero | 0.98s cubic-bezier(.16,1,.3,1), delay 0.1s + var(--landing-delay) (380ms setengah kiri → delay 480ms); <1024px: 0.86s (landing-in); keluar: 0.48s landing-leave (fade) | V |
| 3 | Indikator dot mengikuti kartu aktif | Scroll / drag | Indikator dot mengikuti kartu aktif | tidak tercatat | V |
| 4 | Panel samping "About" terbuka | Klik "About" di header | Panel samping kiri terbuka; konten About, WHAT'S DIFFERENT, FAQ, form feedback, footer tampil | tidak tercatat | V |
| 5 | Overlay "What's new" terbuka | Klik "What's new" di footer panel | Overlay changelog terbuka; ditutup dengan "X" | tidak tercatat | V |
| 6 | Tombol "Show my fonts" meminta akses font lokal | Klik "Show my fonts" | Tombol tidak diklik — akan meminta akses font lokal; perilaku tidak terverifikasi | tidak tercatat | B |
| 7 | Empat tab fitur secara individual | Klik tab "Browse" / "Shortlist" / "Study" / "Export" | Tab tidak diklik secara individual | tidak tercatat | B |
| 8 | Switch bahasa "EN" / "RU" | Klik "EN" / "RU" | Switch tidak diuji | tidak tercatat | B |
| 9 | Jawaban FAQ (6 pertanyaan) | Klik pertanyaan FAQ | Hanya jawaban "What does it cost?" yang terverifikasi ("Nothing."); 6 jawaban lain tidak dibuka | tidak tercatat | B |
| 10 | Form feedback terkirim | Klik "Send" | Form tidak diisi atau dikirim; tombol "Send" disabled saat pesan kosong | tidak tercatat | B |
| 11 | Halaman compare, pair board, alur share Framewise/Link, plugin Framewise | Klik "Open the pair board" / alur share | Halaman compare, pair board, alur share Framewise/Link, dan plugin Framewise tidak dibuka | tidak tercatat | B |
| 12 | Loader / preloader muncul | Page load | TIDAK ADA spinner, splash, atau indikator progres di load awal atau di kedua reload; hero langsung ter-render | tidak tercatat | X |
| 13 | Video diputar | Otomatis / klik | TIDAK ADA video di homepage, changelog, atau halaman privacy | tidak tercatat | X |
| 14 | Marquee bergerak | Otomatis saat halaman terlihat | TIDAK ADA marquee di situs ini | tidak tercatat | X |
| 15 | Counter berdetak | Scroll masuk viewport | TIDAK ADA counter di situs ini | tidak tercatat | X |
| 16 | Cookie banner / pop-up / consent gate muncul | Page load | TIDAK ADA cookie banner, pop-up, atau consent gate di load mana pun | tidak tercatat | X |
| 17 | Kartu hero berputar otomatis (autoplay) | Otomatis tanpa scroll | TIDAK ADA autoplay — kartu hanya berubah saat scroll/drag | tidak tercatat | X |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 6 gerakan. Tidak ada: 6 gerakan.

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## §9. ALUR

### Membuka panel About

1. Klik "About" di header.
2. Panel samping kiri terbuka: About, WHAT'S DIFFERENT, FAQ, form feedback, footer.
3. Tutup dengan "X".

### Mengirim feedback

1. Buka panel About.
2. Isi "What is it about" ("Bug" / "Idea"), "What happened, and what did you expect instead?", "Email for a reply, optional".
3. Klik "Send" (disabled saat pesan kosong) — pengiriman tidak diuji.

## §10. RESPONSIF

- Layout mobile TIDAK terverifikasi — hanya viewport desktop (1919×998) yang diamati; jangan ditebak.

## §11. YANG TIDAK ADA

- TIDAK ADA harga/plan dari Vespera 36 sendiri — hanya "Free" (Vespera 36), "Free + Pro" (Typemark), "Free–$59" (managers), "Nothing." (jawaban FAQ).
- TIDAK ADA loader, TIDAK ADA video, TIDAK ADA gambar HTML (0 gambar di setiap halaman).
- TIDAK ADA cookie banner, pop-up, atau consent gate.
- TIDAK ADA halaman 404 (semua path yang diuji menyajikan landing yang sama).
- TIDAK ADA halaman blog, TIDAK ADA halaman kontak atau alamat email, TIDAK ADA halaman careers dan TIDAK ADA konten jobs.
- TIDAK ADA sign-in.

## §12. YANG BELUM PASTI

- "Show my fonts" (akan meminta akses font lokal).
- Keempat tab fitur secara individual.
- Switch bahasa "EN"/"RU".
- Jawaban FAQ selain "What does it cost?" (sebagian dibaca).
- Form feedback tidak diisi atau dikirim.
- Halaman compare, pair board, alur share Framewise/Link, dan plugin Framewise tidak dibuka.
- Entri changelog di bawah fold ditangkap sebagai teks, bukan di-screenshot satu per satu — di build hanya judul + tanggal + tag yang tercatat yang direplika; 12 entri lainnya memakai judul pengganti yang jujur ("Changelog entry — title not recorded at observation").
- Isi sel tabel WHAT'S DIFFERENT selain baris Price — di build memakai tanda centang/silang yang masuk akal, dicatat sebagai belum terverifikasi penuh.
- Layout mobile/tablet.
- Hover effect tidak diuji.
- Nilai hex dan berat font persis — perkiraan visual, bukan nilai stylesheet.
- Angka uang yang terlihat: "Free", "Free + Pro", "Free–$59", "Nothing.".
