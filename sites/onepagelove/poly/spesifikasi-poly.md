# Spesifikasi — Kestrel Works 47 (batch 226, #1128)

Situs: https://kestrelworks47.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: foto meja full-bleed, logo gem oranye "Kestrel Works 47", H1 "The Intelligent File Browser" ("File Browser" serif miring + garis bawah gambar tangan), sub-copy + tombol "Download Kestrel Works 47" / "▶ Watch Video", "Login" / "Join waitlist"; layar laptop hitam "Loading experience..." yang TIDAK PERNAH termuat.
- Scroll MACET: 12 PageDown total tidak menggerakkan tampilan dari hero — konten di bawah hero hanya dari listing; heading fitur levelnya TIDAK dinyatakan di listing (dibangun sebagai teks, BUKAN heading, kecuali H1).
- TIDAK ADA harga, testimoni, atau detail kontak di footer homepage.
- /pricing, /about, /blog, /contact, /careers: semuanya layar error gelap yang sama ("Whoops, something weird happened." + hello@kestrelworks47.example + "Go back to main page") — BUKAN halaman 404, tanpa heading; tab title "Kestrel Works 47: The Intelligent Cloud File Browser" di SEMUA 6 halaman.
- Video: 0 di listing; 13 mentah (muted playsinline). Iframe: 0 di listing; 0 mentah.

## §2 Struktur halaman
- `index.html` — homepage (hero foto meja + H1 + tombol + laptop "Loading experience..." + fitur listing-only sebagai teks + footer).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — layar error gelap yang sama ("Whoops, something weird happened.").
- `style.css`, `script.js` — gaya + catatan (tanpa interaksi).

## §3 Homepage
- Hero: foto meja full-bleed (panel berlabel). Kiri atas logo gem oranye + "Kestrel Works 47". Kanan atas "Login" + tombol oranye-merah "Join waitlist". Tidak ada item nav lain yang terlihat.
- H1 (tengah): "The Intelligent File Browser" — "File Browser" serif miring + garis bawah gambar tangan.
- Sub-copy: "Store, browse, research, and organize your files with A.I. — available on web and desktop".
- Tombol: putih "Download Kestrel Works 47" + gelap "▶ Watch Video" (tautan; tidak diputar).
- Laptop besar di atas meja; layarnya hitam dengan garis gem kecil + "Loading experience..." — pengalaman interaktif TIDAK PERNAH termuat di tampilan mana pun, sebelum maupun sesudah reload.
- Fitur (listing-only, level TIDAK dinyatakan — dibangun sebagai teks, BUKAN heading): "Analyze large folders of content.", "Generate images from entire folders of references.", "Create intelligent notes and summaries.", "Search by content similarity, color and more.", "Read complex documents and diagrams.", "Tag and organize files automatically.", "All the features you'd expect, and then some.", "Coming to a desktop near you.", "Kestrel Works 47 is evolving every week — join the beta and be part of what comes next." (kalimat ini mungkin copy pendukung, bukan heading).
- Footer (listing): "Preserve human knowledge with Kestrel Works 47." (baris seperti heading, level tidak dinyatakan — dibangun sebagai teks), "Support", "Privacy", "Contact", "Twitter link", "Discord link", "Join our discord" — tanpa handle/alamat. TIDAK ADA email/telepon/alamat di footer homepage. Email "hello@kestrelworks47.example" hanya muncul di layar error sub-halaman, bukan di footer homepage.
- Ringkasan marketing: Kestrel Works 47 adalah file browser AI untuk menyimpan, menelusuri, meneliti, dan mengorganisasi file di web dan desktop; fitur mencakup analisis folder besar, generate gambar dari folder referensi, catatan/ringkasan cerdas, pencarian berdasarkan kemiripan konten dan warna, membaca dokumen/diagram kompleks, dan tagging otomatis; menjanjikan fitur file browser yang diharapkan, versi desktop segera hadir, dan evolusi mingguan lewat beta waitlist.
- Gambar: first load 2 decoded + 27 pending; setelah 3 PageDown 0 decoded, 27 pending, 2 unavailable (salah satunya ukuran layar penuh 1919 × 998, satu lagi 72 × 72); setelah reload 29 decoded, 0 pending, 0 unavailable.
- TIDAK ADA gerakan antar screenshot; hero statis; layar laptop tetap "Loading experience..." di semua tampilan.

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: layar error yang sama, latar gelap, BUKAN halaman berlabel 404: "Whoops, something weird happened.", "... we've made a note of it", "If the issue persists, please contact us at", tautan "hello@kestrelworks47.example", tombol biru "Go back to main page". Tanpa heading, tanpa konten pricing/about/blog/formulir kontak/careers, tanpa harga di bagian atas halaman mana pun. Tab title "Kestrel Works 47: The Intelligent Cloud File Browser" di kelima halaman.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 13 mentah (muted playsinline). Iframe: 0 di listing; 0 mentah. Gambar mentah: 280 `<img>`.
- Animasi terukur (terminal): 4 @kestrelworks47 (blink, light1/2/3-seq); cursor blink 1 detik steps(2,start) infinite; light sequence 5 detik (delay 0 / .333 / .666 × durasi, rotasi ±4°/3,5°); transisi transform 1 detik ease-in-out, opacity .5 detik, box-shadow .3 detik; transisi default .15 detik cubic-bezier(.4,0,.2,1).
- Gerakan teramati (browser): TIDAK ADA gerakan antar screenshot; layar laptop tetap "Loading experience...".

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "Bogue", "Haffer" / "Haffer Variable", "Inter" (Nuxt).
- Warna: latar #ffffff; gelap #161616 / #1f2029 / #212122; biru #0496ff; hitam #000.
- `prefers-reduced-motion: reduce` TIDAK ADA di CSS.

