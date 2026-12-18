# Spesifikasi — Beacon Labs 52 (batch 216, #1079)

Situs: https://beaconlabs52.example — portfolio José Rocha (Porto, Portugal). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: CSS GAGAL render — tanpa gaya, putih kosong di bawah hero selama ~50 scroll. HANYA bagian atas yang terlihat visual (nav, index, H1, foto hero). H1 "I steal boredom. José Rocha — Beacon Labs 52: award-winning creative manager, brand & web designer and educator in Porto, Portugal."; foto hero: patung klasik putih dengan kantong plastik oranye di kepala; index 8 item; menu 8 item + "Close"; "Porto, PT — 02:40:31" jam lokal LIVE (nilai tidak di-hardcode).
- Semua konten di bawah hero listing-only — dibangun sebagai teks biasa + panel catatan BESAR (structure-derived, seperti Sleep Well b169).
- Semua 5 sub-halaman (/pricing, /about, /blog, /contact, /careers) Apache 404: H1 "Not Found" + "The requested URL was not found on this server." (+ /contact tambahan baris ErrorDocument).
- 7 exhibit bernama, TANPA harga. Email hello@beaconlabs52.example SEEN; telepon "(+351) 910 332 440" listing-only. Video: 0. Iframe: 0.

## §2 Struktur halaman
- `index.html` — homepage: hero terlihat + seksi listing-only + panel catatan besar.
- `pricing.html`, `about.html`, `blog.html`, `careers.html` — halaman Apache 404 yang sama; `contact.html` — Apache 404 + baris ErrorDocument.
- `style.css`, `script.js` — gaya + jam live Porto (Europe/Lisbon) + toggle menu.

## §3 Homepage
- Header (fixed): "Skip to content"; logo "Beacon Labs 52®"; email hello@beaconlabs52.example SEEN; sosial "Instagram LinkedIn Awwwards Orpetron" SEEN; menu "01 About" / "02 Capabilities" / "03 Work" / "04 Studio" / "05 Awards" / "06 Record" / "07 The Book" / "08 Contact" + "Close"; jam "Porto, PT — --:--:--" (live, tidak di-hardcode).
- Hero: teks display "I STEAL BOREDOM BOREDOM*" (sebagian terlihat); H1 "I steal boredom. José Rocha — Beacon Labs 52: award-winning creative manager, brand & web designer and educator in Porto, Portugal."; foto hero → panel berlabel (patung klasik putih + kantong plastik oranye di kepala).
- Index SEEN (menempel tanpa gaya): "Case file — Beacon Labs 52® · Index" + "01 About The Suspect", "02 Capabilities Modus Operandi", "03 Work The Evidence", "04 Studio Surveillance", "05 Awards Priors", "06 Record The Alibi", "07 The Book The Confession", "08 Contact The Vault" — dibangun sebagai daftar index + catatan; "↓ Open the file" (teks biasa).
- Panel catatan BESAR: konten di bawah hero tidak pernah terlihat visual (listing-only).
- Seksi listing-only (teks biasa, BUKAN heading — H2/H3 di laporan adalah listing-only):
  - "About The Suspect" — "José Rocha — Beacon Labs 52: award-winning creative manager, brand & web designer and educator in Porto, Portugal."; "Location Porto, PT"; "Status Open for select projects"; "AWWWARDS JURY • ORPETRON JURY • SINCE 2018 •"; "*Legally speaking. I wrote a book about it — my record is clean. I replace monotony with lateral thinking."; "Facts on file"; "*Interviewed by no one. Confessed to everything."; ringkasan: penulis "O Assalto Criativo", hybrid desain+bisnis (MBA, Master UX/UI), mengarahkan brand, mengajar desain.
  - "Capabilities Modus Operandi" — "01 Brand Identity", "02 Web Design & UX/UI", "03 Creative Direction", "04 Marketing Strategy", "05 Creative Education"; "*Five methods. One motive."
  - "Work The Evidence" — 7 exhibit (nama lengkap): "Caralhus Wine Brand & Packaging 2021", "K8K Travel Brand Identity & Campaign 2024", "MCCM Cosmetics Brand System & Campaigns 2023", "Mille Voeux Packaging & Brand Manual 2023", "Mesocross Brand Book & Layout System 2021", "Houndstooth Brand Identity & Guidelines 2023", "Mesosystem Corporate Brand & Comms 2019–23"; tanpa harga; "*Seven exhibits. All admissible."
  - "Studio Photography Surveillance Fashion & portrait"; "*Shot, not stolen."
  - "Awards Priors" — tahun 2026/2025/2024/2023/2020/2019/2018/2016; "*Fifteen priors. No regrets."
  - "Experience & Education The Alibi"; "*Where he was, every year."; ringkasan: peran di Mesosystem, Facestore, Live In Holidays, Buildness, Finbek, Ambar Shop; mengajar di London School of Design & Marketing dan Professional School of Gaia; MBA dan Master in Design (UX/UI); tahun 2016–2026.
  - "The Book The Confession" — "O Assalto Criativo — the book by José Rocha"; "*Lateral thinking, creative confidence — and a perfectly clean criminal record."; "Get the book" (tanpa harga).
  - "Let’s plan the heist — contact José Rocha" — email hello@beaconlabs52.example SEEN; telepon "(+351) 910 332 440" listing-only; "Porto, Portugal"; "Replies faster than a getaway car."; "Steal my CV".
