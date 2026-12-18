# Laporan Beda — Sable Goods Studio (replika vs situs asli)

- **URL:** https://sablegoodsstudio.example
- **JENIS SITUS:** e-commerce bantal custom
- **Tanggal observasi:** 26 Nov 2026
- **Sumber:** laporan inspeksi batch-13-siteinspire (laporan-inspeksi-batch-13.md) + replika-plutopillow-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman produk Sable Goods Studio sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage, produk | Hero, POD, produk | Foto / video asli (orang tidur di hero gelap, orang berbaju putih memegang bantal di POD, foto produk bantal putih) | Blok placeholder berwarna deskriptif tiap foto dengan label deskripsi — foto/video asli tidak disalin | Ganti placeholder dengan media asli bila tersedia | Medium |
| 2 | Homepage | Hero | Hero adalah video/foto gelap yang bergerak (tombol "Pause animations" tersedia) | Panel gelap statis dengan headline berputar; "Pause animations" menjeda rotasi headline dan marquee logo | Cek apakah hero adalah video yang bergerak dan replika perilakunya | Low |
| 3 | Homepage | Hero, strip logo | Headline berputar dan strip logo bergulir dengan kecepatan asli | Interval rotasi headline placeholder (5 detik) dan kecepatan marquee placeholder (40 detik) — kecepatan persis tidak tercatat di observasi | Ukur interval/kecepatan persis dari situs asli bila memungkinkan | Low |
| 4 | Homepage | Pop-up Black Friday | Pop-up muncul sendiri saat scroll (alamat berubah ke #emailPopupOpen) pada titik scroll tertentu | Pop-up muncul saat scroll melewati 400 piksel (ambang placeholder — titik scroll persis tidak tercatat) | Ukur titik scroll pemicu pop-up di situs asli | Low |
| 5 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (bukan kode hex terukur); font memakai keluarga generik serif/sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 6 | Semua | Semua | Homepage + halaman produk sebagai halaman terpisah (URL berbeda) | Satu file index.html; halaman produk sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Announcement bar: "BFCM IS HERE! Up to 20% off everything! No code needed on bundles, code GIFT20 on individual items."
- Header: wordmark "Sable Goods Studio" (garis lengkung kecil di atasnya), nav "Shop", "Quiz", "Reviews", "Why Sable Goods Studio", "Blog", "Support", "FAQ"; kanan "Log in", cart "Cart (0 items)".
- Cookie banner verbatim ("Hi there! We use cookies to personalize content and ads...") dengan "Manage Settings" dan "Accept"; panel settings berisi "Essential [Always Active]", "Preferences", "Analytics", "Marketing", tombol "Confirm my choices"; "Reject all" diklik.
- Pil hitam kecil kiri bawah "BFCM 20% Off! Use code GIFT20" tetap terlihat.
- Hero: headline BERPUTAR — kedua varian dicatat ("The custom Sable Goods Studio made just for you" DAN "The custom Sable Goods Studio for back sleepers"); body "We build your Sable Goods Studio from 30+ variables, like your body, sleep position, and more, for a Sable Goods Studio that fits you perfectly."; tombol "START HERE"; "Build your custom Sable Goods Studio in 2 minutes"; "From $125"; "Try it free for 110 nights"; "Free shipping & returns"; tombol "Pause animations" kiri bawah hero.
- Strip logo pers bergulir: 25 logo dalam urutan persis ("TIME", "Forbes", "WIRED", "goop", "THE CUT", "Forbes Vetted", "The Strategist", "Real Simple", "Good Housekeeping", "The Sleep Foundation", "sleep foundation", "Sleepopolis", "The Times", "CNN", "BuzzFeed", "Cosmopolitan", "NBC", "USA TODAY", "The New York Times", "Wirecutter", "sleep.com", "well+good", "HuffPost", "TechRadar", "Sleep Foundation" — "Sleep Foundation" 3× dalam varian ejaan).
- "Why Sable Goods Studio?": body verbatim ("Because great sleep isn't one-size-fits-all, neither is Sable Goods Studio. We build your Sable Goods Studio based on 30+ variables, including your body, sleep position, and more.") + catatan sisa TERPOTONG; strip 3 langkah "1. Take the quiz", "2. We build your Sable Goods Studio", "3. Sleep on it for 110 nights".
- "POD" (panel gelap): "POD" — "The Sable Goods Studio of the Day" / "A new Sable Goods Studio, every day." / "Each day, we build a Sable Goods Studio for a real Sable Goods Studio customer. Watch the process, see the Sable Goods Studio, and meet the sleeper." / tombol "WATCH THE POD".
- "Meet the Sable Goods Studio" / "The only Sable Goods Studio built for you" — body verbatim + tombol "START HERE", "LEARN MORE".
- "Sleep better, live better" dan "The Science of Sleep" memakai body YANG SAMA persis (diulang 3× di halaman — dicatat sebagai pengulangan, bukan diganti).
- Produk (4 ubin): "Sable Goods Studio" — "From $125" — "The custom Sable Goods Studio made just for you."; "Sable Goods Studio Pod" — "From $45" — "The perfect Sable Goods Studio for travel."; "Sable Goods Studio Pillowcase" — "From $35" — "The perfect pillowcase for your Sable Goods Studio."; "Sable Goods Studio Sheets" — "From $95" — "The perfect sheets for your Sable Goods Studio." — masing-masing link "SHOP NOW" / "Shop Now".
- Reviews: "What our customers say" / "4.9 out of 5 stars"; nama reviewer "Sarah K.", "Michael T.", "Emily R.", "Jessica L.", "David M." + label "Verified Buyer"; isi review TERPOTONG (tidak dilengkapi); SATU kartu review terbaca penuh ("I have never slept better. The Sable Goods Studio is perfect for my side sleeping and I wake up without neck pain.") TANPA nama pemilik — tidak dikaitkan ke nama mana pun.
- Strip penghargaan: "Best Sable Goods Studio 2024 — Sleep Foundation", "Best Custom Sable Goods Studio — Forbes Vetted", "Best Sable Goods Studio for Side Sleepers — The Strategist".
- Footer (dari page data; bagian paling bawah TIDAK tercapai — baris copyright TIDAK dinyatakan): kolom SHOP/COMPANY/SUPPORT/FOLLOW US + newsletter "Join the Sable Goods Studio newsletter" / "Get sleep tips, exclusive offers, and more." / field "Enter your email" / tombol "SUBSCRIBE".
- Pop-up Black Friday muncul saat scroll: "Black Friday is here." / "Get 20% off your first order when you sign up for our newsletter." / field "Enter your email" / tombol "CLAIM 20% OFF" / "No thanks, I'll pay full price" — ditutup tanpa isi.
- Halaman produk Sable Goods Studio: "Sable Goods Studio", "From $125", "4.9 (1,200+ reviews)", body sama seperti hero, tombol "START HERE" (label page data "Build Your Sable Goods Studio"), "ADD TO CART" BUKAN aksi utama, trust "Try it free for 110 nights" / "Free shipping & returns" / "Made in the USA", "How it works", "What's inside" (detail TERPOTONG), "Reviews" (4.9), "FAQ" (jawaban TERPOTONG).
- Tidak ada form yang diisi; tidak ada sign-in / login; tidak ada pembelian.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Sisa seksi "Why Sable Goods Studio?" (terpotong di capture).
- Isi review (kecuali satu kutipan penuh tanpa nama).
- Baris copyright footer (bagian paling bawah tidak tercapai).
- Detail "What's inside your Sable Goods Studio" dan jawaban FAQ halaman produk (terpotong).
- Apakah hero adalah video bergerak atau foto diam.
- Lebar maksimum, padding sisi, dan radius sudut: tidak tercatat di laporan.
- Durasi / easing semua animasi: tidak tercatat.
