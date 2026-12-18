# Prompt Replika 1:1 — Beacon Labs 70 (beaconlabs70.example)

Replika situs Beacon Labs 70 (gabungan No. 463, DPS-500 #263) secara 1:1 dari spesifikasi di bawah ini. Ikuti spesifikasi persis apa adanya: teks verbatim termasuk typo, warna dideskripsikan dengan kata-kata (jangan karang kode hex atau nama font), durasi animasi hanya yang terukur ("tidak tercatat" bila tidak terukur), jangan tambah elemen yang tidak ada di spesifikasi, jangan replika banner cookie/privasi atau pop-up (teksnya hanya ada di §12 spesifikasi). PERHATIAN: scroll-snap antar section 900ms (fullPage scrollingSpeed: 900); peta footer blank ungu + pin saja; tidak ada halaman kedua — anchor view № 1 adalah "halaman kedua". JANGAN isi durasi hover link 200ms di §8A: hover BELUM terverifikasi (tidak ada perubahan warna/ukuran terlihat).

# Spesifikasi Replika 1:1 — Beacon Labs 70 (beaconlabs70.example)

- Nomor gabungan: 463 (DPS-500 #263)
- Sumber: SiteInspire
- Jenis: Menu takeaway satu halaman berbahasa Jerman, Munich. Satu halaman panjang + anchor view.
- URL yang diminta: https://beaconlabs70.example
- Diobservasi live: screenshot desktop (batch 53 DPS SiteInspire). Homepage dimuat, di-scroll, hover 2×, satu anchor view dibuka (№ 1).
- Status: hidup, tidak butuh login.

## §1 Headline / Hero

- No headline text. Full-screen hero of four coloured photograph panels (green chickpeas, yellow cucumbers, blue tomatoes, red-pink pita bread) with a centred black-and-white logo: "Beacon Labs 70". No navigation bar is visible.

## §2 Teks Lain (Verbatim)

- "№ 1" / "Beacon Labs 70 IM ARABISCHEN BROT" / "5,00" / "ZUTATEN:" / "Minze, Tomaten, Gurken und Sesamsauce" / "№ 2" / "Beacon Labs 70 TELLER" / "9,00" / "Salat, Wildgurken, Hummus, Tabouleh und Sesamsauce" / "№ 3" / "HUMMUS TAHINE" / "4,50" / "Kichererbsenpüree mit Sesamsauce und arabischem Brot" / "№ 4" / "BABA GANOUSH" / "4,50" / "gegrillte und pürierte Aubergine mit Sesamsauce und arabischem Brot" / "ALKOHOLFREIE GETRÄNKE" / "№ 5" / "Afri Cola 0,2l" / "2,20" / "№ 6" / "Bluna Orange 0,2l" / "2,20" / "№ 7" / "Spezi 0,2l" / "2,20" / "№ 8" / "Vio Still 0,25l" / "2,50" / "№ 9" / "Vio Mit Kohlensäure 0,25l" / "2,50" / "ALKOHOLISCHE GETRÄNKE" / "№ 10" / "Augustiner Bier 0,33l" / "1,90".

## §3 Struktur

- Single long one-page menu. Hero; four numbered food sections (№ 1–4), each with ingredient icons, a large dish photograph and a mini logo; drinks list (№ 5–10) in two columns; purple contact/footer block with a map area.

## §4 Warna / Tipografi (Kata-Kata Saja)

- Bright yellow section backgrounds; black bold condensed uppercase lettering for dish names and prices (prices with small superscript decimals, e.g. "5,00"); small plain sans-style text for ingredients; purple footer; white text on the drinks panels; repeated small black "Beacon Labs 70" logo marks.
- Warna dideskripsikan dengan kata-kata di sini; nilai terukur dari stylesheet ada di section INSPEKSI TERMINAL pada prompt final (described, no hex published di teks deskriptif ini).

## §5 Tombol / Link

- No visible buttons. The four food sections and the drinks block are clickable and jump to their anchor sections; telephone link "089 54356957"; "✋ MADE BY FRM". Hover ×2 (№ 2, № 3): no colour change; the page snapped/scrolled to the next section (see §8A).

## §6 Footer

- Purple block: "ÖFFNUNGSZEITEN", "Mo–So", "09:00–21:00", "KONTAKT", "Augustenstraße 74", "80333 München", "089 54356957", "✋ MADE BY FRM". The map area is blank purple with only a location pin (see §7).

## §7 Loading / Defek

- The footer map did not load — blank purple area with a single pin and no map tiles. Scrolling snaps from section to section, so intermediate positions are hard to hold. Otherwise images loaded.

## §8A — Status Terverifikasi / BELUM (1/2)

| No. | Animasi | Trigger | Status | Durasi | Easing |
|---|---|---|---|---|---|
| 1 | scroll-snap / lompat ke section | scroll atau klik/hover item menu | Terverifikasi | 900ms | easeInOutCubic (easingcss3: ease) |
| 2 | hover item menu | hover item menu | BELUM | tidak tercatat | tidak tercatat |

## §9 Halaman Kedua — Anchor View № 1

- No separate second page exists — this is a single-page site. Clicking item № 1 moved to its anchor view: https://beaconlabs70.example , showing "№ 1", "Beacon Labs 70 IM ARABISCHEN BROT", "5,00", "ZUTATEN:", "Minze, Tomaten, Gurken und Sesamsauce" with the Beacon Labs 70 photograph and mint/tomato/cucumber icons. The only other link is the external "MADE BY FRM" credit.

## §10 Catatan

- German-language takeaway menu, Munich, 10 items, open Mon–Sun 09:00–21:00. No login required.

## §11 Link

- Homepage: https://beaconlabs70.example
- Anchor view: https://beaconlabs70.example

## §12 Cookie / Consent + Batasan yang Jujur

- No cookie or consent banner was seen on either load.
- BELUM TERAMATI: isi peta footer (blank ungu + pin saja, tidak ada map tile); posisi scroll menengah antar section (scroll-snap membuat posisi menengah sulit ditahan); detail tiap ikon bahan di luar yang disebut di §9 (mint/tomato/cucumber pada view № 1).
- Catatan page data (BUKAN teks terlihat di browser, hanya dicatat di sini, TIDAK dibangun): TIDAK ADA elemen h1 di homepage (0×); ada 18× h2. Peta footer di HTML adalah iframe SnazzyMaps embed 56384 (2×). Anchor fullPage: Home, Beacon Labs 70–im-Arabischen-Brot, Falafel-Teller, Hummus-Tahine, Baba-Ganoush, Getraenke, Kontakt.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- URL final: https://beaconlabs70.example HTTP 200, homepage 35.699 byte (Webflow, data-wf-site 5a8c44bc80b83a00011fc083; Last Published Tue Jan 02 2024 09:16:12 GMT).
- CSS: normalize.css 7.772 byte, components.css 39.196 byte (generik Webflow), simsimfalafel.css 12.774 byte (khusus situs); jquery.fullPage.css GAGAL HTTP 404 (halaman parkir), tetapi JS fullPage.js 2.8.1 dimuat dari cdnjs.
- Durasi terukur: scroll-snap fullPage (inline script homepage, konfigurasi `$('#fullpage').fullpage({...})`): scrollingSpeed: 900 (900 ms), fitToSectionDelay: 900 (900 ms), autoScrolling: true, css3: true; hover link transition: color .2s (200 ms) — `a` di simsimfalafel.css; CSS generik Webflow: background-color 100ms, color 100ms; transition: all 0.3s; animation: spin 0.8s infinite linear (spinner/loader Webflow).
- Easing: fullPage easing: 'easeInOutCubic', easingcss3: 'ease'; tidak ada cubic-bezier(...) di CSS mana pun.
- Keyframes: tidak ada di simsimfalafel.css; di components.css hanya @keyframes spin (generik Webflow).
- Nama font: 15 deklarasi @font-face di simsimfalafel.css — 'Beacon Labs 70' (file Henry-Bold/Regular/Regular-Italic .woff; 400/700), 'Nb akademie std webfont' (10 file .ttf; 300–900, normal/italic), 'Sportinggrotesque' (.otf; 400/700). Font-family terpakai: body 'Nb akademie std webfont', Trebuchet MS, sans-serif; h1 'Henry web'; dua aturan memakai 'Drukxcond super web'. Catatan: 'Henry web' dan 'Drukxcond super web' TIDAK punya @font-face di CSS (nama tidak didefinisikan; fallback browser).
- Token warna (:root simsimfalafel.css): --antique-white: #f8ebda, --black: #141313, --green: #009146, --red: #f03749, --blue: #0756a5, --orange: #eb6325, --pink: #6607a5 (ungu footer/peta), --yellow: #fee600, --white: white; tambahan #000, #fff, rgba(0, 0, 0, .1).
- Breakpoint: satu-satunya di CSS situs — @media screen and (max-width: 767px).
- Radius: .circle border-radius: 10000px (lingkaran penuh, 5vw × 5vw).
- Ukuran teks: body 1.3vw; h1 3vw; h2 6vw; h3 2vw; h4 1vw; h5 20px; h6 12px; .description 2vw (14px pada ≤767px); .price 3vw (30px pada ≤767px); .emoji-1/.emoji-2 4vw; .bold-text 1.3vw.
- Inline style: 2× style="border:none;" — keduanya pada iframe peta SnazzyMaps (embed 56384).
- H1: TIDAK ADA elemen h1 di homepage (0×); ada 18× h2.
- Container/grid: .section width 100%, height 100vh, display flex, overflow hidden, position relative; .grid width/height 100%, display flex, flex-wrap wrap; .wrapper width 100%, display flex; .wrapper-top width 50%.
- Cross-check "Augustenstraße" 2× di HTML mentah.
- Caveat: peta footer blank ungu + pin saja — di HTML peta adalah iframe SnazzyMaps https://beaconlabs70.example (2×); anchor fullPage: Home, Beacon Labs 70–im-Arabischen-Brot, Falafel-Teller, Hummus-Tahine, Baba-Ganoush, Getraenke, Kontakt; scroll-snap via fullPage.js 2.8.1 (autoScrolling: true, scrollingSpeed: 900, fitToSection: true).
- PERINGATAN — durasi hover link 200ms (color .2s) TIDAK dipakai di §8A: hover item menu BELUM terverifikasi (tidak ada perubahan warna/ukuran terlihat di screenshot), dan ganti warna bukan gerakan.
