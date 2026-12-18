# PROMPT FINAL — Sightline Systems

Buat replika 1:1 situs Sightline Systems (https://sightlinesystems.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Loader hitam "All things [record icon] Sightline Systems" saat reload / buka subpage | Reload / Navigasi | Layar seluruhnya hitam saat reload, lalu muncul teks putih di tengah "All things [record icon] Sightline Systems"; loader yang sama muncul di tiap pembukaan subpage /pricing, /about, /blog, /contact, /careers; di load pertama tidak terlihat jelas | elemen #loading ADA di HTML mentah (teks "All things [ikon record] Sightline Systems" per span); dihapus JS setelah 2000ms (setTimeout); spinner loading-spin 1s linear infinite | Terverifikasi |
| 2 | Carousel AUDIO geser horizontal saat scroll, cover tengah membesar + warna penuh | Scroll | Carousel album/EP bergeser horizontal seiring scroll: cover di tengah membesar dan berwarna penuh, cover tetangga memudar/abu-abu; tiap rilisan menampilkan judul, tahun, dan deskripsi singkat | cover aktif transform 1200ms cubic-bezier(0.19,1,0.22,1) (translateZ 10rem/3rem, rotateY/X 0); cover non-aktif rotateY 20deg rotateX 40deg; bg span opacity 200ms linear + transform 1000ms ease-in-out | Terverifikasi |
| 3 | Carousel VISUAL geser horizontal saat scroll | Scroll | Carousel lukisan bergeser horizontal seiring scroll dengan pola yang sama (tengah membesar, tetangga memudar); pill "prev" / "next" terlihat; lukisan tengah "Meditation" paling jelas | rail/item transform 1200ms cubic-bezier(0.19,1,0.22,1); gambar aktif scale 1 + saturate 1 + opacity 1 (non-aktif scale 0.5, saturate 0, opacity 0.2); caption opacity 300ms linear (delay 300ms saat aktif) | Terverifikasi |
| 4 | Header menghilang saat scroll (tidak sticky) | Scroll | Header (Sightline Systems.Sightline Systems / audio / writing / visual / tombol "…") terlihat di atas, lalu hilang setelah scroll ke bawah; tidak kembali selama scroll | nav__bar translateY(-5rem) saat html.down.scrolled; transition background 200ms 400ms linear + transform 400ms cubic-bezier(0.19,1,0.22,1) | Terverifikasi |
| 5 | Markup H1 untuk heading hero "Sightline Systems.Sightline Systems" | Load | Judul hero "Sightline Systems.Sightline Systems" tampil besar huruf kapital hitam satu baris; level heading-nya TIDAK terkonfirmasi di page view — dibangun sebagai heading besar + anotasi | 0 <h1> di HTML mentah; judul hero .homeHeader__topTitle span, Druk 25.5rem desktop / 9.5rem mobile (html font-size fluid 0.694vw desktop / 2.667vw mobile) | BELUM terverifikasi |
| 6 | Isi tombol "…" di header | Klik | Tombol bundar "…" di kanan atas header tidak diklik — isinya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | Fungsi "enable audio", "artist bio", "view album"/"view ep", "subscribe" | Klik | Tidak ada kontrol yang diklik saat observasi — fungsi dan tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Awal kutipan blog "When the way forwards is backwards" | Load | Kutipan blog ini di screenshot dimulai di tengah kalimat ("…and why I keep coming back to those lessons every time I sit down to work on something new.") — awalnya tidak terlihat | Tidak ditiming | BELUM terverifikasi |
| 9 | "Thank you!" adalah pesan sukses mailing list | Load | Teks "Thank you!" tercatat di page text tetapi tidak terlihat di screenshot — kemungkinan pesan sukses tersembunyi; tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Mekanisme cookie / consent | Load / Scroll | Tidak ada cookie dialog atau mekanisme consent yang muncul selama observasi | 0 "cookie" di HTML mentah; tidak ada elemen consent | BELUM terverifikasi |
| 11 | Loader di load pertama | Load | Loader tidak terlihat jelas di load pertama; baru jelas terlihat saat reload dan pembukaan subpage | elemen #loading dihapus JS setelah 2000ms; spinner loading-spin 1s linear infinite; teks loader ada di HTML mentah | BELUM terverifikasi |
| 12 | Pop-up / cookie dialog | Load / Scroll | Tidak ada pop-up atau cookie dialog yang muncul selama observasi | 0 <dialog>, 0 "modal", 0 "popup" di HTML mentah; 0 <video> | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 7 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://sightlinesystems.example (redirect ke https://sightlinesystems.example), diunduh 27 Nov 2026. Homepage 79.233 byte. CSS 1 file, total 163.186 karakter (style.css) + 1 blok `<style>` inline, total 2.929 karakter.
- Font: Druk (woff2/woff/ttf), SuisseIntl (otf), TimesNow (woff2/woff).
- Warna token: #ffffff (46×), #F0EEEB (28×), #5F5F5F, #1C1C1C, #272727.
- Prompt box / elemen utama: tidak ada prompt box. `0 <h1>` di HTML mentah (sesuai observasi). Judul hero `.homeHeader__topTitle span` (huruf R-A-D-I-C-A-L-F-A-C-E per span): Druk 25.5rem desktop / 9.5rem mobile (html font-size fluid: 0.694vw desktop / 2.667vw mobile, ≈255px pada viewport 1440px). `0 <video>`, `0 <canvas>`, `0 <audio>` di HTML mentah. Elemen loader `#loading` ADA di HTML mentah (teks "All things [ikon record] Sightline Systems" terpisah per span).
- Durasi & easing:

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Spinner loader | 1 detik linear infinite | linear | keyframe loading-spin (2.5rem) |
| Loader dihapus | setelah 2000ms (setTimeout JS) | — | script inline: loading.remove() setelah 2000ms |
| Audio carousel cover aktif | 1200ms | cubic-bezier(0.19,1,0.22,1) | .audioSlider__block.active .audioSlider__image (translateZ 10rem/3rem, rotateY/X 0) |
| Audio carousel bg span | 200ms (opacity) / 1000ms (transform) | linear / ease-in-out | scaleY 0.6→1 |
| Visual carousel rail/item | 1200ms | cubic-bezier(0.19,1,0.22,1) | .gallerySlider__rail / __item |
| Visual carousel gambar aktif | 1200ms | cubic-bezier(0.19,1,0.22,1) | scale 0.5→1, saturate 0→1, opacity 0.2→1 |
| Visual carousel caption | 300ms (delay 300ms saat aktif) | linear | opacity |
| Header hilang (scroll-down) | 400ms | cubic-bezier(0.19,1,0.22,1) | .nav__bar translateY(-5rem); background 200ms 400ms linear |
| Hero image masuk | 1200ms (transform) / 600ms (opacity) | cubic-bezier(0.19,1,0.22,1) / linear | .homeHeader__image.in |
| Pesan hero | 1200ms (transform) / 800ms (opacity) | cubic-bezier(0.19,1,0.22,1) / linear | .homeHeader__messages.in .message, delay bertingkat 50ms / 100ms |
| Menu nav slide | 600ms | cubic-bezier(0.19,1,0.22,1) | .nav__bar / .nav__menuInner translateX(-100vw → 0) |
| Album header aktif | 1000ms | cubic-bezier(0.19,1,0.22,1) | .audioHeader.active height / cover |
| Transisi umum | 100 / 200 / 300 / 400 / 500 / 600 / 800 / 1000 / 1200ms | cubic-bezier(0.19,1,0.22,1) 308×, cubic-bezier(0.25,0,0,1) 108×, ease-in-out 27× | — |

- Layout & mobile: breakpoint berbasis portrait 800 / 1400px; max-width 1200px / 124rem / 1400px. Tidak ada aturan prefers-reduced-motion di CSS.
- Yang BELUM TERAMATI: keyframe `darken` didefinisikan tapi tidak pernah dipakai di animasi mana pun; kontrol audio ("Enable audio") tanpa nilai durasi di CSS; kutipan yang terpotong di hero tanpa nilai durasi; pesan "Thank you!" setelah subscribe tanpa nilai durasi; tidak ada aturan transition untuk tombol NEXT/PREV album selain 400ms cubic-bezier(0.19,1,0.22,1) generik.
