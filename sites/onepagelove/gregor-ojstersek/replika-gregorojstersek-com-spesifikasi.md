# Spesifikasi Replika 1:1 — Lina Bergstrom Prime — https://linabergstromprime.example

Gabungan No. 561 (DPS #361, batch 73, OnePageLove). Diobservasi live 28 Nov 2026 ~04:37–04:50 Makkah, browser cloud Env 1, desktop, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2× pada link newsletter dan nama, satu halaman kedua dibuka (newsletter Substack, eksternal). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie-consent modal yang terlihat.

## 1. Identitas

- Nama situs: Lina Bergstrom Prime
- URL: https://linabergstromprime.example
- Jenis: situs personal / portofolio seorang engineering leader — satu halaman panjang, empat paragraf pendek, kolom navigasi di kanan.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Halaman putih polos.
- Logo di kiri atas: kotak biru bergaris luar dengan satu garis datar merah pendek di dalamnya.
- Kolom navigasi di kanan: lima tautan.
- Di bawahnya empat paragraf pendek, satu demi satu.
- Tidak ada footer yang terlihat di screenshot.
- Urutan halaman: logo kiri atas — kolom tautan kanan — paragraf intro — paragraf newsletter — paragraf buku — paragraf Fractional / Interim CTO — baris kontak.

## 3. Warna

- Latar putih polos.
- Teks isi biru, gaya mesin ketik (monospace).
- Tautan tebal dan bergaris bawah.
- Tautan kanan huruf kapital kecil, tebal, biru, gaya sans-serif.
- Logo: garis luar kotak biru dengan garis datar merah pendek.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Isi memakai huruf monospace gaya mesin ketik, biru.
- Tautan kanan memakai huruf sans-serif kapital kecil yang tebal.
- Tautan di dalam teks tebal dan bergaris bawah.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu kolom teks di kiri/tengah, kolom tautan di kanan.
- Logo tetap di kiri atas saat halaman di-scroll (fixed) dan menumpuk teks yang lewat di bawahnya.
- Empat paragraf pendek bertumpuk vertikal dengan jarak antar paragraf.

## 6. Komponen

- Logo (kotak biru bergaris luar + garis datar merah).
- Lima tautan kanan: "LINKEDIN", "NEWSLETTER", "WORK WITH ME", "GITHUB", "TWITTER/X".
- Tautan di dalam teks: "Engineering Leadership newsletter", "The Multiplier Mindset", nama "Lina Bergstrom Prime".
- Baris kontak email: "hello@linabergstromprime.example".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Teks pertama (paragraf intro): "Hello, my name is Lina Bergstrom Prime I am an engineering leader with a passion for solving complicated problems with innovative concepts."
- "I am writing one of the fastest growing newsletters for engineers and engineering leaders called Engineering Leadership newsletter (200k+ subscribers)."
- "I have written a Bestselling book called The Multiplier Mindset published by O'Reilly"
- "I am helping people and teams / companies to thrive with Fractional / Interim CTO roles and tech adv" — paragraf ini terpotong di screenshot (berakhir di tengah kata "adv"); kelanjutannya tidak terbaca dan tidak dilengkapi.
- "For inquiries and more info, reach out to hello@linabergstromprime.example"
- Tautan kanan: "LINKEDIN" / "NEWSLETTER" / "WORK WITH ME" / "GITHUB" / "TWITTER/X"

## 8. Animasi

- Load: halaman putih kosong yang hanya menampilkan logo, lalu teks biru muncul setelah menunggu sekitar 10 detik — ini pemuatan lambat, bukan animasi yang terverifikasi.
- Scroll: teks bergulir normal sementara logo tetap di kiri atas dan menumpuk teks yang di-scroll (kata "The" lewat di belakang logo) — ini elemen fixed, bukan animasi.
- Hover 2× pada link newsletter dan pada nama "Lina Bergstrom Prime": tidak ada perubahan terlihat.
- Reload: pemuatan lambat yang sama seperti load pertama.
- Tidak ada durasi animasi yang terukur dari observasi browser — semua durasi "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| 1 | Load — seluruh blok teks muncul setelah halaman putih kosong | BELUM TERAMATI | tidak tercatat | Halaman putih kosong hanya menampilkan logo, lalu teks biru muncul setelah tunggu ~10 detik; ini load lambat, bukan animasi |
| 2 | Scroll — logo fixed menumpuk teks yang di-scroll | BELUM TERAMATI | tidak tercatat | Teks bergulir normal, logo tetap di kiri atas dan menumpuk teks (kata "The" lewat di belakangnya); elemen fixed, bukan animasi |
| 3 | Hover — link newsletter dan nama "Lina Bergstrom Prime" | BELUM TERAMATI | tidak tercatat | Di-hover 2×; tidak ada perubahan terlihat |
| 4 | Reload — pemuatan lambat yang sama seperti load pertama | BELUM TERAMATI | tidak tercatat | Load lambat sama seperti load pertama |

Terverifikasi: 0 animasi. Belum teramati: 4 animasi.

## 9. Halaman kedua

- Engineering Leadership newsletter — EKSTERNAL: https://linabergstromprime.example (Substack). Halaman ini didokumentasikan saja, TIDAK dibangun di build.
- Saat pertama dibuka, sebuah overlay subscribe menutupi halaman: "Weekly newsletter for becoming a great engineering leader!", "Join readers from companies like:", "By Lina Bergstrom Prime • Over 208,000 subscribers", "Type your email...", "By subscribing, you agree to Substack's Terms of Use, and acknowledge its Information Collection Notice and Privacy Policy.", "No thanks >". Overlay ini ditutup lewat "No thanks" — ini BUKAN cookie-consent dan tidak dibangun.
- Setelah "No thanks", halaman menampilkan: "Engineering Leadership" (H1), "Big News! "The Multiplier Mindset" Now Available Everywhere 🎉", "Available on Amazon, ebooks, and O'Reilly's website.", "JUL 15 • Lina Bergstrom Prime", "Most Popular", "Become a great engineering leader!" dengan tombol biru "Subscribe", dan "Recent posts".
- Seluruh isi halaman kedua ini TIDAK dibangun di build (halaman eksternal).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- TIDAK ADA H1 yang terlihat; teks pertama adalah paragraf intro.
- Paragraf keempat terpotong di tengah kata ("tech adv"); kelanjutannya tidak terbaca — di build, paragraf itu tampil apa adanya sampai kata yang terlihat, tanpa dilengkapi.
- Copy newsletter dan buku ("Engineering Leadership newsletter", "The Multiplier Mindset") tercatat 0× di HTML mentah maupun di JS bundle situs ini — situs ini SPA yang memuat template lewat AJAX. Namun teks itu TERKONFIRMASI dari sumber independen: buku The Multiplier Mindset diterbitkan O'Reilly 12 Okt 2026 dengan penulis Lina Bergstrom Prime, dan newsletter Engineering Leadership diliput sebagai newsletter dengan 198.000+ subscriber. Ini BUKAN fabrikasi — drafting memakai teks screenshot.
- Logo fixed di kiri atas menumpuk teks saat scroll — di build, logo memakai posisi fixed agar perilaku ini ikut.
- Tidak ada foto atau gambar isi di homepage — tidak ada placeholder gambar yang diperlukan.
- Kolom tautan kanan hanya diobservasi; tidak ada tautan yang diklik kecuali link newsletter yang membuka halaman kedua eksternal.

## 12. Yang TIDAK direplika / tidak teramati

- Footer: tidak teramati di screenshot — tidak dibangun.
- Baris kredit kecil di bawah halaman: tidak terbaca di screenshot — tidak dibangun.
- Halaman kedua (newsletter Substack, eksternal) beserta overlay subscribe-nya: didokumentasikan di §9 saja, TIDAK dibangun.
- Kelanjutan paragraf keempat setelah "tech adv": terpotong di screenshot, tidak terbaca — tidak dilengkapi.
- Tidak ada cookie modal, pop-up, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
