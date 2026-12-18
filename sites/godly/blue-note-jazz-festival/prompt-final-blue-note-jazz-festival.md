# PROMPT FINAL — Monograph Digital

Buat replika 1:1 situs Monograph Digital (https://monographdigital.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Area hero /about gelap dengan busur loading biru, lalu foto band muncul | Load | Di /about, capture pertama menampilkan area hero gelap dengan busur loading biru melingkar tanpa foto band; capture berikutnya menampilkan foto band | overlay loading body.app-data.loading:after, transition all 0,3 detik ease (tidak ada keyframe spinner di CSS) | Terverifikasi |
| 2 | Area hero /contact gelap dengan busur loading biru, foto belum terlihat | Load | Di /contact, capture pertama menampilkan area hero gelap dengan busur loading biru tanpa foto hero | overlay loading body.app-data.loading:after, transition all 0,3 detik ease (tidak ada keyframe spinner di CSS) | Terverifikasi |
| 3 | Reload mengembalikan posisi scroll di footer | Load | Reload mengembalikan posisi scroll di footer, bukan ke atas halaman; scroll ke atas menampilkan atas halaman yang sama | Tidak ditiming | Terverifikasi |
| 4 | Foto footer 404 terlihat di /blog dan /careers, tidak di /pricing | Load | Foto background footer terlihat di capture /blog dan /careers, tetapi capture /pricing menampilkan area footer hitam polos | Tidak ditiming | Terverifikasi |
| 5 | Menu hamburger di header | Klik | Tombol hamburger tidak diklik — isinya tidak terverifikasi | hamburger transition-duration 0,15 detik (library hamburgers di file CSS situs) | BELUM terverifikasi |
| 6 | Tautan "VIEW CALENDAR" | Klik | Tautan "VIEW CALENDAR" tidak diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | Enam gambar photo grid | Klik | Enam gambar photo grid tidak diklik — tujuannya tidak terverifikasi | lightbox zoom-in/out 0,4 detik di CSS (pemakaian pada grid foto tidak terverifikasi langsung) | BELUM terverifikasi |
| 8 | Tombol "SUBMIT" (sign-up dan form kontak) | Klik | Kedua tombol SUBMIT tidak diklik — perilakunya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Tautan "VIEW HOMEPAGE" di halaman 404 dan "VIEW SHOWS" di /about | Klik | Tautan-tautan tersebut tidak diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog, pop-up, atau loader yang terlihat di homepage; kontrol "Cookie Settings" hanya tercantum di data halaman 404 | tidak ada elemen dialog cookie di HTML mentah (Usercentrics CMP diinjeksikan JS; hanya tautan 'Cookie Settings') | TIDAK ada |
| 11 | Loader di homepage | Load | Tidak ada spinner atau loader yang terlihat di homepage | tidak ada elemen spinner/loader di HTML mentah; overlay body.app-data.loading:after (transition 0,3 detik ease) ada di CSS | TIDAK ada |
| 12 | Harga / tanggal Monograph Digital | Load | Tidak ada harga, harga tiket, tanggal Monograph Digital, atau statistik yang terlihat di homepage maupun /pricing, /blog, /careers | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 5 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://monographdigital.example — dicek terminal 27 Nov 2026, homepage 56.282 byte (WordPress), CSS 3 file, total 631.009 karakter (theme index.css 490.072 + block-library style.min.css 140.829 + blocks.style.css 119) + 5 blok <style> inline, 15.008 karakter.
- Font: Red Hat Display (H1 21px, uppercase, letter-spacing .05em), Barlow Condensed, EB Garamond, Roboto, druk_text, titlinggothic.
- Warna token: #000005, #020d33, #308bf8 (gradien header linear-gradient(90deg,#000005,#308bf8)), #01071b (overlay loading), #6ecce8 (tautan nav), H1 #6d6e70.
- Prompt box / elemen utama: tidak ada prompt box. Header <header class="banner"> ada di HTML mentah; header-bg-img transition:all .5s ease (opacity .7); tautan nav header.banner transition:all .3s ease; submenu mobile transition:all .2s ease.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Overlay loading | 0,3 detik | ease | body.app-data.loading:after (background #01071b, position:fixed, z-index:3000, transition:all .3s ease) |
| Header background | 0,5 detik | ease | .header-bg-img transition:all .5s ease |
| Tautan nav | 0,3 detik | ease | header.banner .nav-global a transition:all .3s ease |
| Submenu mobile | 0,2 detik | ease | #mobile-menu .submenu-wrap transition:all .2s ease |
| Hamburger | 0,15 detik | ease | .hamburger transition-duration:.15s (library hamburgers di file CSS situs) |
| Lightbox gambar | 0,4 detik | — | lightbox-zoom-in / lightbox-zoom-out .4s; show-content-image .4s; turn-on/off-visibility .25s/.35s/.4s; overlay-menu fade-in .1s ease-out |
- Layout & mobile: breakpoint max-width 992 / 768 / 575 / 1200 / 480 px, min-width 993 px; H1 21px (Red Hat Display, uppercase); radius tersering 4px, lalu 9999px.
- Yang BELUM TERAMATI: 0 <video> dan 0 <h1> di HTML mentah (H1 "Monograph Digital New York. Celebrating 15 years! Tickets are available now." hanya ada di data halaman, teks poster adalah gambar); tidak ada elemen dialog cookie di HTML mentah (Usercentrics CMP diinjeksikan JS — script loader.js + tautan "Cookie Settings" UC_UI.showSecondLayer); tidak ada elemen spinner di HTML mentah (busur loading biru di /about dan /contact tidak punya keyframe di CSS — hanya overlay body.app-data.loading:after); pemakaian lightbox pada photo grid tidak terverifikasi langsung (tombol grid tidak diklik); durasi reload/scroll dan footer 404 tidak ada di CSS.
