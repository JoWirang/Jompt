# Spesifikasi Replika 1:1 — Commonplace Press — https://commonplacepress.example

Gabungan No. 757 (DPS batch 112, Landbook). Diobservasi live 29 Nov 2026, browser cloud Env 1, desktop, homepage dimuat 2×. Observasi PARTIAL — modal promo fullscreen menutupi halaman setelah scroll, observasi dihentikan sesuai aturan. Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada sign-in yang diklik, tidak ada kontrol cookie yang diklik. Modal TIDAK ditutup.

## 1. Identitas

- Nama situs: Commonplace Press
- URL: https://commonplacepress.example
- Jenis: coworking space berbasis desain (design-led coworking space) di Fort Mumbai, untuk profesional independen dan tim kecil.
- Bahasa: EN.
- Observasi PARTIAL — modal promo fullscreen "Your new Office is calling!" menutupi halaman setelah scroll; draft hanya dari hero dan konten atas yang tertangkap sebelum modal muncul. Modal ini BUKAN cookie — situs ini BUKAN grup cookie.

## 2. Struktur

- Header putih dengan logo turquoise-biru terang.
- Hero: foto besar ruang kerja terang, judul besar gelap di kiri, paragraf pendek di bawahnya.
- Di bawah hero, pita lebar berwarna turquoise-biru sempat terlihat saat modal muncul.
- Urutan halaman yang tertangkap: header — hero — pita turquoise-biru (sebagian).
- Bagian di bawah pita tidak teramati (modal menutupi halaman).

## 3. Warna

- Halaman putih dengan logo turquoise-biru terang dan teks gelap.
- Hero berupa foto ruang kerja terang.
- Pita lebar turquoise-biru di bawah hero.
- Described, no hex published. Nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Judul hero besar berwarna gelap di kiri atas foto hero.
- Paragraf pendek di bawah judul hero.
- Described, no hex published; tidak ada nama font yang dicatat di observasi browser. Nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Header satu baris: logo di kiri.
- Hero dua kolom: teks di kiri, foto besar ruang kerja.
- Pita lebar turquoise-biru penuh lebar di bawah hero.
- Tata letak bagian di bawah pita tidak teramati.

## 6. Komponen

- Hero: "More than just a pretty space." — "A design-led coworking space based in Fort Mumbai for independent professionals and small teams. We" — "Become a member" — "Apply now".
- Konten atas yang tertangkap: "Join our community" — "2/10" — "Joining with a team?" — "Get a room" — "2/5" — "Meet your neighbours" — "We make it work for you!".
- Urutan pasti komponen di bawah hero tidak teramati (modal muncul saat scroll); komponen di atas dibangun dalam urutan sebagaimana tercatat di laporan observasi, tanpa mengarang urutan yang tidak terlihat.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot, sebelum modal muncul:

- Hero: "More than just a pretty space." / "A design-led coworking space based in Fort Mumbai for independent professionals and small teams. We" (terpotong di screenshot — kalimat tidak selesai tertangkap) / "Become a member" / "Apply now"
- Konten atas: "Join our community" / "2/10" / "Joining with a team?" / "Get a room" / "2/5" / "Meet your neighbours" / "We make it work for you!"

## 8. Animasi

- Tidak ada gerak yang terukur sebelum modal muncul; hover tidak dites (modal muncul saat scroll, sebelum hover sempat dites).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Scroll / waktu di halaman | Modal fullscreen "Your new Office is calling!" | Modal muncul menutupi halaman; tidak ada slide atau fade yang teramati dalam dua keadaan | BELUM | tidak tercatat | Modal TIDAK dibangun; teksnya hanya di §12 |

Terverifikasi: 0 animasi. BELUM: 1 animasi.

## 9. Halaman kedua

- Tidak ada halaman kedua yang dibuka — observasi dihentikan saat modal menutupi halaman, sebelum halaman kedua sempat dibuka. Tidak ada halaman kedua yang dibangun.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- PARTIAL — modal promo fullscreen, BUKAN cookie: modal "Your new Office is calling!" menutupi halaman setelah scroll; observasi dihentikan sesuai aturan. Situs ini BUKAN grup cookie. Modal TIDAK dibangun; teksnya hanya di §12.
- Hover tidak dites dan halaman kedua tidak dibuka — keduanya tertunda karena observasi berhenti di modal.
- Bagian halaman di bawah pita turquoise-biru tidak teramati — tidak dibangun.
- Paragraf hero terpotong di screenshot ("…small teams. We") — dibangun apa adanya sesuai teks yang tertangkap.
- Tidak ada kontradiksi internal yang tercatat untuk situs ini.
- Tidak ada stand-in untuk situs ini (0 Terverifikasi; satu-satunya baris §8A BELUM, durasi "tidak tercatat").
- Inspeksi terminal: modal TIDAK ditemukan di aset homepage (HTML, page JSON thunderbolt, master JSON, maupun JSON halaman private-office landing page) — kemungkinan disajikan dinamis; tidak ada nilai terukur untuk modal.

## 12. Yang TIDAK direplika / tidak teramati

- Modal promo fullscreen — teks yang terlihat di screenshot: "1 Private Office will be available soon" / "Your new Office is calling!" / "A gorgeous private office where your team can walk in and get straight to work, with the vibrant energy, flexibility and benefits of the best coworking community in the city." / "Let's have a coffee this week?" / "THIS IS OUR DREAM OFFICE!" — TIDAK dibangun; teksnya hanya dicatat di sini.
- Hover (semua elemen) — tidak dites.
- Halaman kedua — tidak dibuka.
- Bagian halaman di bawah pita turquoise-biru — tidak teramati (modal menutupi halaman).
