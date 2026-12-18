# Prompt Final — Harbor Craft 28 (batch 205, #1021)

Replika website https://harborcraft28.example (Harbor Craft 28) — aplikasi iOS untuk mengoleksi game fisik. Build mengikuti **Versi A** homepage (versi yang di-scroll penuh sampai footer). Semua copy ditulis dari laporan inspeksi visual batch 205 bagian #1021; tidak ada copy yang dikarang.

## Halaman
- `index.html` — homepage Versi A.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama: H1 "Nothing on this shelf.", tombol "Back to Harbor Craft 28", footer Versi A.

## Struktur homepage (Versi A)
- Header: logo "Harbor Craft 28", link "Guides &amp; support", tombol "Download on the App Store".
- Hero: H1 "Your game collection, beautifully organised." Sub: "Scan, import and collect your physical games in one place. Build a 3D shelf of every edition you own." Tombol "Download on the App Store" dan "Browse the Catalogue". Teks "DRAG A BOX TO ROTATE". Panel iframe berlabel untuk rak 3D interaktif (kosong saat capture — hanya grid gelap).
- H2 "A catalogue you can count on." Statistik "0" di empat slot: games in the Catalogue, supported platforms, regions and languages, community collectors. Panel catatan menjelaskan angka 0.
- H2 "Your games, organised your way." H3: "Scan your box", "Not just physical games", "Your collection, always with you", "Know what your collection's worth".
- H2 "Browse every game in the Catalogue."
- H2 "Every platform. One home." — tile platform kosong; nama platform tidak tercatat sehingga tidak dicantumkan.
- H2 "Built for collectors, by collectors." H3: "Made by someone who collects too", "No accounts. No ads. No subscriptions.", "Offline by design", "Designed for your shelves".
- H2 "Harbor Craft 28 Club" + tombol "Browse the Club".
- H2 "Your games, your stats." H3: "At a glance", "Collection value", "Most valuable game", "Latest additions".
- H2 "Harbor Craft 28 Pro". Tier hanya nama: Monthly, Yearly, Lifetime — tanpa angka harga. Tombol "Download Harbor Craft 28 Pro".
- H2 "Your games, your rules."
- H2 "Still deciding? Here's what collectors ask us." — 8 pertanyaan FAQ, jawaban ditandai "Answer not recorded".
- H2 penutup "Your collection deserves a beautiful home." + tombol "Download on the App Store".
- Footer: H3 "Made with care in Scotland", "© 2026 Harbor Craft 28 Ltd. All rights reserved.", kolom Product / Learn / Legal, tombol "Download Harbor Craft 28".

## Gaya
- Latar #08090d / #111319; teks #f4f6fb; teks redup #9ca6b9 / #c3cad9; aksen pink #f26ba6; hijau #61c995.
- Font: "Instrument Serif" + "Turbeau" + system-ui fallback. H1 clamp(52px, 17vw, 77px).
- Animasi terukur dari terminal: rainbow-rim-rotate 12s linear infinite, rainbow-flare-travel 7.2s linear infinite, rainbow-glow-travel 8.8s linear infinite, rainbow-glow-breathe 6.4s ease-in-out infinite, club-breathe 7s ease-in-out infinite, feature-card-spawn 560ms cubic-bezier(0.18, 0.82, 0.24, 1), platform-icon-arrive 680ms cubic-bezier(0.16, 1, 0.3, 1), store-badge-shine-wipe 820ms cubic-bezier(0.18, 0.72, 0.25, 1), transisi default ease 180–200ms, FAQ max-height 340ms cubic-bezier(0.2, 0.8, 0.2, 1).
- Breakpoint max-width 1100px / 900px / 640px.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b205-base` tepat 1× di style.css.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | App Store button rainbow outline | 12 detik (rainbow-rim-rotate); 7,2 detik (rainbow-flare-travel); 8,8 detik (rainbow-glow-travel) | linear infinite | Terverifikasi |
| 2 | Store badge shine wipe | 820 ms | cubic-bezier(0.18, 0.72, 0.25, 1) | Terverifikasi |
| 3 | Feature card spawn | 560 ms | cubic-bezier(0.18, 0.82, 0.24, 1) | Terverifikasi |
| 4 | Platform icon arrive | 680 ms | cubic-bezier(0.16, 1, 0.3, 1) | Terverifikasi |
| 5 | Club breathe | 7 detik | ease-in-out infinite | Terverifikasi |
| 6 | Rainbow glow breathe | 6,4 detik | ease-in-out infinite | Terverifikasi |
| 7 | FAQ expand (max-height) | 340 ms | cubic-bezier(0.2, 0.8, 0.2, 1) | Terverifikasi |
| 8 | Transisi default (tombol/link) | 180–200 ms | ease | Terverifikasi |
| 9 | Catalogue tile drift | tidak tercatat (keyframe catalogue-tile-drift ada di CSS, tetapi tidak ada deklarasi animation yang menggunakannya) | tidak tercatat | Terverifikasi |
| 10 | Hero 3D shelf (iframe) | tidak tercatat (durasi tidak diukur; iframe tidak dimainkan) | tidak tercatat | BELUM TERAMATI |

§8A counts: V=9, B=1, X=0. Filled: 16/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Homepage: HTTP 200, 200.923 byte. CSS: 0 file eksternal; 1 blok `<style>` inline 75.315 karakter.
- Font: "Instrument Serif" (Google Fonts) + "Turbeau" (custom) + system-ui fallback.
- Keyframes (9): catalogue-tile-drift, club-breathe, feature-card-spawn, platform-icon-arrive, rainbow-flare-travel, rainbow-glow-breathe, rainbow-glow-travel, rainbow-rim-rotate, store-badge-shine-wipe.
- Nilai terukur: rainbow-rim-rotate 12s linear infinite; rainbow-flare-travel 7.2s linear infinite; rainbow-glow-travel 8.8s linear infinite; rainbow-glow-breathe 6.4s ease-in-out infinite; club-breathe 7s ease-in-out infinite; feature-card-spawn 560ms cubic-bezier(0.18, 0.82, 0.24, 1); platform-icon-arrive 680ms cubic-bezier(0.16, 1, 0.3, 1); store-badge-shine-wipe 820ms cubic-bezier(0.18, 0.72, 0.25, 1); transisi tersering ease 180–200ms; FAQ max-height 340ms cubic-bezier(0.2, 0.8, 0.2, 1).
- catalogue-tile-drift: keyframe ada, tetapi TIDAK ada deklarasi animation yang menggunakannya di CSS (kemungkinan JS/iframe) — durasi "tidak tercatat".
- H1: font-size clamp(52px, 17vw, 77px). Breakpoint max-width 1100/900/640px. prefers-reduced-motion: 2 aturan.
- Raw HTML adalah **Versi B**: H1 "Your collection deserves better." — build mengikuti Versi A sesuai brief; varian B dicatat di §12 spesifikasi.
- Raw: 1 `<video>` (trailer-video, video peluncuran), 1 `<iframe>` (hero-scene, "Interactive shelves of physical game boxes"), 48 `<img>`; literal "USD" 1× (JSON-LD Offer price "0" priceCurrency "USD").

## §12 Perbedaan dan hal yang menunggu Moy
Lihat §12 di `spesifikasi-cibby.md` (varian B lengkap, temuan raw HTML, statistik "0", FAQ tanpa jawaban, nama platform tidak tercatat).
