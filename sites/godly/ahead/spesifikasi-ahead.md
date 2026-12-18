# SPESIFIKASI REPLIKA — Meridian Studio Works (#691, Godly, batch 139)

## 1. IDENTITAS
- Situs: Meridian Studio Works — https://meridianstudioworks.example
- Nomor: #691 (fase 2 Godly)
- Folder: `godly/Meridian Studio Works/`
- Judul tab homepage: "Meridian Studio Works App - Home"
- Logo: "Meridian Studio Works" lowercase putih di header.

## 2. RINGKASAN
Meridian Studio Works adalah aplikasi "AI pocket therapist" untuk emotional intelligence. Homepage berlatar gradien ungu dengan dua mock-up ponsel, karakter kartun dan awan; hero berisi H1, H2, tombol "Try it" ungu besar, badge penghargaan dan statistik anggota. Header putih TIDAK sticky (hilang saat scroll). Ada 4 blok fitur, testimoni (H1 "Hear what the Meridian Studio Works family are saying"), dan footer tanpa copyright line.

## 3. STRUKTUR NAVIGASI
- Header (putih, TIDAK sticky — `MuiAppBar-positionAbsolute` di HTML mentah): logo "Meridian Studio Works" lowercase di kiri; nav "About Us", "For Business", "Testimonials", "Science", "Community", "FAQ"; tombol putih "Try it" di kanan atas.
- Header yang sama terlihat di /about dan /blog.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #6442EF (ungu tombol/progress), #7d63eb (hover tombol ungu), #271a5c (active tombol ungu), #03A199 (teal — tema MUI, AppBar var + varian tombol), #008483 (hover teal), #FFD231 (emas bintang rating), #FFFFFF, #F4F4F4, #DEDEDE, #212121 (teks utama).
- Font (terminal): EuclidB (sans) — satu-satunya font-family di CSS.
- Breakpoint (terminal, MUI): 600 / 900 / 1200 px. prefers-reduced-motion: 1 aturan.
- H1 hero (terminal, inline style css-1ew2pv): EuclidB, weight 500, 22px/33px di HP (tengah), weight 600, 45px/54px di ≥900px (kiri), warna #ffffff.
- H1 testimoni (terminal, css-ssz9l1): EuclidB, weight 500, 30px/40px, tengah, margin-top 70px, warna #212121.
- Radius tersering: 4px dan 8px.

## 5. URUTAN SECTION HOMEPAGE
1. Hero — H1 "The Duolingo for your emotional intelligence"
2. Fitur — 4 blok (masing-masing H2 + H3), tombol "Try it"
3. Testimoni — H1 "Hear what the Meridian Studio Works family are saying" (5 kartu)
4. Footer

## 6. HARGA & STATISTIK
- Homepage: TIDAK ADA harga di mana pun. /pricing redirect ke homepage, jadi tidak ada harga di sana juga.
- Statistik hero: "Apple Design Award Finalist" / "2024 Social Impact"; "App of the Day" / "20+ Countries"; "5-STAR REVIEW" dengan lima bintang emas dan "FROM 20,000+ USERS ON APP STORE"; "TRUSTED BY" / "4,000,000+" / "MEMBERS".
- "As seen in" (H3): logo "TechCrunch", "Bustle", "The New York Times".

## 7. DETAIL HOMEPAGE
- Hero: gradien ungu; H1 "The Duolingo for your emotional intelligence"; H2 persis "Your AI pocket therapist, built by scientists trained at Universities of Oxford, Cambridge, and Harvard"; tombol ungu besar "Try it" (juga "Try it" di header); dua mock-up ponsel, karakter kartun kecil dan awan; badge penghargaan dan statistik di atas.
- Fitur (4 blok, H2 + H3 persis):
  1. H2 "Start your personalized journey built by behaviour scientists." — H3 "Meridian Studio Works is your new pocket coach - here for you 24/7 to help you manage your emotions."
  2. H2 "Understand the WHY behind your emotions better." — H3 "Understand your behavioural patterns and learn to spot your emotions before they take control."
  3. H2 "Explore 100+ science proven techniques." — H3 "Find the techniques that work best for you!"
  4. H2 "Track and watch yourself progress every day." — H3 "Celebrate your wins and learn from your setbacks."
  - Tombol setelah blok: "Try it".
- Testimoni — heading level 1: "Hear what the Meridian Studio Works family are saying". Kartu menampilkan gambar "5 Stars". Judul + baris pembuka yang terlihat (teks lengkap terpotong di observasi):
  1. "Meridian Studio Works app has helped me get Meridian Studio Works with a lot of my thoughts and emotions" — "Daneveryguy"
  2. "A companion app" — "Love this app and I never write reviews. For once in a long time I feel there's hope with procrastin…" — "Shanteres"
  3. "Exactly what I need" — "This app is amazing- it works so well in my busy schedule. The daily lessons provide great food for…" — "Jarbobius"
  4. "Actually Works" — "This is everything that was missing from my therapy. I actually have a direction with what I'm worki…" — "1volt28"
  5. "Life changing" — "This app is helping me SO much! I feel like it's improving my life for the better. I'm finally able to be in the driver's seat of my feelings" (tanpa nama yang tertangkap)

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

