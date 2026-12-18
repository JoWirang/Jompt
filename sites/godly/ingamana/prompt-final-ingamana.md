# PROMPT FINAL — Rule & Space Digital

Buat replika 1:1 situs Rule & Space Digital (https://rulespacedigital.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Wordmark hero bergerak horizontal dan terpotong di kedua tepi | Scroll/Load | Wordmark Rule & Space Digital© sangat besar, bergerak horizontal, dan hanya sebagian yang legibly visible pada satu momen ("MANA©IN" / "AMANA©IN") | Huruf wordmark transition all 0,3 detik cubic-bezier(.25,.46,.45,.94); gerak horizontal digerakkan JS (scroll) | Terverifikasi |
| 2 | Frame putih kosong saat load pertama dan setelah reload | Load | Screenshot pertama setelah load dan setelah reload sepenuhnya putih kosong dengan 0 gambar HTML decoded; pada observasi berikutnya konten homepage terlihat | Page fade-in opacity 0,35 detik cubic-bezier(.25,.46,.45,.94) (.page_main) | Terverifikasi |
| 3 | Grid Work berulang saat scroll | Scroll | Tile proyek yang sama berulang berkali-kali saat scroll; ulangan tidak dihitung sebagai proyek terpisah | Tile reveal opacity 0,5 detik + transform 0,8 detik cubic-bezier(.19,1,.22,1) (.element) | Terverifikasi |
| 4 | Reload mengembalikan posisi scroll ke atas dengan baris work pertama yang sama | Load | Setelah reload, posisi scroll kembali ke atas; baris work pertama yang sama (JITTER, OPAL TADPOLE, METAMASK LEARN, KIKK FESTIVAL 2022, FIX) | Posisi scroll kembali ke atas digerakkan browser; tanpa nilai durasi di CSS | Terverifikasi |
| 5 | Kecepatan/posisi wordmark hero dan footer | Load | Kecepatan atau posisi gerak wordmark tidak diukur | Kecepatan wordmark digerakkan JS; 0 @rulespacedigital/animasi marquee di CSS | BELUM terverifikasi |
| 6 | Tile proyek Work | Klik | Tidak satu pun tile diklik — tujuan dan perilakunya tidak terverifikasi | Tile hover: gambar scale 1.075, filter/transform 0,75 detik + opacity 0,5 detik cubic-bezier(.19,1,.22,1) | BELUM terverifikasi |
| 7 | Link "Let’s Talk↗", e-mail, telepon, dan sosial | Klik | Tidak diklik — tujuan dan perilakunya tidak terverifikasi | Tautan footer InflatingText transition all 0,3 detik cubic-bezier(.25,.46,.45,.94) | BELUM terverifikasi |
| 8 | Panel "WEBSITE CREDITS" | Klik | Label tidak diklik — isi credits tidak dibuka dan tidak terverifikasi | Panel credits modal (JobDetailModal) ADA di HTML mentah; close label opacity 0,7 detik cubic-bezier(.19,1,.22,1) | BELUM terverifikasi |
| 9 | Link "LATEST NEWS" | Klik | "LATEST NEWS" tidak diklik — tujuan tidak terverifikasi | Header .header_header transition opacity 0,8 detik cubic-bezier(.19,1,.22,1); tanpa aturan transition spesifik untuk link LATEST NEWS di CSS | BELUM terverifikasi |
| 10 | Loader dengan wording | Load | Tidak ada wording loader yang legibly visible (frame putih kosong penyebabnya tidak terverifikasi) | 0 'loader' di HTML mentah | TIDAK ada |
| 11 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog, consent banner, atau pop-up yang terlihat | 0 'cookie' di HTML mentah | TIDAK ada |
| 12 | Announcement bar | Load | Tidak ada announcement bar yang legibly visible | 0 elemen announcement bar di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 5 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://rulespacedigital.example (redirect ke https://rulespacedigital.example) — dicek terminal 27 Nov 2026, homepage 265.759 byte, CSS 5 file, total 39.266 karakter.
- Font: ABCMonumentGrotesk (woff2 di /fonts/).
- Warna token: #000, #fff, #bababa, #dfdfdf, #a8a8a8.
- Prompt box / elemen utama: tidak ada prompt box. H1 `.header_logo` + `.header_appearingElement` (opacity 0→1); header `.header_header` position:absolute (bukan fixed/sticky), transition opacity 0,8 detik; page `.page_main` opacity .35s; wordmark InflatingText (huruf per huruf).
- Durasi & easing:

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Page fade-in | opacity 0,35 detik | cubic-bezier(.25,.46,.45,.94) | `.page_main__ux7yf` |
| Huruf wordmark | all 0,3 detik | cubic-bezier(.25,.46,.45,.94) | `.InflatingText_character` |
| Reveal section/tile | opacity 0,5 detik + transform 0,8 detik | cubic-bezier(.19,1,.22,1) | `.element` |
| Tile hover | filter/transform 0,75 detik + opacity 0,5 detik; gambar scale 1.075 | cubic-bezier(.19,1,.22,1) | `:hover img` |
| Header | opacity 0,8 detik | cubic-bezier(.19,1,.22,1) | `.header_header` (position:absolute) |
| Video tile | transform 0,6 / 0,8 detik | cubic-bezier(.19,1,.22,1) | `.video` (0 elemen .video di HTML mentah) |
| Modal credits | close label opacity 0,7 detik | cubic-bezier(.19,1,.22,1) | `.JobDetailModal_closeLabel` |
| Marquee/wordmark | 0 @rulespacedigital, 0 animation shorthand di CSS | — | gerak digerakkan JS |
| Loader | 0 'loader' di HTML mentah | — | — |
| Cookie dialog | 0 'cookie' di HTML mentah | — | — |
| Announcement bar | 0 elemen announcement bar di HTML mentah | — | — |

- Layout & mobile: breakpoint min-width 64em (1024px), max-width 63.99em / 48.115em / 37.49em, min-width 1800px; prefers-reduced-motion:reduce ada (5 aturan); font-size header 12px.
- Yang BELUM TERAMATI: kecepatan/posisi gerak wordmark (JS, tanpa nilai di CSS); durasi transisi modal credits saat dibuka (hanya close label yang terukur).
- CATATAN PENTING (temuan vs observasi): header TERNYATA position:absolute (bukan fixed/sticky) — konsisten dengan observasi (tidak ada menu navigasi konvensional yang terlihat). Panel "WEBSITE CREDITS" ADA di HTML mentah sebagai JobDetailModal (container credits kosong saat load, diisi JS) — §8A baris 8 diisi dari temuan ini, Status TIDAK diubah.
