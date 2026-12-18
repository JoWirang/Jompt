# SPESIFIKASI REPLIKA — Beacon Labs Plus (#806, Batch 162)

- **Situs asli:** https://beaconlabsplus.example (redirect ke https://beaconlabsplus.example)
- **Sumber:** Lapa
- **Tanggal observasi:** 28 Nov 2026
- **Metode:** observasi visual live (browser) + inspeksi terminal (curl homepage + CSS, 28 Nov 2026)

## §1 RINGKASAN

Beacon Labs Plus adalah galeri seni online (Dubai, UAE) untuk kolektor — seni kontemporer dan objek buatan tangan, dengan katalog karya ber-harga AED. Seluruh situs memakai splash masuk "CLICK TO ENTER" dengan loading persen. **Semua sub-path (/pricing, /about, /blog, /contact, /careers) redirect ke homepage yang sama** — tidak ada halaman terpisah yang teramati. Konten di bawah splash TIDAK PERNAH terlihat visual selama observasi (splash menutupi viewport dan tidak bisa di-scroll); semua copy di bawah splash berasal dari page structure di balik splash (structure-derived, bukan terverifikasi visual) dan dianotasi demikian di build.

## §2 H1 PER HALAMAN

| Halaman | H1 |
|---|---|
| index | "VISUAL ARTS & DESIGN" (1) |
| pricing | "VISUAL ARTS & DESIGN" (1 — redirect ke homepage) |
| about | "VISUAL ARTS & DESIGN" (1 — redirect ke homepage) |
| blog | "VISUAL ARTS & DESIGN" (1 — redirect ke homepage) |
| contact | "VISUAL ARTS & DESIGN" (1 — redirect ke homepage) |
| careers | "VISUAL ARTS & DESIGN" (1 — redirect ke homepage) |

Total H1: 1/1/1/1/1/1.

## §3 STRUKTUR HALAMAN (HOMEPAGE)

1. **Splash (entry, layar pertama):** latar putih dengan shading abu-abu-beige samar seperti awan. Atas: "the Beacon Labs Plus". Headline: "Out of Love for Art". Tombol cokelat: "CLICK TO ENTER". Bawah: loading % (teramati naik 0% → 80% → 92% → 100%).
2. **Header (structure):** "MENU", "CATALOGUE", "CART (0)", "CONTACT", "AED", "AED د.إ", tombol sound.
3. **Hero (structure):** label "VISUAL ARTS & DESIGN", "ONLINE GALLERY", "SHOP NOW", "the gallery", "Enter", "and", "your Space,", "Balance", "INSTAGRAM", "WHATSAPP", "©2026 ALL RIGHTS RESERVED", "Beacon Labs Plus", "“17 — “26".
4. **Intro (structure, diringkas):** Beacon Labs Plus adalah galeri untuk kolektor yang tenang — seni kontemporer dan objek buatan tangan; keabadian sebagai kemewahan.
5. **Founder (structure):** Yulia Kim — "FOUNDER".
6. **Catalogue:** heading "CATALOGUE/CATALOGUE/" (ditampilkan dua kali). Karya (H3 + harga):
   - "No. 247" — AED 52500
   - "Magnolia" — AED 16900
   - "Allegory of Patience (Note d'archive)" — AED 16000
   - "Fusion of Energy" — PRICE BY ENQUIRY
   - "Infinite tenderness" — AED 21500
7. **Contact section (structure):** "FIND NEW CREATIONS FOR YOUR", "SPACE", "IF YOU HAVE ANY QUESTIONS SEND US A MESSAGE", "Avg. response 12 hours". Form: nama, email, telepon, peran pembeli/desainer/artis, apa yang dicari, "SUBMIT", persetujuan syarat, "Terms of Use", "Privacy Policy".
8. **Kontak:** +971 (50) 516 71 17, hello@beaconlabsplus.example.
9. **Blok (structure):** "Beacon Labs Plus", "Art and interiors", "Dubai, UAE", "beaconlabsplus.example", angka "59", "00", "01", "02", "Dubai" (tujuan angka tidak terverifikasi — dicatat di build).
10. **FAQ:** heading "FREQUENTLY", "ASKED", "QUESTIONS", selector "Buyers questions" / "Artists questions". 6 pertanyaan (jawaban diringkas):
    - "01. WHAT IS THE PAYMENT PROCESS?" — pesanan diproses 2–5 hari kerja setelah penempatan dan pembayaran.
    - "02. GUARANTEED REFUNDS, NO MATTER WHAT?" — pengembalian penuh dalam 14 hari kalender sejak pengiriman.
    - "03. WHAT ARE MY PAYMENT OPTIONS?" — Visa / MasterCard.
    - "04. HOW DOES DELIVERY WORK? HOW LONG?" — sebagian besar karya berada di luar UAE saat pemesanan sehingga pengiriman internasional dapat memakan waktu.
    - "05. CAN I SWAP THE ARTWORK?" — karya dapat ditukar jika tidak cocok.
    - "06. WHAT IS THE ARTWORK RETURN POLICY?" — penukaran untuk karya yang tidak terpakai dan masih seperti saat diterima.
    Penutup FAQ: undangan email, "CONTACT US". H3 struktur lain: "Your submission has been sent!" (pesan sukses form).
11. **Footer (structure):** "E-MAIL" hello@beaconlabsplus.example, "PHONE" +971 (50) 516 71 17, "SOCIAL" Instagram, Whatsapp, "Newsletter" + "SEND", "@beaconlabsplus Beacon Labs Plus ONLINE ART GALLERY", "PRIVACY POLICY", "TERMS OF USE".

## §4 SUB-PAGES