## 8. KOMPONEN & INTERAKSI
- Header TIDAK sticky (hilang setelah scroll ~0,7 layar; `MuiAppBar-positionAbsolute` di HTML mentah).
- Area fitur tampak kosong putih sesaat setelah scroll pertama, lalu terisi di tampilan berikutnya — konsisten dengan konten muncul saat scroll, bukan animasi bernama yang terverifikasi.
- Kartu testimoni berpindah posisi horizontal saat scroll — konsisten dengan layout carousel horizontal, tapi autoplay/gerakan tidak teramati langsung.
- Ilustrasi hero (ponsel, awan, karakter) tampak statis di tangkapan.
- Tidak ada video player di homepage maupun sub-page yang teramati.
- Tidak ada cookie dialog, announcement bar, atau pop-up di kunjungan ini.

## 9. SUBPAGE
- /pricing: REDIRECT ke homepage — atasnya adalah hero homepage. Tidak ada H1, copy, atau harga halaman pricing.
- /about: H1 "Self-improvement. Ugh." Copy atas (ringkasan): Meridian Studio Works membuat alat berbasis sains untuk kesehatan mental yang fun, personal dan mudah diakses; menggabungkan neuroscience, CBT dan AI untuk latihan bite-sized dan alat untuk hidup. Heading berikutnya yang baru terlihat di bawah: "Our story starts with an app that's fun". Tidak ada harga dan tidak ada video player di atas halaman.
- /blog: TIDAK ADA H1 dan TIDAK ADA copy pembuka di atas; halaman langsung dimulai dengan kartu artikel. Kartu yang terlihat di atas: "3 Best Emotional Intelligence Tests (Free!)", "What Is The 3-3-3 Rule for Anxiety?", "Anxious Attachment Style: 5 Signs & How to Cope", "What Is the Best Self-Awareness Test?" — masing-masing "3 min read" atau "6 min read", bertanggal "Jul 7, 2025" atau "Jun 30, 2025", "Written by Dr. Gabija". Pasangan kartu-waktu baca-tanggal tidak tertangkap tanpa ambiguitas. Tidak ada harga.
- /contact: REDIRECT ke homepage — atasnya adalah hero homepage. Tidak ada formulir kontak, alamat, atau nomor telepon di atas itu; email footer homepage adalah "hello@meridianstudioworks.example".
- /careers: REDIRECT ke homepage — atasnya adalah hero homepage. Tidak ada heading, lowongan, atau copy careers.

## 10. FOOTER
- Logo "Meridian Studio Works", badge App Store (gambar, tanpa harga atau teks lain yang terlihat), dan link "For Professionals", "Self-Awareness Test", "Blog", "Privacy Policy", "Contact", plus email "hello@meridianstudioworks.example", "Meridian Studio Works Solutions GmbH - HRB 219170 B" dan "Auguststraße 26, 10117 Berlin". TIDAK ADA copyright line yang terlihat di tampilan footer.

## 11. ALUR PENGGUNA
- Hero → fitur (4 blok) → testimoni → footer.
- /pricing, /contact, /careers mengarah kembali ke homepage; /about dan /blog adalah halaman sendiri.

## 12. YANG BELUM PASTI
- Teks lengkap beberapa kutipan testimoni yang terpotong, dan pasangan author untuk tiap kartu testimoni — carousel terpotong di tampilan dan urutan teks halaman tidak memasangkan tiap kutipan dengan namanya tanpa ambiguitas.
- Jenis, pemicu, dan durasi animasi apa pun, dan apakah carousel testimoni auto-play; durasi tidak diukur dan gerakan tidak tertangkap di still view.
- Isi di bawah bagian atas /about dan /blog — hanya atasnya yang diamati.
- Apakah /pricing, /contact dan /careers ada di URL lain; hanya URL langsung yang dicek dan ketiganya redirect ke homepage.
- Perilaku cookie: tidak ada dialog cookie yang muncul selama kunjungan ini, jadi tidak bisa dikatakan apakah muncul di kunjungan pertama di browser/profil lain.
- Satu pengecekan gambar di /blog menandai sebuah gambar di dekat header sebagai tidak tersedia, padahal logo "Meridian Studio Works" terlihat di screenshot; gambar yang dimaksud tidak bisa diverifikasi.
- H1 counts: 1/1/1/0/1/1 (index/pricing/about/blog/contact/careers — pricing/contact/careers redirect ke homepage sehingga atasnya adalah hero homepage dengan H1; blog tanpa H1).
- §8A counts: 12 baris (6V/5B/1X); sel Durasi/Easing terisi: 9.
