# Spesifikasi — Meridian Studio 63 (Meridian Studio 63) (batch 215, #1075)

Situs: https://meridianstudio63.example — REDIRECT ke https://meridianstudio63.example Build mengikuti situs Meridian Studio 63 (preseden successor, seperti Drawesome b134). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage Meridian Studio 63: layout fixed full-viewport, latar hitam, wordmark putih raksasa "Meridian Studio 63" (H1); pill "Flow"/"Grid"/"Map" kanan-atas, "Reel"/"Wall"/"Trail"/"Drift" kanan-bawah ("Reel" terpilih), pill "Meridian Studio 63" kiri-atas, "Instagram" + kontrol dark-mode kiri-bawah ("Dark" terpilih, "Light" listing); loading screen "Meridian Studio 63" + "0%"; scroll MEMUTAR reel melengkung foto hitam-putih (tanpa footer, tanpa seksi baru).
- H2 "Explore this collection" listing-only — teks biasa, BUKAN H2.
- Teks di DALAM foto "BOYS WILL BE BOYS", "ROUGH PATCH", "SHE COULDA LEFT" — caption/label foto, BUKAN copy halaman.
- Semua 5 sub-halaman 404 custom yang sama: H1 "You found the page I forgot to capture".
- Tanpa email, alamat, telepon, footer.

## §2 Struktur halaman
- `index.html` — homepage Meridian Studio 63 lengkap (fixed full-viewport, reel foto).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 custom yang sama.
- `style.css`, `script.js` — gaya + loading overlay + rotasi reel saat scroll + toggle pill/mode.

## §3 Homepage
- Loading screen "Meridian Studio 63" + "0%" (terhapus saat reel muncul).
- H1 "Meridian Studio 63" (wordmark putih raksasa, tengah layar).
- H2 "Explore this collection" listing-only — teks biasa + catatan di §12.
- Pill "Meridian Studio 63" kiri-atas; pill "Flow" / "Grid" / "Map" kanan-atas; pill "Reel" / "Wall" / "Trail" / "Drift" kanan-bawah ("Reel" terpilih); "Instagram" + kontrol dark-mode kiri-bawah ("Dark" terpilih, "Light" listing).
- Reel melengkung foto hitam-putih (panel berlabel): Colosseum, street scene, hut on hill (gubuk di bukit), A-frame house.
- Caption foto (teks di dalam foto): "BOYS WILL BE BOYS", "ROUGH PATCH", "SHE COULDA LEFT".
- Foto tengah pixelated/blur (efek desain, §12).
- Layout fixed full-viewport — scroll MEMUTAR reel; tanpa footer, tanpa seksi baru.

## §4 Sub-halaman
- Semua 5 sub-halaman 404 custom yang sama: H1 "You found the page I forgot to capture"; "WELL, THIS IS AWKWARD"; "Go to home"; "404" raksasa samar di belakang. Overlay loading "100%" dulu baru konten 404 (§12).

## §5 Media dan animasi — ringkasan
- 0 video, 0 iframe di listing homepage.
- Loading screen "Meridian Studio 63" + "0%" lalu reel muncul (durasi tidak terukur).
- Scroll memutar reel melengkung (scroll-driven).

## §6 Warna dan tipografi (terukur dari terminal)
- Latar hitam #0a0a0a; teks putih; panel #1a1a1a.
- Font: GeistSans, GeistMono.
- `prefers-reduced-motion` ada di CSS. Breakpoint tidak dicatat terpisah di terminal.

## §7 Animasi — ringkasan
- Keyframes: cover-counter-in .6s .2s both; cover-digit-in 1.1s cubic-bezier(.16, 1, .3, 1) both; cover-digit-out .75s cubic-bezier(.7, 0, .84, 0) both; cover-failsafe 0s 8s forwards; flip-clock-fall/land var(--flip-clock-duration: .3s); huge-letter-in .9s cubic-bezier(.16, 1, .3, 1) both; shot-flow-drift 120s linear infinite.
- Easing: ease (30×), cubic-bezier(.16, 1, .3, 1) (6×).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Huge letter in (huge-letter-in .9s both) | 0,9 detik | cubic-bezier(.16, 1, .3, 1) | Terverifikasi |
| 2 | Cover digit in (cover-digit-in 1.1s both) | 1,1 detik | cubic-bezier(.16, 1, .3, 1) | Terverifikasi |
| 3 | Cover digit out (cover-digit-out .75s both) | 0,75 detik | cubic-bezier(.7, 0, .84, 0) | Terverifikasi |
| 4 | Cover counter in (cover-counter-in .6s .2s both) | 0,6 detik | tidak dinyatakan | Terverifikasi |
| 5 | Flip clock (var --flip-clock-duration) | 0,3 detik | tidak dinyatakan | Terverifikasi |
| 6 | Shot flow drift (shot-flow-drift 120s linear infinite) | 120 detik | linear | Terverifikasi |
| 7 | Cover failsafe (cover-failsafe 0s 8s forwards) | 8 detik | tidak dinyatakan | Terverifikasi |
| 8 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |
| 9 | Reel melengkung berputar saat scroll (scroll-driven) | scroll-driven | tidak dinyatakan | Terverifikasi |
| 10 | Loading screen "Meridian Studio 63" + "0%" (durasi tidak terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=9, B=1, X=0. Filled: 14/20.

## §9 Media
- Video: 0 di HTML mentah (listing browser 0). Iframe: 0. Gambar mentah: 1 `<img>`.
- Foto dibangun sebagai panel berlabel hitam-putih (tanpa `<img>`).

## §10 Responsif
- Layout fixed full-viewport; panel foto mengecil ≤800px. 16 file CSS di raw (Next.js, total 120.322 byte / 120.338 karakter).

## §11 Catatan teknis
- Terminal OK (Next.js): homepage 483.895 byte; CSS 16 file, 120.322 byte / 120.338 karakter. 0 literal "USD" di HTML mentah.
- H1 tidak ada di HTML mentah (JS-rendered). H2 mentah: "The beautiful dark of life." (1 H2) vs H2 browser "Explore this collection" listing-only — berbeda, §12.

## §12 Perbedaan dan yang menunggu Moy
- **REDIRECT:** meridianstudio63.example → meridianstudio63.example — build mengikuti situs Meridian Studio 63 (preseden successor Drawesome b134).
- **H2 mentah berbeda:** "The beautiful dark of life." (mentah) vs "Explore this collection" (listing browser, listing-only) — build mengikuti browser sebagai teks biasa.
- **Teks di dalam foto** ("BOYS WILL BE BOYS", "ROUGH PATCH", "SHE COULDA LEFT") — caption foto, BUKAN copy halaman.
- **Foto tengah pixelated/blur** — efek desain, direplikasi dengan filter CSS.
- **Overlay loading "100%"** dulu baru konten 404 — direplikasi (overlay menampilkan 100% lalu hilang saat load).
- Tanpa email, alamat, telepon, footer — tidak dibangun.
