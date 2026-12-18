# Spesifikasi Replika — Atelier Nord Prime

- **URL:** https://ateliernordprime.example (tidak ada redirect)
- **JENIS SITUS:** Company profile / landing page (desain tool — homepage panjang + Inspiration Gallery sebagai halaman kedua; pricing ada sebagai seksi di homepage, bukan halaman terpisah)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, viewport 1919 × 998)
- **Catatan:** warna dideskripsikan dengan kata-kata saja, tanpa kode hex ("described, no hex published"); nama font tidak dicatat, hanya jenis huruf secara umum.

## 1. IDENTITAS

- **Nama situs:** Atelier Nord Prime
- **URL:** https://ateliernordprime.example
- **JENIS SITUS:** Company profile / landing page (desain tool — Background & Visual Studio for Designers)
- **Tanggal observasi:** Kamis 26 Nov 2026

## 2. PETA SITUS

- **Banyak halaman.** Halaman yang ditiru: homepage (https://ateliernordprime.example) + Inspiration Gallery (https://ateliernordprime.example dicapai lewat link header "Inspiration").
- **Penting:** URL https://ateliernordprime.example MENGEMBALIKAN 404 — judul "Page not found | Atelier Nord Prime", heading "404", teks "This page doesn't exist. It might have been moved, or the address is wrong.", tombol "Back to home". Jadi link "Pricing" di nav adalah anchor ke seksi pricing di homepage, BUKAN halaman terpisah.
- Halaman lain yang disebut di nav/footer tapi TIDAK dibuka saat observasi (hanya namanya yang tercatat, isinya BELUM TERAMATI): Lab, Studio, Flow, Documentation, Give Feedback, About, Contact, Privacy, Terms. "Sign in" tidak dipakai (hanya terlihat sebagai link di bawah sidebar kiri tampilan app).

## 3. PALET WARNA

Warna dideskripsikan dengan kata-kata saja, tanpa kode hex (described, no hex published):

- Latar utama: hitam sepanjang halaman.
- Teks utama: putih.
- Body copy: putih dan abu sedang.
- Tombol: pill putih dengan teks hitam.
- Artwork sendiri yang memberi warna — gradien magenta, violet, indigo, biru, hijau, merah-oranye dan pastel, efek glass dan grain.
- Headline utama dan wordmark: type display serif tipis putih elegan.

## 4. TIPOGRAFI

- Headline utama dan wordmark "Atelier Nord Prime": type display serif tipis, sangat besar, putih.
- Body text: huruf polos kecil gaya sans, putih dan abu sedang.
- Strip ticker/label: huruf kapital kecil.
- Berat font yang teramati: headline tipis (light), body regular. Jangan ditebak lebih jauh.

## 5. LAYOUT UMUM

- Homepage: showcase scroll berisi artwork background besar full-screen; headline utama berada di dekat BAWAH layar pertama (bukan di atas).
- Bar atas tipis: logo kiri, link di tengah/kanan, pill "Open studio" kanan.
- Seksi-seksi bertumpuk vertikal, masing-masing dengan heading + body + tombol/link.
- Seksi Pricing: tiga kartu berdampingan dengan toggle Monthly / Yearly di atasnya.
- Halaman Gallery: app shell, bukan halaman marketing — sidebar kiri + area konten utama dengan filter dan grid tile.
- Footer: hitam, teks kecil abu-putih, tiga kolom link.

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://ateliernordprime.example)

1. Header / bar atas (logo "Atelier Nord Prime", link "Inspiration", "Lab", "Pricing", pill "Open studio")
2. Hero / showcase artwork (headline di dekat bawah layar pertama + baris pendukung + tombol "Open studio — it's free" + catatan "No sign-up needed to try")
3. Strip ticker/label ("STUDIO", "LAB", "FLOW", "GRADIENT", "GLASS", "GRAIN", "HALFTONE", "DITHER", "ASCII", "PHOTOGRAPHIC")
4. "Inspiration, on tap." (+ grid tile galeri + link "Browse Inspiration →")
5. "One studio. Every background you'll ever need." (+ 3 bullet)
6. "Made to be tuned. Built to be shipped." (+ link "Open studio — it's free")
7. "LAB" / "Try it before you commit." (+ tombol "Open Lab" dan "Open studio")
8. "FLOW" / "Your backgrounds, organized." (+ link "Open studio — it's free")
9. "Pricing" (+ toggle Monthly / Yearly −20% + 3 kartu plan)
10. FAQ (6 pertanyaan, jawaban tertutup)
11. Call to action final ("Make something beautiful today.")
12. Footer

### Inspiration Gallery (https://ateliernordprime.example)

1. Sidebar kiri ("Studios — Studio / Lab / Flow", "Library — Inspiration / My work", "Documentation", "Give Feedback", "Collapse", "Sign in")
2. Heading "Inspiration Gallery" + subheading
3. Filter ("All / Gradient / Photographic / Halftone / Dither / ASCII / Glass / Grain")
4. Grid tile galeri (mengulang item homepage)
5. Tombol "Load more"

## 7. PER SECTION

### Homepage — Header / bar atas

- Logo: "Atelier Nord Prime" (hanya wordmark di bar).
- Link atas: "Inspiration", "Lab", "Pricing".
- Pill putih terisi: "Open studio".
- Catatan: bar atas homepage dan sidebar app tidak menampilkan navigasi yang identik — keduanya dicatat seperti terlihat.

### Homepage — Hero / showcase artwork

- Headline, dalam type serif tipis putih sangat besar di bawah layar pertama: "The quickest way to make anything look good."
- Baris pendukung: "Backgrounds, glass, grain, and gradients — tuned live, exported clean. Built for people who care how things look."
- Tombol: "Open studio — it's free".
- Catatan kecil: "No sign-up needed to try".
- Layout: halaman adalah showcase scroll berisi artwork background besar; headline utama di dekat bawah layar pertama.

### Homepage — Strip ticker/label

- "STUDIO", "LAB", "FLOW", "GRADIENT", "GLASS", "GRAIN", "HALFTONE", "DITHER", "ASCII", "PHOTOGRAPHIC".

### Homepage — "Inspiration, on tap."

- Body: "A wall of looks worth stealing. Open one, make it yours, and ship it in minutes."
- Sub-caption: "Every piece opens in the Studio, where you can tune it live."
- Link: "Browse Inspiration →".
- Tile galeri (judul, deskripsi satu baris, tag kecil; deskripsi terpotong dengan "…" di listing halaman sendiri, persis seperti ditampilkan — JANGAN dilengkapi):
  - "Ink Facet — A magenta beam blooming behind fluted glass, sliced into fine vertical bars against near black." (tag: Gradient, Beam, Glass; badge "PRO")
  - "Undergrowth — A figure blurred among dark leaves, soft and nearly out of focus." (tag: Grain)
  - "Pewter Fade — A wash of cool blue lit by a warm bloom, blurred into a dreamlike square." (tag: Grain)
  - "Violets — A cluster of violets blurred behind frosted glass, bleeding color through a soft chromatic edge a…" (tag: Glass, Grain, Aberration; badge "PRO")
  - "Bright Spark — A hot magenta burst under frosted glass, softened with grain." (tag: Glass, Grain)
  - "Soft Blend — A quiet indigo-to-blue blend with just a whisper of grain." (tag: Grain)
  - "Purple Haze — A soft violet glow behind frosted glass, finished with a fine film grain." (tag: Glass, Grain; badge "PRO")
  - "Spectrum Pane — Blue ribbed prism glass over a spectral butterfly gradient." (tag: Glass, Aberration; badge "PRO")
  - "Candy Dither — A soft pastel gradient broken into a hard dot grid. Yellow, lilac and mint fade into black through o…" (tag: Dither; kalimat berakhir di tengah kata di listing, seperti ditampilkan)

### Homepage — "One studio. Every background you'll ever need."

- Body: "Stop hunting for the right image. Build the exact background your design needs — then tune it until it feels right."
- Bullet:
  - "Live controls — Every slider, toggle and color updates instantly. No renders, no waiting."
  - "Real depth — Layer glass, grain, gradients and light like physical materials."
  - "Export anywhere — Copy CSS, download PNG, or grab a transparent asset for Figma."

### Homepage — "Made to be tuned. Built to be shipped."

- Body: "A fast, focused toolset for people who ship. No bloat, no blank canvas anxiety — just beautiful backgrounds, ready in seconds."
- Link: "Open studio — it's free".

### Homepage — "LAB" / "Try it before you commit."

- Body: "Every effect in the Lab is free to preview. Tune it, break it, and see what sticks."
- Tombol: "Open Lab" dan "Open studio".

### Homepage — "FLOW" / "Your backgrounds, organized."

- Body: "Save looks, build collections, and keep every background you've made in one place."
- Link: "Open studio — it's free".

### Homepage — "Pricing"

- Heading: "Pricing".
- "Simple pricing, no surprises." / "Start free. Upgrade when you need more."
- Toggle: "Monthly" (terpilih) / "Yearly −20%".
- "Free — $0 — For trying things out. — 12 free exports / month, Access to all free backgrounds, Standard export quality, No credit card required — Start free".
- "Pro — $12 / month — Billed monthly, or $9.60 / month billed yearly — For designers who ship daily. — Unlimited exports, Access to all PRO backgrounds, High-resolution exports up to 4K, Commercial license, Priority support — Go Pro".
- "Team — $29 / month — Billed monthly, or $23.20 / month billed yearly — For teams who share a style. — Everything in Pro, 5 seats included, Shared collections & libraries, Team billing & admin, Priority support — Go Team".
- Catatan di bawah toggle: "Prices in USD. Cancel anytime."

### Homepage — FAQ

- Judul pertanyaan saja; jawaban tertutup, tidak dibuka:
  - "What is Atelier Nord Prime?"
  - "Do I need an account to use Atelier Nord Prime?"
  - "What can I export?"
  - "Can I use Atelier Nord Prime backgrounds commercially?"
  - "What is the difference between Studio, Lab, and Flow?"
  - "How do I cancel my subscription?"

### Homepage — Call to action final

- "Make something beautiful today." / "Open studio — it's free" dan baris kecil "Free to try. No sign-up needed."

### Homepage — Footer

- Kolom "Product — Studio / Lab / Flow / Inspiration / Pricing", "Resources — Documentation / Give Feedback", "Company — About / Contact / Privacy / Terms".
- Bawah: "© 2026 Atelier Nord Prime. All rights reserved." dan "Made for designers, by designers."

### Gallery — Sidebar kiri

- "Studios — Studio / Lab / Flow" dan "Library — Inspiration / My work", plus "Documentation", "Give Feedback", "Collapse" dan "Sign in" di bawah.
- Di tampilan app yang terbuka, sidebar kiri menampilkan "Atelier Nord Prime" dalam wordmark serif tipis besar.

### Gallery — Konten utama

- Heading utama: "Inspiration Gallery" dengan subheading "A curated wall of favourite looks. Open a piece in the studio and make it your own."
- Filter: "All / Gradient / Photographic / Halftone / Dither / ASCII / Glass / Grain".
- Tile mengulang item galeri homepage dengan judul dan deskripsi yang sama, beberapa berakhir dengan "…" di listing (misalnya Violets: "A cluster of violets blurred behind frosted glass, bleeding color through a soft chromatic edge a…" dan Candy Dither: "A soft pastel gradient broken into a hard dot grid. Yellow, lilac and mint fade into black through o…").
- Tombol di bawah: "Load more".

### Halaman 404 (/pricing)

- Judul: "Page not found | Atelier Nord Prime".
- Heading: "404".
- Teks: "This page doesn't exist. It might have been moved, or the address is wrong."
- Tombol: "Back to home".

## 8. KOMPONEN & INTERAKSI

- Artwork hero cross-fade saat load (teramati).
- Scroll bergerak melalui artwork full-screen dengan nuansa fade/parallax lambat; seksi fade in saat scroll (teramati).
- Tile galeri dan toggle pricing ada; tidak ada animasi toggle yang terverifikasi (toggle tidak diklik).
- Link header "Inspiration" membuka halaman Gallery (teramati — gallery dibuka dari link ini).
- Link "Pricing" di nav adalah anchor ke seksi pricing di homepage, bukan halaman terpisah (terbukti dari 404 di /pricing).
- Semua efek klik tombol ("Open studio", "Open Lab", "Browse Inspiration →", "Load more", "Start free", "Go Pro", "Go Team", "Sign in", "Back to home") BELUM TERAMATI — tidak ada yang diklik.
- Filter galeri ("All / Gradient / Photographic / Halftone / Dither / ASCII / Glass / Grain") tampil; efek kliknya BELUM TERAMATI.
- FAQ: jawaban tertutup, tidak dibuka.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Artwork hero cross-fade | Load — hero | Terverifikasi | 500 ms ease-out (page-appear, terukur dari CSS) |
| 2 | Scroll melalui artwork full-screen dengan nuansa fade/parallax lambat | Scroll — homepage | Terverifikasi | tidak tercatat |
| 3 | Seksi fade in saat masuk viewport | Scroll — semua seksi homepage | Terverifikasi | tidak tercatat |
| 4 | Klik link "Inspiration" → halaman Gallery | Klik — header | Terverifikasi | tidak tercatat |
| 5 | Animasi toggle "Monthly" / "Yearly −20%" | Klik — seksi Pricing | BELUM TERAMATI | tidak tercatat |
| 6 | Klik tombol "Open studio" | Klik — header / hero / seksi | BELUM TERAMATI | tidak tercatat |
| 7 | Klik tombol "Open Lab" | Klik — seksi LAB | BELUM TERAMATI | tidak tercatat |
| 8 | Klik link "Browse Inspiration →" | Klik — seksi "Inspiration, on tap." | BELUM TERAMATI | tidak tercatat |
| 9 | Klik tile galeri → terbuka di Studio | Klik — grid tile galeri | BELUM TERAMATI | tidak tercatat |
| 10 | Klik filter galeri (All / Gradient / Photographic / Halftone / Dither / ASCII / Glass / Grain) | Klik — halaman Gallery | BELUM TERAMATI | tidak tercatat |
| 11 | Klik tombol "Load more" | Klik — halaman Gallery | BELUM TERAMATI | tidak tercatat |
| 12 | Klik tombol "Start free" / "Go Pro" / "Go Team" | Klik — seksi Pricing | BELUM TERAMATI | tidak tercatat |
| 13 | Klik link "Pricing" di nav → anchor ke seksi pricing | Klik — header | BELUM TERAMATI | tidak tercatat |
| 14 | Klik tombol "Back to home" (halaman 404) | Klik — halaman 404 | BELUM TERAMATI | tidak tercatat |
| 15 | Klik link "Sign in" | Klik — sidebar Gallery | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 4 Terverifikasi, 11 Belum teramati. Durasi terukur dari inspeksi terminal: baris 1 (500 ms ease-out); durasi lain masih "tidak tercatat".

## 9. ALUR

- Tidak ada form / keranjang / checkout di situs ini.
- Alur yang tercatat: klik "Inspiration" di header → halaman Gallery; klik "Pricing" di nav → anchor ke seksi pricing di homepage (bukan halaman terpisah); klik tile galeri → (menurut sub-caption) "Every piece opens in the Studio, where you can tune it live." — efek klik tile sendiri BELUM TERAMATI.
- Form: tidak ada di situs ini.

## 10. RESPONSIF

- Observasi hanya di desktop, viewport 1919 × 998.
- Tablet dan mobile: BELUM TERAMATI (not verified).

## 11. YANG TIDAK ADA

- Tidak ada banner/popup cookie di homepage maupun halaman Gallery selama kunjungan ini.
- Tidak ada halaman Pricing terpisah — /pricing mengembalikan 404.
- Tidak ada jawaban FAQ yang terbuka (hanya pertanyaan).
- Tidak ada form / keranjang / checkout.
- Tidak ada login yang dibutuhkan untuk melihat homepage atau Gallery.

## 12. YANG BELUM PASTI

- Deskripsi galeri "Violets" dan "Candy Dither" terpotong oleh situs sendiri ("…chromatic edge a…" dan "…fade into black through o…") — kalimat lengkapnya BELUM TERAMATI, jangan dilengkapi.
- Semua jawaban FAQ tertutup — isinya BELUM TERAMATI, jangan dijawab/dikarang.
- Efek klik semua tombol dan link ("Open studio", "Open Lab", "Browse Inspiration →", tile galeri, filter galeri, "Load more", "Start free", "Go Pro", "Go Team", "Sign in", "Back to home", anchor "Pricing") BELUM TERAMATI.
- Animasi toggle pricing BELUM TERAMATI (toggle tidak diklik).
- Isi Studio / Lab / Flow (app) BELUM TERAMATI — hanya namanya yang tercatat di nav/sidebar.
- Isi halaman-halaman lain yang disebut di nav/footer (Documentation, Give Feedback, About, Contact, Privacy, Terms) BELUM TERAMATI.
- Tablet dan mobile BELUM TERAMATI.
