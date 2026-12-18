# Spesifikasi — Alder Systems 62 (batch 242, #1210)

Situs: https://aldersystems62.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (SEBAGIAN — CSS inline saja, tidak ada file CSS eksternal).

## §1 Ringkasan
- Homepage: https://aldersystems62.example — tanpa redirect — judul "Alder Systems 62 | Official Website".
- TIDAK ADA banner cookie, sign-in wall, atau bot check di keenam halaman.
- Modal tur — SEEN di beranda: muncul setelah scroll ~0,7 layar pertama, di tengah, menutupi sebagian besar viewport, berkepala "Alder Systems 62 LIVE" dengan "One Night Special" dan kontrol tutup "×". Teksnya mencakup "22 NOV", "THE LANTERN ROOM NORTHPORT", "25 NOV", "HALCYON HALL EASTBRIDGE", "27 NOV", "AMBER LUX WESTFIELD", "20 DEC", "SUNFIELD FEST KORALI", "TBA MARENO TBA". Modal tidak ditutup dan tetap fixed di tengah selama semua scrolling berikutnya; scrolling macet, footer tidak pernah tercapai dan tidak pernah SEEN.
- Yang tetap menempel saat scrolling: wordmark "Alder Systems 62" di tengah atas; navigasi "BIO", "NEWS", "EVENTS", "JOIN VIP", "CONTACT" (horizontal di kanan atas pada pemuatan pertama, lalu vertikal/bertumpuk di kanan setelah scrolling); kiri bawah "KONNECT" / "MUSIC" dengan ikon "volume_off"; kanan bawah "VIDEOS"; kontrol panah ke atas di tengah bawah; dan modal poster tur itu sendiri.
- H1 beranda: TIDAK ADA. Tidak ada H1 yang SEEN, dan tidak ada H1 yang muncul di listing halaman untuk beranda.
- TIDAK ADA produk, layanan, atau harga. TIDAK ADA testimoni.
- Footer (listing-only): "SOCIALS" dengan tautan "TWITTER", "INSTAGRAM", "FACEBOOK", "YOUTUBE"; "LISTEN" dengan tautan "MUSIC STORE", "HIFI STREAM", "PLAY STORE", "STREAM APP"; "© 2026 Alder Systems 62's Room."; "Built by Two Lanes Studio". Tidak ada alamat email, nomor telepon, atau alamat pos di listing footer.
- Jumlah video dan iframe dari listing halaman: 0 elemen video dan 0 elemen iframe; 1 video, 0 iframe di HTML mentah.
- /pricing, /about, /blog, /careers: halaman 404. /contact → /contact/ (H1 "CONTACT" SEEN).

