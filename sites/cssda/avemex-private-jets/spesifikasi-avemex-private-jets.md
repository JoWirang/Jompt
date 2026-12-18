# Spesifikasi — Vespera Craft (batch 239, #1193)

Situs: https://vesperacraft.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (DIBLOKIR — curl kosong, rc=52, di / dan /home).

## §1 Ringkasan
- Homepage: https://vesperacraft.example redirect ke https://vesperacraft.example — judul "Vespera Craft | Sigamos Volando".
- TIDAK ADA banner cookie, modal, pop-up, sign-in wall, atau bot check di keenam halaman mana pun.
- Yang tetap menempel saat scrolling di homepage: header atas (logo "Vespera Craft" kiri, bendera Amerika Serikat + menu hamburger kanan); nomor telepon di kiri bawah; ikon media sosial di kanan bawah; dot slide di sisi kanan.
- Scrolling bekerja, tetapi bukan pengguliran halaman biasa: setiap scroll 0,7 layar memajukan slider hero layar penuh ke slide berikutnya, bukan menggerakkan halaman ke bawah. Setelah tujuh scroll, tampilan masih di hero dan bersiklus melalui slide yang sama lagi; footer TIDAK PERNAH tercapai. Home ditekan satu kali TIDAK berpengaruh: halaman tetap di slide "Renta de vuelos." dan tidak kembali ke slide pertama. Reload bekerja: halaman dimuat ulang di URL yang sama, menampilkan lagi layar preloader hitam, lalu hero lagi.
- H1: TIDAK ADA. Tidak ada H1 yang SEEN di screenshot mana pun, dan tidak ada H1 di listing halaman.
- Produk/layanan: "HondaJet Elite S", "HondaJet" (slide sewa penerbangan), "Centro de servicio Vespera Craft" / MRO, "Grupo Vespera Craft, distribuidor oficial de Honda Aircraft Company en México". TIDAK ADA harga di mana pun. TIDAK ADA testimoni.
- Footer: tidak ada yang dapat dicatat — footer tidak pernah tercapai dan tidak ada footer di listing halaman. Satu-satunya detail kontak yang SEEN adalah nomor telepon tetap di kiri bawah: "+52 (722) 279 3000". TIDAK ADA alamat email atau alamat pos yang SEEN. Tautan sosial di listing: Facebook, Instagram, LinkedIn, YouTube; ikonnya SEEN di kanan bawah.
- 0 video, 0 iframe di listing. Gambar HTML: 2 terdekod, 0 pending, 0 tidak tersedia; foto hero besar tampaknya gambar latar, bukan gambar HTML yang dihitung.
- /pricing, /about, /blog, /contact, /careers: halaman 404 polos yang sama, H1 "404 Page Not Found" SEEN.

## §2 Struktur halaman
- `index.html` — homepage (preloader hitam + header fixed + tel fixed + ikon sosial fixed + dot slide + slider hero 6 slide + panel catatan; TIDAK ADA H1, TIDAK ADA footer).
- `pricing.html` — halaman 404 polos (H1 "404 Page Not Found" + "The page you requested was not found." dalam kotak berbingkai; tanpa header/nav/branding).
- `about.html` — halaman 404 polos (sama seperti /pricing).
- `blog.html` — halaman 404 polos (sama seperti /pricing).
- `contact.html` — halaman 404 polos (sama seperti /pricing).
- `careers.html` — halaman 404 polos (sama seperti /pricing).
- `style.css` — gaya (hero hitam, emas perkiraan visual, teks putih; terminal diblokir — tidak ada token terukur).
- `script.js` — catatan + preloader memudar setelah ~5 detik + slider (scroll/auto-advance, interval perkiraan).

