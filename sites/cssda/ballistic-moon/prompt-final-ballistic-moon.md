# Prompt Final — Meridian Studio Collective (batch 245, #1221)

Situs: https://meridianstudiocollective.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## Ringkasan
- Homepage: https://meridianstudiocollective.example — judul "Meridian Studio Collective / Established Game Studio / Uk".
- Tidak ada panel pemblokir yang SEEN (tidak ada banner cookie, modal, pop-up, dinding sign-in, pemeriksaan bot).
- Header fixed: overlay transparan di atas (hanya logo "Meridian Studio Collective") → bar hitam solid setelah scroll (logo + "ABOUT / GAMES / CAREERS / NEWS" + ikon sosial).
- Hero: gambar gelap full-width (sosok seperti tengkorak / jam pasir); "COMING SOON TO PLAYSTATION 5 AND PC" + tombol "LEARN MORE" + indikator scroll oval kecil.
- H1: NONE — tidak ada H1 di beranda.
- Heading: H2 "ABOUT" (SEEN); H2 "GAMES" (SEEN); H2 "CAREERS" (SEEN); H2 "NEWS" (SEEN); H2 "JOIN THE CONVERSATION" (SEEN).
- Produk unggulan: "Until Dawn" (game). Judul berita: "Until Dawn coming to PS5 & PC on October 4th"; "GDC 2024: The making of Until Dawn"; "Until Dawn: A Remake That Sets The Bar For Horror Games".
- Harga: tidak ada. Testimoni: tidak ada.
- Footer: "Meridian Studio Collective"; "Second Floor, Block B"; "Dukes Court, Duke Street"; "Woking,Surrey"; "GU21 5BH"; "United Kingdom"; "hello@meridianstudiocollective.example"; "+44 (0)1483948952"; "© 2026 Meridian Studio Collective Ltd. All rights reserved."
- Video/iframe: 0 video, 0 iframe.
- /pricing, /blog, /contact: halaman 404 (H1 NONE + H2 "Page not found..." listing-only). /about → /about/ (H1 "ABOUT" + H1 "ABOUT THE STUDIO"). /careers → /careers/ (H1 "CAREERS" + sub-heading + H2 "JOIN US AT Meridian Studio Collective").

## Struktur halaman
- `index.html` — beranda (header fixed + hero + ABOUT + GAMES + CAREERS + NEWS + JOIN THE CONVERSATION + footer).
- `pricing.html` — halaman 404 (H1 NONE + H2 "Page not found..." listing-only + header + footer + area hitam kosong).
- `about.html` — halaman ABOUT (H1 "ABOUT" + H1 "ABOUT THE STUDIO" + ringkasan studio).
- `blog.html` — halaman 404 (sama seperti /pricing).
- `contact.html` — halaman 404 (sama seperti /pricing).
- `careers.html` — halaman CAREERS (H1 "CAREERS" + sub-heading + H2 "JOIN US AT Meridian Studio Collective").
- `style.css` — gaya (header fixed; hero gelap; font Montserrat).
- `script.js` — catatan.

## Homepage
- Header fixed (logo + nav + ikon sosial) + hero (gambar gelap + "COMING SOON TO PLAYSTATION 5 AND PC" + "LEARN MORE" + indikator scroll + panel catatan tanpa H1) + "ABOUT" (H2 + ringkasan) + "GAMES" (H2 + "Until Dawn" + 3 judul berita) + "CAREERS" (H2 + ringkasan) + "NEWS" (H2 + 3 judul berita) + "JOIN THE CONVERSATION" (H2 + panel catatan blok biru/ungu tanpa konten) + footer (kontak + nav + ©).
- Ringkasan: studio game UK di Woking, Surrey, game sinematik, tim berkembang — dibangun sebagai ringkasan ("Ringkasan laporan: ...").

## Sub-halaman
- /pricing, /blog, /contact: masing-masing halaman 404 yang sama (tanpa H1 + H2 "Page not found..." listing-only + panel catatan + header + footer + area hitam kosong).
- /about: H1 "ABOUT" + H1 "ABOUT THE STUDIO" + ringkasan studio Woking, Surrey + panel catatan redirect ke /about/.
- /careers: H1 "CAREERS" + sub-heading "AT Meridian Studio Collective WE LIKE WORKING WITH PEOPLE THAT ARE OUT OF THIS WORLD" + H2 "JOIN US AT Meridian Studio Collective" + ringkasan + panel catatan redirect ke /careers/.

## Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah. Gambar: 17 `<img>` mentah.
- Gerakan: tidak ada gerakan yang teramati di browser; animasi terukur di CSS: fadeIn 3s, wheel 2s, bounce 500ms; header meluncur masuk 150ms.
- Loading: gambar pending saat sampling (4, 7, 7, 4, 3); blok biru/ungu solid di atas "JOIN THE CONVERSATION" tanpa konten terlihat; area hitam kosong di bawah footer halaman 404.

## Warna dan tipografi (terukur dari terminal)
- Font: Montserrat (Google Fonts, 400/500/700/800).
- Warna: latar gelap #000; putih #fff; aksen #6b1b45 dan #3b8498; pemisah menu var(--bm-col-1) sampai var(--bm-col-5).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header tetap di atas (fixed) | tidak berlaku (position:fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Header meluncur masuk (.homepage header) | 0,15 detik (transition:all 150ms ease, terverifikasi di CSS) | ease | Terverifikasi |
| 3 | Hero fade-in (.home_hero .bg_vid) | 3 detik (fadeIn 3s ease, terverifikasi di CSS) | ease | Terverifikasi |
| 4 | Indikator scroll (.mouse:before wheel) | 2 detik (wheel 2s infinite, terverifikasi di CSS) | tidak tercatat | Terverifikasi |
| 5 | Ikon CTA hover (bounce) | 0,5 detik (bounce 500ms, terverifikasi di CSS) | tidak tercatat | Terverifikasi |
| 6 | Overlay panel (.home_panel:after) | 1,5 detik (transition:all 1500ms ease, terverifikasi di CSS) | ease | Terverifikasi |
| 7 | Menu mobile (.mobile_menu) | 0,3 detik (transition:all 300ms ease, terverifikasi di CSS) | ease | Terverifikasi |
| 8 | 0 `<video>` di listing dan di HTML mentah | tidak berlaku (0 video di listing dan 0 di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | 0 `<iframe>` di listing | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS | TIDAK ADA (0 penyebutan di CSS) | tidak berlaku (tidak ada aturan motion terkurangi) | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 16/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://meridianstudiocollective.example — dicek terminal 29 Nov 2026, homepage 43.242 byte (WordPress), CSS 2 file (60.574 karakter; style.css tema 38.114 terbesar, hamburgers.min.css 22.458) + 6 blok inline `<style>` (14.611 karakter), total 75.185 karakter.
- Font: Montserrat (Google Fonts, weights 400/500/700/800) — `font-family: 'Montserrat', sans-serif`.
- Warna token: latar gelap #000; putih #fff; aksen #6b1b45, #3b8498; abu-abu #d3d3d3; pemisah menu var(--bm-col-1) sampai var(--bm-col-5).
- Elemen utama: `header { position:fixed; top:0; left:0; right:0; height:85px; z-index:99; background-color:#000; }`; `.homepage header { top:-85px; transition:all 150ms ease; }` lalu `top:0px`; `.home_hero { height:calc(var(--vh, 1vh) * 100); position:relative; }`; H1 mentah 0; video mentah 0; iframe mentah 0; img mentah 17.
- Durasi & easing: fadeIn 3s ease (.home_hero .bg_vid); wheel 2s infinite (.mouse:before); bounce 500ms (.home_panel .cta:hover svg); transisi header all 150ms ease, menu mobile all 300ms ease, overlay panel all 1500ms ease, CTA all 150ms ease; keyframes bounce, fadeIn, wheel; easing tersering ease-out ×32, ease ×26.
- Layout & mobile: hero 100vh; header 85px (78px di media query); judul panel 72px desktop / 56px di media query.
- Yang BELUM TERAMATI: easing animasi wheel dan bounce (shorthand tanpa easing tertulis); `.bg_vid` tidak ada di HTML mentah meski CSS mendefinisikan `.home_hero .bg_vid video`.
