# PROMPT FINAL — REPLIKA Tomasz Novak Lab

Bangun ulang website Tomasz Novak Lab (https://tomasznovaklab.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Subteks hero menyebut "Federico" padahal situsnya milik Tomasz Novak Lab — replika apa adanya, jangan "perbaiki". Jangan ubah angka/harga/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Jangan ubah model interaksi. Foto/gambar berhak cipta diganti placeholder yang paling mirip dan dicatat di laporan beda. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Tomasz Novak Lab

- URL: https://tomasznovaklab.example
- Jenis situs: portofolio pribadi (desainer produk Tomasz Novak Lab)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Tomasz Novak Lab
- URL: https://tomasznovaklab.example
- Jenis situs: portofolio pribadi (portofolio pribadi seorang desainer produk (Tomasz Novak Lab) yang menampilkan karya desain, visual, motion, dan storytelling; bukan toko atau layanan berbayar di situs itu sendiri)
- Tanggal observasi: 26 Nov 2026 — observasi visual live desktop oleh Agot sendiri via browser
- Judul halaman: "Design is Tomasz Novak Lab"

## §2. PETA SITUS

Situs BANYAK HALAMAN: homepage (satu halaman dengan 4 section: HEY / ABOUT / WORK / CONTACT) + halaman proyek /project/…; halaman 404 untuk /pricing/, /about/, /blog/, /contact/, /careers/.

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| Synthetic Theatre | /project/synththeatre | Daftar WORK → "Synthetic Theatre" |
| Proyek lain | /project/… | Daftar WORK ("Headspace", "Insider", "Fresco", "Web3 Misc", "The Yes", "Google A&C") — tidak dibuka saat observasi |
| Pricing | /pricing | 404 (H1 "404", teks "That's just sad." — angka "0" diganti wajah sedih); padanan live terdekat: tidak ada di situs; satu-satunya tautan terkait toko adalah "The Tomasz Novak Lab Shop" (tautan eksternal, tidak dibuka) |
| About | /about | 404 yang sama; padanan live terdekat: bagian "02/ABOUT" di homepage |
| Blog | /blog | 404 yang sama; padanan live terdekat: tidak ada; terdekat adalah daftar "WORK" di homepage |
| Contact | /contact | 404 yang sama; padanan live terdekat: bagian "04/CONTACT" di homepage, email "hello@tomasznovaklab.example" |
| Careers | /careers | 404 yang sama; padanan live terdekat: tidak ada; tidak terlihat konten lowongan |

Catatan peta situs:

- Header/nav: "01/HEY", "02/ABOUT", "03/WORK", "04/CONTACT".
- Tautan eksternal "The website has moved — it's at tomasznovaklab.example" (tidak dibuka).

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam | #0A0A0A | Latar loader dan section gelap |
| Putih | #FFFFFF | Latar utama, teks di latar gelap |
| Kuning | #F5D90A | Aksen smiley |
| Abu-abu | #6E6E6E | Teks sekunder |

## §4. TIPOGRAFI

- Font sans-serif besar dan tebal untuk H1 (teramati).
- Font sans-serif untuk teks tubuh dan nav (teramati).
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Header/nav: "01/HEY", "02/ABOUT", "03/WORK", "04/CONTACT".
- Hero (HEY): H1 "Design is Tomasz Novak Lab ®"; subteks "I'm Federico — a Staff Product Designer @ Spotify, crafting delightful digital experiences that spark joy and put smiles on faces."; juga terlihat "SCROLL DOWN", "The website has moved — it's at tomasznovaklab.example", "Hmm? You're here already. Wait, what?"; cincin smiley 3D; tidak ada tombol hero yang terlihat.
- ABOUT: heading "Tomasz Novak Lab ®is the design work of Tomasz Novak Lab, roman designer, now based in London, UK. Currently Staff Product Designer @ Spotify."; 10 tahun pengalaman; penghargaan "Cannes Lion", "D&AD Pencil", "CSSDA", "FWA", "Awwwards"; juri "Awwwards"; kursus UI & Motion di "Awwwards", "Dribbble"; catatan "Tomasz Novak Lab ( ˈ boo-f:ah) from the Italian means Tomasz Novak Lab, comic, droll."
- WORK: daftar "Synthetic Theatre" ("Creative Direction/ Visual/ Motion/ Storytelling", "Website"), "Headspace" ("UX/ Visual/ Motion/ Design System", "Website Design"), "Insider" ("UX/ Visual/ Motion/ Design System", "Mobile App"), "Fresco" ("UX/ Visual/ Motion/ Design System", "Mobile App"), "Web3 Misc" ("Art Direction/ Visual/ Motion", "App/Website/Exploration"), "The Yes" ("UX/ Visual/ Motion/ Brand", "Brand / Mobile App Design"), "Google A&C" ("UX/ Visual/ Motion", "Digital Installation").
- CONTACT/footer: "Want to reach out?", "CLICK ME", "The Tomasz Novak Lab Shop", "hello@tomasznovaklab.example", "LINKEDIN", "DRIBBBLE", "BEHANCE", "INSTAGRAM", "TWITTER", "©2026".

## §6. URUTAN SECTION PER HALAMAN

Homepage (https://tomasznovaklab.example):

1. HEY (hero) — H1 "Design is Tomasz Novak Lab ®"; subteks "I'm Federico — a Staff Product Designer @ Spotify, crafting delightful digital experiences that spark joy and put smiles on faces."; "SCROLL DOWN"; "The website has moved — it's at tomasznovaklab.example"; "Hmm? You're here already. Wait, what?"; cincin smiley 3D.
2. ABOUT — heading "Tomasz Novak Lab ®is the design work of Tomasz Novak Lab, roman designer, now based in London, UK. Currently Staff Product Designer @ Spotify."; penghargaan "Cannes Lion", "D&AD Pencil", "CSSDA", "FWA", "Awwwards"; catatan "Tomasz Novak Lab ( ˈ boo-f:ah) from the Italian means Tomasz Novak Lab, comic, droll."
3. WORK — daftar 7 proyek (lihat §5).
4. CONTACT/footer — "Want to reach out?", "CLICK ME", "The Tomasz Novak Lab Shop", "hello@tomasznovaklab.example", "LINKEDIN", "DRIBBBLE", "BEHANCE", "INSTAGRAM", "TWITTER", "©2026".

Synthetic Theatre (/project/synththeatre): H1 "Synthetic Theatre"; tag "Website", "Creative Direction", "Visual", "Motion", "Storytelling"; "Project overview" (ringkasan: proyek eksperimental yang menampilkan cerita imajiner lewat gabungan "Generative AI", "Design", "Motion", "Storytelling", sebagai pengalaman interaktif yang terus berevolusi); "The Manifesto" (ringkasan: teater sintetik hanya ada bila imajinasi dibebaskan; cerita dunia tak terlihat menjadi pusatnya); "Year/2024", "Personal Project", tautan "Next is Headspace".

Halaman 404: H1 "404"; teks "That's just sad." (angka "0" diganti wajah sedih); teks "CLICK & HOLD" dan "KEEP HOLDING" hanya muncul di teks halaman, bukan sebagai tombol terlihat.

## §7. PER SECTION

- HEY: H1 "Design is Tomasz Novak Lab ®"; subteks "I'm Federico — a Staff Product Designer @ Spotify, crafting delightful digital experiences that spark joy and put smiles on faces."; "SCROLL DOWN"; "The website has moved — it's at tomasznovaklab.example"; "Hmm? You're here already. Wait, what?"; cincin smiley 3D.
- ABOUT: heading "Tomasz Novak Lab ®is the design work of Tomasz Novak Lab, roman designer, now based in London, UK. Currently Staff Product Designer @ Spotify."; 10 tahun pengalaman; penghargaan "Cannes Lion", "D&AD Pencil", "CSSDA", "FWA", "Awwwards"; juri "Awwwards"; kursus UI & Motion di "Awwwards", "Dribbble"; catatan "Tomasz Novak Lab ( ˈ boo-f:ah) from the Italian means Tomasz Novak Lab, comic, droll."
- WORK: "Synthetic Theatre" ("Creative Direction/ Visual/ Motion/ Storytelling", "Website"), "Headspace" ("UX/ Visual/ Motion/ Design System", "Website Design"), "Insider" ("UX/ Visual/ Motion/ Design System", "Mobile App"), "Fresco" ("UX/ Visual/ Motion/ Design System", "Mobile App"), "Web3 Misc" ("Art Direction/ Visual/ Motion", "App/Website/Exploration"), "The Yes" ("UX/ Visual/ Motion/ Brand", "Brand / Mobile App Design"), "Google A&C" ("UX/ Visual/ Motion", "Digital Installation").
- CONTACT: "Want to reach out?", "CLICK ME", "The Tomasz Novak Lab Shop", "hello@tomasznovaklab.example", "LINKEDIN", "DRIBBBLE", "BEHANCE", "INSTAGRAM", "TWITTER", "©2026".
- Synthetic Theatre: H1 "Synthetic Theatre"; tag "Website", "Creative Direction", "Visual", "Motion", "Storytelling"; "Project overview"; "The Manifesto"; "Year/2024"; "Personal Project"; "Next is Headspace"; panel hitam bertuliskan "Opening", "The", "Curtains", "100%" (bukan pemutar video — tanpa kontrol/durasi).
- Harga: tidak ada harga, paket, tarif, atau angka uang yang terlihat di homepage, halaman 404, maupun halaman proyek.
- Loader: ya, terlihat di setiap pemuatan: layar hitam penuh, kiri atas "LOADING..." (titik bertambah), kiri bawah persentase besar "0%", "30%", "70%", "100%", kanan bawah "©2026". Terlihat pada pemuatan awal dan kedua reload homepage, serta pada halaman 404 dan halaman proyek. Durasi: tidak tercatat.
- Video: tidak ada. Tidak terlihat elemen video, video tersemat, autoplay, pemutar, maupun durasi di homepage, halaman 404, atau halaman proyek. Panel hitam di halaman proyek bertuliskan "Opening", "The", "Curtains", "100%" bukan pemutar video (tanpa kontrol/durasi).
- Cookie banner / pop-up / modal / form: tidak ada yang terlihat: tidak ada cookie banner, pop-up, modal, atau formulir di homepage, halaman 404, maupun halaman proyek; tidak ada yang diklik. "CLICK ME" (kontak) dan "CLICK & HOLD" (teks halaman 404) adalah interaksi tekan-tahan, bukan pop-up, dan tidak diuji.

## §8. KOMPONEN & INTERAKSI

- Loader hitam penuh "LOADING..." + persentase 0→100 di setiap pemuatan.
- Gambar pratinjau proyek muncul mengikuti kursor saat hover pada daftar Work.
- Warna wajah sedih 404 berbeda antar pemuatan (perak, lalu emas).
- Konten bagian tampil saat scroll.
- "CLICK ME" dan "CLICK & HOLD" adalah interaksi tekan-tahan (tidak diuji).
- Tidak ada carousel, marquee, counter (selain loader), atau efek typing yang terverifikasi.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader "LOADING..." + persentase 0→100 di setiap pemuatan | Page load | Layar hitam penuh, kiri atas "LOADING..." (titik bertambah), kiri bawah persentase besar "0%", "30%", "70%", "100%", kanan bawah "©2026" | 2s infinite (dotFlash — titik LOADING...); persentase dihitung JS, durasi tidak ada di CSS | V |
| 2 | Titik "LOADING..." berubah (".", "..", "...") | Page load | Titik "LOADING..." berubah (".", "..", "...") selama pemuatan | 2s infinite (dotFlash) | V |
| 3 | Gambar pratinjau proyek muncul mengikuti kursor saat hover pada daftar Work | Hover | Gambar pratinjau proyek muncul mengikuti kursor saat hover pada daftar Work | tidak tercatat | V |
| 4 | Warna wajah sedih 404 berbeda antar pemuatan (perak, lalu emas) | Page load | Warna wajah sedih 404 berbeda antar pemuatan (perak, lalu emas) | tidak tercatat | V |
| 5 | Konten bagian tampil saat scroll | Scroll | Konten bagian tampil saat scroll | tidak tercatat | V |
| 6 | Scroll halaman | Scroll | Halaman scrolling antar section | tidak tercatat | V |
| 7 | Tautan "The website has moved" ke tomasznovaklab.example | Klik | Tautan tidak diklik/diuji | tidak tercatat | B |
| 8 | "The Tomasz Novak Lab Shop" (Gumroad) | Klik | Tautan tidak diklik/diuji | tidak tercatat | B |
| 9 | Tautan sosial ("LINKEDIN", "DRIBBBLE", "BEHANCE", "INSTAGRAM", "TWITTER") | Klik | Tautan tidak diklik/diuji | tidak tercatat | B |
| 10 | Tautan "Spotify" | Klik | Tautan tidak diklik/diuji | tidak tercatat | B |
| 11 | Halaman proyek lain ("Headspace", "Insider", "Fresco", "Web3 Misc", "The Yes", "Google A&C") | Klik | Halaman proyek lain tidak dibuka/diuji | tidak tercatat | B |
| 12 | Klik nav "01/HEY", "02/ABOUT", "03/WORK", "04/CONTACT" | Klik | Klik nav tidak diuji (hanya scroll manual) | tidak tercatat | B |
| 13 | Tombol tekan-tahan "CLICK ME" | Klik | Tombol tekan-tahan tidak diuji | tidak tercatat | B |
| 14 | Tombol tekan-tahan "CLICK & HOLD" (404) | Klik | Tombol tekan-tahan tidak diuji | tidak tercatat | B |
| 15 | Tautan email "hello@tomasznovaklab.example" | Klik | Tautan email tidak diklik/diuji | tidak tercatat | B |
| 16 | Efek hover (selain pratinjau proyek) | Hover | Efek hover lain tidak terverifikasi | tidak tercatat | B |
| 17 | Layout mobile | Resize | Layout tidak terverifikasi | tidak tercatat | B |
| 18 | Video | Page load | TIDAK ADA video, video tersemat, autoplay, pemutar, maupun durasi di homepage, halaman 404, atau halaman proyek | tidak tercatat | X |
| 19 | Cookie banner | Page load | TIDAK ADA cookie banner yang terlihat | tidak tercatat | X |
| 20 | Pop-up | Page load | TIDAK ADA pop-up yang terlihat | tidak tercatat | X |
| 21 | Modal | Page load | TIDAK ADA modal yang terlihat | tidak tercatat | X |
| 22 | Formulir | Page load | TIDAK ADA formulir di homepage, halaman 404, maupun halaman proyek | tidak tercatat | X |
| 23 | Carousel | Page load | TIDAK ADA carousel yang terverifikasi | tidak tercatat | X |
| 24 | Marquee | Page load | TIDAK ADA marquee yang teramati | tidak tercatat | X |
| 25 | Counter (selain loader) | Scroll | TIDAK ADA counter animasi yang terverifikasi selain angka loader | tidak tercatat | X |
| 26 | Efek typing | Page load | TIDAK ADA efek typing yang teramati | tidak tercatat | X |
| 27 | Harga / mata uang | Page load | TIDAK ADA harga, paket, tarif, atau angka uang yang terlihat di homepage, halaman 404, maupun halaman proyek | tidak tercatat | X |

Documented: 6 movement(s). Not observed: 21 movement(s).

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://tomasznovaklab.example — dicek terminal 27 Nov 2026, homepage 86.341 byte, CSS 1 file (Next.js 28.931 karakter) + 10 blok `<style>` inline (3.115 karakter), total 32.046 karakter.
- Font: PolySans (__polySans, var(--font-poly-sans)); woff2: 4 file di /_next/static/media/.
- Warna token: latar hitam #000, #343434, teks #fff, abu #9ca3af.
- Prompt box / elemen utama: H1 "Design is Tomasz Novak Lab ®" — .type-heading, font-size min(8.2rem, 21vw), line-height .9; loader layar hitam (teks "LOADING..." + persentase, di-render JS — tidak ada di HTML mentah).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  |---|---|---|---|
  | Titik loader (dotFlash) | 2s | infinite (opacity 1 → 0 di 50%) | next.css |
  | Garis bawah tautan nav (.line) | 500ms | cubic-bezier(.22,1,.36,1) transform + .5s linear opacity (delay .75s) | next.css |
  | Noise/grain overlay | .09s steps(7) infinite / 1s steps(2) infinite | — | next.css |
  | Kelas durasi Tailwind | 100/150/200/300/500/700ms | — | next.css |
- Layout & mobile: container max-width 1200px (640/992/1440/1920px per breakpoint); breakpoint min-width 640/992/1200/1440/1920px; radius 9999px (pill); `prefers-reduced-motion`: tidak ada di CSS.
- Yang BELUM TERAMATI: durasi hitung persentase loader 0→100 (dihitung JS); durasi pratinjau proyek mengikuti kursor saat hover (tidak ada transisi terpetakan di CSS — transisi .5s di CSS adalah garis bawah tautan, bukan pratinjau); durasi scroll-reveal konten (tidak ada aturan reveal terpetakan di CSS); video tidak ada — 0 elemen `<video>` di HTML mentah (konsisten dengan observasi).

## §9. ALUR

- Melihat proyek: homepage → daftar WORK → "Synthetic Theatre" → /project/synththeatre → "Next is Headspace" (tidak diklik).
- Menghubungi: homepage → bagian CONTACT → "CLICK ME" (tekan-tahan, tidak diuji) atau email "hello@tomasznovaklab.example" (tidak diklik).
- Toko: "The Tomasz Novak Lab Shop" (tautan eksternal Gumroad, tidak dibuka).

## §10. RESPONSIF

- Hanya diamati di desktop. Layout mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada tombol hero; tidak ada harga, paket, tarif, atau mata uang; tidak ada video; tidak ada cookie banner, pop-up, modal, atau formulir; tidak ada carousel, marquee, counter (selain loader), atau efek typing.

## §12. YANG BELUM PASTI

- Tautan "The website has moved" ke tomasznovaklab.example; "The Tomasz Novak Lab Shop" (Gumroad); tautan sosial "LINKEDIN", "DRIBBBLE", "BEHANCE", "INSTAGRAM", "TWITTER"; tautan "Spotify"; halaman proyek lain ("Headspace", "Insider", "Fresco", "Web3 Misc", "The Yes", "Google A&C"); klik nav "01/HEY", "02/ABOUT", "03/WORK", "04/CONTACT" (hanya scroll manual); tombol tekan-tahan "CLICK ME" dan "CLICK & HOLD"; tautan email "hello@tomasznovaklab.example"; tidak ada pengisian/pengiriman formulir, klik cookie, sign-in, atau pembelian.
- CATATAN REPLIKA: subteks hero menyebut "Federico" padahal situsnya milik Tomasz Novak Lab — replika apa adanya, jangan "perbaiki" jadi Tomasz Novak Lab. Loader "LOADING..." + persentase 0→100 muncul di SETIAP pemuatan — replika loader di semua halaman. Wajah sedih 404 berubah warna antar pemuatan (perak, lalu emas) — replika satu varian (emas) + catatan. Panel "Opening / The / Curtains / 100%" di halaman proyek BUKAN video — replika sebagai panel teks, bukan player. "CLICK ME" / "CLICK & HOLD" adalah interaksi tekan-tahan yang tidak diuji — replika sebagai teks/tombol tanpa perilaku yang diinvent. Durasi loader tidak tercatat — durasi di replika adalah pilihan replika.