## §7 Animasi — ringkasan
- Keyframes: blink-882ce2b2, light1-seq-489f86f1, light2-seq-489f86f1, light3-seq-489f86f1 (4).
- Deklarasi animation: blink 1 detik steps(2,start) infinite; light-seq 5 detik (delay 0 / 1,665 detik / 3,33 detik).
- Transisi: transform 1 detik ease-in-out; opacity .5 detik; box-shadow .3 detik; background .3s; default .15 detik cubic-bezier(.4,0,.2,1).
- Loader: TIDAK ADA elemen loader di HTML mentah.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi cursor blink (1s steps(2,start) infinite) | 1 detik | steps(2, start) | Terverifikasi |
| 2 | Animasi light sequence (5s, delay 0 / .333 / .666) | 5 detik | ease (default CSS) | Terverifikasi |
| 3 | Transisi transform 1s ease-in-out | 1 detik | ease-in-out | Terverifikasi |
| 4 | Transisi default .15s (cubic-bezier(.4,0,.2,1)) | 0,15 detik | cubic-bezier(.4,0,.2,1) | Terverifikasi |
| 5 | Tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 6 | 13 `<video>` di HTML mentah (muted playsinline) vs 0 di listing | 13 `<video>` di HTML mentah | 13 `<video>` di HTML mentah | Terverifikasi |
| 7 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 8 | 280 `<img>` di HTML mentah | 280 `<img>` di HTML mentah | 280 `<img>` di HTML mentah | Terverifikasi |
| 9 | "Loading experience..." PERSISTEN (tidak pernah termuat di semua tampilan) | persisten — tidak pernah termuat | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 10 | Tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | tidak ada animasi lain yang teramati | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 16/20.

## §9 Media
- Video: 0 di listing; 13 mentah. Iframe: 0 di listing; 0 mentah. Gambar mentah: 280 `<img>`.

## §10 Testimoni
- TIDAK ADA testimoni yang teramati — tidak ada teks testimoni dan tidak ada nama testimoni di listing.

## §11 Harga
- TIDAK ADA harga yang teramati di homepage — tidak ada kartu produk dan tidak ada harga di listing.

## §12 Catatan dan perbedaan
- **Raw vs browser — video/heading:** 13 `<video>` mentah (muted playsinline) vs 0 di listing browser; H1 mentah ×0 (H1 "The Intelligent File Browser" hanya terlihat di browser — JS-rendered, tidak ada di HTML mentah); H2/H3 mentah ×0 — build memakai H1 sesuai browser; menunggu verifikasi Moy.
- **Raw vs browser — gambar:** 280 `<img>` mentah; browser melaporkan 29 decoded setelah reload (2 unavailable sebelum reload, lalu 0).
- **Scroll macet:** 12 PageDown tidak menggerakkan tampilan dari hero — konten di bawah hero hanya dari listing; footer dibangun dari listing saja + panel catatan.
- **Raw HTML (terminal):** homepage 138.177 byte; H1 ×0; H2 ×0; H3 ×0; 13 `<video>`; 0 `<iframe>`; 280 `<img>`; CSS: 2 file, total 51.123 karakter (+ 15.999 karakter inline); TIDAK ADA elemen loader.
- **Tab title:** "Kestrel Works 47: The Intelligent Cloud File Browser" di SEMUA 6 halaman.
- **§8A counts:** V=10, B=0, X=0. Filled: 16/20.
