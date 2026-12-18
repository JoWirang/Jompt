# Spesifikasi Replika 1:1 — Elena Vance Collective

- **URL:** https://elenavancecollective.example
- **JENIS SITUS:** Majalah / publikasi online arsitektur, desain dan budaya — Elena Vance Collective (artikel, city guides, travel guides, Atlas, edisi kurasi, keanggotaan Elena Vance Collective+)
- **Tanggal observasi:** 27 Nov 2026, 12:42–13:02 UTC (15:42–16:02 Asia/Riyadh), Env 1 (live browser, load 2×)
- **Sumber:** laporan inspeksi DPS batch 16 (laporan-inspeksi-batch-16-dps.md) — bagian No. 277
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama situs: Elena Vance Collective
- URL: https://elenavancecollective.example
- Jenis situs: Majalah online — artikel arsitektur/desain (Mag), panduan kota (City Guides), panduan perjalanan (Travel Guides), Atlas, edisi kurasi (Curated Editions), keanggotaan berbayar Elena Vance Collective+
- Tanggal observasi: 27 Nov 2026
- Judul tab: tidak tercatat di laporan
- Load pertama: hero berupa grid tiga kolom gambar artikel dengan bar atas putih translusen; gambar hero mula-mula tampil sebagai persegi panjang placeholder abu-abu polos, lalu ter-load. Load kedua (reload): gambar hero langsung terlihat, tanpa tahap placeholder abu-abu. Tidak ada loading screen berteks, tidak ada cookie banner dan tidak ada age gate. Pop-up newsletter muncul saat scroll ke bawah pada load pertama; tidak muncul lagi di atas saat reload. Ada tautan "Login/Join" di header, tetapi tidak ada login yang dicoba dan tidak ada login gate yang memblokir homepage.

## 2. PETA SITUS

- Homepage: https://elenavancecollective.example
- Halaman kedua yang dibuka: Guides — https://elenavancecollective.example
- Navigasi header (bar putih translusen di atas hero): ikon hamburger, ikon search, "Mag", "Guides", "Editions", wordmark "Elena Vance Collective" di tengah, "Plus", pill abu-abu "Submit", "Login/Join" dan "+".
- Tidak ada login gate (tautan "Login/Join" ada, tetapi homepage bisa diakses penuh tanpa login). Tidak ada cookie banner dan tidak ada age gate.

## 3. PALET WARNA

- Latar: putih
- Teks: hitam
- Logo: hitam dan putih, huruf kapital "Elena Vance Collective" dengan spasi lebar antar huruf
- Tombol "Submit" di header: pill abu-abu sedang
- Heading judul artikel: besar, gaya serif tipis
- Gambar artikel: foto berwarna penuh
- Warna dideskripsikan dengan kata-kata saja; tidak ada kode hex yang dipublikasikan (described, no hex published).

## 4. TIPOGRAFI

- Teks kecil: sans-serif polos
- Heading judul artikel: besar, serif tipis
- Logo "Elena Vance Collective": huruf kapital dengan spasi lebar
- Tidak ada nama font yang dipublikasikan; di build pakai keluarga generik (sans-serif untuk teks kecil, serif untuk judul artikel).

## 5. LAYOUT UMUM

- Header bar putih translusen melayang di atas hero
- Hero: grid tiga kolom gambar artikel besar
- Section-section berurutan vertikal: "The latest", "More stories" (daftar panjang), "Art on Blockchain" / "Curated Editions", "City Guides", "Join Elena Vance Collective+", "Travel Guides", "Atlas"
- Halaman berakhir di section Atlas — tidak ada blok footer terpisah yang teramati
- Halaman kedua (Guides): latar hitam, teks putih, kartu-kartu panduan

## 6. URUTAN SECTION PER HALAMAN

### Homepage
1. Header (bar putih translusen) — hamburger, search, "Mag", "Guides", "Editions", wordmark "Elena Vance Collective", "Plus", pill "Submit", "Login/Join", "+"
2. Hero grid — tiga gambar besar dengan bar ikon kiri ("1" dari "3", ikon play, ikon mute) dan tumpukan ikon kanan (save/bookmark, share, comment) yang muncul saat gambar artikel di-hover
3. Label section "Mag", "Guides", "Editions" di page text, lalu "The latest" (3 artikel)
4. "More stories" — daftar panjang judul artikel (20 judul tercatat)
5. "Art on Blockchain" / "Curated Editions"
6. "City Guides" — 7 tautan kota + "All Guides"
7. "Join Elena Vance Collective+"
8. "Travel Guides"
9. "Atlas" / "Elena Vance Collective Atlas" — halaman berakhir di sini; tidak ada footer terpisah

### Halaman kedua — Guides (https://elenavancecollective.example)
1. "Elena Vance Collective+" / "Travel Guides"
2. Tiga kartu panduan: "Madrid Guide", "Athens Guide", "New York Guide" (masing-masing dengan pill "Elena Vance Collective+")

## 7. PER SECTION

