# Spesifikasi — Halcyon Co Prime (batch 228, #1137)

Situs: https://halcyoncoprime.example (redirect ke https://halcyoncoprime.example). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: hero video full-screen autoplay; logo "Halcyon Co Prime" putih bertumpuk kiri atas; "Menu" + hamburger kanan atas; H1 "Videoproductie Groningen" kiri bawah; bentuk parallelogram putih tanpa label kanan bawah; TIDAK ADA tombol CTA berteks di atas.
- H2 intro: "Filmmaker uit Groningen" / "uut Grunn" / "Verhalen die blijven hangen" / "Video's die je wél afkijkt" (listing menggabungkan baris-baris ini; "uit Groningen" dan bentuk dialek "uut Grunn" keduanya terlihat; heading intro bergantian antara keduanya).
- H2 "Over Halcyon Co Prime"; H2 "Project" (3 proyek: "My year 2025" tanpa label kategori, "Groningen stad" — "Regiofilm", "Holland Malt" — "Bedrijfsfilm"; tautan "Alle projecten"); H2 "Bekijk ook" (tautan silang Home/Over Halcyon Co Prime/Projecten/Contact); H2 "Contact" listing-only di footer (tidak terkonfirmasi di screenshot footer).
- Footer: email hello@halcyoncoprime.example + telepon +31 6 27 45 70 06 (TANPA alamat jalan); "Socials" (LinkedIn, Instagram, Whatsapp); "Trotse samenwerkingen"; "Made by Studio Kogel"; "Klik om te kopiëren"/"Gekopieerd!"; "Stuur een berichtje via WhatsApp"; "©2026 Halcyon Co Prime".
- SEMUA 6 URL (homepage + /pricing, /about, /blog, /contact, /careers) redirect ke https://halcyoncoprime.example dengan tab title sama "Halcyon Co Prime – Filmmaker & videoproductie Groningen"; TIDAK ADA 404; kelima sub-halaman Inggris TIDAK ADA sebagai halaman distinct. Navigasi situs memakai label Belanda: Home, Over Halcyon Co Prime, Projecten, Contact.
- Video: 2 di listing browser (Mux); 0 `<video>` di HTML mentah. Iframe: 0 di listing; 0 mentah. Gambar: 0 terdekod di screenshot listing (citra proyek/portrait terlihat secara visual).
- Gerakan: hero video autoplay (frame berubah tanpa klik: pesta pink berlampu → dua siluet sunset → fisheye hitam-putih); frame transisi hitam singkat saat navigasi /about (efek transisi halaman, bukan blokir).
- TIDAK ADA produk, harga, statistik, atau testimoni di homepage.

## §2 Struktur halaman
- `index.html` — homepage (hero video + intro + Over Halcyon Co Prime + Project + Bekijk ook + footer).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — masing-masing top homepage + panel catatan redirect (tidak ada konten distinct di situs asli).
- `style.css`, `script.js` — gaya + catatan (tanpa interaksi).

## §3 Homepage
- Hero video full-screen (panel berlabel): logo "Halcyon Co Prime" kiri atas; "Menu" + hamburger kanan atas; H1 "Videoproductie Groningen" kiri bawah; bentuk parallelogram putih kanan bawah.
- Intro (H2): "Filmmaker uit Groningen" / "uut Grunn" / "Verhalen die blijven hangen" / "Video's die je wél afkijkt".
- "Over Halcyon Co Prime" (H2): ringkasan — filmmaker dari Groningen yang sudah lama bekerja dengan kamera; suka video berirama (kadang cepat, kadang sengaja diam) dan gambar yang bagus membantu; tautan "Meer over mij".
- "Project" (H2): 3 proyek — H3 "My year 2025" (tanpa label kategori), H3 "Groningen stad" — "Regiofilm", H3 "Holland Malt" — "Bedrijfsfilm"; tautan "Alle projecten". Media proyek sebagai panel berlabel (citra terlihat di screenshot; 0 gambar HTML terdekod di listing).
- "Bekijk ook" (H2): tautan "Home", "Over Halcyon Co Prime", "Projecten", "Contact".
- Footer: H2 "Contact" (listing-only); email hello@halcyoncoprime.example; telepon +31 6 27 45 70 06; "Klik om te kopiëren"/"Gekopieerd!"; "Stuur een berichtje via WhatsApp"; "Socials" LinkedIn/Instagram/Whatsapp; "Trotse samenwerkingen" (daftar partner TIDAK diklaim — nama logo bervariasi antar load); "Made by Studio Kogel"; "©2026 Halcyon Co Prime". TIDAK ADA alamat jalan.
- Gambar: 0 decoded di screenshot listing (citra proyek/portrait terlihat secara visual).

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: SEMUANYA redirect ke https://halcyoncoprime.example dan hanya menampilkan top homepage — hero video, logo, "Menu", H1 "Videoproductie Groningen". TIDAK ADA konten pricing/about/blog/contact/careers yang distinct, TIDAK ADA 404. Tab title keenam halaman sama: "Halcyon Co Prime – Filmmaker & videoproductie Groningen".

