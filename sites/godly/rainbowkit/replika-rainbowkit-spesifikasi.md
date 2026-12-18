# Spesifikasi Replika — RelayFlow One

- URL situs: https://relayflowone.example
- JENIS SITUS: Dokumentasi / developer tool (landing page + dokumentasi, Web3/dev tool)
- Tanggal observasi: Kamis 26 Nov 2026 (observasi live desktop oleh Agot)
- Catatan: semua nilai hex di dokumen ini adalah perkiraan visual, bukan nilai dari stylesheet.

## 1. IDENTITAS

- Nama situs: RelayFlow One
- URL: https://relayflowone.example
- Jenis situs: Dokumentasi / developer tool — landing page (homepage) + dokumentasi (Docs) dengan sidebar.
- Tanggal observasi: Kamis 26 Nov 2026, observasi live desktop.
- Judul homepage: "RelayFlow One".
- Versi yang teramati: "2.2.11" (nomor versi, BUKAN harga).

## 2. PETA SITUS

- Situs BANYAK HALAMAN.
- Halaman utama:
  - Homepage — https://relayflowone.example (judul "RelayFlow One")
  - Docs Introduction — https://relayflowone.example (judul "Introduction — RelayFlow One"); /docs mengarah (redirect) ke halaman ini.
  - Docs Installation — https://relayflowone.example (judul "Installation — RelayFlow One")
  - Halaman 404 — tampil untuk /pricing, /about, /blog, /contact, /careers (judul "404: This page could not be found", H1 "404", body "This page could not be found.", link "Go back home"; tanpa header, footer, harga, atau form). Path-path ini TIDAK tertaut dari footer homepage.
- Hierarki: Homepage → Docs (Introduction → Installation dan sub-halaman Docs lain, lihat §12).
- Halaman di balik sign-in / "Connect Wallet": apa pun di balik "Connect Wallet" tidak terverifikasi (tidak diklik).

## 3. PALET WARNA

Semua hex di bawah ini adalah perkiraan visual.

- Latar utama: putih — `#FFFFFF` (perkiraan visual).
- Teks utama: hitam / abu sangat gelap — `#0F0F0F` (perkiraan visual).
- Teks sekunder: abu gelap — `#6B7280` (perkiraan visual).
- Aksen pelangi (logo, gradasi H1 / elemen aksen): gradasi pelangi merah–oranye–kuning–hijau–biru–ungu — `#FF5F6D`, `#FFC371`, `#4ADE80`, `#38BDF8`, `#A78BFA` (perkiraan visual).
- Latar section gelap ("Powered by Rainbow"): hitam — `#0A0A0A` (perkiraan visual), teks putih.
- Latar pill kode / blok kode: abu sangat muda — `#F5F5F5` (perkiraan visual).
- Garis pemisah: abu muda — `#E5E7EB` (perkiraan visual).
- Tombol gelap: latar hitam, teks putih (perkiraan visual).

## 4. TIPOGRAFI

- Font display (H1 "RelayFlow One", heading besar): sans-serif geometris, tebal (bold, teramati), rata tengah di hero.
- Font isi: sans-serif, regular, rata kiri (kecuali hero yang rata tengah).
- Font mono (pill instalasi dan blok kode): monospace, regular.
- Ukuran relatif: H1 hero paling besar; H2 section lebih kecil dari H1; teks isi lebih kecil dari H2; label kecil (badge versi) paling kecil.
- Line-height: normal / longgar pada paragraf (tidak diukur persis).
- Berat font tidak ditebak di luar yang teramati: heading tebal (bold, teramati), isi regular.

## 5. LAYOUT UMUM

