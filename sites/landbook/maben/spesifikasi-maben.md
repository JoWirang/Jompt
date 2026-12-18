# SPESIFIKASI REPLIKA — Ridgeline 36

- URL: https://site.example
- JENIS SITUS: Situs perusahaan — firma konstruksi komersial spesialis (fictional region)
- Tanggal observasi: 27 Nov 2026 (12:27 +03)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Ridgeline 36
- URL: https://site.example (tanpa redirect)
- Judul tab homepage: "Ridgeline 36 – Specialist commercial construction firm"
- Bahasa: Inggris.
- Jenis: situs perusahaan B2B — konstruksi komersial.

## §2. PETA SITUS

- / (homepage).
- /pricing — 404. H1 "404".
- /about — ke-load (trailing slash). H1 "Confidence in our people. Confidence in construction."
- /blog — 404. H1 "404".
- /contact — ke-load (trailing slash). DUA H1: "Contact" dan "Get in touch".
- /careers — 404. H1 "404".

## §3. PALET WARNA

- Oranye cerah untuk strip vertikal kiri dan blok footer raksasa (perkiraan #F26522).
- Krem pucat untuk latar halaman (perkiraan #F5EFE6).
- Teks hitam/abu.
- Semua hex di atas adalah perkiraan visual, bukan nilai dari stylesheet.

## §4. TIPOGRAFI

- H1 TIDAK ADA di homepage — headline pertama adalah H2.
- H2 intro "Confidence in our people." / "Confidence in construction."
- Sub-heading section kapital ("HOW WE WORK", "LATEST PROJECTS", "Ridgeline 36 AT WORK").
- Teks isi regular; copy "HOW WE WORK" memakai huruf kapital.

## §5. LAYOUT UMUM

- Header BUKAN bar atas: strip vertikal oranye sempit fixed di tepi kiri (hamburger "Open menu" di atas, wordmark "Ridgeline 36" di atas kiri area konten, logo "R" kecil di bawah kiri).
- Hero TIDAK PERNAH ter-render (lapangan krem kosong) — dibangun sebagai panel berlabel kosong + anotasi.
- Section intro, "HOW WE WORK", "LATEST PROJECTS", "Ridgeline 36 AT WORK", footer blok kontak ganda + wordmark raksasa oranye.
- Konten fade-in saat scroll (durasi tidak diukur).

## §6. URUTAN SECTION PER HALAMAN

Homepage (dari atas ke bawah):
1. Header: strip vertikal oranye fixed di tepi kiri (hamburger "Open menu" TIDAK dibuka; wordmark "Ridgeline 36"; logo "R" kecil di bawah). Navigasi utama (di balik hamburger, tidak dibuka): "About Us →", "Our Projects →", "Ridgeline 36 at Work →", "Contact →". TIDAK ADA tombol/CTA di header.
2. Hero: TIDAK PERNAH ter-render — screenshot atas berupa lapangan krem pucat kosong di load pertama DAN setelah reload; TANPA headline/copy/tombol/gambar. Dibangun sebagai panel berlabel kosong + anotasi jujur. JANGAN karang hero.
3. Intro: H2 "Confidence in our people." + H2 "Confidence in construction." Copy: "At Ridgeline 36, we're not afraid of complex projects. We empower our people to deliver expertise and craft…" (terpotong — tidak dilengkapi). Tautan "LEARN MORE →".
4. "HOW WE WORK" — 4 sub-heading (semua copy terpotong — tidak dilengkapi):
   - "Sharp focus. Adaptable expertise." — "WE THRIVE IN COMPLEX, HIGH-END RETAIL AND COMMERCIAL CONSTRUCTION PROJECTS, PARTICULARLY IN LIVE ENV…"
   - "Collaboration. Consultation. Communication." — "WE BELIEVE TRANSPARENCY, CLEAR COMMUNICATION AND COLLECTIVE WISDOM LEAD TO BETTER, MORE ROBUST SOLUT…"
   - "Trusted leaders. Empowered people." — "WE DON'T JUST BUILD GREAT PROJECTS: WE BUILD GREAT LEADERS. FROM THE OFFICE TO ONSITE, WE BELIEVE OU…"
   - "Uplifting industry standards." — "WE'RE PROUD OF OUR HIGH RATES OF REPEAT BUSINESS AND CLIENT SATISFACTION. OUR STRONG REPUTATION RELI…"
   Masing-masing dengan gambar yang baru ter-render setelah di-scroll.
5. "LATEST PROJECTS" — tautan "SEE OUR PROJECTS →". 6 kartu (nama saja, gambar pending/kosong saat pertama scroll): "Northbank Central Retail Expansion", "Marrowfield Marketplace", "Seacliff Ferry Terminal", "299 Example Street", "Cherrymont Rise Shopping Centre", "Harbour Point – Field & Forage".
6. "Ridgeline 36 AT WORK" — 4 kartu berita + 1 featured (tanggal + tipe; deskripsi terpotong; gambar kartu tidak ter-render):
   - "Seacliff Ferry Terminal | Excellence in Construction Awards" — "Ridgeline 36 Group are proud to announce that our Seacliff Ferry Terminal project received the Excellence i…", "11.08.2026", "NEWS".
   - "Northbank Central Retail Expansion" — "We're proud to announce that Ridgeline 36 Group has been awarded the Northbank Central Retail Expansion pro…", "21.07.2026", "PROJECT ANNOUNCEMENT".
   - "Greengrocer Belmore" — "Ridgeline 36 Group are excited to announce we have been awarded the Greengrocer Belmore redevelopment project in…", "29.06.2026", "PROJECT ANNOUNCEMENT".
   - "Dale Chapel" — "Topped out at Dale Chapel. We're incredibly proud to have reached this major milestone in the deve…", "06.05.2026", "CONSTRUCTION UPDATE".
   - Featured: "Northbank Central Project Commencement" — "A significant milestone for Northbank Central's development project, with the official commencement…", "15.10.2026", "NEWS".
7. Footer: blok kontak ganda (identik dua kali — pre-footer dan footer): "VISIT US" — "22 EXAMPLE ST. NORTHBANK 0000"; "GET IN TOUCH" — hello@ridgeline36.example / "00 0000 0000" / "SNAPGRAM"; "JOIN US" — hello@ridgeline36.example / "LINKEDLINE"; "TENDERS" — hello@ridgeline36.example / "TENDER PORTAL". Copyright: "© 2025 Ridgeline 36 PTY LTD". Tautan "TERMS & CONDITIONS" / "PRIVACY POLICY". Di bawahnya blok oranye raksasa dengan wordmark "Ridgeline 36" krem pucat sangat besar terpotong di tepi viewport.

/pricing, /blog, /careers: 404. H1 "404". Teks: "Sorry, we can't seem to find what you're looking for." Halaman krem pucat + strip oranye + footer raksasa oranye. CATATAN: untuk /blog + /careers teks 404 TIDAK terlihat di screenshot — hanya lapangan oranye — dibangun dari page text + anotasi.

/about: H1 "Confidence in our people. Confidence in construction." Intro: "At Ridgeline 36, we're not afraid of complex projects. We empower our people to deliver expertise and craftsmanship beyond industry norms, even in the most challenging construction environments." + "Ridgeline 36 is 100% locally owned and totally independent." "HOW WE WORK" dengan 4 sub-heading yang sama seperti homepage. "OUR PROCESS" — 4 langkah: "Estimating and Cost Planning", "Preconstruction", "Design Development and Management", "Project Delivery". "OUR TEAM" — 13 orang: Ben Petrov (DIRECTOR, hello@ridgeline36.example, 0400 000 001), Damon Marsh (DIRECTOR, hello@ridgeline36.example, 0400 000 002), Craig Gallow (DIRECTOR), Lance Tidwell (HEAD OF FINANCE), Matt Southby (HEAD OF NEW BUSINESS), Dane Marsh (HEAD OF OPERATIONS), Manny Vale (HEAD OF DELIVERY), Derry Payne (CONSTRUCTION MANAGER), Dan Colvin (CONSTRUCTION MANAGER), Paul Pettit (ESTIMATING MANAGER), Annika Rae (PEOPLE, CULTURE & COMMUNICATIONS MANAGER), Bonnie Pike (HSEQ MANAGER), Luke Macrae (COMMERCIAL MANAGER). CATATAN: screenshot /about HANYA lapangan oranye solid — layout visual TIDAK terverifikasi, dibangun dari page text + anotasi.

/contact: DUA H1: "Contact" + "Get in touch". Foto tangga baja oranye dengan latar langit biru di kanan. Diikuti blok kontak footer standar. TANPA form terlihat di bagian yang dilihat — bagian bawah halaman TIDAK di-scroll, jangan karang form.

## §7. PER SECTION

Detail per section ada di §6 di atas. Tidak ada harga dan tidak ada statistik di situs ini (satu-satunya angka adalah tanggal dan nomor telepon/email tim).

## §8. KOMPONEN & INTERAKSI

- Strip vertikal oranye kiri fixed (tetap di tepi kiri saat scroll).
- Konten fade-in saat scroll (gambar dan teks muncul saat di-scroll ke viewport).
- Hero blank / overlay oranye: atas homepage kosong krem di load pertama dan setelah reload; screenshot /about hanya lapangan oranye solid; /blog + /careers 404 sebagian besar lapangan oranye.
- Menu hamburger "Open menu" — TIDAK dibuka.
- TIDAK ADA loader (teks/spinner "loading" tidak terlihat); TIDAK ADA cookie banner yang terlihat; TIDAK ADA pop-up/modal.
- Tautan "LEARN MORE →", "SEE OUR PROJECTS →", kartu proyek/berita, dan semua tautan footer TIDAK diklik — tujuannya tidak terverifikasi.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Strip vertikal oranye kiri fixed | Scroll | Strip oranye sempit tetap di tepi kiri selama scroll di homepage dan sub-page | intro-slide sidebar left 1s cubic-bezier(0.55,0,0.1,1) | Terverifikasi |
| 2 | Konten fade-in saat scroll | Scroll | Gambar dan teks section muncul (fade-in) saat di-scroll ke viewport, bukan semuanya ter-render saat load | .fade-in opacity .6s + transform .6s cubic-bezier(0.55,0,0.1,1) | Terverifikasi |
| 3 | Hero blank / overlay oranye (load pertama, /about, /blog, /careers) | Load | Atas homepage berupa lapangan krem kosong di load pertama dan setelah reload; screenshot /about hanya lapangan oranye solid; /blog + /careers 404 sebagian besar lapangan oranye — kemungkinan overlay/transisi yang belum hilang | hero adalah <video> autoplay+muted+loop+playsinline (BASE_HERO_V4.mp4); overlay oranye .page-transition-overlay transform scaleX .5s cubic-bezier(0.55,0,0.1,1) | Terverifikasi |
| 4 | Menu hamburger "Open menu" | Klik | Hamburger TIDAK dibuka — isi menu tidak terverifikasi | menu overlay translateX(-100%) ke 0, transform .6s cubic-bezier(0.55,0,0.1,1) | BELUM terverifikasi |
| 5 | Durasi / easing animasi fade-in | Scroll | Durasi dan easing tidak diukur — DevTools tidak dapat dibuka | .fade-in .6s cubic-bezier(0.55,0,0.1,1); intro-tagline h2 opacity 1s + transform 1s cubic-bezier(0.55,0,0.1,1) | BELUM terverifikasi |
| 6 | Loader / splash screen | Load | Tidak ada teks loader, spinner, atau kata "loading" yang terlihat | tidak ada elemen loader di HTML mentah | TIDAK ada |
| 7 | Cookie dialog / consent banner | Load | Tidak ada cookie banner yang terlihat (namun rendering blank bisa menyembunyikannya — dicatat di §12) | tidak ada elemen cookie di HTML mentah | TIDAK ada |
| 8 | Pop-up / modal | Load / Scroll | Tidak ada pop-up/modal yang terlihat | tidak ada elemen dialog/modal di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 2 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §9. ALUR

- Tidak ada form yang diisi/diuji. Tidak ada alur trial atau checkout.

## §10. RESPONSIF

- Hanya viewport desktop ~1920×1000 yang diobservasi. Perilaku tablet/mobile belum terverifikasi.

## §11. YANG TIDAK ADA

- TIDAK ADA H1 di homepage (headline pertama H2).
- Tidak ada loader, cookie banner, pop-up/modal yang terlihat.
- Tidak ada harga dan tidak ada statistik.
- Tidak ada form kontak yang terlihat di /contact (bagian bawah tidak di-scroll).
- Tidak ada halaman /pricing, /blog, /careers yang live (404).

## §12. YANG BELUM PASTI

- Hero homepage: tidak ada headline/copy/tombol/gambar yang pernah ter-render — dibangun sebagai panel berlabel kosong + anotasi; JANGAN karang hero.
- Copy intro dan keempat copy "HOW WE WORK" serta deskripsi kartu "Ridgeline 36 AT WORK" terpotong — tidak dilengkapi.
- Gambar kartu proyek dan berita pending/kosong saat pertama scroll — dibangun sebagai panel berlabel.
- Apakah cookie banner/pop-up/loader ada: tidak terlihat, tetapi rendering blank bisa menyembunyikannya — tidak bisa dikesampingkan.
- Layout visual /about TIDAK terverifikasi (screenshot hanya lapangan oranye solid) — dibangun dari page text.
- Teks 404 /blog + /careers TIDAK terlihat di screenshot (hanya lapangan oranye) — dibangun dari page text.
- Bagian bawah /contact TIDAK di-scroll — form mungkin ada di bawah, tidak dikarang.
- Durasi/easing fade-in tidak diukur (DevTools tidak dapat dibuka).