### 7.1 Header (bar putih translusen di atas hero)
- Ikon hamburger, ikon search, "Mag", "Guides", "Editions", wordmark "Elena Vance Collective" di tengah, "Plus", pill abu-abu "Submit", "Login/Join", "+".
- Tautan "Login/Join" ada tetapi tidak memblokir homepage — homepage bisa diakses penuh tanpa login.

### 7.2 Hero grid (tiga kolom gambar artikel)
- Bar ikon kiri kecil: "1" dari "3", ikon play, ikon mute.
- Tumpukan ikon vertikal kanan (save/bookmark, share, comment) muncul saat gambar artikel di-hover.
- Judul artikel di hero, verbatim:
  - "A Sanctuary in the Dunes: A Courtyard House in Saudi Arabia"
  - "A Retreat in Plain Sight: A Brick House That Hides in Its Landscape"
  - "In Tokyo, Art Stays Close to the Street"
  - "Inside a Barcelona Apartment Where Sculpture Sets the Tone"
  - "A Secluded Retreat Carved into Mallorca's Rocky Coast"
  - "A Garden of Quiet Contrasts in South Korea"
  - "In an Art Deco Cinema, Seating Is the Star"
- Gambar hero pada load pertama tampil sebagai persegi panjang placeholder abu-abu polos, lalu ter-load — perilaku load lambat, bukan animasi (lihat §8A baris 1).
- Kontrol carousel "Next" di-hover 2× — tidak ada perpindahan slide maupun perubahan hover yang terlihat di screenshot; kontrol bersifat inert di build.

### 7.3 "The latest"
- Label section "Mag", "Guides", "Editions" di page text, lalu heading "The latest".
- Artikel, verbatim:
  - "A House Built for Gathering: Inside a Modernist Villa in Italy"
  - "A Life Built Around Art: A Colourful Home in Antwerp"
  - "A New Way of Living: A Sculpted Concrete Home in the Australian Bush"

### 7.4 "More stories"
- Daftar panjang judul artikel, verbatim:
  - "In Palermo, a Palace That Still Breathes"
  - "A Modernist Icon, Reimagined for Quiet Living in the Algarve"
  - "A Home with No Address: Living in a Converted Water Tower"
  - "A House of Light and Air in Kyoto"
  - "A Forest Retreat That Blurs the Line Between Inside and Out"
  - "In a Renovated Farmhouse, the Past and Present Coexist"
  - "A Modernist Villa in the Hills of Los Angeles"
  - "A Home That Feels Like a Gallery in the Heart of Paris"
  - "A Minimalist Retreat in the Mountains of Japan"
  - "A Secluded House in the Woods of Sweden"
  - "A House Built for the Sea in the South of France"
  - "A Quiet Retreat in the Countryside of England"
  - "A Modernist Home in the Desert of Arizona"
  - "A House of Glass and Steel in the Hills of California"
  - "A Villa in the Hills of Tuscany That Feels Like a Dream"
  - "A Home in the Heart of the City That Feels Like a Retreat"
  - "A House in the Mountains of Switzerland That Feels Like a Sanctuary"
  - "A Modernist House in the Forest of Finland"
  - "A House in the Hills of Portugal That Feels Like a Haven"
  - "A Home in the Countryside of Ireland That Feels Like a Poem"

### 7.5 "Art on Blockchain" / "Curated Editions"
- Teks, verbatim: "Art on Blockchain" / "Curated Editions". Tidak ada teks tambahan yang tercatat di laporan untuk section ini.

### 7.6 "City Guides"
- Teks, verbatim:
  - "The best places to visit in the world's most inspiring cities."
  - "Explore the world's most inspiring cities through our carefully-curated guides."
- Tautan kota, verbatim: "Athens Guide", "Lisbon Guide", "London Guide", "Madrid Guide", "New York Guide", "Paris Guide", "Tokyo Guide", "All Guides".

### 7.7 "Join Elena Vance Collective+"
- Teks, verbatim:
  - "Join Elena Vance Collective+"
  - "Become a member of Elena Vance Collective+ and get access to exclusive content, city guides, and more."
  - "Join Elena Vance Collective+"

### 7.8 "Travel Guides"
- Teks, verbatim:
  - "Travel Guides"
  - "Explore the most inspiring places and projects through carefully-curated guides you'll love."

### 7.9 "Atlas" / "Elena Vance Collective Atlas" (akhir halaman — tidak ada footer)
- Teks, verbatim:
  - "Atlas"
  - "Elena Vance Collective Atlas"
  - "A curated guide to the world's most inspiring places, from architecture and design to art and culture."
  - "Explore Atlas"
- Tidak ada blok footer terpisah yang teramati di akhir halaman dalam tampilan yang diambil; halaman berakhir di section ini. Navigasi header, "Plus", "Submit" dan "Login/Join" tetap menjadi kontrol yang persisten. Footer TIDAK dikarang di build.

