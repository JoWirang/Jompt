# Spesifikasi Replika 1:1 — Marlow Hale — https://marlowhale.example

Gabungan No. 308 (DPS batch 22, Landbook). Diobservasi live 27 Nov 2026. Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (About). Tidak ada form yang diisi, tidak ada login, tidak ada cookie banner yang diterima/ditutup. Tidak ada cookie banner yang terlihat di homepage maupun di halaman About.

## 1. Identitas

- Nama situs: Marlow Hale (Marlow Hale).
- URL: https://marlowhale.example
- Jenis: toko fashion e-commerce (pakaian wanita), satu homepage + halaman kedua About.
- Bahasa: Inggris.
- Tidak ada login gate, tidak ada age gate, tidak ada cookie banner.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar belakang putih krem hangat (off-white/cream), teks hitam.
- Bilah pengumuman hitam dengan teks putih.
- Logo "Marlow Hale" gaya serif elegan; navigasi sans kecil polos; heading serif.
- Tidak ada nama font yang dicatat; tidak ada kode hex yang dicatat.

## 3. Header dan navigasi

- Bilah pengumuman (hitam, teks putih): "THE SEASONAL SALE IS HERE" — di data halaman tertulis "THE SEASONAL SALE ISHERE" (tanpa spasi, verbatim); bentuk yang terlihat di layar adalah "THE SEASONAL SALE IS HERE".
- Navigasi: "New Arrivals" "Ready-to-Wear" "Featured" "Holiday Edit" "Handbags".
- Logo "Marlow Hale" di tengah.
- Kanan: "SEARCH" dan ikon akun dan ikon tas, "Cart 0 items".
- Hover "Ready-to-Wear" 2×: panel dropdown sisi kiri terbuka, berisi "New Arrivals" "Ready-to-Wear" "Coats" "Dresses" "Jackets" "Knitwear" "Pants" "Skirts" "Shoes" "Suiting" "Tops" "View All"; foto hero tampak memudar menjadi pucat (washed-out) di belakang panel. "Shop Now" tertutup panel yang terbuka pada percobaan pertama.
- Hover "Shop Now" 2× (setelah menutup menu dengan mengarahkan kursor ke logo): tidak ada perubahan yang terlihat.

## 4. Hero

- Foto lebar penuh: wanita berbusana atasan emas gelap transparan dengan latar tirai abu-abu pucat.
- Catatan: foto hero masih memuat (latar krem polos) pada load pertama dan ter-decode pada reload.
- Teks di atas foto: "The Winter Collection" — "Shop Now".

## 5. Isi homepage

Bagian-bagian berurutan:

- "The Winter Collection" — "Shop Now".
- "The Holiday Edit" — "Shop Now".
- "The Marlow Hale Bestsellers" — "Discover Bestsellers" — "SHOP ALL BEST SELLERS".
- Baris produk: "Wool Cashmere Turtleneck" "$1,295.00" — "Satin Crepe Long Sleeve Shirt" "$995.00" — "Cashmere Blend Coat" "$3,195.00" — "Satin Crepe Dress" "$1,495.00".
- "The Resort 2027 Collection" — "Shop Now".
- "The Fall 2026 Collection" — "Shop Now".
- "Marlow Hale X THE CITY MUSEUM" — "Shop the Collection".
- "The Evening Edit" — "Shop Now".
- "The Home Edit" — "Shop Now".
- "OUR BOUTIQUES" — "Visit Us" — "Marlow Hale Harbor Avenue" "New York, NY" — "Marlow Hale Bayview" "Bayview, FL" — "Marlow Hale Dunecrest" "Dunecrest, NY" — "Marlow Hale Parkside" "Lakeview, TX" — "VISIT ALL BOUTIQUES".

## 6. Footer

- "Receive Marlow Hale updates and special offers" — kolom "email address" — "Submit".
- "Exampleland | EXD".
- Tautan: "About" "Boutiques" "Lookbook" "Contact" "Size Guide" "Leather Care" "Shipping & Returns" "FAQ" "Digital Certificate Activation" "Terms of Use" "Privacy Policy" "Terms of Service" "Careers" "Instagram" "Facebook" "LinkedIn".
- "All Rights Reserved©2026" (tanpa spasi, verbatim).

## 7. Halaman kedua — About (https://marlowhale.example)

