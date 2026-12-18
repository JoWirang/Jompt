# SPESIFIKASI — Cinder Works Works (#693, Godly, batch 139)

Sumber: laporan inspeksi visual batch 139 (`inspeksi-visual-batch139-2026-11-28.md`, bagian ## #693) + inspeksi terminal 28 Nov 2026. Situs: https://cinderworksworks.example — studio desain industrial, furnitur & packaging NYC.

## 1. URL, redirect, tab title

| Halaman | URL diminta | URL akhir | Redirect | Tab title |
|---|---|---|---|---|
| Homepage | https://cinderworksworks.example | https://cinderworksworks.example | Tidak ada | "Cinder Works Works \| Industrial, Furniture & Packaging Design NYC" |
| Pricing | https://cinderworksworks.example | https://cinderworksworks.example | Tidak ada | "Cinder Works Works" |
| About | https://cinderworksworks.example | https://cinderworksworks.example | Tidak ada | "Cinder Works Works" |
| Blog | https://cinderworksworks.example | https://cinderworksworks.example | Tidak ada | "Cinder Works Works" |
| Contact | https://cinderworksworks.example | https://cinderworksworks.example | Tidak ada | "Cinder Works Works" |
| Careers | https://cinderworksworks.example | https://cinderworksworks.example | Tidak ada | "Cinder Works Works" |

## 2. Announcement bar, header/nav, loader, cookie, pop-up

- Announcement bar: tidak ada di homepage maupun sub-page.
- Header/nav: TIDAK ada header konvensional, top menu bar, atau logo bar di halaman mana pun. Navigasi homepage adalah ketiga panel besar itu sendiri: "Cinder Works Works" (H1, link), "Works" (H2, link), "More" (H2, link). Apakah header sticky tidak dapat diverifikasi — halaman tidak pernah bergerak saat di-scroll, dan tidak ada header bar.
- Loader/spinner: tidak ada spinner yang terlihat. Pada load pertama, viewport hanya menampilkan kata raksasa "Cinder Works Works" hitam di atas putih, tanpa konten lain, pada tiga observasi pertama; pada observasi berikutnya sudah menjadi kolase tiga panel. Setelah satu kali reload, kolase langsung muncul tanpa tahap kata raksasa.
- Cookie dialog / pop-up: tidak ada di homepage maupun sub-page. Tidak ada teks cookie atau tombol untuk dikutip.
- Halaman TIDAK scroll: seluruh homepage muat dalam satu viewport; scroll ~0.7 layar tidak menggerakkan apa pun.

## 3. Homepage — hero (kolase tiga panel)

Tidak ada hero konvensional dan tidak ada tombol CTA. Seluruh viewport adalah kolase putih tiga panel di atas foto latar (alt text: "Pastille Upholstery Collection by Cinder Works Works for DWR, Crop" — lantai kayu, kursi kuning mustard, kursi biru-putih terlihat di tepi).

- **H1 persis:** "Cinder Works Works"
- **H2 persis:** "Works", "More"
- Tagline di bawah panel "More": "Everything we imagine can be made."

### Panel 1 — "Cinder Works Works" (kiri)
Foto hitam-putih seorang pria berturtleneck hitam (alt text: "Hlynur Cinder Works Works on Radiator"). Konten mirip footer di kaki panel — lihat §5. Pada load pertama, label "Design" / "Furniture" terlihat di atas panel.

### Panel 2 — "Works" (tengah)
Heading "Works". Item pada load pertama, berurutan:
| Nama | Jenis | Tahun |
|---|---|---|
| AKUR | Table | 2024 |
| Sofa | Sofa | 2024 |
| Atli | Acoustic Wall Panels | 2025 |
| KIOSK | Kiosk | 2025 |
| Vicon | Camera | 2025 |
| Bluff | Chair | 2024 |
| Pastille | Upholstery Collection | 2024 |

Gambar yang terlihat: meja oranye terbakar, sofa krem, panel akustik merah, kursi biru, dan terpotong di tepi bawah panel: gambar kamera hitam dan gambar kursi cokelat muda.

Pada kunjungan kedua, teks halaman juga memuat "Featured" dan "Archive", serta caption lengkap karya: "Akur Table Collection for Glas Italia", "Cinder Works Works Composed Modular Sofa for DWR", "Acoustic Panels for Wolf Gordon", "Atli Lounge Chair for Wendelbo", "Modular Security Camera System for Vicon", "Bluff Outdoor Lounge for Heller". Yang terlihat di screenshot: empat caption pertama; "Featured", "Archive", dan caption Vicon ada di teks halaman tapi tidak terlihat di screenshot.

### Panel 3 — "More" (kanan)
Heading "More". Load pertama: gambar kursi putih di latar hitam, link "About", "Client List", "Awards", "Contact", "+ More", tagline "Everything we imagine can be made." di bawah gambar.

Kunjungan kedua: teks halaman memuat "On Furniture Design", "On Product Design", "On Packaging Design" (bukan "About"/"Client List"/"Awards"/"Contact"/"+ More"); ketiga link "On …" itu tidak terlihat di screenshot — hanya gambar kursi putih dan tagline.

## 4. Homepage berubah antar kunjungan — penting

Homepage TIDAK menampilkan konten identik pada setiap load dalam sesi ini, meski tidak ada yang diklik. Alasan perbedaan tidak dapat diverifikasi; versi mana yang terkini tidak dapat diverifikasi.

## 5. Footer (konten di kaki panel kiri)

Tidak ada elemen footer terpisah. Konten mirip footer ada di kaki panel "Cinder Works Works".

**Load pertama, persis:** "Visit" — "70 Greenpoint Ave, Brooklyn, NY 11222"; "Connect" — "hello@cinderworksworks.example", "+1 917 909 0770"; "Follow" — "Instagram", "LinkedIn", "Substack".

**Kunjungan kedua, persis:** "Visit" — "594 Broadway, Floor 2", "New York City 10012", "(+1) 212 9664040"; "Connect" — "New business:" "hello@cinderworksworks.example", "Press:" "hello@cinderworksworks.example"; "Follow" — "Instagram", "Linkedin", "Newsletter".

Tidak ada baris copyright, link legal, atau teks footer lain yang terlihat.

**Catatan inspeksi terminal:** HTML mentah yang diambil 28 Nov 2026 memuat versi kedua (Broadway / hello@cinderworksworks.example / hello@cinderworksworks.example / (+1) 212 9664040 / Newsletter) — 2× "Broadway", 2× "inquiry@cinderworksworks", 1× "press@cinderworksworks", 1× "212 966", 1× "Newsletter"; 0× "Greenpoint", 0× "studio@cinderworksworks", 0× "917 909", 0× "Substack". Build memakai versi kedua ini, dengan panel anotasi jujur soal versi pertama.

## 6. Harga

Tidak ada harga dan tidak ada mata uang di mana pun — homepage maupun sub-page.

## 7. Sub-page — kelima halaman adalah 404 polos yang identik

Setiap /pricing, /about, /blog, /contact, /careers menampilkan halaman putih polos yang sama, tanpa header, nav, footer, gambar, form, atau konten lain:

- Teks besar di kiri atas: "404"
- Di bawahnya: "Page not found."
- Di kiri bawah: "Go home" (link; tidak diklik)
- TIDAK ada H1 atau H2, tidak ada copy lain, tidak ada harga, tidak ada video, tidak ada cookie dialog, tidak ada pop-up di halaman mana pun.

## 8. Jumlah H1 per halaman

| Halaman | Jumlah H1 |
|---|---|
| Homepage | 1 ("Cinder Works Works") |
| Pricing | 0 |
| About | 0 |
| Blog | 0 |
| Contact | 0 |
| Careers | 0 |

## 9. Temuan inspeksi terminal (28 Nov 2026)

- Homepage: 78,480 byte (curl); 1 file CSS 55,601 karakter (`/dist/style-CwDMFsGS.css`); 1 tag `<style>` inline.
- **1 elemen <video> di HTML mentah** — kartu karya Vicon: `<video muted playsinline loop autoplay>` dengan sumber `vicon-lo.mp4` (media_optimised, 1440). Observasi browser TIDAK melihat pemutar video apa pun — video ini direkam di sini untuk verifikasi Moy; build memakai panel berlabel, bukan elemen `<video>` (aturan build 0 video).
- Font: haas-grotesk-ds-pro (display, `--font-disp`) dan haas-grotesk-tx-pro (teks) — file woff2 di /dist/. Font tidak diunduh; build memakai tumpukan fallback sistem.
- H1 di HTML mentah: `<h1 class="font-disp font-medium m-auto text-[23vw] lg:text-[20vw] menu-logo">Cinder Works Works</h1>` — 23vw mobile, 20vw ≥1024px (lg), font-medium, rata tengah (m-auto). Cocok dengan observasi browser.
- Class "to-load" muncul 19× di HTML mentah (termasuk `<html class=" to-load group/doc">`) — konsisten dengan tahap kata raksasa saat load pertama.
- Transisi terukur: all .2s; all .3s; box-shadow .3s; height .35s cubic-bezier(.4,0,.2,1) + width .35s cubic-bezier(.4,0,.2,1); opacity .2s; opacity .3s; opacity .4s ease-in-out + transform .4s ease-in-out; opacity 1s; opacity 1s + visibility 1ms 1s; transform .2s .1s + opacity .2s .1s; transform .3s; transform .3s + opacity .3s; width .2s. Duration class: duration-500 (1×). transition-duration: .5s (5×), .15s (1×).
- Animasi: hanya dari pustaka pemutar video plyr — .2s plyr-popup, .3s plyr-fade-in, 1s linear infinite plyr-progress. Keyframes: plyr-fade-in, plyr-popup, plyr-progress saja.
- Easing: cubic-bezier(.4,0,.2,1) 3×; ease 3×; ease-in-out 3×; ease-in 1×; cubic-bezier(.54,.15,.15,1) 1×; ease-out 1×; cubic-bezier(.85,0,.45,.85) 1×.
- Breakpoint: 48rem (768px), 64rem (1024px), 80rem (1280px), 96rem (1536px), 120rem (1920px), 40rem, 480px, 1024px, 768px; juga media aspect-ratio 2/1.1 dan 3/2.
- Radius: 2.5px (6×), 100% (5×), 100px (4×), 2px (3×), 8px (2×).
- Ukuran font di CSS: 13px (5×), 7.33vw (2×), 15px (2×), 21px (2×), 7vw, 23vw (H1), 60px, 90px, 16vw, 20vw (H1 lg), 9px, 18px, 11px.
- Warna di CSS sebagian besar dari gaya pemutar plyr: #00b2ff (17×), #4a5464 (6×), #728197 (4×), #dcdfe5 (2×), #212121, #e3e3e3, #b0b0b0, #23282f, #c1c8d1. Situs sendiri dominan hitam-putih.
- Loader/spinner: 0 "loader", 0 "spinner" di CSS. Cookie: 0 "cookie" di HTML mentah.
- Folder /tmp/atlason-cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## 10. Build

- Homepage: satu viewport, tiga panel kolase, TIDAK scroll (100vh, overflow hidden). Panel kiri: foto potret (panel berlabel) + blok kontak versi kedua + panel anotasi soal versi pertama. Panel tengah: daftar Works (7 item, nama + jenis + tahun load pertama; caption lengkap kunjungan kedua dicantumkan di mana terverifikasi). Kartu Vicon dibangun sebagai panel berlabel video (bukan elemen `<video>`). Panel kanan: gambar kursi putih (panel berlabel), link "On Furniture Design" / "On Product Design" / "On Packaging Design" (teks halaman kunjungan kedua + HTML mentah), tagline "Everything we imagine can be made."
- Tahap kata raksasa saat load pertama: dibangun sebagai overlay intro yang memudar saat load (transisi opacity 1s dari CSS terukur) — pilihan build, dicatat di laporan beda.
- Sub-page: kelima file berisi halaman 404 polos yang identik — "404", "Page not found.", link "Go home" — tanpa H1, tanpa header/footer.
- 0 video, 0 gambar, 0 inline script; marker b139-base 1× di style.css.

## §8A — Durasi & Easing (animasi terukur)

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Intro kata raksasa (to-load) | class "to-load" 19× di HTML mentah; transition opacity 1s ada di CSS | tidak tercatat | terverifikasi |
| 2 | Transisi panel (hover) | all .2s; all .3s ada di CSS | tidak tercatat | terverifikasi |
| 3 | Transisi gambar Works | opacity .3s; transform .3s ada di CSS | tidak tercatat | terverifikasi |
| 4 | Video kartu Vicon | 1 <video> di HTML mentah; muted, playsinline, loop, autoplay | tidak tercatat | terverifikasi |
| 5 | Loader/spinner | 0 loader/spinner di CSS | tidak tercatat | terverifikasi |
| 6 | Header sticky | tidak ada header bar di halaman (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 7 | Cookie dialog | 0 "cookie" di HTML mentah | tidak tercatat | terverifikasi |
| 8 | Font/ukuran H1 | H1 "Cinder Works Works" font-disp (haas-grotesk-ds-pro), medium, 23vw HP / 20vw lg | tidak tercatat | terverifikasi |
| 9 | Animasi pemutar video (plyr) | plyr-popup .2s; plyr-fade-in .3s; plyr-progress 1s infinite | linear (plyr-progress) | terverifikasi |
| 10 | Breakpoint layout | 48/64/80/96/120rem di CSS | tidak tercatat | terverifikasi |
| 11 | Scroll halaman | tidak ada scroll — viewport tetap (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 12 | Transisi link panel More | tidak tercatat | tidak tercatat | tidak terverifikasi |

§8A: 12 baris (11V/0B/1X), sel Durasi/Easing terisi 12.

## 12. Perbedaan & catatan jujur

- Homepage menampilkan DUA versi konten berbeda antar load (kontak Greenpoint vs Broadway; link About/Client List/Awards/Contact vs On Furniture/Product/Packaging Design; caption karya pendek vs lengkap). Build memakai versi kedua (yang juga ada di HTML mentah terminal) + panel anotasi soal versi pertama. Tidak ada versi yang terverifikasi sebagai yang terkini.
- Video Vicon ada di HTML mentah (autoplay, muted, loop) tapi tidak terlihat sebagai pemutar di observasi browser — dicatat untuk verifikasi Moy; build memakai panel berlabel.
- Animasi plyr (.2s/.3s/1s) berasal dari pustaka pemutar video; pemutarnya sendiri tidak terlihat di observasi browser.
- Tidak ada harga, tidak ada mata uang, tidak ada cookie, tidak ada loader.
- Preview tidak dibuat — atas perintah Jo 25 Nov 2026, preview tidak lagi digenerate.