- Container tengah dengan lebar maksimum (tidak diukur persis); padding sisi di desktop.
- Section disusun vertikal dari atas ke bawah sesuai urutan di §6.
- Garis pemisah tipis antar beberapa section (perkiraan visual).
- Radius sudut: kecil–sedang pada pill, tombol, dan kartu demo (perkiraan visual).
- Bayangan: ringan pada kartu/panel demo (perkiraan visual).
- Docs: layout dua kolom — sidebar kiri + konten kanan; konten Docs rata kiri.

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (https://relayflowone.example)

1. Header
2. Hero ("RelayFlow One" / "The best way to connect a wallet")
3. Strip logo — "The siqqest Web3 teams are using RelayFlow One to improve their products, delight their users and save time."
4. "Give RelayFlow One a spin" (demo "Connect a Wallet" + "What is a Wallet?")
5. "Rainbow 🤝 Developers" (checklist)
6. "Customizable"
7. "Theming"
8. Section statistik — "The most loved way to connect a wallet"
9. "Effortless" (blok kode)
10. "Open source"
11. Section gelap — "Powered by Rainbow"
12. "Who's using RelayFlow One?"
13. "Made with ❤️ by your frens at [logo Rainbow]"
14. Footer

### 6.2 Docs Introduction (/docs/introduction)

1. Header Docs (dengan tombol "Search Search... Ctrl K")
2. Sidebar Docs
3. Konten: H1 "RelayFlow One", H2 "The best way to connect a wallet 🌈", teks pengantar, panel video berlabel, "Features", "Community", link-link
4. Footer Docs (sama seperti footer homepage, sejauh teramati — tidak ada footer berbeda yang tercatat)

### 6.3 Docs Installation (/docs/installation)

1. Header Docs (dengan tombol "Search Search... Ctrl K")
2. Sidebar Docs
3. Konten: H1 "Installation", H2 "Get up and running with RelayFlow One", "Quick start", "Manual setup", "Import", "Configure", "Wrap providers", "Add the connect button", "Additional build tooling setup", "Preparing to deploy", "Add your own functionality", "Further examples"

### 6.4 Halaman 404

1. H1 "404", body "This page could not be found.", link "Go back home" — tanpa header, footer, harga, atau form.

## 7. PER SECTION

### 7.1 Header (homepage)

- Kiri: logo rainbow + "RelayFlow One" + badge versi "2.2.11".
- Kanan: HANYA satu tombol header, "Connect Wallet". TIDAK ada link navigasi header lain yang terlihat.
- "2.2.11" adalah NOMOR VERSI, BUKAN harga — jangan tulis sebagai harga di mana pun.

### 7.2 Hero (homepage)

- H1: "RelayFlow One"
- H2: "The best way to connect a wallet"
- Subtext: "Designed for everyone. Built for developers."
- Pill instalasi: "npm init @rainbow-me/RelayFlow One@latest" dengan tombol "Copy" (tidak diklik).
- Tombol hero: "View the Docs" (tidak diklik; Docs dicapai lewat URL langsung).

### 7.3 Strip logo (homepage)

- Teks: "The siqqest Web3 teams are using RelayFlow One to improve their products, delight their users and save time." (tulis verbatim, termasuk "siqqest"; jangan perbaiki typo).
- Logo (teks/nama yang teramati): Coinbase, Optimism, Arbitrum, Warpcast, OpenSea Pro, ENS, Prop House, Matcha, Kwenta, Aura, Lyra, LooksRare, DefiLlama, NFTX Yield, PoolTogether, Art Blocks, Cool Cats, Party, SuperRare, Trader Joe, Doodles, Frax, Speedtracer, Gitcoin.
- Baris logo tampak STATIS di tampilan yang diambil (tidak ada marquee yang teramati).

### 7.4 "Give RelayFlow One a spin" (homepage)

- Judul: "Give RelayFlow One a spin"
- Teks: "Make your Ethereum login experience feel right at home on your website."
- Demo "Connect a Wallet" — panel interaktif di halaman, BUKAN form; bangun sebagai panel statis berlabel, tombolnya TIDAK diklik.
  - Popular: "Rainbow", "Coinbase Wallet", "MetaMask", "WalletConnect"
  - More: "Ledger Live", "Trust", "Argent"
- "What is a Wallet?"
  - "A Home for your Digital Assets"
  - "A New Way to Log In"

### 7.5 "Rainbow 🤝 Developers" (homepage)

- Judul: "Rainbow 🤝 Developers"
- Item checklist (tampil sebagai daftar checklist):
  - "Easy Installation"
  - "Custom Themes"
  - "Built-in Themes"
  - "Custom Wallet List"
  - "Light and Dark Mode"
  - "Custom Chains"
  - "App Store and Google Play Integration"
  - "Custom Connect Button"

### 7.6 "Customizable" (homepage)

- Judul: "Customizable"
- Teks: "Pick a theme and customize it to your liking."

### 7.7 "Theming" (homepage)

- Judul: "Theming"
- Teks: "Choose from light and dark, or go fully custom."

### 7.8 Section statistik (homepage)

- Judul: "The most loved way to connect a wallet"
- Statistik (tampak statis):
  - "4M+ Wallet connections per month"
  - "12M+ Monthly active users"
  - "10K+ RelayFlow One integrations"
- Teks: "RelayFlow One is trusted by some of the most popular dapps and wallets in the world."

### 7.9 "Effortless" (homepage)

- Judul: "Effortless"
- Teks: "Integrate RelayFlow One in your app with only a few lines of code."
- Kode:
  - "import { ConnectButton } from '@rainbow-me/RelayFlow One';"
  - "export const YourApp = () => { return <ConnectButton />; };"

### 7.10 "Open source" (homepage)

- Judul: "Open source"
- Teks: "RelayFlow One is open source and MIT licensed."

### 7.11 Section gelap — "Powered by Rainbow" (homepage)

- Section berlatar gelap.
- Teks: "Powered by Rainbow"

### 7.12 "Who's using RelayFlow One?" (homepage)

- Judul: "Who's using RelayFlow One?"
- Logo (teks/nama yang teramati): Aave, Apecoin, Chainalysis, Coinbase, Conduit, ENS, Etherfi, Farcaster, Fluid, Gnosis Pay, LayerZero, Li.Fi, Lyra, Manifold, Moonwell, OpenSea, ParaSwap, PoolTogether, Reservoir, Rhinestone, Safe, Sablier, Tenderly, Token Terminal, Uniswap, Zerion, Zora.

### 7.13 "Made with ❤️ by your frens at [logo Rainbow]" (homepage)

- Judul: "Made with ❤️ by your frens at [logo Rainbow]"
- Teks: "Building RelayFlow One has been an incredibly fun effort across many people at Rainbow and our frens at Rainbow."

### 7.14 Footer (homepage)

- TIDAK ada kolom, alamat, email, atau telepon yang terlihat.
- HANYA link berikut:
  - "Follow us on Twitter"
  - "Share feedback with us"
  - "👾 github"
  - "⬇️ media kit"
  - "📜 terms of use"
  - "🔒 privacy policy"
- Baris copyright: "© Rainbow"

### 7.15 Docs Introduction (/docs/introduction)

- Judul halaman: "Introduction — RelayFlow One"
- H1: "RelayFlow One"
- H2: "The best way to connect a wallet 🌈"
- Teks: "RelayFlow One is a React library that makes it easy to add wallet connection to your dapp. It's intuitive, responsive and customizable."
- Panel video berlabel (BUKAN elemen `<video>`): satu panel video, menampilkan presenter, dengan kontrol berlabel "Play", "Seek", "Mute", "Settings", "Fullscreen", "Playback Speed", "Quality", "Picture in Picture", "Watch on YouTube", dan waktu "0:00". Video TIDAK diputar/autoplay saat diamati dan TIDAK diklik. Durasi: tidak tercatat (hanya "0:00" yang ditampilkan; tidak ada durasi total yang terlihat).
- "Features": "Wallet management", "Customizable", "Industry standards"
- "Community": "We're excited to see the community adopt RelayFlow One, raise issues, and provide feedback."
- Link: "Raise an issue", "Follow on Twitter", "Share your feedback", "Try it out on Codesandbox", "Migration Guide"
- Tombol pencarian Docs: "Search Search... Ctrl K" (tidak dibuka atau diisi — bangun sebagai tombol berlabel saja).
- Sidebar Docs (daftar ini, urut dari atas ke bawah):
  - "Overview"
  - "Introduction"
  - "Migration Guide"
  - "Getting Started"
  - "Installation"
  - "ConnectButton"
  - "Modal Sizes"
  - "Theming"
  - "Chains"
  - "Localization"
  - "Authentication"
  - "Recent Transactions"
  - "Advanced"
  - "Modal Hooks"
  - "Custom ConnectButton"
  - "Custom Theme"
  - "Custom Wallet List"
  - "Custom Wallets"
  - "Custom Chains"
  - "Custom App Info"
  - "Custom Avatars"
  - "Custom Authentication"
  - "WalletButton"
  - "Cool Mode"
- Halaman selain Introduction/Installation yang tidak dibuka dibangun sebagai not-observed.html.

### 7.16 Docs Installation (/docs/installation)

- Judul halaman: "Installation — RelayFlow One"
- H1: "Installation"
- H2: "Get up and running with RelayFlow One"
- "Quick start": "You can scaffold a new RelayFlow One + wagmi + Next.js app with one of the following commands, using your package manager of choice:"
  - "npm init @rainbow-me/RelayFlow One@latest"
  - "pnpm create @rainbow-me/RelayFlow One@latest"
  - "yarn create @rainbow-me/RelayFlow One"
- "Manual setup": "Install RelayFlow One and its peer dependencies, wagmi, viem, and @tanstack/react-query."
  - "npm install @rainbow-me/RelayFlow One wagmi viem@2.x @tanstack/react-query"
- Section (judul saja yang terverifikasi; isi di luar yang dikutip tidak diverifikasi): "Import", "Configure", "Wrap providers", "Add the connect button", "Additional build tooling setup", "Preparing to deploy", "Add your own functionality", "Further examples"
- TIDAK ada harga, TIDAK ada form; tombol "Copy" TIDAK diklik.
- Sidebar Docs sama seperti §7.15; tombol pencarian Docs "Search Search... Ctrl K" sama seperti §7.15.

### 7.17 Halaman 404

- Judul halaman: "404: This page could not be found"
- H1: "404"
- Body: "This page could not be found."
- Link: "Go back home"
- TANPA header, footer, harga, atau form.
- Berlaku untuk /pricing, /about, /blog, /contact, /careers. Path ini TIDAK tertaut dari footer homepage.

### 7.18 Harga / mata uang

- TIDAK ada harga di mana pun yang teramati. TIDAK ada plan harga, tier, atau tabel di homepage, Docs Introduction, atau Docs Installation. TIDAK ada $/€/£ atau kode mata uang yang terlihat.
- "2.2.11" adalah nomor versi, bukan harga.

## 8. KOMPONEN & INTERAKSI

- Header: statis sejauh teramati; hanya tombol "Connect Wallet" (tidak diklik).
- Pill instalasi hero: teks perintah + tombol "Copy" (tidak diklik).
- Demo "Connect a Wallet": panel interaktif di halaman, BUKAN form; tombol wallet tidak diklik; bangun sebagai panel statis berlabel.
- Panel video Docs Introduction: panel berlabel dengan kontrol-kontrol yang tercantum di §7.15; BUKAN elemen `<video>`; tidak diputar, tidak diklik.
- Tombol pencarian Docs: "Search Search... Ctrl K" — tombol berlabel saja; tidak dibuka atau diisi.
- Sidebar Docs: daftar tautan; Introduction dan Installation tertaut ke halaman replika; sub-halaman lain mengarah ke not-observed.html.
- TIDAK ada cookie banner, pop-up, modal, atau form yang terlihat di homepage, Docs Introduction, Docs Installation, atau halaman 404. TIDAK ada field form yang terlihat.

### §8A Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader awal (load pertama / reload) | Load halaman | Tidak ada loader yang teramati; homepage langsung ke hero | tidak tercatat | X |
| 2 | Marquee baris logo | Otomatis | Tidak ada marquee yang teramati; baris logo tampak statis | tidak tercatat | X |
| 3 | Carousel | Klik / otomatis | Tidak ada carousel yang teramati | tidak tercatat | X |
| 4 | Counter beranimasi statistik ("4M+", "12M+", "10K+") | Scroll, saat masuk viewport | Tidak ada counter beranimasi yang teramati; statistik tampak statis | tidak tercatat | X |
| 5 | Kata berputar / rotating word | Otomatis | Tidak ada kata berputar yang teramati | tidak tercatat | X |
| 6 | Gerakan autoplay (umum) | Otomatis | Tidak ada gerakan autoplay yang teramati | tidak tercatat | X |
| 7 | Pemutaran video di homepage | Otomatis / klik | Tidak ada elemen video di homepage | tidak tercatat | X |
| 8 | Pemutaran video di Docs Introduction | Klik "Play" | Video ada (panel berlabel), tetapi tidak diputar atau diklik saat observasi; perilaku putar tidak teramati | tidak tercatat | B |
| 9 | Scroll-reveal konten | Scroll, saat masuk viewport | Tidak diukur; tidak ada tes scroll-reveal selama observasi | tidak tercatat | B |
| 10 | Efek hover (semua elemen) | Hover | Tidak dites selama observasi | tidak tercatat | B |
| 11 | Perilaku klik "Connect Wallet" | Klik | Tidak diklik selama observasi; apa pun di baliknya tidak terverifikasi | modal masuk: geser naik 350ms cubic-bezier(.15, 1.15, .6, 1) + fade 150ms ease (CSS modal wallet) | B |
| 12 | Perilaku klik tombol "Copy", "View the Docs", dan tombol wallet demo | Klik | Tidak diklik selama observasi; perilakunya tidak terverifikasi | tidak tercatat | B |

Terdokumentasi: 0 gerakan. Belum teramati: 12 gerakan.

## 9. ALUR

- TIDAK ada alur form, pembelian, checkout, atau sign-in yang teramati di halaman mana pun.
- "Connect Wallet": tidak diklik; alur di baliknya tidak terverifikasi.
- "Copy" (pill instalasi / blok kode): tidak diklik; alur tidak terverifikasi.
- Pencarian Docs ("Search Search... Ctrl K"): tidak dibuka atau diisi; alur tidak terverifikasi.
- "View the Docs": tidak diklik (Docs dicapai lewat URL langsung).

## 10. RESPONSIF

- Observasi dilakukan di desktop.
- Perilaku mobile/tablet: tidak terverifikasi — tidak ditebak.

## 11. YANG TIDAK ADA

- TIDAK ada loader.
- TIDAK ada harga, plan harga, tier, atau tabel harga di halaman mana pun yang teramati; TIDAK ada $/€/£ atau kode mata uang.
- TIDAK ada elemen `<video>` di homepage.
- TIDAK ada cookie banner, pop-up, modal, atau form di homepage, Docs Introduction, Docs Installation, atau halaman 404.
- TIDAK ada field form yang terlihat.
- TIDAK ada link navigasi header selain tombol "Connect Wallet".
- TIDAK ada kolom footer, alamat, email, atau telepon di footer.
- TIDAK ada marquee, carousel, counter beranimasi, kata berputar, atau gerakan autoplay yang teramati.
- TIDAK ada halaman /pricing, /about, /blog, /contact, /careers yang berdiri sendiri — semuanya 404 polos.

## 12. YANG BELUM PASTI

- Semua durasi (loader, video, animasi): tidak tercatat.
- Layout mobile/tablet: tidak terverifikasi.
- Apa pun di balik sign-in / "Connect Wallet": tidak terverifikasi (tidak diklik).
- Sub-halaman Docs selain Introduction/Installation: tidak dibuka — dibangun sebagai not-observed.html.
- GitHub, media kit, terms, privacy, Twitter/X, Codesandbox, dan link logo: tidak dibuka.
- Kontrol yang tidak diklik: "Connect Wallet", "Copy", Play video, pencarian Docs, tombol wallet, "View the Docs" (Docs dicapai lewat URL langsung).
- Beberapa teks panjang terpotong di tampilan halaman (mis. kalimat strip logo hero dan blok kode) — jangan lengkapi yang terpotong; kata-kata penuh persis di luar bagian yang dikutip tidak terverifikasi.
- Warna/font: perkiraan visual dari observasi (hex ditandai sebagai perkiraan visual).
