# Spesifikasi — ChronoBox Prime (Batch 200)

## Informasi situs
- Nomor: #996
- Situs: ChronoBox Prime — chronoboxprime.example
- Sumber: OnePageLove
- Judul tab: homepage "ChronoBox Prime – Built to grow & designed to stand out"; kelima sub-halaman "Pagina niet gevonden (404) – ChronoBox Prime".
- Lingkungan observasi: Environment 1.
- Redirect: "www." di-drop (chronoboxprime.example → chronoboxprime.example); sub-halaman hanya tambah trailing slash.

## Struktur halaman
- index.html: homepage biru pucat (nav "C" + "Diensten"/"Werk"/"ChronoBox Prime Monthly" + tombol "Samenwerken"; eyebrow; H1; 4 proyek portofolio; studio; proses 5 langkah; 6 alasan; testimoni nama saja; FAQ; CTA; footer; panel cookie).
- pricing.html / about.html / blog.html / contact.html / careers.html: 404 yang sama (pill "Foutcode 404", H1 "Deze pagina is uitgestorven", tombol "Bekijk ons werk", "404" besar).
- Jumlah H1 per halaman: index 1, pricing 1, about 1, blog 1, contact 1, careers 1.

## Isi homepage
- Atas: logo "C", nav "Diensten", "Werk", "ChronoBox Prime Monthly", tombol gelap "Samenwerken". Eyebrow "Digital Design Studio".
- H1 "Built to grow & designed to stand out"; "2 plekken vrij vanaf januari 2027" kiri bawah hero; "Scroll down" HANYA dari listing.
- Tombol: "Bekijk ons werk", "Boek een kennismaking", "Bekijk alle projecten", "Ontdek ChronoBox Prime Monthly", "Start een project".
- Copy panjang DIRINGKAS: studio Rotterdam membantu merek ambisius bertumbuh lewat strategi, desain, dan website; pendekatan studio kecil dari ide pertama sampai detail terakhir; proses lima langkah dari perkenalan sampai peluncuran dan pertumbuhan; enam selling point (branding kuat, desain membekas, website bekerja, mulai cepat, satu partner, tanpa huruf kecil).
- H2 (urutan lengkap): "Het werk waar we trots op zijn", "Een studio die meedenkt — van het eerste idee tot het laatste detail.", "Zo werken we samen", "Waarom ChronoBox Prime?", "Wat klanten zeggen", "FAQ", "Klaar om op te vallen?".
- H3 proses: "Waarom ons kiezen", "Hoe wij het aanpakken", "Wat dat jou oplevert", "Zo werken we samen". Langkah: "01 Kennismaking", "02 Strategie", "03 Ontwerp", "04 Ontwikkeling", "05 Lanceer & groei".
- H3 alasan: "Sterke merken", "Design dat blijft hangen", "Websites die werken", "Snel van start", "Eén partner voor alles", "Geen kleine lettertjes".
- Proyek portofolio TANPA harga: "Kinto Café" — "Branding & Website"; "De Praktijk" — "Branding, Design & Website"; "GRWN" — "Branding & Website"; "Van der Berk" — "Branding & Website". Layanan "ChronoBox Prime Monthly" TANPA harga.
- Testimoni NAMA saja: Joris Veldman — Founder, Northbrand; Bram Kuipers — Operationeel Directeur, Leafree; Lin de Groot — Eigenaar, Kinto Café + panel "quote text not verified". Carousel "1/3" → "2/3" → "3/3", berubah tanpa klik, durasi TIDAK diukur.
- FAQ: 6 H3 pertanyaan ("Wat kost een website?", "Hoe snel kunnen we starten?", "Werken jullie ook met bestaande merken?", "Wat is ChronoBox Prime Monthly?", "Wie is het gezicht achter ChronoBox Prime?", "Werken jullie ook buiten Rotterdam?") — jawaban TIDAK dibuka, dibangun sebagai panel "Answer not recorded".
- Footer: email "hello@chronoboxprime.example", kota "Rotterdam" + jam live (berdetak per detik), "©2026 ChronoBox Prime", "Privacy", "Algemene voorwaarden", "Certified Site Partner", link "Diensten"/"Studio"/"Volg" (LinkedIn, Instagram). TANPA alamat/telepon.
- Panel cookie di SEMUA halaman, kanan bawah, TIDAK memblokir scroll: "We gebruiken een cookie om te zien wie er belangstelling heeft. Is dat goed?" + link "Privacy" + tombol "Weigeren"/"Accepteren". Nama dialog "Cookiekeuze" HANYA dari listing.
- Video: 4 elemen video di listing (ubin kerja, tampil sebagai still/poster, "Unable to play media." HANYA dari listing) — dibangun sebagai panel video berlabel. 0 iframe.

