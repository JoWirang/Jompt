# Spesifikasi Replika 1:1 — Folio Essays One — https://folioessaysone.example

Gabungan No. 556 (DPS #356, batch 72 DPS, OnePageLove). Diobservasi live 28 Nov 2026 ~04:37–04:47 Makkah, browser cloud Env 1, desktop, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2× pada "Pricing" dan "General Inquiry", satu halaman kedua dibuka (eksternal, Layers). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie-consent modal yang terlihat.

## 1. Identitas

- Nama situs: Folio Essays One
- URL: https://folioessaysone.example
- Jenis: situs layanan desain untuk founder startup tahap awal (design partner), satu homepage panjang + halaman kedua eksternal.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Bilah atas: logo kecil berundak di kiri, pill nav di tengah/kanan berisi "Services", "Benefits", "Process", "Pricing".
- Halaman dua kolom: kolom kiri sticky berisi headline, sub-copy, tombol, dan testimoni; kolom kanan slideshow mockup aplikasi/Folio Essays One yang di-scroll, lalu Services, Benefits, Simple Process, perbandingan harga, Flexible Plans, tentang Mike, tautan email, footer.
- Urutan halaman: bilah atas — hero dua kolom (kiri sticky, kanan slideshow) — Services — Benefits — Simple Process — perbandingan harga — Flexible Plans — tentang Mike — tautan email — footer.

## 3. Warna

- Latar putih; headline hitam besar tebal.
- Teks isi abu-abu kebiruan redup.
- Tombol hijau gelap berbentuk pill.
- Wordmark klien kecil abu-abu (Apple, Trainline, Noisy); satu wordmark ungu di salah satu gambar slideshow.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Headline utama memakai huruf sans-serif besar tebal.
- Isi memakai huruf sans-serif polos kecil.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Dua kolom: kolom kiri sticky (tetap di tempat saat kolom kanan di-scroll), kolom kanan berisi slideshow mockup.
- Di bawah hero, seksi-seksi melebar penuh: Services, Benefits, Simple Process, perbandingan harga, Flexible Plans, tentang Mike.
- Footer di bawah.

## 6. Komponen

- Pill nav: "Services" / "Benefits" / "Process" / "Pricing".
- Tombol pill hijau gelap "General Inquiry".
- Slideshow mockup di kolom kanan (ada kontrol Previous/Next dan pagination di HTML mentah — lihat §11).
- Daftar Services (5 item), Benefits (4 item), Simple Process (3 langkah), perbandingan harga (2 kolom), Flexible Plans (3 plan).
- Testimoni dua orang.
- Tautan email dan footer.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Bilah atas: "Services" / "Benefits" / "Process" / "Pricing"
- H1: "Design Partner for Startup Founders"
- "Premium design support for early-stage startups to raise faster, build 0–1 sooner, and make a meaningful impact."
- "Currently unavailable for new projects."
- "General Inquiry"
- "Collaborators & clients"
- "Mike quickly understood what we were looking for and delivered amazing designs." — "Carl Holwell, Founder at Noisy"
- "Plenty of curiosity, laser-like focus on the customer, and bags of strategic thinking." — "Will Barker, UX Director at Trainline"
- "Services" — "Good design empowers users, drives adoption, and amplifies your mission."
- "Product Design" / "Web & Mobile Apps" / "Prototypes & Interaction" / "Product Websites" / "Design Systems"
- "Benefits" — "Global & totally async" — "We know you're busy, so we share updates via Slack and video. No meetings required." / "Rapid delivery" — "Most design requests are delivered within 48-72 hours, so you see value fast." / "A breeze to manage" — "Easily add and prioritise design requests with your own Trello board." / "Pause anytime" — "Flexibility to pause your billing cycle and save your remaining days for future use."
- "Simple Process" — "Subscribe" / "Request" / "Receive"
- "Higher quality results. Faster."
- "Full-time Hire" — "$100k+" / "Folio Essays One" — "From $2k"
- "Flexible Plans" — "Founder" / "Growth" / "Boost"
- "Hi I'm Mike." — "For over 10 years I've partnered with founders and teams to facilitate meaningful, strategic impact."
- Slide slideshow yang terlihat pada load pertama: grafik panel surya bertuliskan "SOLAR IRRADIANCE W/M2 400"
- Slide slideshow yang terlihat pada load kedua (reload): mockup ponsel bertuliskan "Mojave Supercharger", "Works with your vehicles", "10 Stalls", "Fast", "Cheap", "Green", "16 Main St, Mojave California, USA 93500", "10 min"
- "© 2026 Folio Essays One Design."

## 8. Animasi

- Load: area slideshow awalnya blank putih, lalu gambar muncul.
- Scroll: konten kolom kanan bergerak naik melewati kolom kiri yang sticky; mockup lain masuk pandangan.
- Hover "Pricing": latar pill abu pucat muncul di belakang kata itu (hover state, tanpa gerakan).
- Hover "General Inquiry" (2×): tidak ada perubahan terlihat.
- Reload: slide berbeda tampil (slide pertama vs slide kedua di atas) — beda konten antar load, bukan gerakan.
- Tidak ada durasi animasi yang terukur dari observasi browser — semua durasi "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| 1 | Load — gambar slideshow hero, kolom kanan | BELUM TERAMATI | tidak tercatat | Area awalnya blank putih, lalu gambar muncul; ini pemuatan gambar, bukan gerakan terverifikasi |
| 2 | Scroll — konten kolom kanan melewati kolom kiri sticky | BELUM TERAMATI | tidak tercatat | Gambar dan seksi bergerak naik melewati kolom kiri sticky; mockup lain masuk pandangan; scroll biasa |
| 3 | Hover — "Pricing" di pill nav | BELUM TERAMATI | tidak tercatat | Latar pill abu pucat muncul di belakang kata; hover state, tanpa gerakan |
| 4 | Hover — tombol "General Inquiry" | BELUM TERAMATI | tidak tercatat | Di-hover 2×; tidak ada perubahan terlihat |
| 5 | Reload — slideshow hero | BELUM TERAMATI | tidak tercatat | Slide berbeda tampil antar load (grafik panel surya vs mockup ponsel Mojave); beda konten antar load, bukan gerakan |

Terverifikasi: 0 animasi. Belum teramati: 5 animasi.

## 9. Halaman kedua

- "More Work" — EKSTERNAL: https://folioessaysone.example — profil "Mike Sizer" — "@Folio Essays One" — "A systems-thinking, code-speaking Senior Product Designer with 10 years of experience crafting high-quality products across enterprise and startups environments. Known for great taste, a sharp eye for... more" (terpotong seperti ditampilkan) / "Brisbane, QLD" / "Joined February 2025" / "Layers" / "Collections" / "Projects" / "Likes" / "Recent"; tile karya antara lain "AGR-VIS-4" dan "100% Field Visibility. 0% Guesswork." Beberapa tile masih blank/loading di screenshot.
- Halaman kedua ini EKSTERNAL (situs lain, Layers) — didokumentasikan saja, TIDAK dibangun di build.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Kolom kiri sticky dan kolom kanan slideshow — di build, kolom kiri memakai posisi sticky dan kolom kanan berisi kedua slide yang teramati (slide panel surya dan slide Mojave) ditampilkan berurutan saat di-scroll; tidak ada auto-advance, karena reload yang menampilkan slide berbeda adalah beda konten antar load, bukan gerakan terverifikasi.
- Hover "Pricing" dibangun sebagai :hover state (latar pill abu pucat muncul) — §8A tetap BELUM TERAMATI, karena itu hover state tanpa gerakan.
- Hover "General Inquiry" tidak mengubah apa pun di build, sesuai observasi.
- Harga: "Full-time Hire" "$100k+", "Folio Essays One" "From $2k"; plan "Founder" / "Growth" / "Boost" tanpa harga per plan yang dikutip — tidak ada harga per plan yang ditambahkan di build.
- State awal H1 di HTML mentah (inspeksi terminal): tiap kata H1 dibungkus span dengan opacity 0.001, blur 4px, dan geser Y 8px — petunjuk entrance berbasis JS Folio Essays One Motion, tanpa durasi yang melekat di HTML/CSS — tidak tercatat sebagai durasi, dan entrance itu tidak dianimasikan di build (H1 tampil statis).
- Angka duration di bundle JS (mis. duration:800) adalah konstanta library Motion generik, bukan durasi situs ini — tidak dipakai.
- Komponen slideshow terkonfirmasi di HTML mentah (kontrol Previous/Next dan pagination) — tidak ada atribut autoplay/interval/durasi di HTML/CSS; kontrol itu tidak dibangun sebagai tombol di build karena kliknya tidak terobservasi.
- Mockup slideshow di build memakai placeholder berlabel "[Foto] ..." / "[Gambar] ..." — bukan gambar asli.
- Tidak ada kontradiksi internal yang dicatat.

## 12. Yang TIDAK direplika / tidak teramati

- Kalimat kedua paragraf "Hi I'm Mike" — terpotong di tepi layar dan tidak dikutip — tidak dibangun (tidak dilengkapi).
- Halaman kedua eksternal Layers (layers.to/Folio Essays One) — didokumentasikan di §9 saja, tidak dibangun.
- Keadaan blank putih area slideshow saat load — keadaan loading itu tidak direplika.
- Slide slideshow lain selain dua slide yang dikutip di §7 — tidak teramati, tidak dibangun.
- Tidak ada cookie modal, pop-up, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
