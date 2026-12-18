# PROMPT FINAL — Meridian Studio Works (#691, Godly, batch 139)

Replika 1:1 situs Meridian Studio Works (https://meridianstudioworks.example) — homepage + 5 sub-halaman. Tulis SEMUA copy dari spesifikasi `spesifikasi-ahead.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Header putih TIDAK sticky: logo "Meridian Studio Works" lowercase; nav "About Us", "For Business", "Testimonials", "Science", "Community", "FAQ"; tombol putih "Try it" di kanan atas.
- Hero gradien ungu: H1 "The Duolingo for your emotional intelligence"; H2 "Your AI pocket therapist, built by scientists trained at Universities of Oxford, Cambridge, and Harvard"; tombol ungu besar "Try it"; dua mock-up ponsel, karakter kartun kecil dan awan; "Apple Design Award Finalist" / "2024 Social Impact"; "App of the Day" / "20+ Countries"; "5-STAR REVIEW" dengan lima bintang emas dan "FROM 20,000+ USERS ON APP STORE"; "TRUSTED BY" / "4,000,000+" / "MEMBERS"; H3 "As seen in" dengan logo "TechCrunch", "Bustle", "The New York Times".
- Fitur — 4 blok H2+H3 ("Start your personalized journey built by behaviour scientists.", "Understand the WHY behind your emotions better.", "Explore 100+ science proven techniques.", "Track and watch yourself progress every day."); tombol "Try it" setelah blok.
- Testimoni — H1 "Hear what the Meridian Studio Works family are saying"; 5 kartu dengan gambar "5 Stars", judul + baris pembuka persis seperti di spesifikasi (teks terpotong dengan "…" apa adanya, jangan dilanjutkan); atribusi Daneveryguy, Shanteres, Jarbobius, 1volt28; kartu kelima tanpa nama yang tertangkap.
- Footer: logo "Meridian Studio Works", badge App Store (panel berlabel, tanpa harga), link "For Professionals", "Self-Awareness Test", "Blog", "Privacy Policy", "Contact", email "hello@meridianstudioworks.example", "Meridian Studio Works Solutions GmbH - HRB 219170 B", "Auguststraße 26, 10117 Berlin". TIDAK ADA copyright line.

## SUB-HALAMAN
- pricing.html: REDIRECT ke homepage di situs asli — bangun hero homepage + panel anotasi redirect. Tidak ada harga.
- about.html: H1 "Self-improvement. Ugh."; copy atas (ringkasan berlabel dari spesifikasi); heading berikutnya "Our story starts with an app that's fun". Tidak ada harga, tidak ada video.
- blog.html: TIDAK ADA H1 — halaman langsung dimulai dengan kartu artikel. 4 kartu: "3 Best Emotional Intelligence Tests (Free!)", "What Is The 3-3-3 Rule for Anxiety?", "Anxious Attachment Style: 5 Signs & How to Cope", "What Is the Best Self-Awareness Test?"; masing-masing "Written by Dr. Gabija"; panel anotasi: waktu baca ("3 min read", "6 min read") dan tanggal ("Jul 7, 2025", "Jun 30, 2025") teramati di atas halaman, pasangan kartu-waktu-tanggal tidak tertangkap tanpa ambiguitas.
- contact.html: REDIRECT ke homepage di situs asli — bangun hero homepage + panel anotasi redirect. Tidak ada formulir kontak.
- careers.html: REDIRECT ke homepage di situs asli — bangun hero homepage + panel anotasi redirect. Tidak ada lowongan.

## ATURAN
- 0 video, 0 gambar, 0 inline script. Tidak ada video player yang teramati; mock-up ponsel dan badge dibangun sebagai panel berlabel.
- JANGAN membangun H1 di blog.html (halaman asli tanpa H1).
- JANGAN mengarang testimoni; kutipan terpotong dibangun apa adanya dengan "…" seperti di spesifikasi.
- Tidak ada harga di situs ini — jangan tambah harga di mana pun.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Tombol (hover) | transition: background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms ada di CSS | cubic-bezier(0.4, 0, 0.2, 1) | terverifikasi |
| 3 | Loader/progress | #nprogress .bar background #6442ef height 2px; spinner-icon ada di CSS; durasi tidak tercatat | tidak tercatat | terverifikasi |
| 4 | Animasi keyframes | 127 penyebutan animate__ di CSS; 4 elemen class animate__animated di HTML mentah; nama animasi + durasi tidak tercatat | tidak tercatat | terverifikasi |
| 5 | Reveal saat scroll | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 6 | Carousel testimoni | posisi kartu berubah antar screenshot (teramati); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 7 | Header (non-sticky) | header positionAbsolute di HTML mentah; hilang saat scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | Video hero | 0 <video> di HTML mentah | tidak tercatat | tidak terverifikasi |
| 9 | Ilustrasi hero | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 10 | Cookie dialog | 0 "cookie" di HTML mentah; tidak ada dialog di observasi browser | tidak tercatat | terverifikasi |
| 11 | Statistik (angka) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 12 | Font/ukuran H1 | H1 22px/33px HP, 45px/54px ≥900px, EuclidB, weight 500/600 di CSS inline | tidak tercatat | terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Homepage: 93,256 byte (curl); 1 file CSS 24,312 karakter + 80 tag <style> inline (62,568 karakter).
- Font: EuclidB (sans) — satu-satunya font-family di CSS.
- Warna: #6442EF (ungu tombol/progress), #7d63eb (hover), #271a5c (active), #03A199 (teal tema MUI), #008483 (hover teal), #FFD231 (emas bintang rating), #FFFFFF, #F4F4F4, #DEDEDE, #212121.
- Durasi: transition transform 150ms cubic-bezier(0.4, 0, 0.2, 1); background-color 150ms/250ms cubic-bezier(0.4, 0, 0.2, 1); box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1); fill 200ms cubic-bezier(0.4, 0, 0.2, 1). Tidak ada aturan `animation:` yang tertangkap; keyframes animate.css lengkap ada di CSS (127 penyebutan animate__) tapi hanya 4 elemen memakai class animate__animated di HTML mentah, tanpa nama animasi.
- Easing tersering: cubic-bezier(0.4, 0, 0.2, 1) (152×).
- Loader: #nprogress .bar background #6442ef height 2px; .spinner-icon ada di CSS. Tidak ada loader/spinner yang terlihat di observasi browser.
- Breakpoint: 600 / 900 / 1200 px (MUI). prefers-reduced-motion: 1 aturan.
- H1 di HTML mentah: <h1 class="MuiTypography-root MuiTypography-h1 css-1ew2pv">The Duolingo for your emotional intelligence</h1> — cocok dengan observasi browser; 22px/33px HP, 45px/54px ≥900px, EuclidB, weight 500/600, warna #ffffff, tengah di HP / kiri di desktop. Kotak teks hero 100% di HP, 40% di ≥900px. H1 testimoni (css-ssz9l1): 30px/40px, weight 500, tengah, margin-top 70px, warna #212121.
- Header: MuiAppBar-positionAbsolute (bukan fixed/sticky) — cocok dengan observasi (header hilang saat scroll). Header padding 32px 80px di desktop, min-height 88px.
- 0 elemen <video> di HTML mentah. 0 "cookie" di HTML mentah.
- Folder /tmp/ahead-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