## Isi sub-halaman
- /pricing, /about, /blog, /contact, /careers: SEMUA 404 template yang sama — nav sama, pill "Foutcode 404", H1 "Deze pagina is uitgestorven", lelucon mammoth DIRINGKAS (halaman ini dulu ada, kini tinggal cerita, studio dan karyanya masih hidup), tombol "Bekijk ons werk", "404" besar kiri bawah. H1 masuk perlahan saat capture (penuh di /pricing, sebagian di /about + /blog, belum terlihat di /contact + /careers) — efek animasi masuk, BUKAN halaman hilang.

## §8A — Durasi dan easing animasi (10 baris; filled 8/20)
| # | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Video | 4 `<video>` di HTML mentah (terverifikasi) | tidak tercatat | Terverifikasi |
| 2 | Gambar | tidak tercatat (24 `<img>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 3 | H1 | tidak tercatat (1 `<h1>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 4 | Iframe | tidak tercatat (0 `<iframe>` di HTML mentah) | tidak tercatat | Terverifikasi |
| 5 | Jam "Rotterdam" | tidak tercatat (detik jam maju antar observasi, interval tidak diukur, teramati) | tidak tercatat | Terverifikasi |
| 6 | Carousel testimoni | tidak tercatat (berubah 1/3 → 2/3 → 3/3 tanpa klik, interval tidak diukur, teramati) | tidak tercatat | Terverifikasi |
| 7 | Animasi intro (CSS) | 0,6 detik (intro-drop) / 0,8 detik (intro-rise) / 0,9 detik (intro-line-rise) (terukur di CSS) | cubic-bezier(.625,.05,0,1) (--ease-osmo, terukur di CSS) | Terverifikasi |
| 8 | Animasi blob (CSS) | 0,85 detik (cbp-blob-in) / 12 detik ease-in-out infinite, delay 1,6 detik (cbp-blob-morph) (terukur di CSS) | cubic-bezier(.625,.05,0,1) / ease-in-out (terukur di CSS) | Terverifikasi |
| 9 | Transition (CSS) | 0,6 detik transform (tersering, 4 kali) / 0,45 detik opacity (terukur di CSS) | cubic-bezier(.625,.05,0,1) (--ease-osmo, terukur di CSS) | Terverifikasi |
| 10 | Gerakan lain | tidak ada gerakan timed lain teramati (terverifikasi) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); filled 8/20.

## §12 — Catatan dan perbedaan
- Raw HTML vs browser (menunggu keputusan Moy): 4 `<video>`, 24 `<img>`, 1 `<h1>`, 0 `<iframe>` di HTML mentah. Literal "USD": 0 kali di HTML mentah.
- H1 mentah cocok dengan browser ("Built to grow & designed to stand out").
- Video mentah: 4 video ubin kerja (data-lazy-src /videos/kinto.mp4, /videos/praktijk.mp4, dan 2 lagi) — browser listing melaporkan 4 video "Unable to play media.".
- "2 plekken vrij vanaf januari 2027" 0 kemunculan di HTML mentah (dirender JS) — dibangun dari observasi browser.
- Terminal: OK — homepage 158.092 byte; CSS hanya inline `<style>` (67.788 karakter), tidak ada file CSS eksternal. Lihat "INSPEKSI TERMINAL" di prompt-final.
- Panel cookie tetap fixed kanan bawah saat scroll dan menutupi sebagian sudut kanan bawah footer; scroll TIDAK diblokir.
- Reload mempertahankan posisi scroll di footer, bukan kembali ke atas.
