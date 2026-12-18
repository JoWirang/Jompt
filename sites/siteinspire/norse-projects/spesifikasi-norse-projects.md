# Spesifikasi — Bramble Labs 546 (bramblelabs546.example)

- Situs: https://bramblelabs546.example
- Batch: 191 (#954)
- Sumber: SiteInspire
- Observasi visual langsung oleh Agot via browser, 28 Nov 2026 (Environment 1)
- Inspeksi terminal: DIBLOKIR (Cloudflare) — lihat bagian Inspeksi Terminal di bawah

## H1 per halaman (teramati di browser)
- index.html: 0 — homepage TANPA H1, H2, atau H3 sama sekali
- pricing.html: 1 — "Page not found"
- about.html: 1 — "Page not found"
- blog.html: 1 — "Page not found"
- contact.html: 0 — halaman error polos; "Something went wrong." dibangun sebagai teks polos, tanpa H1 (mengikuti preseden batch 190)
- careers.html: 1 — "Page not found"

## Video per halaman (teramati di browser)
- Semua halaman: 0 video.

## Iframe per halaman (teramati di browser)
- Semua halaman: 0 iframe.

## Gambar per halaman (teramati di browser)
- Homepage: 2 decoded saat load pertama, lalu 3–4 decoded setelah pop-up dan bagian berikutnya muncul; 1 gambar pending sekali saat sampling (500 × 667, di posisi modal), lalu decoded di tampilan berikutnya.
- /pricing, /about, /blog, /careers: 2 decoded masing-masing.
- /contact: 0 decoded.

## Inspeksi Terminal — Nilai CSS Terukur
- **DIBLOKIR.** curl terhadap homepage mengembalikan halaman tantangan Cloudflare ("Verifying your connection...") — 9.144 byte, 0 CSS href, 1 H1 halaman tantangan ("Your connection needs to be verified before continuing.") yang BUKAN konten situs. Retry 1: hasil sama. STOP sesuai panduan; tidak ada bypass.
- Akibatnya jumlah mentah (video/img/h1/iframe di HTML mentah), nama font, durasi/easing transisi dan animasi CSS: **BELUM TERAMATI**.
- H1 halaman tantangan Cloudflare TIDAK dihitung dan TIDAK dibangun.
- §8A memakai nilai "(teramati)" dari observasi browser di mana ada; sel tanpa observasi ditulis "tidak tercatat"/BELUM TERAMATI (aturan Moy 28 Nov 2026 00:15 WIB).

## Halaman utama
- Header: "Shop", "Brand", "Bramble Labs 546" di tengah, "United States" dengan kontrol negara/mata uang, ikon login, search, cart.
- Hero: foto hitam-putih full-bleed seseorang sedang melangkah dengan motion blur, caption "Paraboot for Bramble Labs 546 — The Staer" + link "Explore". Tanpa harga.
- TANPA H1/H2/H3. Judul bagian (teks polos/link, BUKAN heading), urutan halaman: "Paraboot for Bramble Labs 546 — The Staer"; "Outerwear" + "A Legacy of Weatherproof Innovation"; "Fall 26 — New Arrivals"; "Paraboot for Bramble Labs 546 — The Staer" (tile kedua, berulang); "Newsletter" (footer).
- Copy pendek: "Be the first to know about new arrivals, considered staples, and stories from the Bramble Labs 546 Journal."; "By signing up to our newsletter, you agree with our privacy policy."
- Paragraf Outerwear DIRINGKAS di build: outerwear dibuat untuk cuaca Nordik yang tak terduga, menggabungkan fungsi teknis, kenyamanan, dan craftsmanship, di bawah baris "A Legacy of Weatherproof Innovation".
- "Fall 26 — New Arrivals" hanya judul bagian; tidak ada produk, nama, atau harga yang terlihat di bawahnya.
- Modal newsletter muncul saat scroll: "Join our mailing list", "Stay up to date on news, stories and the latest arrivals.", field email, "Sign up", "By signing up to our newsletter, you agree with our privacy policy." Foto lampu kecil di atas teks. Modal tidak ditutup; mengunci scroll halaman. Reload sekali membersihkannya, tetapi muncul lagi saat scroll berikutnya dan kembali mengunci scroll. Halaman di belakangnya redup dan bagian tengahnya tertutup.
- TANPA cookie banner di mana pun. Satu-satunya item cookie/privasi adalah link footer "Privacy Policy", "Cookie Settings", "Your Privacy Choices".
- Footer (tidak tercapai penuh secara visual; berdasarkan struktur footer di isi halaman homepage + tampilan penuh di halaman 404): "Newsletter" dengan field "E-mail" dan tombol "Subscribe"; grup link Shop, Brand, Stores, Instagram, Newsletter, Contact, FAQ, Return Portal, Garment Care, Careers, Your Privacy Choices; link kebijakan Terms & Conditions, Privacy Policy, Cookie Settings, Withdraw From Contract. Tidak ada alamat email, alamat pos, atau nomor telepon.
- Pada scroll pertama, area putih/kosong besar muncul di atas foto Outerwear sebelum gambar sepenuhnya terlihat; gambar terlihat di tampilan berikutnya.
- Tidak ada harga dan tidak ada testimoni.

## Sub-halaman
- /pricing, /about, /blog, /careers: 404 bergaya yang SAMA. Halaman hitam, "404" abu-abu sangat besar, H1 "Page not found", tombol putih "Continue shopping". Judul tab "404 Not Found". Footer sama seperti homepage. Tidak ada copy pricing/about/blog/careers yang sesungguhnya.
- /contact: halaman error POLOS tanpa merek. "Something went wrong.", "What happened?", "404 Not Found", "What can I do?", "Return to the previous page." TANPA H1, tanpa header, footer, atau gambar situs. Tidak ada copy, form, atau detail kontak.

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

## §12 Catatan lain
- Homepage TANPA heading sama sekali — judul bagian dibangun sebagai teks polos/link, bukan heading.
- Footer homepage tidak tercapai penuh secara visual (modal newsletter mengunci scroll) — footer berdasarkan struktur di isi halaman homepage + tampilan penuh di halaman 404.
- /contact adalah halaman error polos (bukan 404 bergaya situs) — TANPA H1, mengikuti preseden batch 190 (Khaite /contact).
- Modal newsletter muncul saat scroll dan mengunci scroll; reload membersihkannya sekali, lalu muncul lagi.
- Foto hero menampilkan motion blur dari langkah subjek (foto statis, bukan animasi).
- Raw-vs-browser: tidak ada (terminal diblokir; tidak ada jumlah mentah).
