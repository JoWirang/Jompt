# SPESIFIKASI REPLIKA — Alder Finance Prime

- URL: https://alderfinanceprime.example
- JENIS SITUS: Situs produk — self-custody crypto wallet (landing page)
- Tanggal observasi: 27 Nov 2026 (11:07–11:09 +03)
- Catatan: hex adalah perkiraan visual.

### §8A — ANIMASI & GERAKAN

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header sticky dengan perubahan latar | Scroll | Header tetap di atas viewport; di atas hero hitam polos, logo mendapat latar pill putih bulat setelah scroll | tidak ada transition di CSS header (.header.svelte-1elxaub, background:transparent); perubahan latar pill putih instan saat scroll (JS) | Terverifikasi |
| 2 | Homepage reload gagal (ERR_TIMED_OUT) | Reload | Saat reload homepage, browser menampilkan halaman error Chrome "ERR_TIMED_OUT" ("alderfinanceprime.example took too long to respond."); setelah itu situs langsung bisa diakses lagi dan 5 path terbuka normal | Tidak ditiming | Terverifikasi |
| 3 | Konten 404 awalnya sangat redup lalu terang | Load | Saat 404 pertama dimuat, kontennya (ikon "Failed", heading, baris Route/Reason/Transaction Hash, tombol) sangat redup di tampilan pertama, lalu terang di screenshot berikutnya | content-enter 0.46s ease both, delay 1.22–1.38s; card-enter 0.52s delay 1.74s (CSS halaman 404, 1.BaWOaYrC.css) | Terverifikasi |
| 4 | Perubahan tampilan kartu sepanjang scroll | Scroll | Kartu bertumpuk (stacked cards) yang berubah tampilannya di sepanjang scroll (portofolio, logo ring WalletConnect) | scroll-linked (track 420vh, sticky stage, komponen wallet-scene svelte-1wqcaxv); tanpa durasi waktu | Terverifikasi |
| 5 | "Take Alder Finance Prime everywhere." gambar TIDAK TER-RENDER | Load | Tiga gambar layar HP di section "Take Alder Finance Prime everywhere." TIDAK tampil (frame hitam kosong; satu gambar gagal load/decode dengan alt text "Alder Finance Prime app portfolio screen") | Tidak ditiming | Terverifikasi |
| 6 | Kutipan paus besar bergerak horizontal | Scroll | Kutipan besar "Everyone dreams of being a whale. We make it real." bergerak horizontal saat scroll (hanya sebagian yang terlihat di tiap posisi scroll) | tidak ada aturan quote/marquee di CSS (0 kemunculan 'quote'); gerakan horizontal digerakkan scroll (JS), tanpa durasi di CSS | Terverifikasi |
| 7 | Transisi outro hitam &rarr; olive &rarr; lime | Scroll | Latar outro berubah hitam menjadi olive menjadi lime saat scroll ke bawah, dan mark paus berubah putih menjadi abu-abu menjadi hitam | tidak ada aturan outro/olive di CSS (0 kemunculan); transisi warna digerakkan scroll (JS), tanpa durasi di CSS | Terverifikasi |
| 8 | Hero gambar tidak ter-render di 404 | Load | Gambar hero tidak terlihat ter-render di halaman 404 (bagian atas tetap hitam) | Tidak ditiming | Terverifikasi |
| 9 | Pinned sections butuh banyak scroll step | Scroll | Seksi-seksi homepage pinned (butuh banyak scroll step untuk maju); urutan section terverifikasi, durasi per step tidak terukur | Tidak ditiming | BELUM terverifikasi |
| 10 | Game recovery phrase dimainkan | Klik | Grid 12 kata recovery phrase, "Timer 0:59", "Score 0/12", tombol "PLAY AGAIN" dan "Check" terlihat, tapi game TIDAK dimainkan — apakah timer berjalan, scoring, dan validasi bekerja tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 11 | Kutipan paus: teks lengkap & arah gerak | Scroll | Teks lengkap hanya dari page text (hanya sebagian yang terlihat di tiap posisi scroll); arah dan kecepatan gerak horizontal tidak diukur | Tidak ditiming | BELUM terverifikasi |
| 12 | Posisi strip "DEVELOPED BY ZENTTO" | Scroll | Strip "DEVELOPED BY ZENTTO • DEVELOPED BY ZENTTO •" + "Visit Zentto" + "Show credits" ADA di page tapi TIDAK terlihat di viewport mana pun — posisi pastinya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 13 | Loader / spinner | Load | Tidak ada loader atau spinner yang terlihat saat load pertama homepage (hero langsung tampil); 404 juga tanpa loader | loader-bar 1.4s infinite cubic-bezier(.65,0,.35,1) ada di CSS (hero + komponen 1tf9rkh); loader tidak tampil saat observasi | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 8 gerakan. Belum teramati: 4 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §1. IDENTITAS

