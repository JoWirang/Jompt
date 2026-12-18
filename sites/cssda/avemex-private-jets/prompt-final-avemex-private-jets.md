# Prompt Final — Vespera Craft (batch 239, #1193)

Situs: https://vesperacraft.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (DIBLOKIR — curl kosong, rc=52).

## Ringkasan
- Homepage: https://vesperacraft.example redirect ke https://vesperacraft.example — judul "Vespera Craft | Sigamos Volando".
- TIDAK ADA panel pemblokir di keenam halaman. Header fixed, tel fixed kiri bawah "+52 (722) 279 3000", ikon sosial fixed kanan bawah, dot slide kanan.
- Scrolling memajukan slider hero (bukan turun halaman); footer TIDAK PERNAH tercapai; Home TIDAK kembali ke slide pertama. Preloader hitam logo berlian emas ~5 detik.
- TIDAK ADA H1 di mana pun. Slide H2: "Grupo Vespera Craft, distribuidor oficial de Honda Aircraft Company en México" (SEEN), "Conoce el HondaJet Elite S" (listing-only), "Centro de servicio Vespera Craft, MRO con más instalaciones de ADSB-OUT en México" (SEEN), "Renta de vuelos." (SEEN), "#40Avemex" (SEEN), "Nosotros." (sebagian). TANPA harga, TANPA testimoni, TANPA footer. 0 video, 0 iframe.
- /pricing /about /blog /contact /careers: halaman 404 polos, H1 "404 Page Not Found" SEEN + "The page you requested was not found."

## Struktur halaman
- `index.html` — homepage (preloader hitam + header fixed + tel fixed + ikon sosial fixed + dot slide + slider hero 6 slide + panel catatan; TIDAK ADA H1, TIDAK ADA footer).
- `pricing.html` — halaman 404 polos (H1 "404 Page Not Found").
- `about.html` — halaman 404 polos (H1 "404 Page Not Found").
- `blog.html` — halaman 404 polos (H1 "404 Page Not Found").
- `contact.html` — halaman 404 polos (H1 "404 Page Not Found").
- `careers.html` — halaman 404 polos (H1 "404 Page Not Found").
- `style.css` — gaya (hero hitam, emas perkiraan visual, teks putih; terminal diblokir).
- `script.js` — catatan + preloader memudar setelah ~5 detik + slider (scroll/auto-advance, interval perkiraan).

## Homepage
- Preloader hitam (logo berlian emas + pita putih tipis) + header fixed (logo "Vespera Craft" + bendera AS + hamburger) + tel fixed "+52 (722) 279 3000" + ikon sosial fixed (Facebook, Instagram, LinkedIn, YouTube) + dot slide + 6 slide hero (foto hangar/HondaJet berlabel + H2) + panel catatan (tanpa H1/harga/testimoni/footer).
- Ringkasan: Vespera Craft distributor resmi Honda Aircraft Company di Meksiko; HondaJet Elite S; pusat layanan / MRO; sewa penerbangan; "#40Avemex".

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: halaman putih polos + kotak berbingkai + H1 "404 Page Not Found" + "The page you requested was not found." + panel catatan (tanpa header/nav/branding).

## Media dan animasi — ringkasan
- Video: 0 di listing; HTML mentah tidak dapat diambil (terminal diblokir). Iframe: 0 di listing. Gambar: 2 HTML terdekod.
- Animasi teramati browser: preloader ~5 detik; slider auto-advance; scroll memajukan slide; dot terisi berubah.

## Warna dan tipografi (terminal diblokir — perkiraan visual)
- Hero hitam; emas perkiraan visual #c9a227 (BUKAN nilai terukur); teks putih.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Preloader hitam logo berlian emas | sekitar 5 detik (teramati browser; hero dimuat setelah sekitar lima detik) | tidak tercatat | Belum terverifikasi |
| 2 | Header tetap di atas | tidak tercatat (terminal diblokir; tidak ada aturan position yang terverifikasi di CSS) | tidak tercatat | Belum terverifikasi |
| 3 | Slider hero auto-advance | tidak tercatat (interval auto-advance tidak diketahui) | tidak tercatat | Belum terverifikasi |
| 4 | Scroll memajukan slide | tidak tercatat (durasi perpindahan slide tidak diketahui) | tidak tercatat | Belum terverifikasi |
| 5 | Dot slide berubah (dot terisi) | tidak tercatat (durasi perubahan dot tidak diketahui) | tidak tercatat | Belum terverifikasi |
| 6 | 0 video di listing | 0 video di listing | 0 video di listing | Terverifikasi |
| 7 | Home tidak kembali ke slide pertama | tidak tercatat (perilaku Home tanpa konten timing) | tidak tercatat | Belum terverifikasi |
| 8 | Area putih kosong saat transisi slide ("Nosotros." di tepi bawah) | tidak tercatat (area kosong tanpa konten timing) | tidak tercatat | Belum terverifikasi |
| 9 | prefers-reduced-motion di CSS | tidak tercatat (terminal diblokir, CSS tidak dapat diambil) | tidak tercatat | Belum terverifikasi |
| 10 | Tidak ada H1 di halaman mana pun | tidak tercatat (hitungan H1 bukan elemen timing) | tidak tercatat | Belum terverifikasi |

§8A counts: V=1, B=9, X=0. Filled: 3/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vesperacraft.example — dicek terminal 29 Nov 2026, BELUM TERAMATI — terminal diblokir (curl mengembalikan balasan kosong, rc=52, di / dan /home; 1 retry per URL, tidak ada bypass).
- Font: tidak tercatat (terminal diblokir).
- Warna token: tidak tercatat (terminal diblokir); emas di build hanya perkiraan visual.
- Durasi & easing: tidak ada nilai CSS terukur. Yang teramati browser: preloader hitam ~5 detik; slider auto-advance (interval tidak diketahui); scroll memajukan slide; dot terisi berubah.
- Layout & mobile: tidak tercatat (terminal diblokir).
- Yang BELUM TERAMATI: homepage (tidak terdownload), semua file CSS, H1/video/iframe mentah, font, warna token, breakpoint, prefers-reduced-motion.
