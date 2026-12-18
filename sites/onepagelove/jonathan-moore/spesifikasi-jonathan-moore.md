# Spesifikasi — Kestrel Works 55 (batch 213, #1065)

Situs: https://kestrelworks55.example — portfolio design engineer (OnePageLove).
Sumber: laporan inspeksi visual batch 213 (`inspeksi-visual-batch213-2026-11-29.md`, bagian #1065).

## §1 Ringkasan
Portfolio Kestrel Works 55: halaman nyaris hitam dengan bar atas kecil ("Kestrel Works 55" kiri, jam live kanan), "Kestrel Works 55" merah/oranye sangat besar di tengah, simbol diamond/circle/triangle tersebar, bar bawah dengan counter dan "PLAY". Proyek, About, kontak, dan Work Experience. Tanpa footer terpisah, tanpa produk, harga, testimoni, alamat, atau telepon. Kelima sub-halaman adalah halaman 404 template yang sama.

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 template yang sama: latar hitam, simbol tersebar, "404" outline besar, "PAGE NOT FOUND", "HOME", "Kestrel Works 55" kiri atas, jam kanan atas, koordinat di tepi kiri dan kanan.
- Judul tab: homepage "Kestrel Works 55"; kelima sub-halaman "404 · Kestrel Works 55".

## §3 Homepage — top dan hero
- Bar atas: "Kestrel Works 55" kiri atas (H1 SEEN) dan jam live kanan atas (terlihat "19:49:39" di tampilan pertama; jam berdetak per detik).
- Hero: "Kestrel Works 55" merah/oranye sangat besar di tengah (H1 SEEN); simbol diamond, circle, triangle kecil tersebar. Area hero/showreel tampak sebagian besar hitam dan kosong di screenshot.
- Bar bawah: counter kiri ("01/05" → "02/05", "03/05", "04/05" saat scroll) dan "PLAY" kanan.
- Saat reload, hero sempat menampilkan "Kestrel Works 55" kecil di tengah sebelum kembali ke "Kestrel Works 55" besar — menunjukkan animasi intro (durasi tidak terukur).
- H2 listing-only (teks biasa + catatan, BUKAN H2): "[Kestrel Works 55] [Kestrel Works 55] DESIGNER/ENGINEER", "INTERACTIVE [SHOWREEL]", "[PROJECT] [INDEX]", "[SELECTED] [WORK]", "[CONNECT] [WITH] [ME]", "CONTACT", "EXPERIENCE". Tanda kurung adalah notasi listing untuk span — teks terlihat tanpa kurung.
- Copy SEEN: "DESIGNER/ENGINEER", "PLAY".

## §4 Homepage — bawah hero dan footer
- Proyek (H3 SEEN): "Kosas", "Kosas Brand Refresh", "Scout", "Virgil Abloh: Figures of Speech", "Kosas Shade Matching", "×××××.com", "District", "Interactive Agency Era". Masing-masing dengan panel video berlabel (8 video di listing: "Kosas", "Kosas Brand Refresh", "Scout", "Virgil Abloh", "Kosas Shade Matching", "×××××.com", "District", "Interactive" — video tidak diputar, tidak ada gerakan video yang terkonfirmasi dari still).
- H2 SEEN: "[ABOUT] [ME]" sebagai "ABOUT ME", "[LET'S] [TALK]" sebagai "LET'S TALK", "[WORK] [EXPERIENCE]" sebagai "WORK EXPERIENCE".
- Ringkasan About: desainer dan engineer berbasis di Austin, bekerja di desain, engineering dan strategi, minat pada tools, systems dan AI-era product work, plus pekerjaan agensi sebelumnya.
- Kontak: email "hello@kestrelworks55.example" SEEN; label "[EMAIL] [X] [GITHUB] [LINKEDIN]" SEEN (label saja, bukan alamat lengkap). Teks kontak mengajak kolaborasi dan diskusi proyek, email sebagai jalur masuk.
- Work Experience (H3 SEEN): "Stripe", "Kosas", "Style Hatch", "PrismLock", "Interactive Agency Era"; peran "Product Design Engineer", "Product Designer", "Founder", "Head of Design, Co-founder", "Senior Product Designer"; tahun "2023—PRESENT", "2022—2023", "2021—2022", "2020—2021", "2016—2020" — ditampilkan mengikuti urutan listing observasi. Deskripsi peran meringkas pekerjaan design system, AI-assisted design, brand dan product design.
- Tanpa footer terpisah — halaman berakhir di peran Work Experience ("Interactive Agency Era"); scroll lanjutan tidak menampilkan konten dan footer.
- Area hero/showreel dan pratinjau proyek tampak hitam besar di still (0 HTML image ter-decode) — kemungkinan desain gelap situs; dibangun sebagai panel berlabel.

## §5 Sub-halaman
- Kelima sub-halaman adalah halaman 404 nyata dengan template yang sama: H1 "Kestrel Works 55" SEEN (kiri atas) + H1 "Page not found" SEEN sebagai "PAGE NOT FOUND"; copy SEEN "PAGE NOT FOUND", "HOME", "404"; jam kanan atas; koordinat di tepi kiri dan kanan (nilainya tidak tercatat — rel tepi dibangun sebagai garis dekoratif tanpa nilai). Tanpa H2.

## §6 Media dan animasi — ringkasan
- Video: 8 di listing homepage (nama di §4); 0 tag `<video>` di HTML mentah (8 file .mp4 dirujuk di payload JS); 0 SEEN diputar; 0 `<img>` ter-decode.
- Iframe: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Gambar: 8 `<img>` di HTML mentah (poster video: kosas-soulgazer, kosas-pdp, scout, cy, kosas-shade, yzy, district-customers, interactive-sequence) — tidak dibangun (0 elemen img di build).
- Animasi: jam header berdetak per detik ("19:49:39" → "19:50:51"); counter berubah saat scroll ("01/05" → "04/05"); intro hero singkat saat reload; bentuk dekoratif di halaman 404 berada di posisi berbeda antar load. Tidak ada gerakan video yang terkonfirmasi.

## §7 Warna dan tipografi (terukur dari terminal)
- Font: ABC Whyte; GT Pressura Mono; Geist Mono, monospace; system-ui, -apple-system, SF Pro Display, sans-serif.
- Aksen: --v2-accent-primary #C84A2D (merah/oranye).
- Transisi tersering di CSS: .15s ease, .2s ease. Reveal: opacity calc(.85s * var(--v2-reveal-scale, 1)) cubic-bezier(.22,1,.36,1) var(--v2-reveal-delay, 0ms).
- Breakpoint: max-width 768px (4×), max-width 480px (3×), min-width 640px, min-width 769px.
- Radius tersering: 50% (9×), 6px (6×), 999px (5×), 4px (3×).
- `prefers-reduced-motion: reduce` ada (4 aturan).

## §8 Animasi — ringkasan
Jam live 1 detik per tick; marquee 12s; cursor blink 1s; status ping 1,8s; spin 1s dan 0,7s; reveal 0,85s; transisi default 0,15s; intro hero tanpa durasi terukur.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Jam live header (berdetak 1 detik per tick) | 1 detik per tick | tidak berlaku (teks berubah per detik, tanpa transisi) | Terverifikasi |
| 2 | Marquee (v2-chrome-id-marquee var(--marquee-duration, 12s) cubic-bezier(.45,0,.55,1) infinite) | 12 detik | cubic-bezier(.45,0,.55,1) infinite | Terverifikasi |
| 3 | Cursor blink (v2-cursor-blink 1s ease-in-out infinite) | 1 detik | ease-in-out infinite | Terverifikasi |
| 4 | Status ping (v2-status-ping 1.8s cubic-bezier(0,0,.2,1) infinite) | 1,8 detik | cubic-bezier(0,0,.2,1) infinite | Terverifikasi |
| 5 | Spin (pg-spin 1s linear infinite) | 1 detik | linear infinite | Terverifikasi |
| 6 | Spin (pg-vp-spin .7s linear infinite) | 0,7 detik | linear infinite | Terverifikasi |
| 7 | Reveal (opacity calc(.85s * var(--v2-reveal-scale, 1)) cubic-bezier(.22,1,.36,1)) | 0,85 detik | cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 8 | Transisi tersering 0,15s ease | 0,15 detik | ease | Terverifikasi |
| 9 | Intro hero saat reload (durasi tidak terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | 0 tag <video> di HTML mentah (8 file .mp4 dirujuk di payload JS) | 0 tag <video> di HTML mentah | 0 tag <video> di HTML mentah | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 18/20.

## §9 Media
- Video: 8 di listing homepage; 0 tag `<video>` di HTML mentah — dibangun sebagai panel berlabel (0 elemen video di build).
- Iframe: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Gambar: 8 `<img>` di HTML mentah (poster video) — tidak dibangun (0 elemen img di build).

## §10 Responsif
Breakpoint CSS: max-width 768px, max-width 480px, min-width 640px, min-width 769px.

## §11 Catatan teknis
- Terminal OK: homepage 51.197 byte; 3 file CSS (index.BkaNsjCR.css 5.577 byte + index.CQReMusE.css 23.050 byte + index.alN2m-Gh.css 38.447 byte, total 67.077 karakter); 2 blok inline `<style>` (2.392 + 59 karakter, tanpa keyframes).
- Raw: 0 tag `<video>`; 0 `<iframe>`; 8 `<img>`; 0 literal "USD".
- Keyframes mentah: pg-spin, pg-vp-spin, v2-chrome-id-marquee, v2-cursor-blink, v2-status-ping.
- H1/H2 mentah BERBEDA dari browser: satu-satunya H1 mentah adalah "|∆|" (dekoratif); "Kestrel Works 55" dan "Kestrel Works 55" tidak ada di HTML mentah (dirender JS); H2 mentah "§ 00.a", "§ 01.a", "§ 01.b"; H3 mentah "Stripe", "Kosas Cosmetics", "Style Hatch", "PrismLock", "Interactive Agency Era" (mentah "Kosas Cosmetics" vs browser "Kosas") — build mengikuti browser, lihat §12. Jam mentah "00:00:00" (placeholder JS).
- File .mp4 mentah: kosas-soulgazer, kosas-pdp, scout, cy, kosas-shade, yzy, district-customers, interactive-sequence (+ varian -sm).

## §12 Perbedaan dan yang menunggu Moy
- H1/H2 mentah berbeda dari browser (H1 mentah hanya "|∆|"; "Kestrel Works 55"/"Kestrel Works 55" tidak ada di HTML mentah — dirender JS) — build mengikuti browser.
- H3 mentah "Kosas Cosmetics" vs browser "Kosas" — build mengikuti browser ("Kosas").
- Peran dan tahun Work Experience ditampilkan mengikuti urutan listing observasi.
- Koordinat tepi halaman 404 nilainya tidak tercatat — rel tepi dibangun sebagai garis dekoratif tanpa nilai.
- Area hitam besar hero/showreel dan pratinjau proyek (0 HTML image ter-decode) — dibangun sebagai panel berlabel; kemungkinan memang desain gelap situs.
- 8 file .mp4 dirujuk di payload JS tetapi 0 tag `<video>` di HTML mentah — dibangun sebagai panel berlabel.
