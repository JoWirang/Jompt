# Spesifikasi — Vespera 72 (#943, SiteInspire)

- Situs: Vespera 72 — https://vespera72.example
- Redirect: https://vespera72.example → https://vespera72.example /pricing, /about, /blog, /contact tanpa redirect; /careers redirect off-site ke vespera72.example (gagal DNS, lihat bawah)
- Judul tab: homepage "Vespera 72 | The Global Destination For Modern Luxury"; /pricing, /about, /blog, /contact "Vespera 72 - The Global Destination For Modern Luxury - Page Not Found"; /careers "vespera72.example" (halaman error browser)
- H1 per halaman: homepage 0, /pricing 0, /about 0, /blog 0, /contact 0, /careers 1 (H1 halaman error browser "This site can’t be reached")
- Video per halaman (browser): homepage 0, /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Iframe per halaman (browser): homepage 0, /pricing 0, /about 0, /blog 0, /contact 0, /careers 0
- Gambar per halaman (browser): homepage 7 decoded di atas setelah reload, 8 di tengah, 4 dekat newsletter, 0 di footer; 0 pending dan 0 unavailable di semua tampilan homepage; keempat halaman 404: 0 decoded, 0 pending, 0 unavailable

## Inspeksi terminal
Terminal DIBLOKIR — curl homepage mengembalikan HTTP 403 "Access Denied" (CDN) sebanyak 2× (percobaan pertama 370 byte, retry 370 byte). Tidak ada nilai CSS terukur; tidak ada hitungan HTML mentah. §8A memakai nilai browser "(teramati)" sesuai aturan Moy.

## Halaman utama (index.html)
- Load pertama diblokir "Access Denied" — "You don't have permission to access "https://vespera72.example" on this server.", Reference #18.7207d417.1795891478.9cac10b1. Hilang setelah satu reload (oleh bot-challenge agent); tidak ada sign-in, klik, atau aksi situs lain. Halaman blok TIDAK dibangun.
- Top banner: "Extra 20% off | Black Friday ends in 2d 14h 15m 49s | Shop now" (countdown terbaca 2d 14h 15m 28s setelah reload; interval tick tidak diketahui — JANGAN klaim interval 1 detik).
- Hero: H2 "ENDS SOON", H2 "THE BLACK FRIDAY SALE", "Shop the sale".
- H2 "NEW SEASON, NEW ICONS".
- Tiga tile kategori saja (TIDAK ADA produk individual, nama produk, atau tagline produk): Womenswear — "Dress codes for every occasion" (tautan "New In", "Clothing", "Bags", "Shoes"); Menswear — "Iconic pieces for your wardrobe" (tautan "New In", "Clothing", "Accessories", "Shoes"); Kidswear — tanpa tagline (tautan "Boys", "Girls", "Baby Boys", "Baby Girls").
- Header: "Womenswear", "Menswear", "Kidswear", "Search", "Sign in", "Wishlist", "Shopping bag".
- H2 "JOIN OUR NEWSLETTER" — "By subscribing you agree to our Terms & Conditions and Privacy Policy." — "Sign up".
- H2 "How can we help?" — "Call us +1 (555) 010-0072", "Send an email", "Chat with us", "Hours: Monday to Friday, 9am to 5:30pm EST". Nomor telepon ini ada di section bantuan, BUKAN di footer.
- H2 "Shop on the app" — "Use the Vespera 72 app to shop on the go."
- Footer: kolom "Shop", "Help", "About", "Company", "Follow us" (masing-masing sebagai H2 dan H3); tautan "New In", "Clothing", "Shoes", "Bags", "Accessories", "About Vespera 72", "Vespera 72 App", "Investors", "Careers", "About us", "Vespera 72 Newsroom", "Social One", "Social Two", "Social Three", "Social Four", "Social Five"; "Language", "English", "Currency", "US dollar" (deskriptif — literal di §12); "© 2025 Vespera 72 UK Limited. All rights reserved.", "Company number: 00000072". TIDAK ADA kontak footer (email, alamat pos, telepon).
- Modal promo saat load pertama (tidak didismiss): "Ends soon: 20% off sale", "It's your last chance to enjoy 20% off sale for Black Friday", tombol "Dismiss" dan "Shop now". Modal meredupkan dan menutupi tengah halaman dan mencegah scrolling sampai reload; reload menghilangkannya. Sebelum reload, scrolling tidak menggerakkan halaman (termasuk percobaan PageDown); setelah reload scrolling normal.
- TIDAK ADA H1 di homepage. TIDAK ADA harga, harga sale, atau rentang harga di mana pun. TIDAK ADA testimoni. TIDAK ADA cookie banner (satu-satunya overlay adalah modal promo di atas).
- Gerakan: hanya countdown Black Friday yang berdetak (detik berkurang antar observasi). Tidak ada autoplay video, gerakan carousel, atau animasi lain; durasi tidak diukur.

