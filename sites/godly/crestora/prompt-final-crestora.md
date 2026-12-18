# PROMPT FINAL — ChronoBox 18

Buat replika 1:1 situs ChronoBox 18 (https://chronobox18.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Jawaban FAQ pertama ("What is ChronoBox 18?") terlihat terbuka | Load | Dari enam pertanyaan FAQ, hanya jawaban pertama yang legibly visible; lima lainnya collapsed | FAQ memakai <details> native (jawaban pertama open di HTML); ikon plus rotate 180deg, transition transform .3s cubic-bezier(.2,.7,.2,1) | Terverifikasi |
| 2 | Reload mengembalikan posisi scroll ke bawah (final CTA dan footer) | Load | Setelah reload, browser mengembalikan posisi scroll ke bawah halaman (final call to action dan footer), bukan ke atas | posisi scroll setelah reload digerakkan browser (scroll restoration); tanpa nilai durasi di CSS | Terverifikasi |
| 3 | Hero identik setelah reload | Load | Setelah scroll kembali ke atas, hero identik dengan first load (H1, copy, tombol, dan catatan "Free on iPhone." yang sama) | hero copy rise .7s cubic-bezier(.2,.7,.2,1), hero image rise .9s (Hero_rise, var(--ease)) | Terverifikasi |
| 4 | Video "Watch a 40-second tour" (0:00 / 0:40) | Klik | Video tidak diputar (tidak ada klik) — konten, audio, dan caption tidak terverifikasi | 1 <video> muted+loop+playsInline TANPA autoplay di HTML mentah (preload=metadata) | BELUM terverifikasi |
| 5 | Jawaban FAQ selain "What is ChronoBox 18?" | Klik | Lima pertanyaan lain collapsed dan tidak legibly visible — jawabannya tidak terverifikasi | jawaban FAQ lain memakai <details> native yang sama; ikon plus transition transform .3s cubic-bezier(.2,.7,.2,1) | BELUM terverifikasi |
| 6 | Dropdown header "Films ⌄" / "Trips ⌄" | Klik | Dropdown tidak dibuka — isinya tidak terverifikasi | menu dropdown display:none → display:block (tanpa transisi fade di CSS); chevron rotate 180deg, transition transform .2s | BELUM terverifikasi |
| 7 | Link "See how it works ↓" | Klik | Link tidak diklik — tujuan dan perilakunya tidak terverifikasi | tautan .text-link color .2s, text-decoration-color .2s | BELUM terverifikasi |
| 8 | Link "Explore films / books / trips →" | Klik | Link tidak diklik — tujuan tidak terverifikasi | tautan tanpa aturan transition khusus di CSS (transisi umum tautan: color .2s, text-decoration-color .2s) | BELUM terverifikasi |
| 9 | Link "See how ChronoBox 18 ranks films / books / trips →" | Klik | Link tidak diklik — tujuan tidak terverifikasi | tautan tanpa aturan transition khusus di CSS (transisi umum tautan: color .2s, text-decoration-color .2s) | BELUM terverifikasi |
| 10 | Tombol "Download on the App Store" / "Get the app" / "Start free" | Klik | Tombol tidak diklik — tujuannya tidak terverifikasi | tombol App Store transform .2s cubic-bezier(.2,.7,.2,1), background .2s, box-shadow .2s | BELUM terverifikasi |
| 11 | Loader / spinner | Load | Tidak ada loader, cookie banner, consent dialog, sign-in prompt, atau pop-up yang terlihat | 0 "loader" di HTML mentah dan CSS | TIDAK ada |
| 12 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog atau pop-up yang terlihat di homepage maupun sub-page | 0 elemen dialog cookie di HTML mentah dan CSS (0 "cookie" di HTML mentah) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 7 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://chronobox18.example — dicek terminal 27 Nov 2026, homepage 93.179 byte, CSS 4 file Next.js, total 69.024 karakter.
- Font: display (TTF via /_next/static/media/); --crestora-font-sans var(--sans), --crestora-font-serif var(--display).
- Warna token: --text #1a0e05, --rust #a43c1b, --apricot #ffaa3d, krem #f7efe4 / #fcfaf5.
- Prompt box / elemen utama: header .SiteHeader_header position:sticky top:0 z-index:40, height var(--header) 83px, backdrop blur 18px; H1 clamp(48px,7vw,96px); container --max 1180px, --gutter clamp(20px,5vw,64px); --ease cubic-bezier(.2,.7,.2,1).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Hero | copy rise .7s var(--ease) both; hero image rise .9s var(--ease) both (Hero_rise) | cubic-bezier(.2,.7,.2,1) | CSS situs |
  | FAQ (jawaban pertama terbuka) | memakai <details> native (jawaban pertama open di HTML); ikon plus rotate 180deg, transition transform .3s var(--ease) | cubic-bezier(.2,.7,.2,1) | HTML mentah + CSS |
  | Video explainer | 1 <video> muted+loop+playsInline TANPA autoplay di HTML mentah (preload=metadata) | — | HTML mentah |
  | Dropdown Films/Trips | menu display:none → display:block (tanpa transisi fade di CSS); chevron rotate 180deg, transition transform .2s | — | HTML mentah + CSS |
  | Tautan "See how it works" | .text-link color .2s, text-decoration-color .2s | — | CSS situs |
  | Tautan Explore / "See how ChronoBox 18 ranks" | tanpa aturan transition khusus di CSS (transisi umum tautan: color .2s, text-decoration-color .2s) | — | CSS situs |
  | Tombol App Store | transform .2s var(--ease), background .2s, box-shadow .2s var(--ease) | cubic-bezier(.2,.7,.2,1) | CSS situs |
  | Loader | 0 "loader" di HTML mentah dan CSS | — | HTML mentah + CSS |
  | Cookie dialog | 0 elemen dialog cookie di HTML mentah dan CSS (0 "cookie" di HTML mentah) | — | HTML mentah + CSS |
  | Lainnya | Duel_enter .5s / Duel_pop .4s / Duel_rise .6s var(--ease); FilmRanker cardIn .7s / dealIn .5–.55s / deltaIn .3s / rowIn .5s cubic-bezier(.2,.8,.2,1); spin 18s linear infinite (.spark-spin, ikon ✳ kicker); transisi umum .15s–.6s | — | CSS situs |
- Layout & mobile: breakpoint max-width 900/860/760/680/640/420px; radius tersering 999px lalu 14px; prefers-reduced-motion 2 aturan.
- Yang BELUM TERAMATI: durasi buka-tutup jawaban FAQ (native details, hanya ikon plus yang punya transition); durasi loading video explainer (preload metadata, tanpa autoplay).
