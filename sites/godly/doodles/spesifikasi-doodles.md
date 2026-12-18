# SPESIFIKASI REPLIKA — Commonplace Lab

- URL: https://commonplacelab.example (redirect ke https://commonplacelab.example)
- JENIS SITUS: Art & tech / entertainment — homepage pendek + /about asli (redirect ke Commonplace Lab) + /pricing, /blog, /contact, /careers 404
- Tanggal observasi: 27 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Commonplace Lab
- URL: https://commonplacelab.example → https://commonplacelab.example
- Judul tab homepage: "Commonplace Lab: Be Beautiful. Be Everywhere."
- Bahasa: Inggris.
- Jenis: homepage pendek (5 section) + /about asli di subdomain Commonplace Lab + 4 sub-page 404 "Where am I?".

## §2. PETA SITUS

- / (homepage) — LOADED: Hero Toy Factory / Animation & Stories / About / Shop Commonplace Lab / Footer.
- /pricing — 404 (H1 "Where am I?", "Whoops! Looks like you wandered off the path into 404-land").
- /about — REDIRECT ke https://commonplacelab.example (layout hitam, TANPA H1).
- /blog — 404 (identik dengan /pricing).
- /contact — 404 (identik dengan /pricing).
- /careers — 404 (identik dengan /pricing).

## §3. PALET WARNA

- Latar: putih; hero huruf bubble KUNING besar ("TOY FACTORY").
- Halaman 404: "404" kuning besar dengan karakter Commonplace Lab menangis di angka "0" tengah.
- Halaman /about (Commonplace Lab): layout HITAM dengan wordmark vertikal.
- Teks: hitam di atas putih.

## §4. HEADER

- Kiri: wordmark Commonplace Lab.
- Tengah: navigasi "About", "Ecosystem" (dropdown collapsed), "Shop", "Create".
- Kanan atas: link sosial Instagram, X (Twitter), YouTube, TikTok, Discord.
- Tidak ada announcement bar.
- Header /about (Commonplace Lab) BERBEDA: sidebar kiri (Home, Commonplace Lab AI, Shop, More collapsed), kanan atas "GET CREDITS" dan "Get Started".

## §5. URUTAN SECTION HOMEPAGE

1. Hero — H1 "Toy Factory" (visual huruf bubble kuning besar "TOY FACTORY"). Copy: "Commonplace Lab are collectible characters that unlock the full potential of the Commonplace Lab world. Each character gives you the ability to create art, music, and stories in the world's first live interactive universe." Tombol/link: "Check out the Toy Factory" dan "Play now" dengan panah. Hero juga menampilkan karakter Commonplace Lab dan gambar karakter kecil di kiri bawah.
2. Animation & Stories — heading "ANIMATION & STORIES". Kolom kiri: "Commonplace Lab Originals" — "Commonplace Lab Originals are stories told in animation, brought to life by Commonplace Lab characters. Our cast of characters, and their world, continue to grow through shorts, film, and TV, across every corner of the internet." Tombol "Watch now". Kolom kanan: "Our World, Dullsville and The Ink" — "Dullsville and the Ink are original stories, told in animation. Brought to life by Commonplace Lab characters. Our cast of characters, and their world, continue to grow through shorts, film, and TV, across every corner of the internet." Tombol "Watch now".
3. About — heading "About". Copy: "An art and tech company that specializes in creative innovation and making moves that are hard to ignore." Link "Learn more about Commonplace Lab" ("more about Commonplace Lab" digarisbawahi).
4. Shop Commonplace Lab — heading "Shop Commonplace Lab". Copy: "Show off your vibe with Commonplace Lab merch. From collabs to limited drops, our gear's made to stand out." Tombol "Shop now" dengan panah. TIDAK ada harga yang ditampilkan.
5. Footer — logo Commonplace Lab besar; "Commonplace Lab, LLC. All Rights Reserved. ©"; link Privacy, Terms, Contact; link section: About, Shop, Create, OG Collection, Commonplace Lab Avatars, Doopies, Space Commonplace Lab, $DOOD, Zora; lima link sosial yang sama.

## §6. HARGA & STATISTIK

- TIDAK ada harga di mana pun di homepage, termasuk di section Shop.
- TIDAK ada harga di halaman 404 (/pricing, /blog, /contact, /careers).
- TIDAK ada statistik yang ditampilkan.

## §7. DETAIL HOMEPAGE

