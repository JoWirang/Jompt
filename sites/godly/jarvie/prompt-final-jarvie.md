# PROMPT FINAL — Northbound 49

Buat replika 1:1 situs Northbound 49 () berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://northbound49.example (www di-drop) — dicek terminal 27 Nov 2026, homepage 11.448 byte (shell JS), CSS 2 file, total 58.988 karakter (0i0kw.u58swms.css 2.088 + 13c7.b41781i-.css 56.898).
- Font: abcDiatypeRounded (variable woff2: ABCDiatypeRoundedVariable-s.p.06x-76.3pxul1.woff2) + Geist Mono (797e433ab948586e-s.p.08e28id.o-okb.woff2).
- Warna token: --blue-bright #419ffb; --blue-dark #003c76; --blue-light #d2e9ff; --color-neutral-50 #f5f8f9; --color-neutral-100 #edf1f2; --color-neutral-800 #4e575f; --color-black #000.
- Prompt box / elemen utama: tidak ada form (0 <form>, 0 <input> di HTML mentah). H1 sr-only ("Northbound 49 - Your group chat sidekick"). Landing container data-landing-page="true" class="min-h-dvh bg-white" (full viewport). Chat di-render JS (0 'typing' di HTML mentah).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | chat-bubble-in (pesan masuk) | .4 detik | cubic-bezier(.22,1,.36,1) both | keyframe: opacity 0→1 |
  | chat-reaction-in | .3 detik | cubic-bezier(.22,1,.36,1) both | CSS |
  | chat-widget-in | .4 detik (delay .3s) | cubic-bezier(.22,1,.36,1) both | CSS |
  | typing-dot (indikator typing) | 1,1 detik ease-in-out infinite | ease-in-out | keyframe: opacity .35↔1 |
  | scroll-hint-bounce | 1,8 detik ease-in-out infinite | ease-in-out | keyframe: translateY 0→6px, opacity .55→1 |
  | value-copy-in | .35 detik ease-out both | ease-out | keyframe: opacity 0→1, translateY 8px→0 |
  | video-lightbox-hint-pop | .7 detik forwards | — | keyframe: opacity 0→1, scale .82→1 |
  | chat row enter (deskripsi "Family" muncul/memudar) | grid-template-rows .4 detik + opacity .4 detik | cubic-bezier(.22,1,.36,1) | CSS |
  | expand/collapse group chat | height .3 detik | cubic-bezier(.22,1,.36,1) | + content-visibility .3s |
  | transisi umum | default .15 detik; .12s/.14s/.2s/.28s/.35s | cubic-bezier(.22,1,.36,1) tersering (9×) | --default-transition-duration:.15s |
- Layout & mobile: H1 sr-only (tanpa ukuran visual); ukuran teks di CSS: text-[48px]/text-[60px]/xl:text-[3.125rem]/md:text-[28px] (utility Tailwind, pemakaian di elemen spesifik tidak terurai dari HTML mentah karena chat di-render JS); breakpoint 40/48/64/80/96rem; radius tersering 9999px (8×); prefers-reduced-motion: reduce ada (5 aturan).
- Yang BELUM TERAMATI: ukuran visual logo "Northbound 49" (tidak terurai dari HTML mentah — chat di-render JS); durasi jam status bar (JS, waktu nyata); transisi spesifik kode QR / tautan legal (tidak ada aturan spesifik di CSS).

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Scroll memajukan chat di dalam phone (1–2 pesan per langkah, typing indicator dulu) | Scroll | Scroll ~0,7 layar memajukan cerita chat "Family" di dalam phone, satu atau dua pesan per langkah, biasanya didahului indikator typing tiga titik yang menyebut pembicara berikutnya; pesan lama bergeser ke atas di dalam phone | chat-bubble-in .4s cubic-bezier(.22,1,.36,1) both; typing-dot 1.1s ease-in-out infinite | Terverifikasi |
| 2 | Jam status bar phone live (berjalan mengikuti waktu nyata) | Load | Jam status bar phone berubah mengikuti waktu nyata: 13:54 di load pertama, 17:08 setelah reload | jam digerakkan JS (waktu nyata); tanpa nilai durasi di CSS | Terverifikasi |
| 3 | Deskripsi "Family" di bar kiri muncul dan memudar sesuai state scroll | Scroll | Deskripsi "Family" di bar biru kiri ("Northbound 49 helps remember what's important and never loses track of the best memories.") legible di beberapa posisi scroll dan tidak terlihat di posisi lain — muncul dan memudar seiring state scroll | grid-template-rows .4s cubic-bezier(.22,1,.36,1) + opacity .4s (chat row enter) | Terverifikasi |
| 4 | Reload me-restart chat dari awal (phone kosong/putih lagi) | Load | Reload me-reset halaman ke atas: phone kosong dan putih lagi (chat restart dari awal), bar biru "Family" hanya menampilkan "Family" tanpa deskripsi, jam 17:08, delapan gambar dilaporkan pending | chat restart digerakkan JS (chat-bubble-in .4s saat pesan masuk kembali) | Terverifikasi |
| 5 | Foto sunset lake-house pending di satu screenshot lalu ter-decode di berikutnya | Load | Satu foto besar (sunset lake-house) dilaporkan pending di satu screenshot dan ter-decode di screenshot berikutnya; gambar kecil lain juga pending di screenshot awal lalu ter-decode | gambar dimuat tanpa animasi/transisi di CSS | Terverifikasi |
| 6 | Video "Watch Northbound 49" | Klik | Tombol "Watch Northbound 49" tidak diklik — videonya tidak terverifikasi | 0 <video> di HTML mentah; petunjuk lightbox video: video-lightbox-hint-pop .7s forwards | BELUM terverifikasi |
| 7 | Kode QR dan tautan "Not on iMessage?" | Klik | Tujuan kode QR tidak dipindai dan tautan "Not on iMessage?" tidak diklik — tujuannya tidak terverifikasi | tanpa aturan transition spesifik kode QR di CSS yang diunduh | BELUM terverifikasi |
| 8 | Group chat lain (Trip Planning, Friends, Couple, Work Team, Roommates, 1-1) | Klik | Group chat lain tetap collapsed selama kunjungan dan tidak pernah dibuka (klik dilarang) — isinya tidak terlihat dan tidak dilaporkan | expand/collapse: height .3s cubic-bezier(.22,1,.36,1) + content-visibility .3s | BELUM terverifikasi |
| 9 | Tautan legal FAQ / Privacy Policy / Terms of Service | Klik | Tautan legal tidak diklik — tujuannya tidak terverifikasi | tanpa aturan transition spesifik tautan legal di CSS yang diunduh | BELUM terverifikasi |
| 10 | Loader / spinner | Load | Tampilan pertama berupa halaman putih kosong polos; konten lalu muncul tanpa teks loader, spinner, atau wording loader yang terlihat | 0 'loader' di HTML mentah dan CSS | TIDAK ada |
| 11 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog atau pop-up yang terlihat | 0 'cookie' di HTML mentah dan CSS | TIDAK ada |
| 12 | Counter | Load | Tidak ada counter yang berubah di halaman | 0 counter; tanpa aturan animasi counter di CSS | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 4 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.
