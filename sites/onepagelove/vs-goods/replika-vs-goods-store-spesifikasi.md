# Spesifikasi Replika 1:1 — Verdant Market Co — https://verdantmarketco.example

Gabungan No. 928 (DPS batch 146, CSSDA). Diobservasi live 29 Nov 2026 ~15:48–16:02 Makkah, browser cloud Environment 1, desktop, homepage dimuat 2× (load pertama dan reload), scroll atas-bawah-kembali, hover 2×, halaman kedua Shop / All assets (internal). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Kartu cookie pink kanan-bawah terlihat di sebagian besar screenshot — TIDAK diklik, TIDAK dibangun (teks §12 saja).

## 1. Identitas

- Nama situs: Verdant Market Co (ditulis "Verdant Market Co")
- URL: https://verdantmarketco.example
- Jenis: toko mockup (plug-and-play mockups, "Cool Mockups") — aset desain untuk kreator.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; kartu cookie terlihat (lihat §12).

## 2. Struktur

- Top bar: "Menu [+]", "All assets", "VS Goods", "Account (0)", "Verdant Market Co©", "MOVE FAST DESIGN RIGHT".
- Hero: "Plug-and-play mockups created by hot designers for real creators.", "Shop Now", video hero (frame berubah antar screenshot), caption video sebagian terpotong di tepi.
- Kartu kanan: "Specular Devices", "149,00 €", "NEW", "NOW OR NEVER", "One year's price. Lifetime access.", "199 €", "399 €", "649 €".
- Section: "Ready to Glow", "Specular Devices", "Branding", "Just Landed", "The community's freshest work", "Fresh drops in your inbox", "Sign up", "All created with our mockups.", "Explore Community".
- Footer: "VS Goods©", "Contact", "Instagram", "Linkedin", "TikTok", "X", "Youtube", "Website", "Manage Cookies", "Legal Center" + jam footer (jarum detik; perubahan tidak jelas — statis di build, §11).
- Kartu cookie pink kanan-bawah menutupi sebagian nama/harga produk kanan (§11) — TIDAK dibangun.
- Halaman kedua Shop (internal, dibangun sebagai view kedua).
- Urutan halaman: top bar — hero + video — kartu kanan — "Ready to Glow" — "Specular Devices" — "Branding" — "Just Landed" — "The community's freshest work" — "Fresh drops in your inbox" — footer.

## 3. Warna

- Latar hitam dengan huruf display krem sangat besar dan membulat, bentuk pink berbulu, kartu krem dan pink, aksen oranye dan kuning di gambar produk, teks kecil gelap di atas krem.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Huruf tebal, membulat, dan playful di judul; teks kecil polos di isi.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Top bar satu baris di atas.
- Hero lebar penuh dengan judul krem sangat besar di kiri dan video di kanan/tengah.
- Kartu produk berjejer horizontal.
- Section komunitas berupa kolase gambar.
- Footer gelap dengan tautan dan jam.

## 6. Komponen

- Top bar: "Menu [+]", "All assets", "VS Goods", "Account (0)", "Verdant Market Co©", "MOVE FAST DESIGN RIGHT".
- Hero: "Plug-and-play mockups created by hot designers for real creators.", "Shop Now"; video hero dengan caption sebagian terpotong di tepi, mis. "Reel 9:16" dan caption panjang tentang video sinematik perempuan muda di lapangan outdoor, berakhir di tepi — tidak dilengkapi.
- Kartu kanan: "Specular Devices", "149,00 €", "NEW", "NOW OR NEVER", "One year's price. Lifetime access.", "199 €", "399 €", "649 €".
- Section: "Ready to Glow", "Specular Devices", "Branding", "Just Landed", "The community's freshest work" (kolase gambar komunitas), "Fresh drops in your inbox", "Sign up", "All created with our mockups.", "Explore Community".
- Footer: "VS Goods©", "Contact", "Instagram", "Linkedin", "TikTok", "X", "Youtube", "Website", "Manage Cookies", "Legal Center" + jam footer.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Top bar: "Menu [+]" / "All assets" / "VS Goods" / "Account (0)" / "Verdant Market Co©" / "MOVE FAST DESIGN RIGHT"
- Hero: "Plug-and-play mockups created by hot designers for real creators." / "Shop Now"
- Caption video hero: "Reel 9:16" [sebagian terpotong di tepi] + caption panjang tentang video sinematik perempuan muda di lapangan outdoor, berakhir di tepi — tidak dilengkapi
- Kartu kanan: "Specular Devices" / "149,00 €" / "NEW" / "NOW OR NEVER" / "One year's price. Lifetime access." / "199 €" / "399 €" / "649 €"
- Section: "Ready to Glow" / "Specular Devices" / "Branding" / "Just Landed" / "The community's freshest work" / "Fresh drops in your inbox" / "Sign up" / "All created with our mockups." / "Explore Community"
- Footer: "VS Goods©" / "Contact" / "Instagram" / "Linkedin" / "TikTok" / "X" / "Youtube" / "Website" / "Manage Cookies" / "Legal Center"

## 8. Animasi

