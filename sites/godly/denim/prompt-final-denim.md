# PROMPT FINAL — Vespera Nine (#694, Godly, batch 139)

Replika 1:1 halaman App Store listing "Vespera Nine - Playlist Cover Maker" — karena vesperanine.example redirect ke listing ini dan TIDAK ADA website Vespera Nine yang teramati. Tulis SEMUA copy dari spesifikasi `spesifikasi-denim.md`; jangan mengarang halaman Vespera Nine apa pun.

## STRUKTUR
- Panel anotasi jujur di atas: vesperanine.example redirect ke App Store listing ini; tidak ada website Vespera Nine yang teramati; sub-page vesperanine.example semuanya plain 404.
- Bar global Apple (atas): "Store", "Mac", "iPad", "iPhone", "Watch", "Vision", "AirPods", "TV & Home", "Entertainment", "Accessories", "Support", ikon search dan bag. Bar ini ikut ter-scroll (tidak sticky).
- Sidebar App Store (kiri, sticky): "App Store for iPhone", kotak "Search", "Today", "Games", "Apps", "Arcade", "Categories": "Categories", "Photo & Video", "Health & Fitness", "Productivity", "Entertainment", "Action", "Adventure", "Puzzle", "Indie".
- Hero listing: ikon aplikasi (panel berlabel, desain playlist-cover biru); H1 persis "Vespera Nine - Playlist Cover Maker"; "Playlist art, made easy & fun!"; "Only for iPhone"; "Free · In-App Purchases". TIDAK ada tombol "Get"/download (tidak terlihat di web view). Fakta sebaris: "589 RATINGS", "4.7" bintang, "AGE RATING", "4+", "Years", "CATEGORY", "Music", "DEVELOPER", "Feel Good Tech LLP", "LANGUAGE", "EN", "English", "SIZE", "202.2", "MB".
- "Also Included In" — "For people who love their Music Library", "Music", tombol "View".
- "iPhone App Previews and Screenshots" — video preview (panel berlabel video dengan kontrol Play/Unmute/Fullscreen/Replay; autoplay/muted/loop tidak terverifikasi) + 4 screenshot (panel berlabel) dengan headline: "MAKE YOUR PLAYLIST POP!", "DESIGN STUNNING COVER ART", "1. FIND WHAT YOU LIKE", "2. PICK YOUR PLAYLIST", "GORGEOUS", "With Photos", "With beautiful WEB images", "BIRTHDAY BASH", "Family Roadtrip", "CHILL POP". Kontrol "Previous Page" dan "Next Page".
- Description (tanpa H2): awal "Say hello to Vespera Nine! With Vespera Nine, giving your playlists a fresh look is simple and fun! Here's how it" + tombol "more" (tidak diklik — teks lengkap tidak dibangun). Ringkasan: pembuat playlist-cover memakai foto, gambar web, tema, font, stiker; langganan Vespera Nine Premium; dukungan "hello@vesperanine.example"; privasi "https://vesperanine.example".
- "Ratings & Reviews" — "4.7", "out of 5", "589 Ratings"; "5 Stars, 85%", "4 Stars, 8%", "3 Stars, 3%", "2 Stars, 2%", "1 Star, 3%". Judul review saja (isi terpotong di balik "more"): "Pretty Good!😁" oleh "annem_7", "Feb 16"; "Best Playlist Cover Maker App!" oleh "JoedanCJ", "03/23/2025"; "Has potential, needs more options" oleh "Stvr1ight", "06/09/2025".
- "What's New" — "This version includes minor bug fixes.", "Version 3.10.5", "Sep 28".
- "App Privacy" — ringkasan Feel Good Tech LLP; "Data Not Linked to You" (H3), "Usage Data", "Diagnostics"; "Privacy practices may vary, for example, based on the features you use or your age." Link "Developer's Privacy Policy" dan "Learn More".
- "Accessibility" — "The developer has not yet indicated which accessibility features this app supports.", link "Learn More".
- "Information" — "Seller", "Feel Good Tech LLP"; "Size", "202.2 MB"; "Category", "Music"; "Compatibility", "Requires iOS 26.0 or later."; "Languages", "English"; "Age Rating", "4+"; "In-App Purchases", "Yes"; "Copyright", "© 2026 Feel Good Tech LLP". Link "Developer Website ↗" dan "Privacy Policy ↗".
- "Featured In" — "APPS WE LOVE" (H4), "Design Your Own Playlist Cover" (H3), "Make your playlists look as good as they sound."
- "More by Feel Good Tech LLP" — "Hezel for Apple Music", "Easy music backup & recovery".
- "You Might Also Like" — 8 aplikasi dengan deskripsinya (lihat spesifikasi).
- Footer Apple: kolom "Shop and Learn", "Apple Wallet", "Entertainment", "Apple Store", "For Business", "For Education", "For Healthcare", "For Government", "About Apple"; tombol "United States"; "This page is available in Español (México)", "العربية", "Русский", "简体中文", "Français (France)", "한국어", "Português (Brazil)", "Tiếng Việt", "繁體中文 (台灣)"; "Copyright © 2026", "Apple Inc.", "All rights reserved."; link "Internet Service Terms", "App Store & Privacy", "Cookie Warning", "Support".

