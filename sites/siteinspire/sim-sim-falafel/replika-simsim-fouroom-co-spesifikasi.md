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
