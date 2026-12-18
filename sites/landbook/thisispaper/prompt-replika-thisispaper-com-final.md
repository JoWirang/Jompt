# Final Replica Prompt 1:1 — Elena Vance Collective

- **URL:** https://elenavancecollective.example
- **SITE TYPE:** Online magazine — architecture, design and culture publication (Elena Vance Collective): articles, city guides, travel guides, Atlas, curated editions, Elena Vance Collective+ membership
- **Observation date:** 27 Nov 2026, 12:42–13:02 UTC (15:42–16:02 Asia/Riyadh), Env 1 (live browser, loaded twice)
- **Source:** DPS batch 16 inspection report (laporan-inspeksi-batch-16-dps.md) + replika-thisispaper-com-spesifikasi.md
- **Colours & fonts note:** colours and fonts are described in words only; no hex code or font name is published (described, no hex published).

# ROLE

You are a Senior UI/UX Designer and front-end developer expert in UI Design, UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web Design, Accessibility, and rebuilding websites to be exactly 1:1 identical to the original.

# GOAL

Rebuild the website Elena Vance Collective at https://elenavancecollective.example to be EXACTLY 1:1 identical to the original site — appearance, text, numbers, colours, layout, components, animations, and behaviour — without adding, changing, or "fixing" anything. Build ONLY from the specification below. Do not open the original site again to "add more" beyond the specification.

# GROUND RULES

1. COPY TEXT VERBATIM. Do not paraphrase, summarise, change capitalisation, or change punctuation. Text that is originally all capitals stays all capitals. Teks kapital ditulis LITERAL huruf besar di HTML — JANGAN pakai CSS text-transform.
2. DO NOT FIX ORIGINAL TYPOS/SPELLING OR CONTRADICTIONS. Copy article titles exactly as in the specification.
3. DO NOT CHANGE NUMBERS OR COUNTS. Copy numbers exactly as in the specification ("1" of "3", seven city guides plus "All Guides", three "Latest" articles, twenty "More stories" titles, three guide cards).
4. DO NOT ADD ANYTHING: no extra section, page, text, button, form, cookie banner, newsletter, badge, eyebrow label, marquee/ticker, arrow icon, or any decoration not in the specification. The site showed NO footer block at the end of the homepage — the page ends at the Atlas section — do NOT invent a footer. The site showed NO cookie banner — do not add one. The newsletter pop-up is NOT built; its text goes in §12 only.
5. DO NOT CHANGE THE INTERACTION MODEL. Sections fade in on scroll; the article hover icon stack (save/bookmark, share, comment) appears instantly on hover with no motion; the hero carousel controls ("Next", play/mute) are inert — no slide change was observed. The header links and "Next" control showed NO hover change — build them still.
6. DO NOT CHANGE THE PAGE ARCHITECTURE. Homepage plus a second Guides view in the same file. No login flow, no form submission, no purchase. The "Login/Join" link is present but the homepage is fully accessible without login — the site is NOT login-gated.
7. DO NOT MOVE ELEMENTS. Keep the section order exactly as in §6 of the specification.
8. DO NOT CHANGE FONT WEIGHT. If the original is plain, do not make it extra-bold.
9. DO NOT FREEZE TRANSIENT ANIMATIONS — and do not invent them either. The ONLY verified animation is the section fade-in on scroll. The hero images appearing from grey placeholders, the hover icon stack, the newsletter pop-up appearing, the carousel advance, hover changes and any marquee/counter/loop are BELUM TERAMATI — build them still, with no motion.
10. DO NOT REPLACE PHOTOS CARELESSLY. Every article image is a labelled placeholder panel, never an invented image.
11. DO NOT "BEAUTIFY" OR "IMPROVE" THE DESIGN. Your job is to imitate, not to redesign.
12. NEVER invent a hex colour code or a font name. Colours and fonts are word descriptions only; when not published, write "described, no hex published".
13. Animation durations ONLY when observed; otherwise write "tidak tercatat" — do not invent milliseconds. In this site NO duration was measured.
14. What is BELUM TERAMATI stays BELUM TERAMATI — do not fill it with guesses.
15. NO AUDIO IN THE BUILD. No audio element, no autoplay.

# SPECIFICATION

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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Nilai-nilai di bawah ini terukur dari inspeksi terminal (curl homepage + download CSS + bedah CSS/HTML) pada 27 November 2026. Hanya dipakai untuk mengisi kolom Durasi/Easing §8A bila terikat jelas ke baris tersebut; yang tidak terikat tetap "tidak tercatat". Nama font dan kode hex di section ini SAH sebagai data terukur — jangan pernah dipakai di build.

Sumber: https://elenavancecollective.example — dicek terminal 27 November 2026, homepage 228.203 byte, CSS 1 file, total 721.079 karakter.

- CSS: 1 file, Elena Vance Collective.webflow.shared.7699c78de.min.css (721.095 byte, HTTP 200).
- Font: Favorit, sans-serif (401×) — font utama; Canela (3×, judul serif); Material Design / Material Icons; Inconsolata; Elena Vance Collective Dots. Tidak ada file woff2 di homepage/CSS (font dimuat via Webflow/js).
- Warna token: --_apps---colors--background #fff, --foreground #333, --card-foreground #060606, --popover #f2f2f2, --primary #999, --secondary #fff0f4.
- Elemen utama / inline style: H1 &lt;h1 class="heading-8"&gt; — Favorit, 48px (desktop) / 44px, weight 300, line-height 48px/56px. Tidak ada inline style transition. Layer tautan artikel `.main-thumbnail-link-layer` (pembungkus gambar artikel hero, tempat tumpukan ikon save/share/comment muncul saat hover).
- Durasi & easing: transisi tersering `all .2s` (13×) dan `all .3s cubic-bezier(.77,0,.175,1)` (7×) — easing khas situs ini; `.main-thumbnail-link-layer` (dan varian .submission-list) `all .3s cubic-bezier(.77,0,.175,1)`. Satu-satunya @keyframes: `spin` (.8s linear infinite, spinner generik Webflow). Easing: linear 230×, ease-out 6×, ease 1×.
- Layout & mobile: breakpoint @media 479 / 767 / 991px (Webflow). Max-width tersering 720px (15×), lalu 640px/480px. Font-size tersering 14px (188×), 16px, 12px. Border-radius tersering 4px (171×), 100%, 20px.
- Yang BELUM TERAMATI: durasi fade-in hero dari placeholder abu-abu (§8A baris 1), fade-in section (baris 2), dan munculnya pop-up newsletter (baris 4) — tidak ada durasi CSS yang terikat jelas ke ketiganya. Baris 3 (tumpukan ikon hover) tetap BELUM TERAMATI di spesifikasi — transisi 300ms cubic-bezier(.77,0,.175,1) pada `.main-thumbnail-link-layer` dicatat di sini saja dan TIDAK diisi ke §8A, karena spesifikasi menyebut reveal itu tanpa gerakan (bukan animasi).