- "The Marlow Hale Collection".
- "Marlow Hale is an independent American fashion designer known for his refined aesthetic, timeless and elegant designs, and impeccable craftsmanship. His work draws inspiration from art, architecture, and interiors, creating a new look for sophisticated American style."
- "A native of a small lakeside town, Marlow Hale earned a degree in psychology from a state university before starting his career at a heritage menswear house. In 1996, he joined an established couture house, where he became one of the youngest creative directors at a leading fashion house."
- "In 2004, Marlow Hale launched his first label, Marlow Hale, initially focusing on luxurious basics. In 2014, the brand became Marlow Hale, distinguished by exquisite tailoring, fine fabrics, artisanal detail, and an understated glamour. The brand quickly became known for creating the finest American sportswear."
- "With four standalone stores and a global retail presence in leading boutiques and department stores, Marlow Hale continues to define modern American elegance. Throughout his career, Marlow Hale has earned accolades and a loyal following, solidifying his place as a leading voice in fashion. His work has been featured in prominent publications, including leading fashion and news magazines, and worn by tastemakers and style icons globally."

## 8. Animasi

- Panel dropdown Ready-to-Wear terbuka saat hover dan foto hero tampak memudar menjadi pucat (washed-out) di belakang panel — fade teramati.
- Foto hero: latar krem polos pada load pertama, ter-decode pada reload — load lambat, bukan animasi.
- Hover "Shop Now" 2×: tidak ada perubahan yang terlihat.
- Scroll reveal: tidak ada fade atau slide yang terlihat.
- Bilah pengumuman: teks statis, tidak ada gerakan yang terlihat.
- Tidak ada durasi animasi yang terukur — semua durasi "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Ready-to-Wear dropdown panel opens + hero photograph fades to a pale washed-out state | Hover "Ready-to-Wear", 2x, header | Terverifikasi | 200 ms ease (terminal: animateMenuOpen var(--duration-default), --duration-default: 0.2s; transisi submenu opacity/transform 200 ms) |
| 2 | Hero image, cream placeholder to photograph | Reload / load, hero | BELUM TERAMATI (decoded on second load — slow load) | tidak tercatat |
| 3 | Hover on "Shop Now" button | Hover, 2x | BELUM TERAMATI (no visible change) | tidak tercatat |
| 4 | Scroll reveal of sections | Scroll down / up | BELUM TERAMATI (no fade or slide seen) | tidak tercatat |
| 5 | Announcement bar, "THE SEASONAL SALE IS HERE" | On load, homepage top | BELUM TERAMATI (text static in screenshots, no movement) | tidak tercatat |

Terdokumentasi: 1 animasi. Belum teramati: 4 animasi.

## 9. Alur

Homepage: bilah pengumuman — header — hero "The Winter Collection" — "The Holiday Edit" — "The Marlow Hale Bestsellers" — koleksi "The Resort 2027 Collection" / "The Fall 2026 Collection" — "Marlow Hale X THE CITY MUSEUM" — "The Evening Edit" — "The Home Edit" — "OUR BOUTIQUES" — footer. Halaman kedua About dibuka dari footer; berisi "The Marlow Hale Collection" dan riwayat merek.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Semua foto (hero, produk, koleksi, butik) diganti placeholder berlabel (bukan foto asli).
- Foto hero masih memuat pada load pertama di browser observasi (latar krem polos) — build menampilkan placeholder berlabel.
- Teks yang terpotong dalam ekstraksi teks browser tetap terpotong; tidak dilengkapi.
- Tidak ada loading screen, marquee, atau counter yang direplika (tidak ada yang teramati).

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Tidak ada cookie banner yang terlihat di homepage maupun halaman About (tidak ada teks banner untuk dicatat).
- Tidak ada login gate atau age gate; tidak ada form yang diisi.
- Varian data halaman vs tampilan: bilah pengumuman di data halaman tertulis "THE SEASONAL SALE ISHERE" (tanpa spasi); bentuk yang terlihat di layar adalah "THE SEASONAL SALE IS HERE". Build memakai bentuk yang terlihat di layar.
- "All Rights Reserved©2026" (tanpa spasi) adalah teks footer verbatim.
- Foto hero masih memuat pada load pertama — kondisi lingkungan observasi.