- Hero: H1 "Toy Factory"; copy (lihat §5 butir 1); tombol "Check out the Toy Factory" dan "Play now" dengan panah; karakter Commonplace Lab + gambar karakter kecil di kiri bawah → panel.
- Animation & Stories: dua kolom (Commonplace Lab Originals / Our World, Dullsville and The Ink) dengan copy lengkap + tombol "Watch now" masing-masing.
- About: heading + copy + link "Learn more about Commonplace Lab".
- Shop Commonplace Lab: heading + copy + tombol "Shop now" — tanpa harga.
- Footer: logo besar + copyright + link (lihat §5 butir 5).
- Load pertama sempat blank putih (5 gambar pending) sebelum homepage render → anotasi.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Hero tampil (Toy Factory) | Load | Hero "TOY FACTORY" huruf bubble kuning + karakter Commonplace Lab tampil | tidak tercatat | Terverifikasi |
| 2 | Load pertama blank putih lalu render | Load | View pertama sempat blank putih (5 gambar pending) sebelum homepage render | tidak tercatat | Terverifikasi |
| 3 | Reload mengembalikan posisi scroll ke Shop / footer | Load | Setelah reload, viewport tetap di section Shop Commonplace Lab dan footer, tidak kembali ke atas | tidak tercatat | Terverifikasi |
| 4 | Dropdown "Ecosystem" | Klik | Dropdown tidak dibuka — isinya tidak terverifikasi | tidak tercatat | BELUM terverifikasi |
| 5 | Loader / spinner | Load | Tidak ada loader, spinner, atau teks "loading" yang legibly visible | Tidak ada | TIDAK ada |
| 6 | Cookie dialog / consent banner / pop-up | Load | Tidak ada cookie dialog, consent banner, atau pop-up yang terlihat di homepage maupun sub-page | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 1 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §8. KOMPONEN & INTERAKSI

- Dropdown "Ecosystem": tidak dibuka — isinya tidak terverifikasi.
- Semua link/tombol header, footer, sosial, "Go home", "Watch now", "Shop now", "Learn more", "Get Started", "GET CREDITS": tidak diklik — tujuan dan apakah berfungsi tidak terverifikasi.
- Tidak ada loader, cookie dialog, atau pop-up yang terlihat.
- Gambar: beberapa gambar pending/unloaded di first load (5 di homepage, 7 di tiap halaman 404, 1 gambar kecil di /about) — state visual lengkap gambar di first paint tidak terverifikasi.

## §9. SUBPAGE

- /pricing: 404. Tab "Commonplace Lab: Page Not Found". H1 "Where am I?". Copy: "Whoops! Looks like you wandered off the path into 404-land", di bawah "404" kuning besar dengan karakter Commonplace Lab menangis di "0" tengah → panel. Tombol "Go home" dengan panah; header (About, Ecosystem, Shop, Create + 5 sosial); di bawah link section About, Shop, Create, OG Collection, Commonplace Lab Avatars, Doopies, Space Commonplace Lab, $DOOD, Zora. TIDAK ada konten pricing dan TIDAK ada harga.
- /about → https://commonplacelab.example TANPA H1. Layout hitam berbeda dengan wordmark Commonplace Lab vertikal. Sidebar kiri: Home, Commonplace Lab AI, Shop, More (collapsed); kanan atas "GET CREDITS" dan "Get Started". Copy atas: "Commonplace Lab is a next-generation entertainment company focused on immersive storytelling through the creation and distribution of live and digital experiences, original content, and lifestyle products." Di bawahnya, tebal: "Our mission is to define the standard for immersive storytelling and color the world with joy."
- /blog: 404, template IDENTIK dengan /pricing (H1 "Where am I?", copy sama, "404" kuning + karakter menangis, "Go home"). TIDAK ada konten blog.
- /contact: 404, template IDENTIK dengan /pricing. TIDAK ada konten contact, form, atau detail kontak.
- /careers: 404, template IDENTIK dengan /pricing. TIDAK ada konten careers atau lowongan.

## §10. FOOTER

- Logo Commonplace Lab besar.
- "Commonplace Lab, LLC. All Rights Reserved. ©".
- Link: Privacy, Terms, Contact.
- Link section: About, Shop, Create, OG Collection, Commonplace Lab Avatars, Doopies, Space Commonplace Lab, $DOOD, Zora.
- Lima link sosial yang sama (Instagram, X, YouTube, TikTok, Discord).
- Daftar link footer lengkap di halaman 404 berasal dari page text (tidak seluruhnya dikonfirmasi visual penuh) → dibangun + anotasi.

## §11. ALUR (FLOW)

- Homepage: load (sempat blank putih) → scroll ~0,7 layar bertahap → reload → posisi scroll kembali ke Shop Commonplace Lab / footer → tidak kembali ke atas.
- Sub-page: navigasi langsung via URL; /pricing, /blog, /contact, /careers → 404; /about → commonplacelab.example
- Sub-page hanya diobservasi bagian atasnya saja.

## §12. YANG BELUM PASTI

- Beberapa extract page-text terpotong di browser view (mis. kalimat About terpotong "hard to ig" di satu extract) — kalimat penuh yang legible di screenshot yang dipakai; copy yang tidak legible di screenshot tidak dianggap terverifikasi.
- Heading dan link yang hanya ada di page text (termasuk daftar link footer lengkap di halaman 404 dan link bawah halaman About) dicatat dari text view saja, tidak dikonfirmasi visual penuh → dibangun + anotasi.
- Tujuan semua link/tombol tidak terverifikasi (tidak diklik).
- State visual lengkap gambar di first paint tidak terverifikasi (gambar pending/unloaded).
- Durasi animasi / video / loading tidak pernah diukur; blank putih di first load diobservasi tapi tidak ditiming.
- Konten di bawah fold sub-page tidak terverifikasi (hanya top yang diobservasi).
- H1 counts: 1/1/0/1/1/1. §8A: 3V / 1B / 2X.
