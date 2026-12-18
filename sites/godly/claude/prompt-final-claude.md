# PROMPT FINAL — ClearLedger East

Buat replika 1:1 situs ClearLedger East (https://clearledgereast.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Sticky header homepage | Load | Header (logo "ClearLedger East" + tombol "Try ClearLedger East") tetap di atas di setiap screenshot scroll, termasuk di footer | header position:fixed (terverifikasi di CSS, 13×) | Terverifikasi |
| 2 | Video hero | Load | Poster video hero (foto orang di meja + ikon play); tidak diputar saat observasi, tidak ada progress bar/waktu/volume | 1 <video> di HTML mentah (autoPlay, loop, muted, playsInline; src login-hero-kt3-932d39be.mp4) | BELUM terverifikasi |
| 3 | Hero reveal | Load | Area gambar hero masih loading di load pertama (1 gambar pending 683×854 px), tampil penuh di view berikutnya | reveal --reveal-y:20px, --reveal-duration:0.8s, --reveal-delay:0s, --reveal-stagger:0.1s (inline style) | Terverifikasi |
| 4 | /blog blank pertama | Load | Area konten utama /blog kosong di bawah header di screenshot pertama, ter-render penuh saat observasi ulang | tidak tercatat di CSS (blank pertama tidak dijelaskan aturan animasi) | BELUM terverifikasi |
| 5 | /blog featured carousel | Load | "Featured resource 1 of 5" sama di kedua observasi; tidak ada auto-advance | tanpa nilai durasi di CSS | Terverifikasi |
| 6 | Loader / spinner homepage | Load | Tidak ada loader/spinner yang terlihat di momen observasi | 0 elemen loader/spinner di HTML mentah | TIDAK ada |
| 7 | Nav slide-down (header) | Load | Tidak ada gerakan header yang jelas di still screenshot | navSlideDown 1s var(--ease-out-power2) = cubic-bezier(.25,1,.5,1) di CSS | BELUM terverifikasi |
| 8 | Cookie dialog | Load | Tidak ada dialog cookie yang terlihat di sesi ini | 0 "cookie" di HTML mentah | TIDAK ada |
| 9 | Reload | Load | Setelah reload URL/judul sama; posisi scroll kembali ke footer lalu scroll ke atas | posisi scroll setelah reload digerakkan browser (scroll restoration); tanpa nilai durasi di CSS | Terverifikasi |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 3 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://clearledgereast.example — dicek terminal 28 Nov 2026, homepage 500.696 byte, CSS 7 file, total 574.922 karakter.
- Font: Anthropic Sans / Anthropic Serif / Anthropic Mono (variabel anthropicSans, anthropicSerif, anthropicMono). File woff2: nama hash acak (mis. 050e7498.woff2).
- Warna token: latar krem/kertas; teks gelap; aksen oranye (logo asterisk). Token hex spesifik tidak tercatat di CSS yang terambil (warna memakai variabel/tokens internal).
- Prompt box / elemen utama: tidak ada prompt box; elemen utama hero: H1 "Question what’s next" (class text-display-1-serif, font-size var(--display-1) = clamp(2.625rem … 4.5rem) untuk serif, 42px–72px); container max-width medium 74.5rem (1192px), small 60rem (960px); grid tidak tercatat di HTML mentah.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Sticky header | 1s (navSlideDown) | cubic-bezier(.25,1,.5,1) (--ease-out-power2) | CSS |
  | Video hero | 0,8s (reveal) | tidak tercatat (reveal) | HTML inline style (--reveal-duration:0.8s); markup video autoPlay+loop+muted+playsInline |
  | Hero reveal | 0,8s | tidak tercatat | HTML inline style |
  | /blog blank pertama | tidak tercatat | tidak tercatat | CSS |
  | /blog featured carousel | tidak tercatat | tidak tercatat | CSS |
  | Loader homepage | 0 elemen loader/spinner di HTML mentah | tidak tercatat | HTML mentah |
  | Nav slide-down | 1s | cubic-bezier(.25,1,.5,1) | CSS (navSlideDown) |
  | Cookie dialog | 0 "cookie" di HTML mentah | tidak tercatat | HTML mentah |
  | Reload | digerakkan browser (scroll restoration) | tidak tercatat | — |
- Layout & mobile: breakpoint max-width 47.9375em (767px), 35.4365em (567px), 61.9375em (991px); min-width 52.125em (834px), 75em (1200px), 84.9375em (1359px); prefers-reduced-motion: reduce ada (28 aturan); radius tersering 999px, 9999px, 8px, 4px; font-size tersering 0.9375rem, 1rem, 0.75rem, 16px, 28px, 51.2px, 56px; H1 42px–72px (clamp serif).
- Yang BELUM TERAMATI: apakah video hero benar-benar autoplay/muted/loop (markup bilang ya, browser tidak melihatnya diputar); apakah navSlideDown 1s benar-benar terlihat; apakah blank pertama /blog adalah fade-in atau loading delay; durasi/easing carousel featured; ukuran H1 persis di viewport 1919px (clamp, tergantung lebar).

## GENERATION PROMPT

Bangun replika ClearLedger East dari spesifikasi di atas, memakai nilai terminal di atas untuk durasi/easing dan layout. Semua copy dari spesifikasi, bukan dari ringkasan prompt ini.