- Load: video hero — frame berubah antar screenshot dalam satu load tanpa scroll (intro hitam → tangan memegang catatan "Reel 9:16" → pemain basket di lapangan warna-warni) — Terverifikasi, durasi file video tidak tercatat.
- Klik: transisi halaman ke Shop — pixel dissolve tertangkap mid-transition setelah klik "All assets" — Terverifikasi, durasi terisi dari terminal (lihat §8A).
- Hover "Shop Now" dan kartu "Specular Devices": tidak ada highlight atau gerak terlihat (BELUM).
- Load: jam footer, jarum detik — tidak ada perubahan jelas antar dua screenshot dekat (BELUM).
- Scroll: kolase komunitas — tidak ada perubahan posisi terlihat (BELUM).

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load | Video hero | Frame video berubah antar screenshot dalam satu load tanpa scroll: intro hitam → tangan memegang catatan "Reel 9:16" → pemain basket di lapangan warna-warni | Terverifikasi | tidak tercatat | Video HLS loop (terminal: muted loop playsinline, playlist.m3u8, renditions 480/720/1080); durasi file video tidak tercatat di kode |
| 2 | Klik | Transisi halaman ke Shop | Pixel dissolve tertangkap mid-transition setelah klik "All assets" | Terverifikasi | 0,45 detik (fade GSAP 300+150 ms, ease none); vt-fade-in 0,01 detik / vt-fade-out 0,3 detik; pixel reveal default 600 ms (0,6 detik), sel 4 px, jitter 0,3 | Nilai terukur terminal (app.js + app.css): fade GSAP Tl = ad 300 + ld 150 ms, ease none; View Transitions API vt-fade-in .01s linear both / vt-fade-out .3s ease-in-out both; pixel reveal default J0 = 600 ms, sel Q0 = 4 px, jitter .3 |
| 3 | Hover | "Shop Now" | Tidak ada highlight atau gerak terlihat | BELUM | tidak tercatat | Tanpa perubahan terlihat |
| 4 | Hover | Kartu "Specular Devices" | Tidak ada highlight atau gerak terlihat | BELUM | tidak tercatat | Tanpa perubahan terlihat |
| 5 | Load | Jam footer | Jarum detik; tidak ada perubahan jelas antar dua screenshot dekat | BELUM | tidak tercatat | Nilai terminal cocok elemen (jam analog JS real-time) tapi baris BELUM — terminal-only, JANGAN isi §8A |
| 6 | Scroll | Kolase komunitas | Tidak ada perubahan posisi terlihat | BELUM | tidak tercatat | Gerak tidak terlihat |

Terverifikasi: 2 animasi. BELUM: 4 animasi.

## 9. Halaman kedua

- Shop / All assets — https://verdantmarketco.example (internal, dibangun sebagai view kedua di file index.html yang sama; klik "All assets" membuka view kedua dengan transisi pixel dissolve, §8A r2; kembali ke homepage dari view kedua).
- "Shop your vibe", filter "All Assets", "AI workflows", "Pitch decks", "Social media", "Web components", "Filter [+]", "Specular Vertical DOOH Interactive Mockups", "39,00 €", "NEW", "Specular Horizontal DOOH Interactive Mockups", "39,00 €", "Specular Tablet Interactive Mockups", "39,00 €".

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Video hero dibangun sebagai area video yang jalan (frame berubah; build memakai placeholder berlabel + animasi pergantian frame, BUKAN video asli) + §11 — frame: intro hitam → tangan memegang catatan "Reel 9:16" → pemain basket di lapangan warna-warni; load 1 video hero menampilkan mockup ponsel, load 2 menampilkan intro hitam lalu frame berbeda (§8A r1 Terverifikasi, durasi "tidak tercatat"). STAND-IN — interval pergantian frame di build 4 detik per frame, DINYATAKAN di sini (§11 spec), di prompt final, dan di laporan-beda; §8A r1 tetap "tidak tercatat" karena durasi file video tidak tercatat di kode.
- Transisi pixel dissolve ke Shop dibangun sebagai wipe saat klik "All assets" + §11 — build memakai overlay blok piksel yang dissolve mengikuti durasi terukur §8A r2 (fade 0,45 detik, ease none; vt-fade-in 0,01 detik / vt-fade-out 0,3 detik; pixel reveal 600 ms, sel 4 px, jitter 0,3).
- Kartu cookie pink kanan-bawah TIDAK dibangun — menutupi sebagian nama/harga produk kanan di beberapa screenshot (§11); teks kartu hanya di §12.
- Gambar produk ke-3/ke-4 di Shop sempat putih-kosong lalu termuat setelah observasi lanjutan — build menampilkan ketiganya terisi + §11; hanya 3 produk yang nama/harganya terbaca (lihat §9), produk ke-4 tidak dikutip.
- Final reload halaman Shop tertangkap mid-transition (heading dissolve) — dicatat di sini; build menampilkan Shop terisi penuh setelah transisi selesai.
- Jam footer dibangun statis + §11 (§8A r5 BELUM).
- Kolase komunitas dibangun statis + §11 (§8A r6 BELUM).
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.

## 12. Yang TIDAK direplika / tidak teramati

- Kartu cookie pink kanan-bawah: "We use Cookies", "Some are essential, some help us improve. Set your preferences anytime.", "Accept All", "Reject non-essential" — tidak diklik, TIDAK dibangun; hanya teks di sini.
- Caption video hero — sebagian terpotong di tepi — ditampilkan terpotong, JANGAN dilengkapi.
- Nama/harga produk kanan yang tertutup kartu cookie dan kartu "NOW OR NEVER" di beberapa screenshot — tidak dilengkapi.
- Produk Shop ke-4 — nama/harga tidak terbaca — tidak dibangun.
- Tautan footer "Manage Cookies" dan "Legal Center" terlihat — dibangun sebagai teks footer.
