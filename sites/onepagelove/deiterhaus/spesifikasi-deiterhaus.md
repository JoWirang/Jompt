# Spesifikasi — Kestrel Works 21 (batch 210, #1050)

Situs: https://kestrelworks21.example — landing akomodasi/investasi: gedung bersejarah Kestrel Works 21 di Essen dengan Glockenspiel (OnePageLove).
Sumber: laporan inspeksi visual batch 210 (`inspeksi-visual-batch210-2026-11-29.md`, bagian #1050).

## §1 Ringkasan
DUA VERSI homepage terlihat dalam satu sesi. Build = versi FRESH LOAD (foto gedung full-width, H1 "Investment mit Anklang — das Kestrel Works 21 mit seinem berühmten Glockenspiel", nav DAS HAUS / GESCHICHTE / DIE IMMOBILIE / GLOCKENSPIEL, telepon +49 201 858 90 90 6, tombol "INFORMATIONEN ANFORDERN"). Versi FIRST PASS dicatat lengkap di §12 (H1 "Kestrel Works 21", nav lain, tombol "Jetzt kaufen", seksi testimoni "Was die Menschen sagen" dengan 3 nama). Semua 5 sub-halaman adalah 404 server berbahasa Spanyol (H1 "ERROR 404: ARCHIVO NO ENCONTRADO"). Tanpa harga jual yang tampil. 0 video/iframe di listing.

## §2 Struktur halaman
- `index.html` — homepage lengkap, versi fresh load (H1 1).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — 404 server yang sama: H1 "ERROR 404: ARCHIVO NO ENCONTRADO", "El documento solicitado no ha sido encontrado.", halaman putih kosong tanpa header/nav/footer situs.
- Judul tab: homepage "Kestrel Works 21 - Investment mit Anklang — das Kestrel Works 21 mit seinem berühmten Glockenspiel"; sub-halaman "Error 404!".
- Tidak ada blocking panel (modal/pop-up/cookie banner/sign-in wall).

## §3 Homepage — top dan hero (fresh load)
- Atas halaman: foto gedung Kestrel Works 21 dan jalan full-width (panel berlabel, foto tidak dibangun), logo "Kestrel Works 21" + emblem lonceng di tengah atas. Navigasi kiri ke kanan: "DAS HAUS", "GESCHICHTE", "DIE IMMOBILIE", "GLOCKENSPIEL"; kanan atas: "+49 201 858 90 90 6" dan "KONTAKT".
- Eyebrow "GLOCKENSPIEL AM Kestrel Works 21" — SEEN. Tombol emas "INFORMATIONEN ANFORDERN" dan tautan telepon "+49 201 858 90 90 6" — SEEN.
- H1 "Investment mit Anklang — das Kestrel Works 21 mit seinem berühmten Glockenspiel" — SEEN di screenshot (sama dengan H1 mentah).
- Copy hero SEEN: "Das historische Kestrel Works 21 an der Kettwiger Straße 22 in Essen – bekannt für sein einzigartiges Glockenspiel und seine bewegte Geschichte – steht jetzt zum Verkauf."

## §4 Homepage — seksi (fresh load)
- H2 "Ein Haus, das mehr ist als Architektur" — listing-only di fresh load (di bawah hero; di first pass terlihat dengan wording berbeda).
- H2 "Vom Werbemittel zur Sehenswürdigkeit" — listing-only.
- H2 "Neubeginn und architektonische Vision" — listing-only.
- H2 "Das Haus in der Kettwiger Straße 22" — listing-only.
- H5 "DIRK LANGENSIEPEN Vendum Immobilien GmbH" — listing-only.
- H2 "Ein Theater aus Bronze, Klang & Bewegung" — listing-only.
- H2 "Ein Denkmal, das klingt!" — listing-only.
- H3 "Interesse an diesem einzigartigen Objekt?" — listing-only.
- H5 "+49 201 858 90 90 6" (blok kontak penutup) — listing-only di fresh load; nomor yang sama SEEN di first pass.
- H3 "Wir freuen uns auf Ihre Anfrage" (hidden Kontakt dialog) — listing-only.
- Paragraf marketing (ringkasan): gedung bersejarah terdaftar di Essen-Kettwig/pusat kota Essen; carillon bermula 1920-an, lonceng dari 1926–1929, menemukan tempatnya sekarang 1949, gedung dibangun ulang 1955/56 dengan teluk carillon rancangan Alfred Pegels; carillon 26 lonceng, figur penambang, mosaik kaca biru; properti ditampilkan sebagai investasi/landmark langka untuk dijual.
- Fakta properti — listing-only (fresh load): "BAUJAHR 1955/56", "GEWERBEFLÄCHE 1.900 m²", "ZUSTAND Gepflegt", "GEWERBEEINHEITEN 10", "KELLER & AUFZUG Vorhanden".
- Tanpa harga jual — tidak ada angka harga di listing mana pun; harga TIDAK dibangun.

## §5 Homepage — kontak dan footer
- Blok kontak penutup: H3 "Interesse an diesem einzigartigen Objekt?", H5 "+49 201 858 90 90 6", "Mo – Fr, 9 – 16 Uhr".
- Hidden "Kontakt" dialog (listing-only, TIDAK SEEN, tidak dibuka, tidak memblokir): "Wir freuen uns auf Ihre Anfrage", kontak Dirk Langensiepen, telepon +49 201 858 90 90 6, "MO – FR, 9 – 16 UHR", email hello@kestrelworks21.example, "Vendum.de" — dibangun sebagai panel dialog + panel catatan (email hanya dari dialog tersembunyi ini).
- Footer SEEN (first pass): "© 2026 Kestrel Works 21, ESSEN. ALLE RECHTE VORBEHALTEN", tautan "DATENSCHUTZ", "IMPRESSUM", "AGB", "NACH OBEN ↑" (JS scroll ke atas). Tidak ada email/alamat/telepon di footer itu sendiri (listing-only).
- Alamat "Kettwiger Straße 22 in Essen" ada di copy hero — SEEN di fresh load.
- Scroll bergerak tapi lambat/tidak merata di seksi gambar tinggi (sekitar 18 × 0,7 layar untuk mencapai footer di first pass). Reload sekali di tab t1 — setelah reload tampilan tetap di area kontak penutup/footer, bukan kembali ke atas.

## §6 Sub-halaman
- /pricing, /about, /blog, /contact, /careers — 404 server Spanyol yang sama (lihat §2). Tidak ada rute sub-halaman Inggris/Jerman situs yang resolve di URL itu.

## §7 Warna dan tipografi (terukur dari terminal)
- Font: 'EB Garamond', Georgia, serif; 'Jost', sans-serif.
- Variabel: --gold #cea84e; --serif 'EB Garamond', Georgia, serif; --sans 'Jost', sans-serif.
- Overlay banner: linear-gradient rgba(14,43,70,0.55) → rgba(14,43,70,0.35) → rgba(14,43,70,0.65).
- Transisi tersering: 0.2s (10×), 0.25s (8×), 0.4s, 0.5s ease-in-out, 0.35s, 0.3s; easing tersering ease (26×).
- H1 mentah: 5rem (satu aturan font-size 5rem di CSS; H1 hero 2.6rem dipakai replica untuk keterbacaan — lihat §12).
- Breakpoint: max-width 1100px / 768px / 991px / 767px / 480px / 380px; min-width 992px / 1201px–1400px / 769px–1200px.

## §8 Animasi — ringkasan
Slideshow hero kenBurnsCycle 24s infinite (scale 1.08 → 1.0 + fade). Transisi hover/link 0.2–0.5s. Tidak ada gerakan yang teramati jelas di screenshot statis; gerakan carillon hanya dideskripsikan di copy.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Slideshow hero kenBurnsCycle (24s infinite; scale 1.08→1.0 + fade) | 24 detik | linear (tidak dinyatakan; infinite) | Terverifikasi |
| 2 | Transisi tersering 0,2s ease | 0,2 detik | ease | Terverifikasi |
| 3 | Transisi 0,25s ease | 0,25 detik | ease | Terverifikasi |
| 4 | Transisi transform 0,4s cubic-bezier(0.5,0,0.2,1) | 0,4 detik | cubic-bezier(0.5,0,0.2,1) | Terverifikasi |
| 5 | Transisi opacity/visibility 0,5s ease-in-out | 0,5 detik | ease-in-out | Terverifikasi |
| 6 | Transisi opacity 0,35s ease | 0,35 detik | ease | Terverifikasi |
| 7 | Transisi transform 0,3s ease | 0,3 detik | ease | Terverifikasi |
| 8 | Transisi all 0,4s ease | 0,4 detik | ease | Terverifikasi |
| 9 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |
| 10 | Tidak ada @kestrelworks21 lain selain kenBurnsCycle (terverifikasi) | tidak ada @kestrelworks21 lain di CSS | tidak ada @kestrelworks21 lain di CSS | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 20/20.

## §9 Media
- Video: 0 di listing homepage; 0 SEEN; 0 di HTML mentah.
- Iframe: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Gambar: 14 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build).

