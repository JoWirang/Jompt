# Prompt Final — Beacon Labs 52 (batch 216, #1079)

Replika website https://beaconlabs52.example (Beacon Labs 52 — José Rocha, creative manager & designer, Porto). Semua copy ditulis dari laporan inspeksi visual batch 216 bagian #1079; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage: hero terlihat (H1, foto hero, index) + seksi listing-only + panel catatan besar.
- `pricing.html`, `about.html`, `blog.html`, `careers.html` — halaman Apache 404 yang sama (H1 "Not Found"); `contact.html` — Apache 404 + baris ErrorDocument.

## Struktur homepage
- Header fixed: "Skip to content"; logo "Beacon Labs 52®"; email hello@beaconlabs52.example SEEN; sosial "Instagram LinkedIn Awwwards Orpetron" SEEN; menu "01 About" / "02 Capabilities" / "03 Work" / "04 Studio" / "05 Awards" / "06 Record" / "07 The Book" / "08 Contact" + "Close"; jam live "Porto, PT" (nilai tidak di-hardcode).
- Hero: teks display "I STEAL BOREDOM BOREDOM*" (sebagian terlihat); H1 "I steal boredom. José Rocha — Beacon Labs 52: award-winning creative manager, brand & web designer and educator in Porto, Portugal."; foto hero → panel berlabel (patung klasik putih + kantong plastik oranye di kepala).
- Index SEEN (daftar, menempel tanpa gaya): "Case file — Beacon Labs 52® · Index" + 01 About The Suspect / 02 Capabilities Modus Operandi / 03 Work The Evidence / 04 Studio Surveillance / 05 Awards Priors / 06 Record The Alibi / 07 The Book The Confession / 08 Contact The Vault; "↓ Open the file".
- Panel catatan BESAR: konten di bawah hero tidak pernah terlihat visual (listing-only, structure-derived).
- Seksi listing-only (teks biasa, BUKAN heading): "About The Suspect" ("*Legally speaking. I wrote a book about it — my record is clean. I replace monotony with lateral thinking."; "Facts on file"; "*Interviewed by no one. Confessed to everything."); "Capabilities Modus Operandi" ("01 Brand Identity" / "02 Web Design & UX/UI" / "03 Creative Direction" / "04 Marketing Strategy" / "05 Creative Education"; "*Five methods. One motive."); "Work The Evidence" (7 exhibit nama lengkap: "Caralhus Wine Brand & Packaging 2021" / "K8K Travel Brand Identity & Campaign 2024" / "MCCM Cosmetics Brand System & Campaigns 2023" / "Mille Voeux Packaging & Brand Manual 2023" / "Mesocross Brand Book & Layout System 2021" / "Houndstooth Brand Identity & Guidelines 2023" / "Mesosystem Corporate Brand & Comms 2019–23" — tanpa harga; "*Seven exhibits. All admissible."); "Studio Photography Surveillance Fashion & portrait" ("*Shot, not stolen."); "Awards Priors" (tahun 2026/2025/2024/2023/2020/2019/2018/2016; "*Fifteen priors. No regrets."); "Experience & Education The Alibi" ("*Where he was, every year."); "The Book The Confession" ("O Assalto Criativo — the book by José Rocha"; "*Lateral thinking, creative confidence — and a perfectly clean criminal record."; "Get the book"); "Let’s plan the heist — contact José Rocha" (email hello@beaconlabs52.example SEEN; telepon "(+351) 910 332 440" listing-only; "Porto, Portugal"; "Replies faster than a getaway car."; "Steal my CV").
- Footer: "© 2026 Beacon Labs 52® — All boredom stolen."; "Designed & built by José Rocha · Safe Creative 2411160111761"; "AWWWARDS JURY • ORPETRON JURY • SINCE 2018 •"; "Back to top ↑".

## Gaya
- Latar bone #f2eee3; teks #0b0a06; aksen oranye #ff5100.
- Font: "Clash Display" (display), "Satoshi" (body), "Questa" (serif).

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b216-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://beaconlabs52.example — dicek terminal 29 Nov 2026, homepage 112.972 byte, CSS 1 file (assets/css/style.css?v=20260915g, 65.036 karakter).
- Font: "Clash Display", "Satoshi", "Questa".
- Durasi & easing: scan 6s linear infinite; spin 14s linear infinite; peelBar 0.5s var(--ease-expo) 0.12s both; safety 0s delay 3.5s (forceShow) / 4s (barSafety, clipSafety, stampSafety, vaultOpen, vaultSeamOff); transisi tersering 0.3s; opacity 0.9s var(--ease-out); --ease-expo cubic-bezier(0.16,1,0.3,1); --ease-out cubic-bezier(0.22,1,0.36,1); --ease-io cubic-bezier(0.85,0,0.15,1).
- Layout & mobile: position:fixed 11×, position:sticky 3× di CSS; breakpoint max-width 599px / 767px / 899px / 1099px / 1299px; `prefers-reduced-motion` ADA.
- Yang BELUM TERAMATI: interval jam Porto live; durasi konten di bawah hero (tidak terlihat visual).
- Raw: 0 tag `<video>`; 0 `<iframe>`; 64 `<img>`; 0 literal "USD". H1 mentah sama dengan browser (dengan `&amp;`); H2 mentah sama dengan listing.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | scan 6s linear infinite | 6 detik | linear | Terverifikasi |
| 2 | spin 14s linear infinite | 14 detik | linear | Terverifikasi |
| 3 | peelBar 0.5s var(--ease-expo) 0.12s both | 0,5 detik | cubic-bezier(0.16,1,0.3,1) | Terverifikasi |
| 4 | Safety 0s delay 3.5/4s (forceShow / barSafety / clipSafety / stampSafety / vaultOpen) | 0 detik (delay 3,5/4 detik) | tidak dinyatakan | Terverifikasi |
| 5 | Transisi tersering 0.3s | 0,3 detik | tidak dinyatakan | Terverifikasi |
| 6 | Opacity 0.9s var(--ease-out) | 0,9 detik | cubic-bezier(0.22,1,0.36,1) | Terverifikasi |
| 7 | Fixed/sticky (11 fixed, 3 sticky di CSS) | position:fixed (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 8 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |
| 9 | Jam Porto live (interval tidak terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | Konten di bawah hero tidak terlihat visual (statis) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=8, B=2, X=0. Filled: 14/20.
