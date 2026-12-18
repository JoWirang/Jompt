# Spesifikasi — Solstice Works 99 (#1008, batch 202)

## §1 Identitas
- Nama: Solstice Works 99
- URL: https://solsticeworks99.example
- Sumber: OnePageLove
- Nomor: #1008
- Batch: 202
- Tanggal observasi visual: 29 Nov 2026
- Tanggal inspeksi terminal: 29 Nov 2026

## §2 Ringkasan
Portfolio pribadi Solstice Works 99, Product Designer di Stripe. Latar biru terang (#0038FF) full-page grid, teks putih, tanpa menu nav konvensional. Sepertiga kanan viewport kosong biru solid di semua screenshot (bagian desain, bukan gagal muat). Semua sub-halaman adalah 404 error Next.js abu-abu terang yang sama. Tidak ada footer terlihat, tanpa email/alamat/telepon, tanpa cookie banner, tanpa video/iframe.

## §3 Struktur halaman
- index.html — header kecil + pernyataan intro besar + panel LAST PLAYED / NOTTINGHAM, UK / SAY HELLO / MAKE IT YOURS + SELECTED WORK + KIND WORDS + RECENTLY WATCHED. TANPA footer.
- pricing.html / about.html / blog.html / contact.html / careers.html — 404 Next.js yang sama (H1 "404" + H2 "This page could not be found."), tanpa header/nav/konten/footer situs.

## §4 Warna & tipografi
- Latar: biru terang #0038FF; teks putih; teks redup putih 75%.
- 404: latar abu-abu terang #e8e8e8, teks #111111.
- Font (terukur di CSS mentah): Bricolage Grotesque, Archivo Narrow, Geist, Geist Mono (+ fallback).
- Pernyataan intro 40px di build; label seksi 12px huruf kapital.
- Border-radius tersering di CSS: 50% (7×); font-size tersering: 11px (2×).

## §5 Komponen
- Header kiri atas: foto portrait kecil + "Solstice Works 99" + "Product Designer at Stripe".
- Kanan atas: tombol panel kontrol biru kecil.
- Panel samping: "LAST PLAYED" (musik), "NOTTINGHAM, UK" (jam + cuaca), "SAY HELLO" ("Email ↗"/"LinkedIn ↗"/"X ↗"), "MAKE IT YOURS" ("Redesign my site. I won’t take it personally." + "More controls").
- Daftar "SELECTED WORK" 7 item; "KIND WORDS" 1 testimoni terlihat (Alex Light, "01/04"); "RECENTLY WATCHED" poster film + "Letterboxd ↗".
- Panel catatan "heading level unverified" di atas homepage.

## §6 Konten & copy
- PENTING: level heading homepage TIDAK dilabeli di listing (no h1–h6) — SEMUA judul homepage dibangun sebagai teks biasa dengan panel catatan "heading level unverified", BUKAN sebagai heading dengan level tebakan. Homepage: 0 H1.
- Urutan visual: "Solstice Works 99" (header kecil); pernyataan intro "I work in Extensibility at Stripe, helping shape how developers and users extend our platform with apps and extensions."; label "LAST PLAYED", "NOTTINGHAM, UK", "SAY HELLO", "MAKE IT YOURS", "SELECTED WORK", "KIND WORDS", "RECENTLY WATCHED".
- "LAST PLAYED": "Babylon" / "David Gray" (setelah reload); "NOTTINGHAM, UK": "22:22", "10°C · Cloudy" — data live per kunjungan, bukan konten tetap.
- "SELECTED WORK": Tom Dixon — "W3 Awards ×4"; Belstaff — "W3 Awards ×3"; Somewhere Good — "Awwwards Honourable Mention"; Faber & Faber, White Cube, ParalympicsGB, BandAid 30 — "Archived"; tiga pertama ada "View site ↗". Daftar lengkap HANYA dari listing.
- "KIND WORDS": testimoni NAMA saja — Alex Light, "Founder & Managing Director", "01/04" (3 kutipan lain tidak terlihat/tidak dibuka; teks kutipan tidak dibangun).
- Dua paragraf intro DIRINGKAS (15+ tahun di agensi, ecommerce platform, fokus pengguna + detail kecil).
- Sub-halaman: H1 "404" + H2 "This page could not be found." (sama di kelima halaman).
- TANPA footer, TANPA email/alamat/telepon tampil, TANPA cookie banner.

## §7 Media
- 0 video, 0 iframe. Foto portrait kecil + poster film dibangun sebagai panel placeholder berlabel, bukan gambar.
- 0 elemen `<video>`, 0 `<img>`, 0 inline `<script>` di build.

## §8 Animasi & interaksi
- Gerakan tidak dapat diukur dari screenshot diam; durasi tidak diukur dari browser.
- Perubahan live antar kunjungan: jam 22:21 → 22:22; "LAST PLAYED" "Midnight City"/"M83" → "Babylon"/"David Gray".
- Load pertama hampir seluruhnya biru solid (1 gambar pending) lalu konten muncul — transien.
- Scroll berhenti dengan poster "RECENTLY WATCHED" masih terpotong dan tanpa footer terlihat.
- 17 keyframes di CSS mentah (lihat prompt-final).

## §8A
| # | Elemen | Durasi | Easing | Status |
| 1 | Vinyl spin (vinyl-spin) | 1,8 detik | linear | Terverifikasi |
| 2 | Colour drift (colour-drift) | 12 detik | ease-in-out | Terverifikasi |
| 3 | Brush colour (brush-colour) | 12 detik | step-end | Terverifikasi |
| 4 | Heartbeat (heartbeat) | 2,4 detik | ease-in-out | Terverifikasi |
| 5 | On-air (on-air) | 2,4 detik | ease-in-out | Terverifikasi |
| 6 | Radar (radar) | 2,8 detik | cubic-bezier(.2,.6,.4,1) | Terverifikasi |
| 7 | Cursor press (cursor-press) | 3,2 detik | ease-in-out | Terverifikasi |
| 8 | Wave (wave) | 4 detik | ease-in-out | Terverifikasi |
| 9 | Blink / glance (blink, glance) | 5 detik | ease-in-out | Terverifikasi |
| 10 | Tile entrance (tile-in) | 0,5 detik | cubic-bezier(.25,1,.5,1) | Terverifikasi |

## §9 Responsif
- Breakpoint CSS mentah: min-width 40/48/64/80/96rem; max-width 1023px; prefers-reduced-motion 2 aturan.
- Build memakai grid 2 kolom → 1 kolom di bawah 720px.

## §10 Aksesibilitas / SEO
- Judul tab semua halaman: "Solstice Works 99 • Product Designer".
- Homepage tanpa heading (sesuai observasi — level tidak terverifikasi); sub-halaman memakai H1 "404" + H2 seperti live.
- Panel placeholder foto/poster diberi label teks.
- 0 video/iframe di build.

## §11 Catatan build
- Marker `b202-base` tepat 1× di style.css. `node --check` lolos untuk script.js.
- Jam Nottingham di build diperbarui tiap 60 detik oleh script.js (zona Europe/London), meniru jam live situs.
- H1 per halaman: index 0, pricing 1, about 1, blog 1, contact 1, careers 1.
- Tidak ada token `USD` berdiri sendiri di HTML/CSS/JS build.

## §12 Perbedaan & hal yang belum terverifikasi
- §8A counts: V=10, B=0, X=0; filled 20/20.
- Homepage: level heading TIDAK terverifikasi — semua judul dibangun sebagai teks biasa + panel catatan.
- Sepertiga kanan viewport kosong biru solid di semua screenshot — bagian desain, bukan gagal muat.
- "LAST PLAYED" dan jam/cuaca Nottingham adalah data live per kunjungan (kunjungan pertama "Midnight City"/"M83", "22:21"; setelah reload "Babylon"/"David Gray", "22:22") — jangan diklaim sebagai konten tetap.
- Daftar "SELECTED WORK" lengkap HANYA dari listing (panel catatan).
- "KIND WORDS": hanya Alex Light (01/04) terlihat; 3 kutipan lain tidak dibuka.
- Load pertama hampir seluruhnya biru solid (1 gambar pending) lalu konten muncul — transien.
- Scroll berhenti dengan poster "RECENTLY WATCHED" masih terpotong dan tanpa footer terlihat.
- Semua 5 sub-halaman 404 Next.js yang sama, tanpa header/nav/footer situs.
- Raw vs browser (menunggu Moy): 0 `<video>`, 7 `<img>`, 0 `<h1>`, 0 `<iframe>`, literal "USD" 0× di HTML mentah — konsisten dengan tidak adanya H1 di homepage.
- Tujuan link "SAY HELLO" ("Email ↗"/"LinkedIn ↗"/"X ↗") TIDAK diikuti.