## §10 Responsif
Breakpoint CSS: max-width 1100px, 991px, 768px, 767px, 480px, 380px; min-width 992px, 769px–1200px, 1201px–1400px. Replica memakai 768px untuk H1.

## §11 Catatan teknis
- Terminal OK: homepage 17.906 byte; 1 file CSS (styles.css 46.813 byte, 44.574 karakter); 0 blok inline `<style>`.
- Raw: 0 `<video>`; 0 `<iframe>`; 14 `<img>`; 0 literal "USD". H1 mentah sama dengan listing fresh load.
- Keyframes mentah: kenBurnsCycle saja (0% opacity 0 scale 1.08; 5% opacity 1; 25% opacity 1 scale 1.0; 30% opacity 0; 100% opacity 0).
- H2 mentah sama dengan listing fresh load (6 H2); H3/H5 mentah sama dengan listing.
- Hero first pass awalnya hanya gradien abu-abu gelap tanpa foto gedung; satu gambar sempat pending di satu tampilan tengah; foto termuat di tampilan berikutnya; fresh load foto hero termuat penuh.

## §12 Perbedaan dan yang menunggu Moy
- DUA VERSI homepage dalam satu sesi — build = fresh load; varian first pass (SEEN, tab t1, 03:46–03:49): hero gradien abu-abu gelap polos tanpa foto gedung, H1 "Kestrel Works 21", nav "Kestrel Works 21" / "GLOCKENSPIEL" / "GESCHICHTE" / "KONTAKT", tombol "Jetzt kaufen"; H2 "Ein Haus, das spricht."; H2 (sebagai body copy) "Das historische Kestrel Works 21 in Essen-Kettwig – ein denkmalgeschütztes Juwel mit bewegter Vergangenheit und einem Glockenspiel, das seit Generationen die Herzen der Menschen berührt."; H2 "Vom Werbemittel zum Kulturerbe"; H2 "Ein Haus mit Geschichte"; H3 "Das Haus in Kettwig"; H2 "Geschichte erleben"; H2 "Das Glockenspiel: Ein Meisterwerk der Technik"; H2 "Was die Menschen sagen" (testimoni, 3 nama SEEN: Waltraud M., Heinrich K., Anna S. — nama saja, teks kutipan tidak dibangun); H2 "Kestrel Works 21 zum Verkauf"; H2 "Bereit für den nächsten Schritt?". Heading first-pass lain ("100 Jahre", "1910", "1950", "Heute") listing-only / sebagian terbaca — tidak dipakai.
- Testimoni hanya ada di versi first pass — versi fresh load TIDAK punya seksi testimoni; 3 nama dicatat di atas, tanpa teks kutipan.
- Email hello@kestrelworks21.example HANYA di hidden Kontakt dialog (listing-only) — dibangun sebagai panel dialog + catatan, bukan kontak footer terverifikasi.
- H2/H3/H5 fresh load listing-only (tidak terlihat di screenshot) — dibangun pada level listingnya + panel catatan.
- H1 replica 2.6rem (CSS mentah punya satu aturan 5rem; ukuran H1 mentah tidak dipetakan pasti ke elemen — dicatat).
- Slideshow kenBurnsCycle: keyframes terukur di CSS replica; fade tidak diterapkan ke panel tunggal (satu slide akan hilang 70% siklus; situs asli men-stagger beberapa slide).
- Tidak ada harga jual di listing mana pun — harga tidak dibangun.
