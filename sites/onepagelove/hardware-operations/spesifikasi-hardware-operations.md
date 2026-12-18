# Spesifikasi — Lumen Craft 47 (batch 217, #1083)

Situs: https://lumencraft47.example — portofolio Vincent Wagner ("Product Visualization & Animation"). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: header off-white pucat: titik hijau "Available for new projects" + titik merah "Currently offline" + "→ hello@lumencraft47.example"; hero video "Unable to play media." (objek mekanik 3D gelap yang meledak) → panel berlabel; LEVEL heading TIDAK tercatat di laporan — semua baris display dibangun sebagai teks biasa + panel catatan, TANPA H1 di mana pun (index H1 count 0).
- Seksi: "Visualizing future relics *", "01 — INFORMATION", "02 — CLIENTS", "03 — SERVICES" (Still / Video / Interact), "04 — CONTACT", "Let's talk"; footer: catatan "*) Great products…", alamat "VINCENT WAGNER, SCHOENBRUNNER STRASSE 59–61/23, 1050 VIENNA", "LinkedIn ↗" / "Instagram ↗" / "IMPRINT" / "PRIVACY" / "GTC" (listing-only); jam/cuaca Vienna live (DATA LIVE — nilai tidak di-hardcode, jam JS).
- Semua 5 sub-halaman (/pricing, /about, /blog, /contact, /careers) 404 yang sama: "404" + "PAGE NOT FOUND" (teks biasa) + "← BACK TO Lumen Craft 47" + header/footer yang sama.
- Video: 1 di listing (hero, "Unable to play media"); 0 di HTML mentah. Iframe: 0.

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama.
- `style.css`, `script.js` — gaya + jam live Vienna (Europe/Vienna, 1 detik).

## §3 Homepage
- Header: titik hijau "Available for new projects"; titik merah "Currently offline"; kanan atas "→ hello@lumencraft47.example".
- Hero: panel video gelap (objek mekanik 3D meledak); first load hero pucat/kosong, listing menampilkan video "Unable to play media."; setelah reload hero sempat berupa persegi hitam solid selebar penuh.
- "Visualizing future relics *" (teks biasa, kecil, atas seksi information).
- "01 — INFORMATION" (teks biasa); "Hi, I am Vincent. I create product visualization and animations."; ringkasan: Vincent belajar product design, bekerja di Vienna dan London, kini fokus pada visualisasi produk 3D.
- "02 — CLIENTS" (teks biasa); ringkasan: bekerja dengan berbagai klien, membantu mereka bercerita lewat visual 3D; marquee klien (nama tidak tertangkap jelas — tidak dibangun).
- "03 — SERVICES" (teks biasa); "Stills and video for product launches, advertising and social media."; "Still" / "Video" / "Interact" (teks biasa); ringkasan: still images untuk launch/iklan/media sosial; video/moving images termasuk explainer dan product films; pengalaman produk interaktif untuk web dan media sosial, dibuat dengan partner lama.
- "04 — CONTACT" (teks biasa); "Let's talk" (teks biasa); "Send me a mail. Let's find out if I'm the right person for your project."; tombol "Send me a mail."
- Footer: "*) Great products facilitate a meaningful human experience and stand the test of time. I aim to do my part in bringing these products to life and getting them in front of the people who need to see them."; "VINCENT WAGNER, SCHOENBRUNNER STRASSE 59–61/23, 1050 VIENNA"; jam/cuaca Vienna live (nilai tidak di-hardcode); "LinkedIn ↗", "Instagram ↗", "IMPRINT", "PRIVACY", "GTC" (listing-only).
- Panel catatan: semua baris display adalah teks biasa karena laporan tidak mencatat level heading.

## §4 Sub-halaman
- Semua 5 sub-halaman 404 template yang sama: teks besar "404" dan "PAGE NOT FOUND" (teks biasa, BUKAN heading), link "← BACK TO Lumen Craft 47", header/footer yang sama seperti homepage, tanpa heading atau copy pendek lain di atas.

## §5 Media dan animasi — ringkasan
- Video: 1 di listing (hero, "Unable to play media."); 0 di HTML mentah (video di-inject JS — class .reel-video ada di CSS). Iframe: 0. Gambar mentah: 0 `<img>`.
- Mekanisme 3D hero berubah sudut/posisi antar screenshot atas tanpa scroll — konsisten dengan video/animasi yang diputar. Jam footer ikut berubah (live).
- Marquee klien: animasi scroll 28s linear infinite (.clients .marquee).

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "GT Pressura Extended", "Geist Mono".
- Warna: --bg-2 #DDD9D3; --ink #0E0E0E; --ink-2 #1a1a1a; --muted #6A6862; hijau #2cc956 (titik available); merah #ff5343 (titik offline); kuning #f5c842.
- Container: max-width 1720px. Breakpoint: max-width 1100px / 900px / 640px. `prefers-reduced-motion: reduce` TIDAK ADA.