/pricing, /about, /blog, /contact, /careers — semuanya redirect ke homepage yang sama (judul "Beacon Labs Plus", H1 "VISUAL ARTS & DESIGN", splash "CLICK TO ENTER" yang sama). Tidak ada konten terpisah. Setiap file sub-page mereplikasi homepage dengan panel catatan redirect.

## §5 YANG TIDAK TERAMATI / TIDAK DIBANGUN

- Tidak ada cookie banner.
- Tidak ada video / iframe (0 di HTML mentah).
- Tidak ada testimonial.
- Konten di bawah splash tidak pernah terlihat visual — semua copy dari page structure, dianotasi structure-derived.
- Harga hanya yang tercatat di §3 (AED). Tidak ada harga lain.

## §6 WARNA, FONT, LAYOUT (TERUKUR — INSPEKSI TERMINAL)

- Font: Adieu; Canela Light; Canela Regular; Love. H1/H2/H3 = Love regular. H1: 15rem desktop / 4.5rem mobile, line-height 80% / 88.9%, letter-spacing -.064em, uppercase.
- Easing default: --default-ease = cubic-bezier(.31,.13,.11,1).
- Breakpoint: max-width 1023px / min-width 1024px.
- Warna: #fff, #f0eeed, #f0ede6, #d3d3d3.
- Radius: 50%, .375rem.
- Preloader: sticky, 100vh / 100lvh, z-index var(--z-preloader).
- Homepage: 166,628 byte (Nuxt); 13 file CSS, 58,233 karakter + 43 blok inline style (75,469 karakter).
- 0 `<video>`, 0 iframe, 0 "cookie" di HTML mentah. "loader" 23× = kelas preloader (.preloader, .preloader-wrapper).
- H1 mentah = H1 browser ("Visual Arts & Design").

## §7 GAMBAR / MEDIA

Semua gambar dibangun sebagai panel berlabel (bukan `<img>`). Gambar homepage tidak pernah terlihat visual (di balik splash); panel memakai nama karya dari structure. Final sampled state observasi: 6 decoded, 0 unavailable (sempat transient pending/unavailable).

## §8 ANIMASI / GERAKAN

Lihat §8A. Ticker marquee terukur di CSS (12s / 20s / 80–110s). Animasi bar .4s, blink 2s, pulsation 2.4s terukur di CSS. Splash loading % teramati naik 0/80/92/100 (durasi tidak tercatat).

### §8A

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Splash loading % | loading % terlihat naik 0/80/92/100; durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Ticker marquee | ticker 12s linear infinite; ticker 20s linear infinite; ticker var(--ticker-duration) linear infinite (80s/90s/100s/110s inline) | linear | terverifikasi |
| 3 | Animasi bar | animation bar .4s ease infinite alternate ada di CSS | ease | terverifikasi |
| 4 | Animasi blink | animation blink 2s var(--default-ease) infinite ada di CSS | cubic-bezier(.31,.13,.11,1) | terverifikasi |
| 5 | Animasi pulsation | animation pulsation 2.4s var(--default-ease) infinite ada di CSS | cubic-bezier(.31,.13,.11,1) | terverifikasi |
| 6 | Transitions | transition transform .6s / opacity .4s var(--default-ease) ada di CSS | cubic-bezier(.31,.13,.11,1) | terverifikasi |
| 7 | Preloader | preloader sticky 100vh/100lvh (terverifikasi di CSS); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 8 | Gambar homepage | final sampled state 6 decoded, 0 unavailable (terverifikasi observasi); sempat transient pending/unavailable | tidak tercatat | terverifikasi |
| 9 | Hover fill | transition fill .4s var(--default-ease) ada di CSS | cubic-bezier(.31,.13,.11,1) | terverifikasi |
| 10 | Splash menutupi viewport saat scroll | splash fixed/sticky, konten tidak pernah terlihat (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |

§8A: 10 baris — 8V / 2B / 0X. Filled: 14/20.

## §9 NAVIGASI

Header: MENU, CATALOGUE, CART (0), CONTACT, AED, AED د.إ, tombol sound. Footer: E-MAIL, PHONE, SOCIAL (Instagram, Whatsapp), Newsletter + SEND, PRIVACY POLICY, TERMS OF USE.

## §10 FORM

Form kontak: nama, email, telepon, peran (pembeli/desainer/artis), apa yang dicari, SUBMIT, persetujuan syarat, Terms of Use, Privacy Policy. Form newsletter: email + SEND.

## §11 COOKIE

Tidak ada cookie banner. 0 "cookie" di HTML mentah.

## §12 CATATAN & KONFLIK

- **Structure-derived:** semua copy di bawah splash berasal dari page structure di balik splash, bukan dari pengamatan visual. Build menganotasi ini dengan panel catatan di tiap halaman.
- **Redirect:** beaconlabsplus.example redirect ke beaconlabsplus.example; semua sub-path redirect ke homepage yang sama. Sub-page mereplikasi homepage + panel catatan redirect.
- **Mata uang:** harga ditulis apa adanya dalam AED (bukan USD). Tidak ada token USD di situs ini.
- **Angka "59", "00", "01", "02", "Dubai":** tujuan angka-angka ini tidak terverifikasi — dibangun apa adanya dengan panel catatan.
- **FAQ:** jawaban diringkas dari laporan (bukan kutipan verbatim).
- **Inspeksi terminal:** homepage + 13 file CSS berhasil diunduh (28 Nov 2026), tidak ada yang diblokir. --ticker-duration tidak didefinisikan di file CSS (nilai 80s/90s/100s/110s ditemukan inline di HTML).
- **H1 counts:** 1/1/1/1/1/1. **§8A:** 8V/2B/0X, filled 14/20.
