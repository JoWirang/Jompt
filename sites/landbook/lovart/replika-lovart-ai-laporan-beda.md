# Laporan Beda — BeaconStack Lab (replika vs situs asli)

- **URL:** https://beaconstacklab.example
- **JENIS SITUS:** SaaS / web app / dashboard (AI design agent)
- **Tanggal observasi:** 26 Nov 2026, 04:52–04:57 +03
- **Sumber:** laporan inspeksi batch-04-landbook (laporan-inspeksi-batch-04.md) + replika-lovart-ai-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; halaman app + halaman Pricing sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | App | Semua section | Thumbnail contoh berwarna (gambar skill) | Blok placeholder berwarna deskriptif — thumbnail asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | App | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, arang gelap, merah — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | App | Banner, Explore | Durasi / easing detak countdown dan pergantian grid persis | Nilai transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | App | Explore | Isi grid tab All, Branding, Graphic design, Marketing, Social media, Video, Product, AI art, UI & UX | Hanya grid "E-commerce" yang ditampilkan; tab lain menampilkan penanda jujur (BELUM TERAMATI) | Buka tab lain di situs asli dan tambahkan isinya | Medium |
| 5 | App | Prompt box | Tombol "Create" muncul setelah mengetik (perilaku teramati dari tampilan) | Tombol "Create" muncul setelah mengetik — perilaku ini BELUM TERAMATI di observasi, diterapkan sesuai spesifikasi dan ditandai | Amati perilaku tombol "Create" di situs asli | Low |
| 6 | Pricing | Toggle | Harga Monthly saat toggle diganti ke Monthly | Penanda jujur (harga Monthly BELUM TERAMATI) | Cek harga Monthly di situs asli | Medium |
| 7 | Pricing | FAQ | Jawaban "How are credits consumed?" dan "What does unlimited relax generation mean?" | Hanya pertanyaan (jawaban tidak tercatat di laporan) | Cek jawaban FAQ di situs asli | Medium |
| 8 | Semua | Semua | Halaman app + Pricing sebagai halaman terpisah (URL berbeda) | Satu file index.html; Pricing sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 9 | App | Sidebar | Tujuan tautan sidebar (Create new, Discover, Design skills, Your library, Design studio, Image editor, Team) | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Root URL langsung membuka web app (bukan landing page marketing) — sidebar gelap kiri + area utama putih, tanpa footer tradisional di halaman app.
- Banner merah "Black Friday Early Access is live! Get up to 61% off membership plans. Upgrade now" dengan countdown live yang berdetak tiap detik (mulai dari nilai teramati "03:22:04:34").
- Load pertama: skeleton placeholder abu-abu sekitar 10 detik sebelum konten render.
- Sambutan "Welcome to BeaconStack Lab 2.0" / "Design is no longer a craft. It's an intelligent decision." dan prompt box "Ask BeaconStack Lab to design a beautiful wedding poster / make a high-converting ecomm product image" persis, dengan ikon Upload / Add skill / Enhance dan 12 chip skill persis.
- Tools: 4 kartu dengan deskripsi persis.
- Explore: 10 tab persis; klik "E-commerce" mengganti grid ke 10 quick start persis (Amazon Product Main Image, A+ Content, Amazon Storefront, Advertising Banner, T-shirt Design, Product Packaging, Listing Page, Lifestyle Shot, Logo Design, Advertising Poster).
- Featured by BeaconStack Lab: 18 kartu skill persis.
- Konektor: 12 nama persis (Website, Instagram, Pinterest, TikTok, Behance, X, Google Drive, Shopify, Slack, YouTube, Notion, WordPress).
- Masonry grid contoh Black Friday persis (Black Friday Sale Banner, Black Friday Email Campaign, Holiday Ad, Poster 11.27, E-Commerce Promotion, Black Friday Countdown, Sale Poster, Christmas Sale Promo, Product Image Studio, E-commerce Banner, Black Friday Flash Sale, Christmas Event Poster).
- Pricing: "Scale your ideas. Choose your plan.", toggle Annual dipilih, 4 paket dengan harga Black Friday persis (Starter $16, Basic $27, Pro $39, Ultimate $79/bln; harga coret dan "Save" persis; "Renews at $74/mo next year" dan "Renews at $166/mo next year" persis), 6 item "semua paket termasuk" persis, footer link + theme switcher Auto / Dark / Light + bahasa English persis.
- Animasi §8A: countdown berdetak, skeleton shimmer, pergantian grid tab, lift on hover, endless masonry feed — diterapkan; tombol "Create" setelah mengetik — ditandai belum teramati.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Isi grid tab Explore selain "E-commerce".
- Tombol "Create" muncul setelah mengetik.
- Harga Monthly di halaman Pricing.
- Jawaban FAQ Pricing.
- Tujuan tautan sidebar.
- Isi di balik "Log in" / "Create an account".
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