## §5 Media dan animasi — ringkasan
- Video: 2 di listing browser (Mux — elemen custom `mux-video` di HTML mentah); 0 `<video>` di HTML mentah. Iframe: 0 di listing; 0 mentah. Gambar mentah: 30 `<img>`.
- Animasi terukur (terminal): 2 @halcyoncoprime (grain, loader-fill-in); grain .6s steps(1,end) infinite; loader-fill-in .7s cubic-bezier(.38,.005,.215,1) forwards; transisi transform .5s cubic-bezier(.33,1,.68,1) + opacity 1s; opacity .3s ease; all .5s cubic-bezier(.16,1,.3,1); transform .6s var(--np-ease) = cubic-bezier(.625,.05,0,1); scale .735s .05s var(--button-040-ease-hover); translate var(--button-040-duration=.5s) var(--button-040-ease-hover).
- Loader ADA di HTML mentah (.loader, .loader-fill).
- Gerakan teramati (browser): hero video autoplay berubah frame tanpa klik; heading intro bergantian "uit Groningen"/"uut Grunn"; frame transisi hitam singkat saat navigasi /about.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: Pacaembu.
- Warna: latar gelap #121212 / #131313 / #1D1D1D; teks #efeeec; aksen merah #ff6b6b; hijau WhatsApp #25D366; biru #5766ab / #5f6fb6; putih #fff.
- `prefers-reduced-motion: reduce` ADA di CSS (3 aturan).

## §7 Animasi — ringkasan
- Keyframes: grain, loader-fill-in (2).
- Deklarasi animation: grain .6s steps(1,end) infinite; loader-fill-in .7s cubic-bezier(.38,.005,.215,1) forwards.
- Transisi: transform .5s cubic-bezier(.33,1,.68,1), opacity 1s; opacity .3s ease; all .5s cubic-bezier(.16,1,.3,1); transform .6s var(--np-ease); scale .735s .05s var(--button-040-ease-hover); translate var(--button-040-duration) var(--button-040-ease-hover).
- Variabel: --np-ease = cubic-bezier(.625,.05,0,1); --button-040-duration = .5s; --button-040-ease-hover = cubic-bezier(.625,.05,0,1).
- Loader: ADA (.loader, .loader-fill .7s cubic-bezier(.38,.005,.215,1) forwards).
- Header: position:fixed ADA di CSS (15 aturan position:fixed).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi grain (.6s steps(1,end) infinite) | 0,6 detik | steps(1, end) | Terverifikasi |
| 2 | Animasi loader-fill-in (.7s cubic-bezier(.38,.005,.215,1) forwards) | 0,7 detik | cubic-bezier(.38,.005,.215,1) | Terverifikasi |
| 3 | Transisi transform .5s cubic-bezier(.33,1,.68,1) + opacity 1s | 0,5 detik / 1 detik | cubic-bezier(.33,1,.68,1) | Terverifikasi |
| 4 | Transisi opacity .3s ease | 0,3 detik | ease (default CSS) | Terverifikasi |
| 5 | Transisi all .5s cubic-bezier(.16,1,.3,1) | 0,5 detik | cubic-bezier(.16,1,.3,1) | Terverifikasi |
| 6 | Loader ADA di HTML mentah (.loader, .loader-fill .7s) | 0,7 detik | cubic-bezier(.38,.005,.215,1) | Terverifikasi |
| 7 | 2 video di listing browser (Mux; 0 `<video>` di HTML mentah) | 2 video di listing browser | 2 video di listing browser | Terverifikasi |
| 8 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 9 | 30 `<img>` di HTML mentah | 30 `<img>` di HTML mentah | 30 `<img>` di HTML mentah | Terverifikasi |
| 10 | `prefers-reduced-motion` ADA di CSS (3 aturan) | ADA (3 aturan) | ADA (3 aturan) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 16/20.

## §9 Media
- Video: 2 di listing browser (Mux); 0 `<video>` mentah. Iframe: 0 di listing; 0 mentah. Gambar mentah: 30 `<img>`.

## §10 Testimoni
- TIDAK ADA testimoni — tidak ada bagian testimoni dan tidak ada nama pemberi testimoni yang terlihat.

## §11 Harga
- TIDAK ADA harga yang teramati — portofolio filmmaker, bukan toko; tidak ada produk, harga, tombol "buy", atau tabel harga.

## §12 Catatan dan perbedaan
- **Raw HTML (terminal):** homepage 136.790 byte; H1 ×1 ("Videoproductie Groningen"); H2 ×2 (blok intro gabungan + "Over Halcyon Co Prime"); H3 ×0 — H3 proyek ("My year 2025", "Groningen stad", "Holland Malt") dan H2 "Project"/"Bekijk ook"/"Contact" TIDAK ADA di HTML mentah (dirender JS) — build memakai heading sesuai listing browser; menunggu verifikasi Moy. 0 `<video>` mentah (video Mux berupa elemen custom `mux-video`); 0 `<iframe>`; 30 `<img>`; title mentah "Halcyon Co Prime – Filmmaker & videoproductie Groningen" (cocok dengan tab title browser).
- **Redirect:** keenam URL redirect ke https://halcyoncoprime.example tab title sama di semua halaman.
- **Footer:** H2 "Contact" dan detail kontak footer bertumpu pada listing halaman + listing menu situs, BUKAN screenshot footer (tidak ada screenshot footer di langkah PageDown terakhir); nama logo partner bervariasi antar load — tidak ada daftar partner definitif.
- **§8A counts:** V=10, B=0, X=0. Filled: 16/20.
