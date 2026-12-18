# PROMPT FINAL — Rule & Space Nine

Buat replika 1:1 situs Rule & Space Nine (https://rulespacenine.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Hero video bergerak (frame berubah antar observasi) | Load | Frame video hero berubah di antara observasi — video bergerak terverifikasi; tombol PLAY tidak diklik | 6 <video> loop+playsinline terverifikasi, TANPA autoplay; fade-in via class transition-opacity (durasi tidak terukur — CSS gagal diunduh 404) | Terverifikasi |
| 2 | Tombol PLAY memutar video hero | Klik | Tombol PLAY kuning TIDAK diklik — perilaku pemutaran tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 3 | Slider timeline video (00:00) | Klik | Slider timeline terlihat "(00:00)"; tidak digerakkan — posisi/durasi tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 4 | Toggle sound video hero | Klik | Kontrol "toggle sound" terlihat; TIDAK diklik — status suara tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 5 | Case study membesar full-bleed saat scroll | Scroll | Setiap case study membesar menjadi full-bleed saat di-scroll | Tidak ditiming | Terverifikasi |
| 6 | Kontrol bahasa "F R" mengganti bahasa | Klik | Kontrol "F R" terlihat; TIDAK diklik — halaman Prancis tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | Tombol aksesibilitas | Klik | Tombol aksesibilitas terlihat di header; TIDAK diklik | Tidak ditiming | BELUM terverifikasi |
| 8 | Tombol search membuka pencarian | Klik | Tombol search terlihat di header; TIDAK diklik — fungsi pencarian tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Tombol "Consent Choices" membuka panel consent | Klik | Tombol terlihat di footer; TIDAK diklik — panel consent tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Loader / tile collage saat buka sub-path | Load | Capture pertama sempat blank putih; tiap tab sub-path pertama kali hanya menampilkan tile collage (loading state singkat) | Tidak ditiming | Terverifikasi |
| 11 | Cookie dialog / consent banner | Load / Scroll | Tidak ada cookie dialog atau banner consent yang muncul | Tidak ada | TIDAK ada |
| 12 | Pop-up / modal | Load / Scroll | Tidak ada pop-up atau modal selama observasi | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 7 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

**Sumber:** https://rulespacenine.example (root https://rulespacenine.example redirect ke /fr; varian /en yang diinspeksi), 27 Nov 2026. Homepage root 450.866 byte; homepage /en 449.216 byte. CSS 0 file berhasil diunduh — 3 file CSS dirujuk di HTML (0.CC-t6xDT.css, Nav.CTWlQlGF.css, Wysiwyg.CNrlP9RI.css) SEMUANYA 404 pada 2 percobaan (percobaan pertama path salah, percobaan kedua path /en — per panduan maks 1 retry per file, STOP, tanpa bypass). File yang terunduh adalah halaman error HTML situs (179.447 byte per file) — BUKAN CSS. BELUM TERAMATI untuk semua nilai CSS.

**Font:** CossetteTexteVariableVF, CossetteTitre-Bold, CossetteTitre-Regular (woff2, dari link font di HTML) — nama font saja; ukuran/berat tidak terukur karena CSS gagal diunduh.

**Warna token:** BELUM TERAMATI (CSS gagal diunduh 404). theme-color #FFEE00 (dari meta theme-color di HTML).

**Prompt box / elemen utama:** Tidak ada prompt box. H1: h1 class "text-white text-big mt-auto p-gutter relative whitespace-pre-line _title" dengan teks "Build your" baris baru "Legacy" (huruf kecil 'your' di HTML; visual uppercase via CSS). Ukuran H1 tidak terukur (class text-big ada di CSS yang gagal diunduh). Inline style 84 karakter di HTML: "._main-nav,._lang-switcher { transform: translateY(-100px); }" (tanpa durasi). Tidak ada elemen nav; tidak ada class max-w.

**Durasi & easing:**

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Video hero + 5 video case study (6 tag video) | TANPA autoplay; loop + playsinline | fade-in via class transition-opacity (durasi tidak terukur — CSS gagal diunduh) | tag video di HTML (0 tag source, sumber dimuat via JS; poster via api/thumb) |
| (tidak ada nilai durasi/easing lain yang terukur) | — | — | CSS gagal diunduh 404 |

Detail 6 tag video: video 1 class "_media" (hero, poster api/thumb, width 1920 height 1080); video 2 atribut enter="top top" parallax="1.2"; video 3–6 parallax="false" (case study, h-dvh w-full). Semua punya class "transition-opacity opacity-0", atribut loop + playsinline, 0 dengan atribut autoplay, 0 dengan atribut src, 0 tag source di dalam video.

**Layout & mobile:** BELUM TERAMATI (CSS gagal diunduh 404).

**Yang BELUM TERAMATI:** Semua nilai CSS (font-size, warna token, breakpoint, radius, durasi, easing) — 3 file CSS 404. Durasi tombol PLAY/timeline/sound video hero. Durasi case study membesar full-bleed saat scroll (atribut parallax="1.2"/"false" + enter="top top" di tag video = scroll-driven, tanpa durasi waktu). Durasi kontrol bahasa "F R", tombol aksesibilitas, tombol search, tombol "Consent Choices". Durasi loader/tile collage saat buka sub-path ('loader' di HTML mentah hanya merujuk ke Didomi SDK loader.js + loaderMedias di data JSON — bukan loader visual). Cookie dialog (1 kemunculan 'cookie' hanya label "Consent Choices" di data JS, bukan elemen dialog).