## §3 Homepage
- Bagian atas: pada pemuatan pertama dan lagi setelah reload, layar awalnya hampir seluruhnya hitam, dengan logo kecil berbentuk berlian emas di tengah dan pita putih tipis di atas. Setelah sekitar lima detik gambar hero dimuat dan tampilan menunjukkan adegan hangar dengan HondaJet putih dan heading tentang pusat layanan Vespera Craft.
- Ringkasan: hero menyajikan Vespera Craft sebagai distributor resmi Honda Aircraft Company di Meksiko, mempromosikan HondaJet Elite S, menyajikan pusat layanan / pekerjaan MRO, menawarkan sewa penerbangan, dan menandai "#40Avemex".
- Heading dalam urutan halaman: H2 "Grupo Vespera Craft, distribuidor oficial de Honda Aircraft Company en México" SEEN; H2 "Conoce el HondaJet Elite S" listing-only; H2 "Centro de servicio Vespera Craft, MRO con más instalaciones de ADSB-OUT en México" SEEN; H2 "Renta de vuelos." SEEN; H2 "#40Avemex" SEEN; "Nosotros." SEEN hanya sebagian, di tepi bawah area putih selama transisi slide (level heading tidak dinyatakan di listing).
- TIDAK ADA footer, TIDAK ADA harga, TIDAK ADA testimoni.
- Gerakan/animasi: slider hero auto-advance (tampilan berubah dari preloader hitam ke slide berikutnya dalam sekitar lima detik tanpa input) dan setiap scroll memajukannya ke slide berikutnya, dengan dot slide yang terisi berubah sesuai. Tidak ada pemutaran video yang teramati.
- Kegagalan pemuatan: layar preloader hitam awal dan setelah reload hanya menampilkan logo emas sementara gambar hero belum terlihat; selama satu transisi slide, area putih kosong besar muncul di bawah foto hangar, dengan "Nosotros." di tepi bawahnya (dilaporkan sebagai yang teramati, bukan kegagalan gambar yang terkonfirmasi).
- Varian setelah reload: identik secara struktur — preloader hitam yang sama, URL dan judul yang sama, dan setelah sekitar lima detik slide pusat layanan yang sama ditampilkan seperti setelah pemuatan pertama.

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: semuanya menampilkan halaman 404 polos yang sama, tanpa header, navigasi, atau branding Vespera Craft yang terlihat. H1 SEEN "404 Page Not Found"; salinan atas diringkas: satu baris yang menyatakan halaman yang diminta tidak ditemukan; halaman putih polos dengan satu kotak berbingkai berisi heading itu dan baris "The page you requested was not found.", tanpa konten, tautan, atau detail kontak lain. Berlaku identik pada percobaan pertama maupun retry. Judul "404 Page Not Found" untuk kelimanya.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; HTML mentah tidak dapat diambil (terminal diblokir). Iframe: 0 di listing. Gambar: 2 HTML terdekod, 0 pending, 0 tidak tersedia; foto hero besar tampaknya gambar latar.
- Animasi teramati browser: preloader hitam → hero setelah ~5 detik; slider auto-advance; scroll memajukan slide; dot terisi berubah. Tidak ada durasi yang diukur dari browser selain "sekitar lima detik" untuk preloader.
- Slide "Conoce el HondaJet Elite S" dan slide "Nosotros." yang penuh tidak dapat terlihat jelas.

## §6 Warna dan tipografi (terminal diblokir — perkiraan visual)
- Warna: hero hitam; logo berlian emas (perkiraan visual #c9a227 — BUKAN nilai terukur); teks putih; pita putih tipis di atas preloader.
- Font: tidak terukur (terminal diblokir).

## §7 Animasi — ringkasan
- Terminal DIBLOKIR: curl mengembalikan balasan kosong (rc=52) di https://vesperacraft.example dan https://vesperacraft.example — tidak ada nilai CSS terukur. Semua durasi di §8A berasal dari observasi browser (teramati) atau tidak tercatat.
- Yang teramati browser: preloader hitam ~5 detik; slider auto-advance (interval tidak diketahui); scroll memajukan slide; dot terisi berubah; Home tidak kembali ke slide pertama.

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

## §9 Media
- Video: 0 di listing; HTML mentah tidak dapat diambil (terminal diblokir). Iframe: 0 di listing. Gambar: 2 HTML terdekod, 0 pending, 0 tidak tersedia.
- Preloader hitam hanya menampilkan logo emas sementara gambar hero belum terlihat; area putih kosong besar muncul selama satu transisi slide.

## §10 Testimoni
- Tidak ada bagian testimoni di homepage; tidak ada nama testimoni dan tidak ada teks testimoni.

## §11 Harga
- Homepage: tidak ada harga yang SEEN di mana pun, dan tidak ada harga di listing halaman.
- /pricing, /about, /blog, /contact, /careers: halaman 404 polos — tidak ada pricing, harga, atau paket yang dapat dicatat.

## §12 Catatan dan perbedaan
- **Terminal DIBLOKIR:** curl mengembalikan balasan kosong (rc=52) di https://vesperacraft.example dan https://vesperacraft.example — homepage tidak terdownload, CSS tidak dapat diambil, H1/video/iframe mentah tidak diketahui. Semua nilai di spec ini berasal dari observasi browser.
- **Footer tidak ada:** footer tidak pernah tercapai (scrolling bersiklus di slider hero) dan tidak ada footer di listing halaman — build tidak memuat footer.
- **Konten di bawah hero tidak teramati:** listing halaman hanya memuat header dan slider hero, tanpa H1, harga, testimoni, atau footer.
- **Slider di build:** scroll memajukan slide + auto-advance tiap 5 detik sebagai perkiraan perilaku (interval asli tidak diukur); Home di build tidak mereset slide, mengikuti observasi.
- **Judul tab:** homepage "Vespera Craft | Sigamos Volando"; /pricing /about /blog /contact /careers "404 Page Not Found".
- **Redirect:** homepage redirect ke /home; tidak ada redirect di sub-halaman.
- **§8A counts:** V=1, B=9, X=0. Filled: 3/20.