### 7.10 Halaman kedua — Guides (https://elenavancecollective.example)
- Latar hitam, teks putih.
- Teks, verbatim: "Elena Vance Collective+" / "Travel Guides" / "Explore the most inspiring places and projects through carefully-curated guides you'll love." / "Join Elena Vance Collective+".
- Tiga kartu panduan, verbatim:
  - "Madrid Guide" — "Bakeries, acid-toned shops, ateliers, and exhibition rooms. A design scene that prefers not to explain itself."
  - "Athens Guide" — "The city Kypseli teaches you to see, in apartments, salons, and cafés the Acropolis keeps from view."
  - "New York Guide" — "Galleries, flagships, and cafés downtown, read off cast-iron facades and the cornices no one looks up at."
- Setiap kartu membawa pill "Elena Vance Collective+".

## 8. KOMPONEN & INTERAKSI

- Header: bar putih translusen; hamburger, search, "Mag", "Guides", "Editions", wordmark tengah, "Plus", pill "Submit", "Login/Join", "+". Tidak ada perubahan hover yang teramati pada tautan header maupun kontrol "Next".
- Hero grid: tiga gambar besar; bar ikon kiri ("1" dari "3", play, mute); tumpukan ikon kanan (save/bookmark, share, comment) muncul saat gambar di-hover (reveal tanpa gerakan — bukan animasi, lihat §8A baris 3). Kontrol carousel "Next" di-hover 2× tanpa perpindahan slide — inert di build.
- Section-section: fade in saat memasuki viewport pada scroll.
- Pop-up newsletter: muncul sekali saat scroll ke bawah pada load pertama, di atas homepage yang blur dan redup — teksnya HANYA di §12, TIDAK direplika di build.
- Tidak ada carousel yang berpindah otomatis, tidak ada marquee, tidak ada counter yang teramati.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Gambar hero fade in dari placeholder abu-abu | Page load / hero grid | BELUM TERAMATI | tidak tercatat |
| 2 | Section-section fade in | Scroll ke dalam viewport / "The latest", "More stories", "City Guides", "Atlas" | Terverifikasi | tidak tercatat |
| 3 | Tumpukan ikon artikel (save, share, comment) muncul saat hover | Hover / gambar artikel hero | BELUM TERAMATI | tidak tercatat |
| 4 | Pop-up newsletter muncul di atas halaman yang blur | Scroll ke bawah / load pertama, tengah halaman | BELUM TERAMATI | tidak tercatat |
| 5 | Carousel hero berpindah (slide 1 dari 3) | Kontrol "Next" carousel, di-hover 2×; kontrol play | BELUM TERAMATI | tidak tercatat |
| 6 | Perubahan hover navigasi atau tombol | Hover / tautan header dan kontrol "Next" | BELUM TERAMATI | tidak tercatat |
| 7 | Marquee, counter atau gerakan looping | Di mana pun di homepage | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 1 gerakan. Belum teramati: 6 gerakan/elemen.

## 9. ALUR

- Load → hero grid (placeholder abu-abu lalu gambar ter-load) → "The latest" → "More stories" → "Art on Blockchain" / "Curated Editions" → "City Guides" → "Join Elena Vance Collective+" → "Travel Guides" → "Atlas" (halaman berakhir; tidak ada footer).
- Pop-up newsletter muncul sekali saat scroll ke bawah pada load pertama (ditutup dengan tombol "×" agar homepage bisa diperiksa; tidak ada email yang dimasukkan, form tidak dikirim) — tidak muncul lagi di atas saat reload.
- Reload: gambar hero langsung terlihat, tanpa tahap placeholder abu-abu.
- Halaman kedua: Guides (tautan "Guides" di navigasi) — latar hitam, tiga kartu panduan.
- Semua tombol di build inert kecuali fade-in section saat scroll; kontrol carousel "Next" dan play/mute inert (slide tidak berpindah).

## 10. RESPONSIF

- Hanya diamati pada satu ukuran desktop (viewport browser observasi); perilaku responsif di ukuran lain tidak terverifikasi — tulis "not verified" untuk ukuran lain.

## 11. YANG TIDAK ADA

- Tidak ada blok footer terpisah yang teramati (halaman berakhir di section Atlas).
- Tidak ada loading screen berteks.
- Tidak ada cookie banner dan tidak ada age gate.
- Tidak ada login gate (tautan "Login/Join" ada, tetapi homepage bisa diakses penuh tanpa login).
- Tidak ada perpindahan slide carousel yang teramati (hero "1 of 3" maupun kontrol "Next").
- Tidak ada marquee, counter, atau gerakan looping.
- Tidak ada perubahan hover yang teramati pada tautan header maupun kontrol "Next".

## 12. YANG BELUM PASTI

- Teks pop-up newsletter (hanya di §12, tidak di build): "Stay in the loop" / "Get the best of art, design and architecture, every week, in your inbox." / "Email" / "Subscribe" / "No spam, just the good stuff." / "I already receive the newsletter" / "No thanks". Pop-up ini adalah pop-up newsletter, bukan cookie banner. Tombol "×" dipakai sekali untuk menutupnya agar homepage bisa diperiksa; tidak ada email yang dimasukkan dan form tidak dikirim.
- Isi section "Art on Blockchain" / "Curated Editions" selain dua label tersebut tidak tercatat di laporan.
- Judul tab browser homepage tidak tercatat di laporan.
- Durasi semua animasi: "tidak tercatat" (tidak ada yang terukur).