- Nama situs: Alder Finance Prime
- URL: https://alderfinanceprime.example (tanpa redirect; trailing slash)
- Judul tab homepage: "Alder Finance Prime"
- Bahasa: Inggris.
- Jenis: landing page produk — self-custody wallet kripto ("designed for everyone").

## §2. PETA SITUS

- / (homepage).
- /pricing — 404 bertema (satu 404 bersama dengan /about, /blog, /contact, /careers).
- /about — 404 bertema (satu 404 bersama dengan /pricing, /blog, /contact, /careers).
- /blog — 404 bertema (satu 404 bersama dengan /pricing, /about, /contact, /careers).
- /contact — 404 bertema (satu 404 bersama dengan /pricing, /about, /blog, /careers).
- /careers — 404 bertema (satu 404 bersama dengan /pricing, /about, /blog, /contact).
- Navigasi header: logo paus + "Alder Finance Prime" kiri; pill "Watch manifesto" tengah; "Join waitlist" kanan.

## §3. DESAIN GLOBAL

- Latar: hitam pekat dengan aksen lime (#C6F24E perkiraan) untuk tombol dan highlight; outro bertransisi hitam → olive → lime.
- Teks: putih di atas hitam; hitam di atas lime; ukuran sangat besar untuk headline dan kutipan.
- Font: sans-serif modern; headline besar tebal.
- Layout: full-screen pinned sections; konten tengah; kartu bertumpuk (stacked cards) yang berubah tampilannya sepanjang scroll.
- Radius sudut: besar untuk kartu dan pill.

## §4. HEADER / NAVIGASI

- Header STICKY — tetap di atas viewport selama scroll.
- Di atas hero hitam: logo paus + "Alder Finance Prime" kiri; pill "Watch manifesto" tengah; "Join waitlist" kanan.
- Setelah scroll: logo mendapat latar pill putih bulat.
- Di halaman 404: header disederhanakan TANPA pill "Watch manifesto".

## §5. URUTAN SECTION HOMEPAGE

1. Hero — latar hitam dengan aksen lime. H1: "Your keys. Your coins. Your whale." Subhead: "Self-custody wallet, designed for everyone."
2. "Your keys, your coins." — outline HP KOSONG di tengah (tidak ada konten di dalam outline) + tombol "Join the waitlist".
3. Game recovery phrase — Heading: "Play the game to learn how recovery works." Grid 12 kata: "abandon", "ability", "able", "about", "above", "absent", "absorb", "abstract", "absurd", "abuse", "access", "accident". Indikator: "Timer 0:59", "Score 0/12". Tombol: "PLAY AGAIN" dan "Check". Game TIDAK dimainkan saat observasi.
4. "Why it's different" — Heading: "Crypto doesn't have to be complicated." Kartu: "Not your keys, not your coins." Statistik: "5,000+ transactions each month" dan "12,000+ accounts created each month".
5. Portfolio — Heading: "Simple as it should be." Saldo berubah "$0" → "$13,030" saat scroll. Angka: "24h Change 8%", "Transactions 24,000", "24h volume $2.4M". Aset: "Bitcoin BTC" dan "Ethereum ETH".
6. Sending / WalletConnect — Heading: "The fastest way to move your crypto." Kartu Send: "$25.39". Logo: "WALLET CONNNECT" [sic di situs asli — tiga huruf N]. Copy: "Connect to any app with one tap." Ring ikon dompet: MetaMask, Phantom, Trust Wallet, Rainbow, Coinbase Wallet.
7. "No more seed phrase anxiety." — 3 langkah bernomor "01", "02", "03" (judul langkah tidak seluruhnya terverifikasi dari screenshot; dibangun sebagai panel berlabel dengan nomor langkah).
8. "Take Alder Finance Prime everywhere." — 3 layar HP; gambar TIDAK TER-RENDER (frame hitam kosong; satu gambar gagal load/decode, dengan alt text "Alder Finance Prime app portfolio screen") — dibangun sebagai panel berlabel.
9. Kutipan paus — teks BESAR bergerak horizontal saat scroll: "Everyone dreams of being a whale. We make it real." Hanya sebagian yang terlihat di tiap posisi scroll; teks lengkap direkonstruksi dari page text.
10. Outro / closing CTA — latar bertransisi hitam → olive → lime saat scroll ke bawah; mark paus berubah putih → abu-abu → hitam. Heading: "Get early access to Alder Finance Prime." Copy: "private beta". Field email: "Enter your email" + tombol "Join" (TIDAK diisi). Wordmark raksasa "Alder Finance Prime" terpotong di bawah. Strip di page: "DEVELOPED BY ZENTTO • DEVELOPED BY ZENTTO •" + "Visit Zentto" + "Show credits" — ADA di page tapi TIDAK terlihat di viewport mana pun, jadi posisi pastinya tidak diklaim.

## §6. HARGA & STATISTIK

- TIDAK ADA harga langganan di homepage. Angka yang ada hanya nilai demo in-app: saldo "$0" → "$13,030", kartu Send "$25.39", "24h volume $2.4M" — BUKAN harga produk.
- Statistik: "5,000+ transactions each month", "12,000+ accounts created each month", "24h Change 8%", "Transactions 24,000", "24h volume $2.4M".

## §7. DETAIL HOMEPAGE

- H1 "Your keys. Your coins. Your whale."; sub "Self-custody wallet, designed for everyone."
- Pinned sections (butuh banyak scroll step untuk maju); kartu bertumpuk berubah tampilan sepanjang scroll.
- Game recovery phrase 12 kata + timer + skor (tidak dimainkan).
- Logo "WALLET CONNNECT" [sic — tiga huruf N] dipertahankan apa adanya.
- 3 layar HP "Take Alder Finance Prime everywhere." tidak ter-render — panel berlabel.
- Kutipan paus besar bergerak horizontal; transisi outro hitam → olive → lime.
- TIDAK ADA email, telepon, alamat, atau copyright di homepage. TIDAK ADA cookie dialog atau pop-up.

## §8. SUBPAGE

- /pricing + /about + /blog + /contact + /careers — SATU 404 bertema bersama:
  - Latar hitam. Di tengah atas: "X" merah di dalam lingkaran merah gelap, lalu kata "Failed" di bawahnya.
  - H1: "404 Not Found".
  - Badge: "Reverted".
  - Tiga baris gelap: "Route" (menampilkan path yang diminta, mis. "/pricing"), "Reason" ("Page route missing"), "Transaction Hash" ("0x404e...rr0r").
  - Tombol lime: "Return to Alder Finance Prime".
  - Header disederhanakan TANPA pill "Watch manifesto".
  - Konten 404 awalnya sangat redup di tampilan pertama, lalu terang di screenshot berikutnya.
  - TANPA footer.
  - Gambar hero tidak terlihat ter-render di halaman 404 (bagian atas tetap hitam).

## §9. KOMPONEN & INTERAKSI

- Header sticky dengan perubahan latar logo (pill putih bulat setelah scroll).
- Pinned sections dengan banyak scroll step; kartu bertumpuk berubah tampilan sepanjang scroll.
- Game recovery phrase (grid 12 kata, timer, skor, tombol PLAY AGAIN/Check) — terlihat, tidak dimainkan.
- Form email "Enter your email" + tombol "Join" di closing CTA — TIDAK diisi.
- Kutipan paus bergerak horizontal saat scroll; transisi warna outro saat scroll.
- TIDAK ADA loader/spinner yang terlihat di homepage maupun 404.

## §10. ALUR

- Tidak ada alur form/keranjang/checkout yang terverifikasi. Form email waitlist tidak diisi.

## §11. YANG TIDAK ADA

- TIDAK ADA harga langganan, TIDAK ADA email/telepon/alamat/copyright di homepage.
- /pricing, /about, /blog, /contact, /careers TIDAK ADA sebagai halaman konten — kelimanya 404 bertema yang sama.
- TIDAK ADA cookie dialog, pop-up, atau loader yang terverifikasi.

## §12. YANG BELUM PASTI

- Reload homepage GAGAL sekali dengan ERR_TIMED_OUT ("alderfinanceprime.example took too long to respond.") — dicatat sebagai timeout sementara; situs langsung bisa diakses lagi setelahnya dan kelima path terbuka normal. JANGAN klaim situs down.
- Teks lengkap kutipan paus hanya dari page text; arah dan kecepatan gerak horizontal tidak diukur.
- Posisi pasti strip "DEVELOPED BY ZENTTO" + "Visit Zentto" + "Show credits" tidak terlihat di viewport mana pun — jangan klaim posisi pastinya.
- Judul langkah 01/02/03 "No more seed phrase anxiety." tidak seluruhnya terverifikasi dari screenshot.
- Durasi per scroll step di pinned sections, kecepatan animasi saldo, dan mekanisme transisi outro tidak diukur.
- Tujuan tombol "Watch manifesto", "Join waitlist", "Join", "Visit Zentto", "Show credits", dan "Return to Alder Finance Prime" tidak diklik.