## §2 Struktur halaman
- `index.html` — homepage (header fixed + modal tur fixed + splash "ALDER ROOM" + panel video berlabel + panel sampul album "Where the Tide Holds" + panel playlist 17 judul (listing-only) + footer listing-only).
- `pricing.html` — halaman 404 (H1 "404 / PAGE NOT FOUND." SEEN).
- `about.html` — halaman 404 (H1 "404 / PAGE NOT FOUND." SEEN).
- `blog.html` — halaman 404 (H1 "404 / PAGE NOT FOUND." SEEN).
- `contact.html` — /contact/ (H1 "CONTACT" SEEN + email booking + teks shortcode formulir yang tidak ter-render).
- `careers.html` — halaman 404 (H1 "404 / PAGE NOT FOUND." SEEN).
- `style.css` — gaya (latar hitam #111, teks #f2f2f2, aksen oranye #ea580c; token dari observasi + terminal).
- `script.js` — catatan + modal tur sengaja tidak ditutup + back-to-top.

## §3 Homepage
- Atas seperti SEEN (pemuatan awal): layar yang sebagian besar hitam / abu-abu gelap. Tengah atas: "Alder Systems 62". Kanan atas, horizontal: "BIO", "NEWS", "EVENTS", "JOIN VIP", "CONTACT". Kiri bawah: ikon "volume_off", "KONNECT", dan di bawahnya "MUSIC". Kanan bawah: "VIDEOS". Tengah bawah: panah ke atas dalam lingkaran hitam. Persegi panjang putih kecil mengintip di tengah paling bawah. Tengah layar gelap dan kosong — tidak ada potret hero, headline, atau salinan yang SEEN. Keadaan pemuatan/splash sebelumnya hanya menampilkan "ALDER ROOM" di tengah di atas hitam.
- H1: TIDAK ADA.
- Sub-copy: tidak ada yang SEEN di beranda. Diringkas, listing-only: listing halaman berisi panel video/playlist dan area footer dengan tautan sosial dan mendengarkan saja; tidak ada salinan pengantar atau deskriptif yang terlihat.
- Heading (semuanya listing-only; tidak ada yang SEEN): H2 "playlist_play PLAYLIST"; H3 "SOCIALS" dan H3 "LISTEN" (footer); judul video H3 dalam urutan: "Quiet Hours", "Northbound (Audio Video)", "Coastline (cover)", "Distant", "Glass Room (Official Visualiser)", "Brightside", "Hold On Longer", "Give Me Light", "Sola Marina", "On My Mind Again", "On My Mind Again (Audio Visual)", "Tell Me Soon", "Been Waiting", "Harbour Nights", "4 You", "Kontrolla", "For The Crew".
- Video unggulan (listing-only, tidak pernah SEEN): 17 judul di atas.
- Footer: string persis seperti §1.

## §4 Sub-halaman
- /pricing: H1 SEEN "404 / PAGE NOT FOUND." Sub-teks SEEN "This page is not available, use the navigation links or click here to continue." Tidak ada harga atau fakta pricing.
- /about: H1 SEEN "404 / PAGE NOT FOUND." Teks 404 yang sama seperti /pricing; tidak ada fakta about/biografi.
- /blog: H1 SEEN "404 / PAGE NOT FOUND." Teks 404 yang sama seperti /pricing; tidak ada posting blog.
- /contact (URL akhir /contact/): H1 SEEN "CONTACT". Fakta kunci di atas: "Bookings: UK/EU" — "hello@aldersystems62.example"; "US/CA" — "hello@aldersystems62.example"; "General Enquiries:" — "hello@aldersystems62.example". Area formulir hanya menampilkan teks biasa "[form-plugin id="441" title="Enquiry Form"]" — tidak ada formulir yang ter-render yang SEEN.
- /careers: H1 SEEN "404 / PAGE NOT FOUND." Teks 404 yang sama seperti /pricing; tidak ada fakta karier/lowongan.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 1 di HTML mentah (`<video loop autoplay muted id="vid">`, video latar). Iframe: 0 di listing; 0 di HTML mentah. Gambar: 24 `<img>` di HTML mentah. 17 entri video di listing adalah tautan dengan gambar thumbnail, bukan pemutar video/iframe yang disematkan.
- Animasi teramati browser (tanpa durasi yang ditebak): splash hitam "ALDER ROOM" berubah menjadi beranda gelap; setelah scroll pertama persegi panjang putih di tengah bawah memberi jalan ke poster tur yang muncul di tengah; pada scroll berikutnya latar di belakang poster berubah dari gelap menjadi gambar potret/album buram yang samar terlihat di belakangnya; navigasi berubah dari horizontal di kanan atas menjadi vertikal/bertumpuk di kanan. Setelah reload latar menjadi gradien teal/oranye buram.
- Kegagalan: pada pemuatan pertama tengah beranda gelap/kosong tanpa gambar hero yang SEEN. Gambar hero/album hanya terlihat setelah scrolling/reload. Persegi panjang putih kecil (tepi atas poster tur) mengintip di tengah paling bawah di beranda dan di halaman 404 dan kontak.
- Varian setelah reload: modal poster tur hilang pada saat pengamatan; sebagai gantinya, di tengah, ada sampul album bertuliskan "Alder Systems 62" / "Where the Tide Holds", menampilkan Alder Systems 62 berbalut mantel bulu dengan latar oranye, di atas latar gradien teal/oranye buram. Navigasi tetap vertikal di kanan (bukan horizontal seperti pada pemuatan pertama). "KONNECT" / "MUSIC", "VIDEOS", dan panah ke atas di tengah bawah tidak berubah, persegi panjang putih masih mengintip di tengah paling bawah, dan URL dan judul tidak berubah.
- Home: ditekan satu kali; tidak ada perubahan yang terlihat — tampilan tidak kembali ke tata letak atas awal (navigasi tetap vertikal di kanan, modal tetap di tempatnya).

## §6 Warna dan tipografi (terukur dari terminal)
- Warna token: latar hitam #111 (build); teks #f2f2f2 (build); aksen oranye #ea580c (gradien sampul album, dari observasi browser); teal #0f766e (gradien sampul album, dari observasi browser). Tidak ada token warna yang terukur dari CSS inline.
- Font: Material Icons (ikon) + inherit (tidak ada font-family lain yang tercatat di CSS inline).

## §7 Animasi — ringkasan
- Keyframes di CSS inline (5): lightbox-zoom-in, lightbox-zoom-out, show-content-image, turn-off-visibility, turn-on-visibility (semuanya animasi lightbox CMS).
- Durasi terukur: lightbox-zoom-in .4s; turn-on-visibility .25s / .35s / .4s forwards; turn-off-visibility .25s / .35s both; show-content-image .4s; transisi opacity .2s ease (1×).
- Easing: ease (1× di CSS inline).
- prefers-reduced-motion: ADA (3 penyebutan di CSS inline).
- Modal tur: teks "Alder Systems 62 LIVE" / "One Night Special" TIDAK ADA di HTML mentah (di-render JS); tidak ada aturan position untuk modal tur di CSS inline; build menempelkannya fixed di tengah mengikuti observasi browser.
- Video latar: `<video loop autoplay muted id="vid">` di HTML mentah.
- Elemen fixed (wordmark, nav, KONNECT/MUSIC, VIDEOS, panah atas): tidak ada aturan position untuk elemen-elemen ini di CSS inline; build mengikuti observasi browser.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Modal tur fixed tengah + scrolling macet | tidak tercatat (teks modal tidak ada di HTML mentah; tidak ada aturan position untuk modal di CSS) | tidak tercatat | Belum terverifikasi |
| 2 | 1 `<video>` di HTML mentah (latar, id="vid") | autoplay, loop, muted (terverifikasi di HTML mentah) | tidak berlaku (video autoplay loop muted) | Terverifikasi |
| 3 | Splash "ALDER ROOM" → beranda gelap | tidak tercatat (teks splash tidak ada di HTML mentah; tidak ada durasi) | tidak tercatat | Belum terverifikasi |
| 4 | Navigasi horizontal → vertikal setelah scroll | tidak tercatat (perubahan teramati tanpa durasi; tidak ada aturan terukur) | tidak tercatat | Belum terverifikasi |
| 5 | Latar berubah (gelap → potret buram → gradien teal/oranye) | tidak tercatat (perubahan antar tangkapan tanpa durasi) | tidak tercatat | Belum terverifikasi |
| 6 | Animasi lightbox (zoom-in / turn-on-visibility) | 0,4 detik (lightbox-zoom-in) / 0,25 detik (turn-on-visibility) (terverifikasi di CSS) | tidak tercatat | Terverifikasi |
| 7 | Animasi konten (show-content-image) | 0,4 detik (show-content-image, terverifikasi di CSS) | tidak tercatat | Terverifikasi |
| 8 | Transisi opacity | 0,2 detik (transition opacity .2s ease, terverifikasi di CSS) | ease | Terverifikasi |
| 9 | Elemen fixed (wordmark, nav, KONNECT/MUSIC, VIDEOS, panah atas) | tidak tercatat (tidak ada aturan position untuk elemen-elemen ini di CSS inline; build mengikuti browser) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS | ADA (3 penyebutan di CSS) | tidak berlaku (animasi hanya saat motion diizinkan) | Terverifikasi |

§8A counts: V=5, B=5, X=0. Filled: 8/20.

## §9 Media
- Video: 0 di listing; 1 di HTML mentah (latar, loop autoplay muted). Iframe: 0 di listing; 0 di HTML mentah. Gambar: 24 `<img>` di HTML mentah.
- Tengah beranda gelap/kosong pada pemuatan pertama; gambar album hanya terlihat setelah scrolling/reload.

## §10 Testimoni
- TIDAK ADA testimoni dan TIDAK ADA nama testimoni yang SEEN atau tercantum.

## §11 Harga
- TIDAK ADA harga yang muncul di mana pun di beranda; tidak ada harga yang SEEN atau tercantum.

## §12 Perbedaan dan catatan
- H1 mentah 0 — sama dengan listing browser (TIDAK ADA H1 di beranda).
- Raw vs browser — video: 1 `<video>` di HTML mentah (latar, loop autoplay muted) vs 0 di listing browser — dibangun sebagai panel video berlabel, bukan elemen `<video>`.
- Raw vs browser — modal tur: teks "Alder Systems 62 LIVE" / "One Night Special" TIDAK ADA di HTML mentah (di-render JS); build menampilkan modal sebagai panel fixed di tengah mengikuti observasi browser, dengan tombol tutup yang tidak melakukan apa pun.
- Raw vs browser — sampul album "Where the Tide Holds" hanya SEEN setelah reload; build menampilkan panel sampul album dengan panel catatan varian.
- Raw vs browser — formulir kontak: hanya teks shortcode "[form-plugin id="441" title="Enquiry Form"]" yang SEEN; formulir tidak ter-render — build menampilkan teks shortcode sebagai teks biasa, bukan formulir.
- Tidak ada literal "USD" di situs ini; tidak ada harga dengan simbol "$" di situs ini.
