# Laporan Beda — Vectora House (gabungan No. 876)

Perbandingan antara situs asli (laporan inspeksi batch 136) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Jam header | "/ Port Avalon, USA – 06:19" → 06:24 sepanjang sesi (jam JS hidup per menit) | Jam JS asli zona America/New_York, tampil HH:MM, tick 1 detik (setInterval 1000 ms) | Tidak — FILL §8A r1 (terminal: setInterval 1000 ms, timeZone America/New_York) |
| 2 | Homepage | Preloader | Layar hitam "LOADING…" + "Vectora House" hanya di reload | Tidak dibangun | Tidak — loader dikecualikan; §8A r2 BELUM |
| 3 | Homepage | Foto hero | Berwarna di load 1 (langit hijau berbintang); abu/monokrom di final reload; blank/pending (putih polos) di load 2, muncul setelah scroll | Satu placeholder [GAMBAR] berwarna berlabel, langsung terlihat | Tidak — §8A r3 BELUM; terminal-only slide-up 1600ms delay 3800ms + to-color 1200ms delay 7200ms menjelaskan beda antar load, bukan fill |
| 4 | Homepage | Section "WHAT WE SHIFT" + panel "FOR YOU" | Section scroll-pinned; panel horizontal digerakkan scroll | Dibangun statis (huruf raksasa + dua panel berdampingan) | Tidak — §8A r4 BELUM, scroll-driven (terminal: animation-timeline view(), section 650vh sticky) |
| 5 | Homepage | Carousel practices | Sembilan kartu; kartu tengah tetap EDITIONS di tiap screenshot; tidak ada perubahan otomatis | Carousel statis: ARCHIVES + EDITIONS (EDITIONS di tengah), sembilan dot, panah kiri/kanan; panah hanya memindah kartu tengah manual | Tidak — §8A r5 BELUM; slider library speed 500, tanpa autoplay |
| 6 | Homepage | Pill menu + menu | Hover: lingkaran abu + ikon hamburger di dalam pill, menu tidak terbuka; klik membuka menu ("The Nine Practices", "Selected Works", "About", "Work With Us", "Back to Top") | Pill "menu" membuka panel berisi kelima item; "About" menggulir ke section Nia Okoro | Tidak — §8A r6 BELUM (instant swap); konflik: terminal mengukur transisi menu .25s + glide anchor 600 ms, observasi instant swap — build instan sesuai observasi; §11 |
| 7 | Homepage | Modal mailing-list | Muncul tengah scroll: "JOIN OUR MAILING LIST." / "Be the first to know about upcoming events, blog posts and more." / "Email address" / "Subscribe" / "Privacy policy"; ditutup dengan X, tidak ada yang diketik | Tidak dibangun; teks hanya di §12 | Tidak — modal bukan cookie, teks §12 saja |
| 8 | Homepage | Tab "W. Honors" | Tab hitam persisten di tepi kanan: "W." + "Honors" vertikal | Dibangun apa adanya sebagai elemen fixed tepi kanan | Tidak |
| 9 | Homepage | Panel "For Brands" | Mengulang copy intro Selected Works ("A selection of projects across art, culture, and technology—…") | Dibangun verbatim apa adanya | Tidak — §11 |
| 10 | Homepage | Panel "FOR YOU" | Empat panel; hanya "For Brands" dan "For Creatives" yang terbaca | Hanya dua panel yang dibangun | Tidak — dua panel lain tidak ada teks tertangkap, jangan dikarang; §11 |
| 11 | Homepage | Selected Works | 6 entri (AI-driven storyboarding — Lumière Atelier / Kasumi Beauty; Tech Couture Highlights; The Play Play; Vectora House Orbit Devices; Meridian Square Digital Exhibition; The Future Table) | Dibangun apa adanya | Tidak |
| 12 | Homepage | Partnerships + Recognition | Canvaso Express Ambassador — 2024-Present; Synthwave Labs Artist — 2024-Present; Frameline Creative Partner — 2024-Present; MIT REALITY HACK 2026; MoAa 2025; MAISON CULTURE FUND VOL.1 | Dibangun apa adanya | Tidak |
| 13 | Homepage | Nia Okoro (07) + Connect (08) + footer | Teks penuh §6; footer "hello@vectorahouse.example" / "© 2026 Vectora House | All Rights Reserved" / "Site Credits" | Dibangun apa adanya | Tidak |
| 14 | Halaman kedua | "About" | Anchor on-page ke section Nia Okoro (07); URL tetap https://vectorahouse.example | Dibangun sebagai section, bukan view terpisah; klik "About" menggulir ke section | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Preloader "LOADING…" (§8A baris 2, BELUM): loader dikecualikan — tidak dibangun. Kandidat terminal flyAway 1.2s ease-in 1500ms belum terkonfirmasi sebagai layar "LOADING…".
- Foto hero antar load (§8A baris 3, BELUM): varian warna vs abu/monokrom dan keadaan blank/pending adalah beda antar load, bukan gerak dalam satu sesi — build memakai satu placeholder berwarna. Terminal-only: slide-up 1600ms delay 3800ms + to-color 1200ms delay 7200ms (grayscale→warna).
- Scroll-pinned + panel horizontal (§8A baris 4, BELUM): gerak ditentukan posisi scroll — build statis. Terminal TERPETAKAN scroll-driven (animation-timeline view()).
- Carousel practices (§8A baris 5, BELUM): tidak ada autoplay (slider library speed 500, tanpa autoplay) — build statis + panah manual tanpa durasi animasi terukur.
- Menu/modal (§8A baris 6, BELUM): observasi instant swap — build membuka menu instan. Konflik: terminal mengukur transisi menu .25s dan glide anchor 600 ms easeInOutCubic; nilai itu terminal-only, bukan fill.
- Modal mailing-list: bukan cookie; teks hanya di §12, tidak dibangun.
- Dua panel "FOR YOU" lain: tidak ada teks yang tertangkap di screenshot — tidak dibangun, tidak dikarang.
- Tidak ada stand-in berdurasi di build; satu-satunya animasi berwaktu adalah jam JS (nilai FILL terukur §8A r1, bukan stand-in).
