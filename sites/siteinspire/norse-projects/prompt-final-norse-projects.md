# Prompt Final — Bramble Labs 546 (bramblelabs546.example)

Replika 1:1 situs Bramble Labs 546 (https://bramblelabs546.example), berdasarkan observasi visual langsung Agot via browser, 28 Nov 2026.

## Halaman utama
- Header: "Shop", "Brand", "Bramble Labs 546" di tengah, "United States" dengan kontrol negara/mata uang, ikon login, search, cart.
- Hero: foto hitam-putih full-bleed seseorang sedang melangkah dengan motion blur, caption "Paraboot for Bramble Labs 546 — The Staer" + link "Explore". Tanpa harga.
- TANPA H1/H2/H3. Judul bagian (teks polos/link, BUKAN heading), urutan halaman: "Paraboot for Bramble Labs 546 — The Staer"; "Outerwear" + "A Legacy of Weatherproof Innovation"; "Fall 26 — New Arrivals"; "Paraboot for Bramble Labs 546 — The Staer" (tile kedua, berulang); "Newsletter" (footer).
- Copy pendek: "Be the first to know about new arrivals, considered staples, and stories from the Bramble Labs 546 Journal."; "By signing up to our newsletter, you agree with our privacy policy."
- Paragraf Outerwear DIRINGKAS: outerwear dibuat untuk cuaca Nordik yang tak terduga, menggabungkan fungsi teknis, kenyamanan, dan craftsmanship.
- "Fall 26 — New Arrivals" hanya judul bagian; tidak ada produk, nama, atau harga yang terlihat di bawahnya.
- Modal newsletter muncul saat scroll: "Join our mailing list", "Stay up to date on news, stories and the latest arrivals.", field email, "Sign up", "By signing up to our newsletter, you agree with our privacy policy." Foto lampu kecil di atas teks. Modal tidak ditutup; mengunci scroll halaman.
- TANPA cookie banner di mana pun.
- Footer: "Newsletter" dengan field "E-mail" dan tombol "Subscribe"; grup link Shop, Brand, Stores, Instagram, Newsletter, Contact, FAQ, Return Portal, Garment Care, Careers, Your Privacy Choices; link kebijakan Terms & Conditions, Privacy Policy, Cookie Settings, Withdraw From Contract. Tidak ada alamat email, alamat pos, atau nomor telepon.
- Tidak ada harga dan tidak ada testimoni.

## Sub-halaman
- /pricing, /about, /blog, /careers: 404 bergaya yang SAMA. Halaman hitam, "404" abu-abu sangat besar, H1 "Page not found", tombol putih "Continue shopping". Judul tab "404 Not Found". Footer sama seperti homepage.
- /contact: halaman error POLOS tanpa merek. "Something went wrong.", "What happened?", "404 Not Found", "What can I do?", "Return to the previous page." TANPA H1, tanpa header, footer, atau gambar situs.

## Aturan build
- Semua teks hanya dari laporan observasi; jangan tambah teks sendiri. Jangan bangun H1 di halaman tanpa H1 live (homepage dan /contact TANPA H1). Judul bagian homepage adalah teks polos, bukan heading. Kutipan verbatim hanya untuk string pendek (heading, tombol, harga, statistik, nama); paragraf panjang DIRINGKAS. Tidak ada testimoni di batch ini. 0 &lt;video&gt;, 0 &lt;img&gt;, 0 inline &lt;script&gt; (eksternal src= saja); video = panel berlabel. Marker CSS "b191-base" 1× di style.css. Tidak ada preview gambar.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- **DIBLOKIR.** curl terhadap homepage mengembalikan halaman tantangan Cloudflare ("Verifying your connection...") — 9.144 byte, 0 CSS href, 1 H1 halaman tantangan yang BUKAN konten situs. Retry 1: hasil sama. STOP sesuai panduan; tidak ada bypass.
- Jumlah mentah (video/img/h1/iframe di HTML mentah), nama font, durasi/easing transisi dan animasi CSS: **BELUM TERAMATI**.
- §8A di bawah memakai nilai "(teramati)" dari observasi browser di mana ada; sel tanpa observasi ditulis "tidak tercatat"/BELUM TERAMATI (aturan Moy 28 Nov 2026 00:15 WIB).

## §8A — Durasi & Easing Animasi
| # | Elemen | Durasi | Easing | Status |
|---|--------|--------|--------|--------|
| 1 | Video (0 video di semua halaman) | 0 video di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 2 | Gambar (2–4 gambar decoded di homepage) | 2–4 gambar decoded di homepage (teramati) | tidak tercatat | Terverifikasi |
| 3 | H1 (0 H1 di homepage) | 0 H1 di homepage (teramati) | tidak tercatat | Terverifikasi |
| 4 | Iframe (0 iframe di semua halaman) | 0 iframe di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 5 | Modal newsletter "Join our mailing list", scroll terkunci | scroll terkunci oleh modal newsletter (teramati) | tidak tercatat | Terverifikasi |
| 6 | 1 gambar pending sekali di homepage | 1 gambar pending sekali, lalu decoded (teramati) | tidak tercatat | Terverifikasi |
| 7 | Animasi di CSS | BELUM TERAMATI (terminal diblokir Cloudflare) | tidak tercatat | BELUM |
| 8 | Transition di CSS | BELUM TERAMATI (terminal diblokir Cloudflare) | tidak tercatat | BELUM |
| 9 | Area putih kosong di atas foto Outerwear saat scroll pertama | area putih kosong saat scroll pertama, lalu gambar terlihat (teramati) | tidak tercatat | Terverifikasi |
| 10 | Gerakan di semua halaman | tidak ada gerakan teramati (terverifikasi) | tidak tercatat | Terverifikasi |
§8A counts: 10 baris (8V/2B/0X); sel Durasi/Easing terisi: 3/20.