## Sub-halaman
- /pricing, /about, /blog, /contact: keempatnya halaman 404 live dengan template yang SAMA — TIDAK ADA H1, H2, atau H3. Copy terlihat: "Sorry, this page doesn't exist" + tombol "Take me to the homepage". Header standar (Womenswear / Menswear / Kidswear, Search, Sign in, Wishlist, Shopping bag) dan footer tetap terlihat. Halaman sebagian besar blank putih di bawah header; 0 gambar decoded, 0 pending, 0 unavailable.
- /careers: BUKAN halaman 404 Vespera 72. Redirect ke vespera72.example dan menampilkan halaman error browser: H1 "This site can’t be reached"; teks "vespera72.example's DNS address could not be found. Diagnosing the problem." dan "DNS_PROBE_STARTED", tombol "Reload". 0 gambar. Dikonfirmasi pada percobaan langsung kedua dengan hasil sama. Dibangun sebagai halaman catatan (note page) — TIDAK ADA halaman careers yang diinventarisasi.

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Countdown Black Friday 2d 14h 15m 49s → 28s, interval tidak diketahui (teramati) | tidak tercatat (interval tidak diketahui) | tidak tercatat | Terverifikasi |
| 2 | Modal promo mengunci scroll sampai reload (teramati) | scroll terkunci oleh modal (teramati) | tidak tercatat | Terverifikasi |
| 3 | 0 video di semua halaman (teramati) | 0 video di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 4 | 0 iframe di semua halaman (teramati) | 0 iframe di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 5 | Hitungan mentah HTML (video/img/h1/iframe) | BELUM TERAMATI (terminal diblokir 403) | BELUM TERAMATI | Belum Terverifikasi |
| 6 | Modal promo muncul saat first load, hilang setelah reload (teramati) | tidak tercatat (durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 7 | Halaman 404 blank putih di bawah header (teramati) | tidak tercatat (bukan fakta timing) | tidak tercatat | Terverifikasi |
| 8 | Homepage 0 gambar pending di semua viewport (teramati) | 0 gambar pending di semua viewport (teramati) | tidak tercatat | Terverifikasi |
| 9 | "Access Denied" saat load pertama, hilang setelah reload (teramati) | tidak tercatat (bukan fakta timing) | tidak tercatat | Terverifikasi |
| 10 | Tidak ada cookie banner (teramati) | tidak tercatat (bukan fakta timing) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (9V/1B/0X); sel Durasi/Easing terisi: 3/20.

## §12 Catatan lain
- Terminal diblokir (CDN 403, 2× percobaan) — tidak ada nilai CSS terukur dan tidak ada hitungan HTML mentah; §8A memakai nilai browser "(teramati)".
- Literal "USD" di footer live ("Currency: USD") — ditulis deskriptif "US dollar" di build; TIDAK ADA token "USD" di HTML/CSS/JS build.
- Nomor telepon +1 (555) 010-0072 ada di section "How can we help?", BUKAN di footer.
- /careers adalah halaman catatan (note page) dari halaman error browser — bukan halaman Vespera 72.
- Countdown Black Friday: dua pembacaan tercatat (2d 14h 15m 49s dan 2d 14h 15m 28s); interval tick TIDAK diklaim.
- TIDAK ADA harga, produk individual, testimoni, kontak footer, atau cookie banner di situs ini.
