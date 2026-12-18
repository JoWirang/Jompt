# Prompt Final — Threadline Co (batch 214, #1067)

Replika website https://threadlineco.example (Threadline Co — kolaborasi TéFéCé × Stade Toulousain). Semua copy ditulis dari laporan inspeksi visual batch 214 bagian #1067; tidak ada copy yang dikarang. Situs gate-blocked — kandidat WHOLESALE REPLACEMENT.

## Halaman
- `index.html` — entry screen (Env 2 SEEN) + konten listing-only sebagai teks biasa + panel cookie.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman error XML AccessDenied yang sama, TANPA H1/H2.

## Struktur homepage (entry screen, Env 2)
- Foto udara penuh layar Place du Capitole (panel berlabel).
- Crest Toulouse FC + shield Stade Toulousain; H1 "Threadline Co" (sebagian SEEN — H1 listing lengkap "Threadline Co | TÉFÉCÉ X STADE TOULOUSAIN", sisanya hanya crest; panel catatan).
- Script "Qui se Ressemble, Rassemble"; swoosh Nike emas; tombol "ENTRER" (listing: "Entrer").
- Panel cookie SEEN: "Gestion des Cookies" + teks + tombol "Non merci" / "Je choisis" / "OK pour moi" + "Consentements certifiés par axeptio" + logo "BOUTIQUE OFFICIELLE".
- Di bawah gate (semua listing-only, teks biasa + panel catatan, BUKAN heading): tagline "PLUS QU'UN MAILLOT, LE SYMBOLE DE NOTRE CITÉ." (H1 di listing Env 1, H2 di listing Env 2); nav "Genèse", "Collection", "Médias", "Boutiques"; bab "LES ARCADES" / "SALLE DU CONSEIL" / "SALLE DES ILLUSTRES" + H3 listing-only per bab; "DÉCOUVREZ / TOUTE LA COLLECTION"; produk "MAILLOT TOULOUSE FOOTBALL CLUB" / "MAILLOT STADE TOULOUSAIN" TANPA harga; skor "TOULOUSE FC 2 / AS MONACO 2", "STADE TOULOUSAIN 24 / ASM CLERMONT AUVERGNE 27"; pemain Charlie Cresswell, Emersonn, Romain Ntamack, Thomas Ramos, Rasmus Nicolaisen; "MÉDIAS"; footer "TOULOUSE FOOTBALL CLUB / QUI SE RESSEMBLE, / STADE TOULOUSAIN / RASSEMBLE" + link "Découvrir la boutique", "Billetterie", "Site officiel", "Soutenez le TéFéCé", "Soutenez le Stade Toulousain", "Mentions légales".
- 8 video mentah sebagai panel berlabel; 4 iframe "Publication Instagram" sebagai panel, BUKAN iframe. Tanpa testimoni, email, alamat atau telepon.

## Gaya
- Latar gelap #1a1a1a; teks krem #f5f0e6; aksen emas #d4af37.
- Font: "gin", Times, serif; "Edwardian Script", cursive untuk script.

## Aturan build
- 0 `<video>`, 0 `<img>`, 0 inline `<script>`; script.js eksternal via src=.
- Tidak ada token USD standalone di build.
- Marker `b214-base` tepat 1× di style.css.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://threadlineco.example — dicek terminal 29 Nov 2026, homepage 1.470.913 byte, CSS entry.B5avIKxF.css 16.171 byte + typekit.css 1.201 byte + inline `<style>` 108.030 karakter (total ~125.403 karakter); situs Nuxt.
- Font: "gin", serif; Edwardian Script; Times.
- Warna token: tidak ada token warna bernama yang tercatat.
- Durasi & easing: tanpa @threadlineco; tanpa aturan `transition-duration`; transisi terukur: opacity .3s ease (tersering), clip-path/transform .6s cubic-bezier(.22,.31,0,1), transform .4s cubic-bezier(.76,0,.24,1), transform .5s cubic-bezier(.22,.31,0,1) / opacity .2s ease, transform/opacity .6s cubic-bezier(.165,.84,.44,1); easing tersering "ease" (47×), cubic-bezier(.22,.31,0,1) (14×), cubic-bezier(.76,0,.24,1) (13×).
- Keyframes: tidak ada.
- Layout & mobile: breakpoint max-width 960px (94×), min-width 1512px (44×), min-width 961px (22×); `prefers-reduced-motion: reduce` tidak ada.
- Yang BELUM TERAMATI: durasi fade-in foto entry saat load; gerakan marquee-style headings listing-only.
- Raw: 8 tag `<video>` (hero autoplay loop muted); 4 `<iframe>` ("Publication Instagram"); 86 `<img>`; 0 literal "USD". H1 mentah "Threadline Co | TéFéCé x Stade Toulousain".

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Transisi tersering (opacity .3s ease) | 0,3 detik | ease | Terverifikasi |
| 2 | Clip-path / transform (.6s cubic-bezier(.22,.31,0,1)) | 0,6 detik | cubic-bezier(.22,.31,0,1) | Terverifikasi |
| 3 | Transform (.4s cubic-bezier(.76,0,.24,1)) | 0,4 detik | cubic-bezier(.76,0,.24,1) | Terverifikasi |
| 4 | Transform .5s cubic-bezier(.22,.31,0,1) / opacity .2s ease | 0,5 detik | cubic-bezier(.22,.31,0,1) | Terverifikasi |
| 5 | Transform / opacity .6s cubic-bezier(.165,.84,.44,1) | 0,6 detik | cubic-bezier(.165,.84,.44,1) | Terverifikasi |
| 6 | Tidak ada @threadlineco di CSS | tidak ada @threadlineco di CSS | tidak ada @threadlineco di CSS | Terverifikasi |
| 7 | 8 <video> di HTML mentah (hero autoplay loop muted) | 8 <video> di HTML mentah | 8 <video> di HTML mentah | Terverifikasi |
| 8 | Entry gate fixed menutupi viewport (scroll terkunci, teramati di kedua environment) | gate fixed menutupi viewport (scroll terkunci, teramati) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 9 | Fade-in foto entry saat load (durasi tidak terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | Marquee-style headings listing-only (gerakan tidak terkonfirmasi di still) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=8, B=2, X=0. Filled: 16/20.
