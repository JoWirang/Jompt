# Spesifikasi — Ridgeline 12 (batch 207, #1034)

Situs: https://ridgeline12.example — frontier AI talent & executive search (founder-led, data-driven).
Sumber: laporan inspeksi visual batch 207 (`inspeksi-visual-batch207-2026-11-28.md`, bagian #1034).

## §1 Ringkasan
Homepage gelap: header ("Ridgeline 12", nav "Thesis", "Engagements", "Results", tombol "Talk to us"), hero H1 + foto hero orang di ruangan pucat, tombol "Book a discovery call" dan "Browse our intelligence"; H2 "Our thesis", H1 kedua "Frontier AI hiring is harder than it needs to be", 3 kartu thesis, H2 "How we work" (2 cara kerja: Embedded, Search), H2 "Track record" (3 kartu: Northwind, Corvid, Moonridge dengan stat + item intelligence), H2 "What we learned in the field", H2 "Meet the founder" (Marcus Ellery + 1 testimoni tanpa nama), closing "Founder-led. Data-driven. Frontier-focused.", footer (email hello@ridgeline12.example, "Connect Linkedin", "© 2026 Ridgeline 12 Ltd. ..."). Semua 5 sub-halaman adalah 404 yang sama (H1 "404" blur bergaris). Area hitam kosong besar di bawah footer. Tidak ada produk, harga, alamat, atau telepon.

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama: header + footer sama, H1 "404" (angka blur bergaris), "Seems like something went wrong", tombol "Book discovery call".
- Judul tab sama di semua 6 halaman: "Ridgeline 12 — Frontier AI Talent & Executive Search".
- Tidak ada panel pemblokir (modal, pop-up, cookie banner, sign-in wall) di halaman mana pun.

## §3 Homepage — hero dan thesis
- Header: wordmark "Ridgeline 12", nav "Thesis", "Engagements", "Results", tombol "Talk to us".
- H1: "We connect frontier AI researchers and engineers with work worth doing" — SEEN sebagian: "We connect frontier AI researchers and engineers with" terbaca; frasa akhir "work worth doing" blur saat capture (listing-only) — teks penuh terkonfirmasi di raw HTML, dibangun penuh + panel catatan.
- Foto hero besar: orang di ruangan pucat (panel berlabel).
- Tombol hero: "Book a discovery call", "Browse our intelligence".
- H2 listing-only "A founder-led, data-driven talent search firm" — dibangun sebagai teks biasa + panel catatan (bukan H2).
- H2 "Our thesis" — SEEN.
- H1 kedua "Frontier AI hiring is harder than it needs to be" — SEEN. Paragraf di bawahnya (listing-only, blur di screenshot, diringkas): hiring di frontier lambat dan tidak transparan, ekspektasi tidak selaras, talent pool kecil dan sulit dijangkau — Ridgeline 12 sebagai jalur spesialis.
- Tiga kartu thesis (ringkasan, bukan kutipan): "Compensation Asymmetry" — ketidakselarasan gaji muncul terlambat saat kedua pihak paling berinvestasi, Ridgeline 12 tahu paket nyata di semua lab dan senioritas; "Knowledge Gap" — talent pool frontier lebih kecil dan bernuansa dari yang terlihat, Ridgeline 12 memahami pekerjaannya mendalam; "Access Gap" — talenta top jarang muncul di pasar terbuka, 3.500+ jam Ridgeline 12 menghubungkan orang yang tepat.

## §4 Homepage — cara kerja dan track record
- H2 "How we work" — SEEN.
- H3 "Two ways to work with Ridgeline 12, both backed by 3,500+ hours in the frontier AI talent market and our experience making placements from [rotating company name]" — SEEN; nama perusahaan berputar antara Northwind, Atlas, Corvid, Voltaic; screenshot "Corvid".
- H3 "Embedded" — SEEN: kemitraan retained yang menjadikan Ridgeline 12 perpanjangan tim klien.
- H3 "Search" — SEEN: engagement fokus berbasis keberhasilan untuk satu hire kritis.
- Tombol "Brief the founder" — SEEN (2×, di seksi engagements dan closing).
- H2 "Track record" — SEEN. Scroll vertikal menggerakkan kartu track-record secara horizontal.
- Kartu Northwind (H3 "From Northwind"): "A complex, high-bar mandate. Placed."; stat "120+ Conversations", "5 Cleared bar", "21 Months"; intelligence "L3–L8 comp analysis across labs and startups", "Competing lab hiring and retention structures".
- Kartu Corvid (H3 "From Corvid"): "A pivotal hire delivered through a strong relationship"; stat "27 Conversations", "1st Offer accepted", "1 Month"; intelligence "Lab tier structures and role expectations", "Candidate motivations — what top researchers actually optimise for".
- Kartu Moonridge (H3 "From Moonridge"): "The most contested hire in frontier AI right now. We delivered."; stat "24 Conversations", "1st Offer accepted", "3 Months"; intelligence "Lab-specific research direction", "Competing AI lab compensation structures".
- H2 "What we learned in the field" — SEEN. H3 listing-only "Our intelligence" — kartu di situs memakai label lebih pendek "Intelligence", yang dibangun di sini.

## §5 Homepage — founder dan footer
- H2 "Meet the founder" — SEEN. H3 "Marcus Ellery" — SEEN. Peran "Founder".
- Paragraf founder (SEEN, diringkas): Marcus Ellery meninggalkan executive search firm dua tahun lalu untuk membangun praktik talenta frontier-AI yang deeply embedded, mengutamakan kedalaman, relasi, dan intelligence di atas kecepatan, volume, dan transaksi — pekerjaan tentang discovery dan menemukan orang yang dikatakan orang lain tidak ada.
- Satu testimoni di seksi founder TANPA nama — atribusi hanya peran "Large-scale Infra Engineer" (wording atribusi listing-only; blok testimoni SEEN). Teks kutipan TIDAK dibangun — hanya panel nama-peran + catatan "quote text not verified".
- Closing H3 "Founder-led. Data-driven. Frontier-focused." — SEEN.
- Footer: email "hello@ridgeline12.example" (tautan "Contact hello@ridgeline12.example"), tautan "Connect Linkedin" (ejaan sesuai tampilan), "© 2026 Ridgeline 12 Ltd. Registered in England & Wales: #15919823. ICO Registered, reference: ZX000123", tautan "Privacy policy". Navigasi footer "Home", "Thesis", "Intelligence", "Expertise", "Track Record" — listing-only.
- Area hitam kosong besar di bawah footer — SEEN.
- Tidak ada alamat jalan atau telepon.

## §6 Sub-halaman
- /pricing, /about, /blog, /contact, /careers — 404 (lihat §2). Semua tanpa redirect.

## §7 Warna dan tipografi (terukur dari terminal)
- Latar gelap (tema hitam); font sans grotesk / mono / serif teks / sans UI (nama tidak dicantumkan).
- H1 hero besar; H2 kecil uppercase.
- 0 @keyframes di CSS (Sitekit JS-driven); span kata hero opacity:0.001, blur(10px), translateY(10px).

## §8 Animasi — ringkasan
Kata hero muncul blur lalu tajam (entrance blur/fade); nama perusahaan di H3 "Two ways…" berputar (Northwind/Atlas/Corvid/Voltaic); scroll vertikal menggerakkan kartu track-record horizontal; angka "404" blur bergaris. Tidak ada durasi yang diukur dari browser. Tidak ada video.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Kata hero muncul blur lalu tajam (entrance blur/fade) | tidak tercatat (tertangkap di tengah progres; durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 2 | Nama perusahaan berputar (Northwind/Atlas/Corvid/Voltaic) | tidak tercatat (perubahan antar tampilan; interval tidak dinyatakan) | tidak tercatat | Terverifikasi |
| 3 | Scroll vertikal menggerakkan kartu track-record horizontal | terikat posisi scroll (durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 4 | Angka "404" blur bergaris di sub-halaman | tidak tercatat (keadaan statis blur; durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 5 | Tidak ada @keyframes di CSS (Sitekit JS-driven) | tidak ada @keyframes di CSS (Sitekit JS-driven) | tidak berlaku (tidak ada keyframes) | Terverifikasi |
| 6 | Tidak ada video autoplay / media bergerak lain | tidak ada video autoplay atau media bergerak lain (terverifikasi) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 7 | Load pertama putih kosong lalu render | tidak tercatat (loading; durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 8 | Gambar tepi kanan pending saat scroll | tidak tercatat (loading; durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 9 | Tombol/header tanpa gerakan teramati | tidak tercatat (tidak ada gerakan teramati) | tidak tercatat | Terverifikasi |
| 10 | Area hitam kosong di bawah footer | tidak tercatat (keadaan statis; durasi tidak diukur) | tidak tercatat | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 5/20.

## §9 Media
- Video: 0 di listing homepage; 0 SEEN.
- Iframe: 0 di listing.
- Gambar: 29 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build). Dua gambar ter-decode di tampilan atas (hero + potret founder, di listing).

## §10 Responsif
H1 hero 56px desktop, 40px di bawah 64rem. Kartu thesis/track-record 3 kolom menjadi 1 kolom di bawah 64rem.

## §11 Catatan teknis
- Terminal OK-PARTIAL: homepage 1.110.610 byte; CSS hanya inline `<style>` (296.849 karakter), 0 file CSS eksternal.
- Raw: H1 "We connect..." teks penuh di raw HTML (frasa blur saat capture ADA di raw); 6 `<h1>` mentah; 2 `<video>`; 29 `<img>`; 0 `<iframe>`; 0 literal "USD".

## §12 Perbedaan dan yang menunggu Moy
- Raw vs browser: H1 pertama sama (teks penuh). Raw 2 `<video>` vs 0 di listing (tidak dibangun).
- Nama perusahaan berputar di build berganti tiap 4 detik (pilihan replika; interval tidak terukur).
- Entrance blur kata hero di build 0,4s per kata (pilihan replika; durasi tidak ada di CSS).
- H2 "A founder-led, data-driven talent search firm" listing-only — teks biasa + panel catatan.
- H3 "Our intelligence" listing-only — dibangun label "Intelligence" sesuai tampilan kartu.
- Testimoni founder: hanya peran "Large-scale Infra Engineer" + panel catatan; teks kutipan tidak dibangun.