## SUB-HALAMAN
- pricing.html, about.html, blog.html, contact.html, careers.html: kelimanya halaman putih polos berisi teks persis "HTTP Status: 404 (not found)" — tanpa H1, tanpa header/nav/footer. Tab title "Not Found".

## ATURAN
- 0 video, 0 gambar, 0 inline script. Ikon aplikasi, screenshot, dan video preview dibangun sebagai panel berlabel.
- JANGAN membangun tombol "Get"/download (tidak terlihat).
- JANGAN membangun isi review lengkap atau deskripsi lengkap (terpotong, tidak terverifikasi).
- JANGAN mengarang harga in-app purchase satuan (tidak terlihat).
- Nilai CSS terminal adalah CSS App Store Apple, bukan Vespera Nine — dicatat eksplisit.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- vesperanine.example → **302** → https://vesperanine.example HTTP 200, 648,009 byte (curl -L). Redirect terverifikasi terminal.
- Halaman yang diambil adalah halaman App Store Apple, BUKAN situs Vespera Nine — nilai CSS di bawah ini adalah nilai CSS App Store, bukan Vespera Nine.
- 1 file CSS App Store 388,028 karakter; 0 tag <style> inline; 0 elemen <video> di HTML mentah.
- H1 di HTML mentah: "Vespera Nine - Playlist Cover Maker" — cocok dengan observasi browser.
- Font: tumpukan SF Pro / -apple-system.
- Transisi: .1s, .15s, .21s, .25s, .3s, .35s, .42s, .5s; background .15s ease-in; background-color .25s linear; background-color .14s ease-out; backdrop-filter .21s ease-in; --fade-top-size 105ms cubic-bezier(.5,1,.89,1); --fade-bottom-size .42s cubic-bezier(.45,0,.55,1). Easing tersering: ease-out (25×), ease-in (20×), ease (5×).
- Animasi: gradient-hover 8s infinite alternate-reverse; collection-icons-background-gradient-shift 16s infinite alternate-reverse; shift-background 60s linear infinite (dan 60s linear 10s infinite); fade-in .1s; scroll var(--speed) linear infinite. Keyframes: 8 svelte-*.
- Breakpoint: 484 / 1000 / 1260 / 1580 / 1940 px (juga 320–999, 999, 483).
- Radius: 6px, 10px, 50%, 8px, 25%, 20px, 16px.
- Warna: #282828, #141414, #ececec, #fafafa, #0d0d0d, #e7e7e7, #aeaeb2, #0040dd, #f2f2f2, #8e8e93.
- Spinner: 42 "spinner" di CSS; 1 "loader" di CSS; tidak ada spinner/loader terlihat di observasi browser.
- Cookie: 3 "cookie" di HTML mentah (halaman App Store).
- Folder /tmp/denim-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
