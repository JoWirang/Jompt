# PROMPT FINAL — doron-supply

Buat replika 1:1 situs doron-supply () berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Gambar termuat progresif (pending lalu decoded) | Load | Saat load pertama 9 gambar HTML dilaporkan pending dan beberapa area (hero, thumbnail kategori, gambar produk) hitam/kosong; tampilan berikutnya melaporkan 21 decoded dan 0 pending, dan gambar produk Crowd Favorites beserta label overlay-nya menjadi terlihat | tanpa nilai durasi di CSS (loading gambar digerakkan browser) | Terverifikasi |
| 2 | Dialog Black Friday muncul saat scroll, hilang setelah reload, muncul lagi saat scroll | Scroll | Dialog sign-up Black Friday muncul saat scroll ke bawah homepage, hilang segera setelah reload, dan muncul lagi pada scroll ke bawah berikutnya | dialog tidak ada di HTML mentah (di-render JS); 0 role=dialog | Terverifikasi |
| 3 | Header mengecil menjadi pill bar terpusat saat scroll | Scroll | Header berubah dari bar hitam lebar penuh menjadi bar pill terpusat yang lebih sempit saat di-scroll, menampilkan item SHOP / DEALS / MORE dan GET HELP / PORTAL / CART yang sama | header/nav tidak ada di HTML mentah (di-render JS); transisi pill digerakkan Framer Motion JS; tanpa nilai durasi di CSS | Terverifikasi |
| 4 | Reload mengembalikan posisi scroll di area Crowd Favorites | Load | Setelah reload, posisi scroll kembali ke sekitar tempat yang sama (area Crowd Favorites), bukan ke atas halaman; konten, URL, dan judul tab tidak berubah | posisi scroll setelah reload digerakkan browser (scroll restoration); tanpa nilai durasi di CSS | Terverifikasi |
| 5 | Dialog Black Friday mengunci scroll | Scroll | Setelah dialog muncul dan tetap terbuka, halaman tidak lagi bisa di-scroll lebih jauh — dialog menghalangi bagian tengah halaman dan section di bawah "Shop By Type" tidak bisa dicapai | dialog tidak ada di HTML mentah (di-render JS); 0 role=dialog | Terverifikasi |
| 6 | Konten area gambar/video hero | Load | Area gambar/video hero besar berwarna hitam / gradien biru saat load pertama dengan gambar masih pending; kontennya tidak pernah teridentifikasi secara legible di atas halaman | 16 <video> muted+playsinline tanpa autoplay di HTML mentah (digunakan JS saat tab engine ASCII/Halftone/Modulation/Color dipilih) | BELUM terverifikasi |
| 7 | Tombol dialog Black Friday ("GET EARLY ACCESS", "No thanks", tutup) | Klik | Tombol dan kontrol dialog tidak diklik — perilakunya tidak terverifikasi; dialog dibiarkan terbuka | dialog tidak ada di HTML mentah (di-render JS); 0 role=dialog | BELUM terverifikasi |
| 8 | Panel "[NEW VIDEO]" dan tombol tutup "[×]" | Klik | Panel video dan tombol tutupnya tidak diklik — perilakunya tidak terverifikasi; panel dibiarkan terbuka di semua tab | panel '[NEW VIDEO]' tidak ada di HTML mentah (di-render JS) | BELUM terverifikasi |
| 9 | Tombol "[+] Add Item" produk | Klik | Keempat tombol "[+] Add Item" tidak diklik — perilakunya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Nav SHOP / DEALS / MORE dan GET HELP / PORTAL / CART | Klik | Semua tautan dan tombol header tidak diklik — tujuan dan perilakunya tidak terverifikasi | nav (SHOP/DEALS/MORE) tidak ada di HTML mentah (di-render JS) | BELUM terverifikasi |
| 11 | Loader / spinner | Load | Tidak ada teks loader atau spinner yang terlihat | 0 'loader' di HTML mentah | TIDAK ada |
| 12 | Cookie dialog | Load | Tidak ada cookie dialog yang terlihat | 0 'cookie' di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 5 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://morrowobjects59.example — dicek terminal 27 Nov 2026, homepage 923.175 byte, CSS 0 file eksternal; 35 blok <style> inline, total 196.991 karakter (Framer).
- Font: Fuck Regular (hero H1), Inter, Nordique Pro Regular, Space Mono, TASA Orbiter. File woff2 Google Fonts: Fragment Mono, Roboto Mono, Space Mono.
- Warna token: teks hero rgb(179,185,201); hitam #000 (overlay); radius 4/6/8/9px.
- Prompt box / elemen utama: tidak ada prompt box; form newsletter hanya di footer (di bawah fold, tidak diinspeksi). H1 hero "Design Smarter, Not Harder" — Fuck Regular, 61px (span) / 40px dasar, letter-spacing -0.06em, line-height 1em, tengah. 15 <h1> di HTML mentah (duplikat varian responsif). Overlay fixed inset-0 + drawer kanan 400px (position:fixed, z-index 10) — kemungkinan cart/menu.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Folder idle wiggle | 4,5 detik (delay 0 / 0,4 / 0,8 / 1,2 / 1,6 detik) | ease-in-out infinite alternate | folderIdleWiggle_0–4 4.5s ease-in-out infinite alternate |
| Transisi transform (umum) | 240ms | cubic-bezier(.2,.8,.2,1) | transition:transform 240ms cubic-bezier(.2,.8,.2,1) (20× di inline style) |
| Transisi opacity | 0,2 detik | — | transition:opacity 0.2s (8×) |
| dht-fill / ds-*-spin | — | — | keyframe ada di <style> tapi 0 pemakaian di HTML mentah (dht-fill scaleX 0→1 tanpa durasi terpasang) |
- Layout & mobile: breakpoint 809.98 / 1025.98 / 1439.98 / 1719.98 px.
- Yang BELUM TERAMATI: 16 <video> muted+playsinline TANPA autoplay di HTML mentah (4 engine DitherTONE: ASCII/Halftone/Modulation/Color, visibility:hidden, digerakkan JS saat tab dipilih) — area hero hitam/gradien di observasi konsisten dengan video yang tidak autoplay; dialog Black Friday + panel "[NEW VIDEO]" + nav (SHOP/DEALS/MORE) TIDAK ada di HTML mentah (di-render JS; 0 role=dialog, 0 "GET EARLY ACCESS"); header pill saat scroll digerakkan Framer Motion JS (tanpa nilai durasi di CSS); folderIdleWiggle 4,5 detik tidak dipetakan ke §8A (tidak ada baris §8A untuk ikon folder); 0 'cookie', 0 'loader', 0 <dialog> di HTML mentah.
