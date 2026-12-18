# Prompt Final — Meridian Studio 360 (Batch 201)

## Informasi situs
- Nomor: #1002
- Situs: Meridian Studio 360 — meridianstudio360.example
- Sumber: OnePageLove
- Judul tab: homepage "Meridian Studio 360 Blockchain Lab"; /pricing, /about, /blog, /contact, /careers "Not Found".
- Lingkungan observasi: Environment 1.
- Redirect: tidak ada (https://meridianstudio360.example → https://meridianstudio360.example).

## Struktur halaman
- index.html: homepage (TANPA H1; 12 H2; huruf 3D merah; panel peringatan/cookie; feed; testimoni tanpa nama; kontak).
- pricing.html / about.html / blog.html / contact.html / careers.html: 404 hitam yang sama (H2 "404 PAGE NOT FOUND").
- Jumlah H1 per halaman: index 0, pricing 0, about 0, blog 0, contact 0, careers 0.

## Isi homepage
- Latar putih; nav monospace hitam kecil "MAIN" kiri, "FEED" tengah, "LET'S CHAT" kanan.
- Hero: 6 huruf merah 3D besar R, S, Q, U, A, D mengorbit di sekitar diagram garis putus-putus kecil di tengah; TIDAK ADA H1.
- H2 (12, satu set — listing mengulang seluruh set dua kali, secara visual hanya satu set seksi): "NO FLUFF. NO FILLER. NO MERCY.", "GOT A CHALLENGE?", "PROVEN. DELIVERED.", "SOME CALL US MAD. WE CALL IT STRATEGY.", "PARTNERS IN CRIME.", "UNFILTERED. UNCENSORED.", "ABSOLUTELY ESSENTIAL.", "THAT'S Meridian Studio 360. GET USED TO IT.", "BREAKING. DISRUPTING.", "SERVICES. EVERYTHING.", "HERE. THERE. EVERYWHERE.", "IT'S TIME TO GATHER STONES."
- Copy DIRINGKAS: lab blockchain provokatif — sejarah singkat (lelucon yang menjadi esensial), pernyataan apa yang dibangun dan bagaimana cara kerjanya, seksi partner (termasuk partner TON), dua blok testimoni tanpa atribusi, seksi feed dengan 3 artikel bertanggal, seksi layanan (kalau melibatkan blockchain mereka yang membangun — tanpa daftar item), seksi kontak (Telegram atau email).
- Feed: label tanggal "MAY 14 2026", "MAR 4 2026", "FEB 26 2026" + "TON RUST NODE", "TON PAY" (item feed, TANPA harga).
- Kontak: "TELEGRAM? OBVIOUSLY.", "EMAIL? FINE.", "@meridianstudio360", "hello@meridianstudio360.example".
- Footer: "© All rights reserved. Meridian Studio 360 2026." ("Designed by KOJI" HANYA dari listing — catat di §12). TANPA alamat/telepon.
- Panel kecil tetap kanan bawah di homepage (muncul lagi setelah reload, TIDAK memblokir scroll tapi menutupi konten kanan bawah): peringatan flashing lights + "TURN ON THE SOUND" + cookie line + tombol "OK" (teks peringatan DIRINGKAS di build; panel TIDAK ada di sub-halaman).
- Huruf Meridian Studio 360 berputar 3D, melayang/mengorbit, berserakan/merakit kembali saat scroll, dan menutupi sebagian teks di bawahnya (durasi TIDAK diukur). Hero saat load/reload awal hampir kosong putih (hanya 2–3 garis vertikal merah tipis) lalu huruf merakit.
- Dua blok testimoni TANPA nama/atribusi — panel "quote text not verified" tanpa nama.
- TANPA harga/produk. 0 video, 0 iframe di listing ("TURN ON THE SOUND" bukan video player).
- Scroll awal sangat lambat: ~3 × 0,7 layar pertama tetap di hero (hanya menyusun ulang huruf); total 18 × 0,7 layar sampai footer.

## Isi sub-halaman
- /pricing, /about, /blog, /contact, /careers: 404 yang sama — latar hitam, nav sama ("MAIN"/"FEED"/"LET'S CHAT"), teks putih kecil "404" / "PAGE NOT FOUND" (H2 "404 PAGE NOT FOUND" di listing), grafik api merah dari tepi bawah; TANPA panel peringatan/cookie; TANPA heading khusus halaman. /pricing: satu gambar sempat pending di capture pertama, lalu decoded.

## §8A — Durasi dan easing animasi (10 baris; filled 6/20)
| # | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Video | 1 `<video>` di HTML mentah (video latar footer, autoplay loop, terverifikasi) | tidak tercatat | Terverifikasi |
| 2 | Gambar | tidak tercatat (57 `<img>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 3 | H1 | tidak tercatat (0 `<h1>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 4 | Iframe | tidak tercatat (0 `<iframe>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 5 | Huruf Meridian Studio 360 3D | tidak tercatat (berputar 3D/mengorbit saat scroll, durasi tidak diukur, teramati; animasi JS-driven — hanya keyframe spin di CSS) | tidak tercatat | Terverifikasi |
| 6 | Hero assemble (loader) | tidak tercatat (hampir kosong putih lalu huruf merakit, durasi tidak diukur, teramati) | tidak tercatat | Terverifikasi |
| 7 | Animasi spin (CSS) | 0,8 detik linear infinite (spin, terukur di CSS) | linear (terukur di CSS) | Terverifikasi |
| 8 | Transition (CSS) | 0,3 detik (all, tersering; opacity 0,3 detik, terukur di CSS) | ease (opacity 0,3 detik ease, terukur di CSS) | Terverifikasi |
| 9 | Panel peringatan/cookie | tidak tercatat (panel fixed kanan bawah, scroll tidak diblokir, teramati) | tidak tercatat | Terverifikasi |
| 10 | Gerakan lain | tidak ada gerakan timed lain teramati (terverifikasi) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); filled 6/20.

## §12 — Catatan dan perbedaan
- Raw HTML vs browser (menunggu keputusan Moy): 1 `<video>`, 57 `<img>`, 0 `<h1>`, 0 `<iframe>` di HTML mentah. Literal "USD": 0 kali di HTML mentah.
- Video mentah: 1 video latar footer (flag_export_x2_webm.webm, autoplay loop, class w-background-video) — browser listing melaporkan 0 video. Build mengikuti browser (tidak ada panel video); video mentah dicatat di sini.
- Listing mengulang seluruh set 12 H2 dua kali; secara visual hanya satu set seksi — build membangun SATU set saja.
- "Designed by KOJI" hanya di listing, di bawah garis copyright — tidak terlihat di screenshot.
- Terminal: OK — homepage 225.097 byte; 1 file CSS Webflow (86.788 karakter) + inline `<style>` 5.580 karakter. Animasi huruf Meridian Studio 360 JS-driven (Webflow) — di CSS hanya ada keyframe spin. Lihat "INSPEKSI TERMINAL" di prompt-final.
- Reload kembali ke hero yang sama; panel peringatan/cookie muncul lagi.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Status: OK. Homepage 225.097 byte; 1 file CSS Webflow (86.788 karakter) + inline `<style>` 5.580 karakter.
- Jumlah mentah: 1 `<video>` (video latar footer, autoplay loop), 57 `<img>`, 0 `<h1>`, 0 `<iframe>` di HTML mentah. Literal "USD": 0 kali.
- Keyframes terukur (1 nama): spin 0,8 detik linear infinite.
- Transition terukur: all 0,3 detik (tersering); opacity 0,3 detik ease; background-color 0,1 detik; background-image 0,1 detik linear.
- Font: Abcgaisyrmono, Cortese Trial, Elma Mono Variable Demo, Intervariable, Helvetica.
- Breakpoint: max-width 479/767/991px; min-width 991/1800px; prefers-reduced-motion: 0 aturan.
- Yang BELUM TERAMATI: durasi animasi huruf Meridian Studio 360 3D (JS-driven Webflow — di CSS hanya ada keyframe spin); durasi hero assemble (tidak ada di CSS); nilai layout container/grid dari class tidak dibedah di langkah ini.

## Catatan build
- Raw HTML vs browser (menunggu keputusan Moy): 1 video mentah (footer background video autoplay loop) vs 0 video di listing browser; listing mengulang seluruh set 12 H2 dua kali — build membangun SATU set saja. Build mengikuti browser.
- Reload kembali ke hero yang sama; panel peringatan/cookie muncul lagi.
