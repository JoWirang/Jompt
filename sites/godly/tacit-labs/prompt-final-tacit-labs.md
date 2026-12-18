# PROMPT FINAL — tacit-labs

Buat replika 1:1 situs tacit-labs () berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Pola karakter latar belakang tampak tersusun sedikit berbeda setelah reload | Load | Pola dekoratif karakter pucat di sisi kanan tampak dalam susunan yang agak berbeda setelah reload dibanding load pertama; tidak ada gerak kontinu, durasi, atau keyframe yang teramati atau terukur dari screenshot | pola karakter adalah canvas ASCII digerakkan JS (data-ascii-image 150×148, rotate 20deg, opacity 30%); 0 aturan animation di CSS | Terverifikasi |
| 2 | Scroll tidak memunculkan konten baru (homepage satu layar) | Scroll | Tiga kali scroll ~0,7 layar tidak memunculkan section, kartu, statistik, testimoni, form, atau footer apa pun; teks hero dan header tidak tampak bergerak | 0 animation-timeline/scroll-timeline di CSS; nav position:fixed top-0 (terverifikasi di CSS) | Terverifikasi |
| 3 | Gambar logo dilaporkan pending setelah reload walau mark masih terlihat | Load | Segera setelah reload browser melaporkan 0 decoded dan 1 pending — gambar logo 28 × 28 di (15, 15) — walau mark spiral masih terlihat di screenshot reload | logo adalah <img> /favicon.svg 28×28 (data-logo); klik logo memicu logo-spin 0,6 detik ease-in-out (terverifikasi di CSS + JS inline) | Terverifikasi |
| 4 | Reload mengembalikan posisi scroll ke atas, konten tidak berubah | Load | Setelah reload, posisi scroll kembali / tetap di atas; header, H1, tiga paragraf, dan baris tautan yang sama tampil tanpa penambahan, penghapusan, atau perubahan kata | posisi scroll setelah reload digerakkan browser (scroll restoration); tanpa nilai durasi di CSS | Terverifikasi |
| 5 | Gambar Headshot /blog pending / tidak legible | Load | Browser melaporkan 1 decoded dan 1 pending — gambar 461 × 330 di (491, 252), gambar "Headshot" postingan; area di atas "Introducing ClearLedger Plus" tampak kosong/pucat | Tidak ditiming | Terverifikasi |
| 6 | Tautan hero "Read more" dan "join us" | Klik | Kedua tautan hero tidak diklik — tujuannya tidak terverifikasi | garis bawah tautan: transition transform 0,3 detik (hover scaleX 0→1, terverifikasi di CSS) | BELUM terverifikasi |
| 7 | Nav "TEAM", "BLOG", "CAREERS" | Klik | Tautan nav header tidak diklik — tujuannya tidak terverifikasi | garis bawah tautan: transition transform 0,3 detik (hover scaleX 0→1, terverifikasi di CSS) | BELUM terverifikasi |
| 8 | Tombol 404 "VIEW DOCUMENTATION" dan "COPY DEBUG PROMPT" | Klik | Kedua tombol di keempat halaman 404 tidak diklik — perilakunya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Tautan postingan /blog "Introducing ClearLedger Plus" | Klik | Tautan postingan tidak diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Tautan footer /blog (email, LinkedIn, X.COM, jobs) | Klik | Tautan footer /blog tidak diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 11 | Loader / spinner | Load | Tidak ada loader, spinner, atau layar loader yang terlihat di titik mana pun | 0 'loader' di HTML mentah | TIDAK ada |
| 12 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog atau pop-up yang terlihat | 0 'cookie' di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 5 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearledgerplus.example — dicek terminal 27 Nov 2026, homepage 29.353 byte, CSS 1 file (Layout.hyGpzujA.css 28.885 karakter, total 28.886 karakter).
- Font: Merlo (serif, .font-display — H1) + Roboto Mono (ui-monospace). File woff2: roboto-mono-*-300-normal.*.woff2 (/_astro/).
- Warna token: background #EDEFEB, teks pola #232323, #C4C4C4, #000.
- Prompt box / elemen utama: tidak ada prompt box / form (0 <form> di HTML mentah). Nav `<nav class="fixed top-0 right-0 left-0 px-gutter pt-gutter pb-2 flex flex-row gap-gutter justify-between min-[810px]:justify-start items-center z-50 bg-[#EDEFEB]">` — position:fixed TERVERIFIKASI di HTML mentah. H1 `<h1 class="font-display text-[30px] tracking-normal leading-normal">` — Merlo 30px. Logo `<img src="/favicon.svg" alt="ClearLedger Plus" data-logo class="logo size-7 block">` 28×28.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Transisi default | 150ms | — | --default-transition-duration:.15s |
| View-transition fade (navigasi) | 0,25 detik | — (both) | vt-fade-in/out .25s both |
| Logo spin (klik logo) | 0,6 detik | ease-in-out | .logo--spin: animation logo-spin .6s ease-in-out (JS inline: klik [data-logo] menambah class, dihapus saat animationend) |
| Garis bawah tautan nav/hero | 0,3 detik | — | .nav-underline:after transition transform .3s (hover scaleX 0→1) |
| Transisi umum | 0,15 / 0,2 / 0,3 / 0,7 detik | ease / ease-out / cubic-bezier(0,0,.2,1) / cubic-bezier(.4,0,.2,1) | transform .3s ease-out; duration classes 200/300/700 |
- Layout & mobile: container max-width 56ch; grid grid-cols-16; breakpoint 640px / 810px / 1200px / 64rem / 80rem; prefers-reduced-motion: reduce ada.
- Yang BELUM TERAMATI: pola karakter latar adalah canvas ASCII digerakkan JS (`<div data-ascii-image data-cols="150" data-rows="148" data-color="#232323">` + `<canvas data-ascii-canvas>`, rotate 20deg, opacity 30%) — 0 aturan animation di CSS untuk pola itu; keyframe astroFadeIn/astroFadeOut/astroSlide* ada di CSS tapi tidak dipakai aturan animation mana pun di homepage (hanya definisi library Astro); 0 <video>, 0 'cookie', 0 'loader', 0 <dialog>, 0 <header>, 0 <footer> di HTML mentah; halaman /blog dan 404 tidak diinspeksi terminal (hanya homepage).
