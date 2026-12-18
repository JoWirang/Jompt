# SPESIFIKASI — Vespera Nine (#694, Godly, batch 139)

Sumber: laporan inspeksi visual batch 139 (`inspeksi-visual-batch139-2026-11-28.md`, bagian ## #694) + inspeksi terminal 28 Nov 2026. Situs: https://vesperanine.example

## 1. Hasil — TIDAK ADA website Vespera Nine yang teramati

- Homepage vesperanine.example **redirect ke App Store listing** "Vespera Nine - Playlist Cover Maker" (https://vesperanine.example). Listing di-scroll sampai footer, di-reload sekali, kembali ke atas dengan konten yang sama.
- Percobaan pertama (environment lain) homepage gagal total: "ERR_EMPTY_RESPONSE" dua kali.
- Kelima sub-page tetap plain-text 404 (lihat §8).
- **Build ini mereplika halaman App Store listing tersebut** (yang memang ditampilkan vesperanine.example), dengan panel anotasi jujur bahwa tidak ada website Vespera Nine yang teramati. Jangan mengarang halaman Vespera Nine.

## 2. URL, redirect, tab title

| Halaman | URL diminta | URL akhir | Redirect | Tab title |
|---|---|---|---|---|
| Homepage | https://vesperanine.example | https://vesperanine.example | Ya — vesperanine.example redirect ke App Store US | Vespera Nine - Playlist Cover Maker App - App Store |
| Homepage setelah reload | https://vesperanine.example | https://vesperanine.example | Ya — redirect sama, kembali ke atas | Vespera Nine - Playlist Cover Maker App - App Store |
| /pricing | https://vesperanine.example | https://vesperanine.example | Tidak ada | Not Found |
| /about | https://vesperanine.example | https://vesperanine.example | Tidak ada | Not Found |
| /blog | https://vesperanine.example | https://vesperanine.example | Tidak ada | Not Found |
| /contact | https://vesperanine.example | https://vesperanine.example | Tidak ada | Not Found |
| /careers | https://vesperanine.example | https://vesperanine.example | Tidak ada | Not Found |

## 3. Announcement bar, header/nav, loader, cookie, pop-up

- Announcement bar: tidak ada di halaman App Store.
- Header/nav: dua area navigasi. Paling atas bar global Apple: "Store", "Mac", "iPad", "iPhone", "Watch", "Vision", "AirPods", "TV & Home", "Entertainment", "Accessories", "Support", ikon search dan ikon bag. Di kiri sidebar App Store: "App Store for iPhone", kotak "Search", "Today", "Games", "Apps", "Arcade", lalu "Categories": "Categories", "Photo & Video", "Health & Fitness", "Productivity", "Entertainment", "Action", "Adventure", "Puzzle", "Indie".
- Sticky: bar global Apple di atas ikut ter-scroll menjauh saat halaman di-scroll ke bawah. Sidebar App Store kiri tetap terlihat selama scroll sampai footer.
- Loader/spinner: tidak ada yang terlihat.
- Cookie dialog / pop-up: tidak ada; tidak ada teks dialog atau tombol. Footer memuat link "Cookie Warning", tapi tidak ada dialog cookie yang muncul.

## 4. Hero (listing App Store — bukan hero website Vespera Nine)

- **H1 persis:** "Vespera Nine - Playlist Cover Maker"
- Copy di bawah H1: "Playlist art, made easy & fun!"
- Copy hero lain: "Only for iPhone" dan "Free · In-App Purchases"
- Tombol: TIDAK ada tombol "Get" atau download yang terlihat di web view ini; tidak ada teks tombol hero yang bisa dikutip. Ikon aplikasi (desain playlist-cover biru) ditampilkan di kiri judul (panel berlabel di build).
- Fakta ringkas sebaris di bawah hero: "589 RATINGS", "4.7" bintang, "AGE RATING", "4+", "Years", "CATEGORY", "Music", "DEVELOPER", "Feel Good Tech LLP", "LANGUAGE", "EN", "English", "SIZE", "202.2", "MB".

## 5. Sections berurutan (H2 persis)

1. **"Also Included In"** (H2) — "For people who love their Music Library", "Music", tombol "View".
2. **"iPhone App Previews and Screenshots"** — video preview diikuti empat screenshot, kontrol "Previous Page" dan "Next Page". Headline yang terlihat di preview: "MAKE YOUR PLAYLIST POP!", "DESIGN STUNNING COVER ART", "1. FIND WHAT YOU LIKE", "2. PICK YOUR PLAYLIST", "GORGEOUS", "With Photos", "With beautiful WEB images", "BIRTHDAY BASH", "Family Roadtrip", "CHILL POP".
3. **Description** (tanpa H2) — awal: "Say hello to Vespera Nine! With Vespera Nine, giving your playlists a fresh look is simple and fun! Here's how it", lalu terpotong di balik tombol "more" (tidak diklik). Ringkasan tampilan teks lengkap: aplikasi pembuat playlist-cover memakai foto, gambar web, tema, font, stiker, dan alat lain, dengan langganan Vespera Nine Premium, dukungan via "hello@vesperanine.example" dan kebijakan privasi di "https://vesperanine.example".
4. **"Ratings & Reviews"** (H2) — "4.7", "out of 5", "589 Ratings"; "5 Stars, 85%", "4 Stars, 8%", "3 Stars, 3%", "2 Stars, 2%", "1 Star, 3%". Judul review (H3): "Pretty Good!😁" oleh "annem_7", "Feb 16"; "Best Playlist Cover Maker App!" oleh "JoedanCJ", "03/23/2025"; "Has potential, needs more options" oleh "Stvr1ight", "06/09/2025". Isi review terpotong di balik tombol "more" (tidak dibangun).
5. **"What's New"** (H2) — "This version includes minor bug fixes.", "Version 3.10.5", "Sep 28".
6. **"App Privacy"** (H2) — ringkasan: developer Feel Good Tech LLP mengindikasikan praktik privasi aplikasi dapat mencakup penanganan data; "Data Not Linked to You" (H3), dengan "Usage Data" dan "Diagnostics"; "Privacy practices may vary, for example, based on the features you use or your age." Link: "Developer's Privacy Policy" dan "Learn More".
7. **"Accessibility"** (H2) — "The developer has not yet indicated which accessibility features this app supports.", link "Learn More".
8. **"Information"** (H2) — "Seller", "Feel Good Tech LLP"; "Size", "202.2 MB"; "Category", "Music"; "Compatibility", "Requires iOS 26.0 or later."; "Languages", "English"; "Age Rating", "4+"; "In-App Purchases", "Yes"; "Copyright", "© 2026 Feel Good Tech LLP". Link: "Developer Website ↗" dan "Privacy Policy ↗".
9. **"Featured In"** (H2) — "APPS WE LOVE" (H4) dan "Design Your Own Playlist Cover" (H3), dengan "Make your playlists look as good as they sound."
10. **"More by Feel Good Tech LLP"** (H2) — "Hezel for Apple Music", "Easy music backup & recovery".
11. **"You Might Also Like"** (H2) — "MusicHarbor - Track New Music", "Find album releases by artist"; "Marvis Pro", "Rediscover your music"; "NowPlaying: Music Discovery", "Find Albums, Artists & Songs"; "Albums: Music Library Player", "Explore & Organize Your Music"; "MusicBox: Catalog and Organize Music", "Backlog & Album Tracker"; "AI Playlist Maker: PlaylistAI", "For Spotify and Apple Music"; "Symphony: Music Stats & Player", "Listening Tracker & Widgets"; "Swipefy: Find Music on Spotify", "Playlist maker & song finder".

## 6. Harga

- Harga aplikasi: "Free · In-App Purchases" — tidak ada jumlah mata uang untuk aplikasi itu sendiri.
- Harga in-app purchase satuan: TIDAK ada yang terlihat. Bagian Information hanya menampilkan "In-App Purchases", "Yes", di balik disclosure yang tertutup (tidak dibuka karena klik tidak diizinkan). Tidak ada harga lain dalam mata uang apa pun di homepage maupun sub-page.

## 7. Footer (footer situs Apple)

Kolom: "Shop and Learn", "Apple Wallet", "Entertainment", "Apple Store", "For Business", "For Education", "For Healthcare", "For Government", "About Apple". Di bawahnya: tombol "United States"; "This page is available in Español (México)", "العربية", "Русский", "简体中文", "Français (France)", "한국어", "Português (Brazil)", "Tiếng Việt", "繁體中文 (台灣)"; "Copyright © 2026", "Apple Inc.", "All rights reserved."; link "Internet Service Terms", "App Store & Privacy", "Cookie Warning", "Support". Tidak ada footer Vespera Nine — homepage adalah listing App Store.

## 8. Sub-page — kelima halaman plain-text 404

Setiap /pricing, /about, /blog, /contact, /careers hanya menampilkan teks hitam polos di halaman putih, tanpa header situs, navigasi, styling, gambar, atau footer:

- **Teks persis di kelimanya:** "HTTP Status: 404 (not found)"
- Tidak ada H1, H2, copy, atau harga di halaman mana pun; tab title masing-masing "Not Found".

## 9. Video

- Pemutar video terlihat sebagai item pertama di "iPhone App Previews and Screenshots". Konten halaman mencantumkan "Video" dengan tombol "Play", "Unmute", "Fullscreen"; di satu screenshot scroll kontrol yang terlihat adalah "Pause", "Unmute", "Fullscreen", "Replay".
- Autoplay / muted / loop: TIDAK ada label eksplisit yang terlihat, jadi status itu tidak dapat diverifikasi. Adanya tombol "Unmute" saja tidak diperlakukan sebagai bukti status muted.
- Animasi: frame video preview berubah saat halaman diamati — tile preview pertama menampilkan frame kosong/putih di atas halaman lalu menampilkan "GORGEOUS" dan "MAKE YOUR PLAYLIST POP!", dan kontrolnya berubah antara "Play" dan "Pause" di tampilan yang terlihat. Tidak ada animasi/gerakan lain yang teramati; hero, heading, screenshot, rating, dan footer tampak statis saat scroll.

## 10. Jumlah H1 per halaman

| Halaman | Jumlah H1 |
|---|---|
| Homepage (listing App Store) | 1 ("Vespera Nine - Playlist Cover Maker") |
| Pricing | 0 |
| About | 0 |
| Blog | 0 |
| Contact | 0 |
| Careers | 0 |

## 11. Temuan inspeksi terminal (28 Nov 2026)

- vesperanine.example → **302** → https://vesperanine.example HTTP 200, 648,009 byte (curl -L). Redirect terverifikasi terminal — cocok dengan observasi browser.
- Halaman yang diambil adalah halaman App Store Apple, BUKAN situs Vespera Nine — nilai CSS di bawah ini adalah nilai CSS App Store, bukan Vespera Nine.
- 1 file CSS App Store 388,028 karakter (`/assets/index~Cuua8lPjmd.css`); 0 tag `<style>` inline; 0 elemen `<video>` di HTML mentah (video preview dimuat dinamis, tidak ada di HTML mentah).
- H1 di HTML mentah: "Vespera Nine - Playlist Cover Maker" — cocok dengan observasi browser.
- Font: tumpukan SF Pro / -apple-system (font Apple, bukan Vespera Nine).
- Transisi: .1s, .15s, .21s, .25s, .3s, .35s, .42s, .5s; background .15s ease-in; background-color .25s linear; background-color .14s ease-out; backdrop-filter .21s ease-in; --fade-top-size 105ms cubic-bezier(.5,1,.89,1); --fade-bottom-size .42s cubic-bezier(.45,0,.55,1). Easing tersering: ease-out (25×), ease-in (20×), ease (5×).
- Animasi: gradient-hover 8s infinite alternate-reverse; collection-icons-background-gradient-shift 16s infinite alternate-reverse; shift-background 60s linear infinite (dan 60s linear 10s infinite); fade-in .1s; scroll var(--speed) linear infinite. Keyframes: 8 svelte-* (gradient-hover, fade-in, spinner-line-fade-default, spinner-line-fade-increased-contrast, collection-icons-background-gradient-shift, shift-background, scroll).
- Breakpoint: 484 / 1000 / 1260 / 1580 / 1940 px (juga 320–999, 999, 483).
- Radius: 6px, 10px, 50%, 8px, 25%, 20px, 16px.
- Warna: #282828, #141414, #ececec, #fafafa, #0d0d0d, #e7e7e7, #aeaeb2, #0040dd, #f2f2f2, #8e8e93.
- Spinner: 42 "spinner" di CSS (keyframe spinner-line-fade); 1 "loader" di CSS; tidak ada spinner/loader yang terlihat di observasi browser.
- Cookie: 3 "cookie" di HTML mentah (halaman App Store).
- Folder /tmp/denim-cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## §8A — Durasi & Easing (animasi terukur)

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Redirect vesperanine.example | redirect 302 (terverifikasi curl) | tidak tercatat | terverifikasi |
| 2 | H1 listing | H1 "Vespera Nine - Playlist Cover Maker" di HTML mentah | tidak tercatat | terverifikasi |
| 3 | Video preview | frame video berubah saat observasi (terverifikasi observasi); autoplay/muted/loop tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 4 | Transisi (CSS App Store) | background .15s ease-in; background-color .25s linear | linear; ease-in | terverifikasi |
| 5 | Animasi gradient (CSS App Store) | gradient-hover 8s infinite; shift-background 60s linear infinite; fade-in .1s | linear (60s shift-background) | terverifikasi |
| 6 | Spinner | 42 "spinner" di CSS (App Store); 0 spinner terlihat (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 7 | Header/sidebar sticky | sidebar App Store tetap terlihat saat scroll (terverifikasi observasi); bar global Apple ikut ter-scroll | tidak tercatat | terverifikasi |
| 8 | Cookie dialog | 3 "cookie" di HTML mentah (halaman App Store); tidak ada dialog terlihat | tidak tercatat | terverifikasi |
| 9 | Font | SF Pro / -apple-system (CSS App Store, bukan Vespera Nine) | tidak tercatat | terverifikasi |
| 10 | Breakpoint layout | 484/1000/1260/1580/1940 px di CSS (App Store) | tidak tercatat | terverifikasi |
| 11 | Loader | 1 "loader" di CSS; tidak ada loader terlihat di observasi | tidak tercatat | terverifikasi |
| 12 | Animasi lain | tidak ada animasi lain yang teramati (terverifikasi observasi) | tidak tercatat | terverifikasi |

§8A: 12 baris (11V/1B/0X), sel Durasi/Easing terisi 14.

## 13. Perbedaan & catatan jujur

- TIDAK ADA website Vespera Nine yang teramati: homepage redirect ke App Store; semua sub-page plain 404. Build mereplika listing App Store + panel anotasi jujur; jangan mengarang halaman Vespera Nine.
- Nilai CSS terminal adalah CSS App Store Apple, bukan Vespera Nine — dicatat eksplisit di §11 dan §8A.
- Video preview: 0 `<video>` di HTML mentah; autoplay/muted/loop tidak terverifikasi; build memakai panel berlabel video.
- Tidak ada tombol "Get"/download yang terlihat di web view — tidak dibangun.
- Harga in-app purchase satuan, deskripsi lengkap, dan isi review lengkap tidak terverifikasi (di balik tombol "more"/disclosure yang tidak diklik) — tidak dibangun.
- Preview tidak dibuat — atas perintah Jo 25 Nov 2026, preview tidak lagi digenerate.
