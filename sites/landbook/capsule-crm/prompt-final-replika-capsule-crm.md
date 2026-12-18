Bangun ulang website VergeCloud One agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header utama sticky saat scroll | Scroll | Header putih tetap terlihat di atas saat scroll di homepage, About, Blog, dan Careers | Tidak ditiming | Terverifikasi |
| 2 | Announcement bar hilang saat scroll | Scroll | Bar pengumuman abu-abu tidak lagi terlihat setelah scroll pertama | Tidak ditiming | Terverifikasi |
| 3 | Marquee testimoni horizontal | Otomatis | Kumpulan quote pill yang sama berulang berkali-kali di page text; quote berbeda menempati posisi layar yang sama di screenshot berurutan — konsisten dengan marquee yang bergerak horizontal | scrollLeft 3500 detik linear infinite (.g2-review-wall__track, styles.css) | Terverifikasi |
| 4 | Fade-in / render terlambat (footer, foto, logo) | Load / Scroll | Pita bawah footer dan beberapa konten tampak sangat samar/pucat di screenshot sesaat setelah tiba di bawah homepage, lalu terbaca penuh setelah reload; foto tim About, foto hero Careers, dan beberapa logo integrasi tampak blank di screenshot padahal alt text-nya ada di page | gambar lazy-load fade-in opacity 500ms linear (inline style HTML mentah, 12 gambar) | Terverifikasi |
| 5 | Announcement bar berotasi | Otomatis | Page text mencantumkan beberapa pesan di bar yang sama ("Join the upcoming product tour", "An honest guide to choosing a CRM", "Check out our upcoming webinars and events"); hanya satu pesan tengah yang terlihat di satu screenshot, jadi rotasi TIDAK terverifikasi dari stills | Tidak ditiming | BELUM terverifikasi |
| 6 | Dropdown menu (Product / Use Cases / Resources) | Klik | Menu dropdown TIDAK dibuka; isinya TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | Accordion FAQ (homepage 6, Pricing 15 pertanyaan) | Klik | Semua pertanyaan tampil collapsed dengan ikon "+"; TIDAK ADA yang diklik, jadi jawaban TIDAK terlihat | Tidak ditiming | BELUM terverifikasi |
| 8 | Video "Watch Video" di About | Klik | Area video besar pucat dengan tombol pill "Watch Video"; thumbnail TIDAK terlihat; video TIDAK diputar | Tidak ditiming | BELUM terverifikasi |
| 9 | Loader / spinner saat load | Load | Tidak ada loader, spinner, progress bar, atau pesan "Just a moment" di load pertama, reload, maupun saat scroll | Tidak ada | TIDAK ada |
| 10 | Dialog cookie / banner persetujuan | Load | Tidak ada cookie banner, teks persetujuan, atau tombol cookie di screenshot maupun page text di halaman mana pun | banner ada di HTML mentah (.cookie-banner, on-load-fade-in 0.3s cubic-bezier(.19,1,.22,1), delay 2s, opacity 0 awal, styles.css) — tidak tampil saat observasi | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 4 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vergecloudone.example — dicek terminal 27 Nov 2026, homepage 943.513 byte, CSS 1 file (/styles.70de906f4e52c13a206f.css), total 374.528 karakter (Gatsby) + 3 blok `<style>` inline (375.133 karakter, isi sama di-inline).
- Font: GT-America-Standard + GT-America-Condensed + Inter + Caveat + Spline Sans Mono (woff2: GT-America-Condensed-Medium/Regular, GT-America-Standard-Bold/Medium/Regular di /static/).
- Warna token: #fff (177x), #0a0a0a (106x), #e1e1e0 (91x), #eeeeed (82x), #463dfb (biru aksen, 79x), #fafaf9, #323232, #3f37e2.
- Prompt box / elemen utama: tidak ada form/prompt box; H1 `.primary-header--home h1` GT-America-Condensed 500, 40px HP / 48px tablet / 80px desktop; gambar lazy-load (gatsby-image) memakai inline `transition:opacity 500ms linear` (12 gambar).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | FadeIn | 0.3s | ease-in-out | styles.css |
  | FadeInModalBackdrop | 0.3s | cubic-bezier(.075,.82,.165,1) | styles.css |
  | On-load-fade-in (cookie banner) | 0.3s, delay 2s, 1x forwards | cubic-bezier(.19,1,.22,1) | styles.css |
  | Plan-card-dot-bounce | 0.6s infinite alternate | — | styles.css |
  | IconTextCarouselScroll | 120s linear infinite | linear infinite | styles.css |
  | Scroll-left (G2 reviews carousel track) | 150s linear infinite | linear infinite | styles.css |
  | ScrollLeft (G2 review wall track = marquee testimoni) | 3500 detik linear infinite | linear infinite | styles.css |
  | Spin | 0.5s linear infinite | linear infinite | styles.css |
  | Feature-hero image scale | 2s ease-out forwards | ease-out | styles.css |
  | Feature-hero asset/backdrop/mask scale | 0.8s ease-in-out forwards | ease-in-out | styles.css |
  | AnimateModal / fadein | 0.5s | — | styles.css |
  | Gambar lazy-load fade-in (inline) | opacity 500ms | linear | HTML mentah |
  | Transisi umum | all 0.2s ease (10x); transform 0.2s ease; transform/opacity 0.25s ease-in-out | ease / ease-in-out | styles.css |
- Layout & mobile: container max-width 1200–1420px (bervariasi per section); H1 40px HP / 48px tablet / 80px desktop; breakpoint 560/768/1024/1098/1200/1440/1700px; radius tersering 8px (45x), 12px, 16px; font-size tersering 14px, 16px, 18px, 24px, 36px, 40px, 48px, 80px.
- Yang BELUM TERAMATI: durasi sticky header (tidak ada transisi di CSS); durasi rotasi announcement bar (track `.nav-bar-kicker__announcements-track` digerakkan JS, tanpa interval di CSS); durasi dropdown menu Product/Use Cases/Resources (tidak ada transisi di CSS); durasi accordion FAQ (`.accordion-item__body` tanpa transisi di CSS); video "Watch Video" di About tidak ada di HTML mentah homepage (halaman lain tidak dicek terminal).
- Temuan penting: (1) HTML mentah berisi 1 `<video>` hero (homepage-hero mp4, playsInline + muted + loop, TANPA atribut autoplay, poster webp) — observasi tidak menyebut video hero homepage; baris §8A 8 adalah tentang video "Watch Video" di About, jadi nilai ini TIDAK dipetakan ke baris itu. (2) Elemen `.cookie-banner` ADA di HTML mentah (8 kemunculan, opacity 0 awal, fade-in 0.3s delay 2s) — tapi dialog cookie TIDAK tampil saat observasi browser di halaman mana pun; kemungkinan di-gating JS/status consent. Status §8A baris 10 TIDAK diubah (tetap "TIDAK ada").