## §7 Animasi — ringkasan
- Keyframes (4): fade-in 0.5s ease-out both; fade-up 0.7s cubic-bezier(0.16,1,0.3,1) 0.1s both; scroll 28s linear infinite (marquee); preloader-spin 2s linear infinite (#preloader, position:fixed inset:0).
- Transisi tersering: opacity 0.2s (2×); opacity/transform 0.7s cubic-bezier(0.16,1,0.3,1); transform 0.35s cubic-bezier(0.2,0.7,0.2,1); padding-left 0.35s cubic-bezier(.2,.7,.2,1), color 0.25s.
- Easing tersering: cubic-bezier(0.16,1,0.3,1) (3×), linear (3×).
- Elemen fixed di CSS: #preloader, #cursor-gizmo, #cursor-dot. Header BUKAN fixed/sticky di CSS (tidak ada `<header>`/`<nav>` di HTML mentah — header di-render JS).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | fade-up 0.7s cubic-bezier(0.16,1,0.3,1) 0.1s both | 0,7 detik | cubic-bezier(0.16,1,0.3,1) | Terverifikasi |
| 2 | fade-in 0.5s ease-out both | 0,5 detik | ease-out | Terverifikasi |
| 3 | scroll 28s linear infinite (marquee .clients) | 28 detik | linear | Terverifikasi |
| 4 | preloader-spin 2s linear infinite (#preloader) | 2 detik | linear | Terverifikasi |
| 5 | Transisi tersering opacity 0.2s | 0,2 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 6 | 0 <video> di HTML mentah (listing browser: 1 video "Unable to play media") | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |
| 7 | Video hero tidak dapat diputar ("Unable to play media") | video tidak dapat diputar (terverifikasi di browser) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 8 | Seksi WORK + KIND WORDS hilang setelah reload (konten berubah antar load) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 9 | Jam/cuaca Vienna live (interval tidak diketahui) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | Hero hitam/blank sesaat setelah reload (tanpa durasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=7, B=3, X=0. Filled: 14/20.

## §9 Media
- Video: 0 di HTML mentah; 1 di listing ("Unable to play media."). Iframe: 0. Gambar mentah: 0 `<img>`.

## §10 Testimoni
- TANPA nama testimoni terverifikasi: setelah reload tidak ada seksi testimoni / "KIND WORDS" di listing atau teks — tidak ada nama yang dicatat. Teks testimoni tidak dikutip.

## §11 Harga
- TANPA harga: situs portofolio, bukan toko. Tidak ada produk atau harga.

## §12 Catatan dan perbedaan
- **WORK + KIND WORDS hanya sebelum reload:** sebelum reload, scrolling menampilkan seksi "WORK" dan "KIND WORDS" tambahan dan "CONTACT" bernomor 06; setelah reload listing/teks hanya menampilkan 01 INFORMATION, 02 CLIENTS, 03 SERVICES dan 04 CONTACT, tanpa entri work atau testimoni. Nama work/testimoni dari kilasan sebelum reload tidak tertangkap jelas dan TIDAK dilaporkan — tidak dibangun.
- **Raw HTML (terminal):** homepage 9.161 byte (shell tipis, konten di-render JS); 0 H1 / 0 H2 / 0 H3; 0 tag `<video>` (vs 1 di listing browser); 0 `<iframe>`; 0 `<img>`; 0 literal "USD"; ada `<div id="preloader">`; TIDAK ada "WORK" / "KIND WORDS" di HTML mentah; TIDAK ada `<header>` / `<nav>` di HTML mentah.
- **Jam/cuaca Vienna live:** nilai waktu/cuaca saat observasi (sekitar Sun, 03:56, −2°C, Overcast, Humidity 77%, PM2.5 16 µg/m³) adalah DATA LIVE — nilai tidak di-hardcode; jam dibangun sebagai jam JS (Europe/Vienna).
- **Tab title semua halaman:** "Vincent Wagner — Product Visualization & Animation". Tidak ada redirect.
- **§8A counts:** V=7, B=3, X=0. Filled: 14/20.