- Footer: "© 2026 Beacon Labs 52® — All boredom stolen."; "Designed & built by José Rocha · Safe Creative 2411160111761"; "AWWWARDS JURY • ORPETRON JURY • SINCE 2018 •"; "Back to top ↑".

## §4 Sub-halaman
- Semua 5 sub-halaman Apache 404 yang sama: H1 "Not Found", "The requested URL was not found on this server."; /contact tambahan: "Additionally, a 404 Not Found error was encountered while trying to use an ErrorDocument to handle the request."

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0. Gambar mentah: 64 `<img>` (galeri/foto — dibangun sebagai panel berlabel, bukan gambar).
- CSS homepage gagal render di browser (unstyled serif, link biru bergaris bawah, nav bertumpuk, scrollbar horizontal, putih kosong di bawah hero ~50 scroll).
- Jam Porto live di header (nilai tidak di-hardcode; interval tidak terukur).

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "Clash Display" (display), "Satoshi" (body), "Questa" (serif).
- Warna: bone #f2eee3, ink #0b0a06, ink-soft #2a2619, orange #ff5100 / #e64900 / #ec4008 / #c53a00.
- Easing vars: --ease-out cubic-bezier(0.22,1,0.36,1); --ease-expo cubic-bezier(0.16,1,0.3,1); --ease-io cubic-bezier(0.85,0,0.15,1).
- Breakpoint: max-width 599px / 767px / 899px / 1099px / 1299px. `prefers-reduced-motion` ADA.

## §7 Animasi — ringkasan
- Keyframes: spin 14s linear infinite; peelBar 0.5s var(--ease-expo) 0.12s both; scan 6s linear infinite; vaultOpen / vaultSeamOff 0s 4s forwards; forceShow 0s 3.5s forwards; barSafety / clipSafety / stampSafety 0s 4s forwards.
- Transisi tersering: 0.3s (color/background-color); opacity 0.9s var(--ease-out); transform 0.4s var(--ease-out).
- Easing tersering: ease-out (32×), ease (10×), linear (8×).
- position:fixed 11×, position:sticky 3× di CSS. Loader/spinner classes di CSS: tidak ada (badge-spin, cert-view__loading hanya di HTML).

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

## §9 Media
- Video: 0 di HTML mentah; 0 di listing. Iframe: 0. Gambar mentah: 64 `<img>` (dibangun sebagai panel berlabel).

## §10 Responsif
- Breakpoint max-width 599px / 767px / 899px / 1099px / 1299px di CSS. Nav disembunyikan ≤899px.

## §11 Catatan teknis
- Terminal OK: homepage 112.972 byte; CSS 1 file (assets/css/style.css?v=20260915g, 65.036 karakter). 0 literal "USD" di HTML mentah.
- H1 mentah SAMA dengan browser (dengan `&amp;`).
- H2 mentah SAMA dengan listing (About The Suspect, Capabilities Modus Operandi, Work The Evidence, Studio Photography Surveillance Fashion & portrait, Awards Priors, Experience & Education The Alibi, The Book The Confession, "Let’s plan the heist — contact José Rocha", + exhibit Caralhus, K8K Travel, MCCM Cosmetics, Mille Voeux, Mesocross, Houndstooth, Mesosystem).

## §12 Perbedaan dan yang menunggu Moy
- **Build penuh pengganti diperlukan** begitu observasi live bergaya berhasil — konten di bawah hero tidak pernah terlihat visual (structure-derived).
- **Jam Porto live** — nilai tidak di-hardcode; jam dibangun sebagai jam live (Europe/Lisbon).
- **H2/H3 listing-only** — dibangun sebagai teks biasa + panel catatan, BUKAN heading.
- **Telepon "(+351) 910 332 440" listing-only** — dibangun sebagai teks biasa.
- **Sub-halaman Apache 404** — dibangun sebagai halaman error Apache, bukan halaman situs.
- Tanpa harga — tidak dibangun.
