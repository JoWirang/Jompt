# PROMPT FINAL — logan-liffick

Buat replika 1:1 situs logan-liffick (https://bramblelabs11.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Scrambled / dithered button text ("Latest") | Load | Label tombol 8 karakter di section "Latest" tampil sebagai blok halftone/dither kecil abu-abu/hitam; polanya berubah di setiap view baru selama ~2 menit dan tidak pernah menjadi kata yang terbaca | tidak ada keyframe scramble di CSS; pola blok ada di HTML mentah (span font-mono); gerakan digerakkan JS | Terverifikasi |
| 2 | Delayed redirect sub-page | Load | Alamat berubah dari URL sub-page (mis. /pricing, /blog, /careers) ke https://bramblelabs11.example setelah delay singkat; konten berubah dari blank shell, atau dari konten homepage di URL sub-page, ke homepage di "/" | redirect digerakkan JS (Next.js); tanpa nilai durasi di CSS/HTML mentah | Terverifikasi |
| 3 | Tidak ada gerakan lain | Load | Tidak ada fade, slide, carousel, marquee, parallax, spinner, hover effect, atau gerakan scroll yang teramati; header, section, dan footer statis | keyframe fade 0,3s / reveal 0,8s cubic-bezier(.3,0,0,1) / scaleFade 0,5s ada di CSS; tidak teramati dipakai di tampilan observasi | TIDAK ada |
| 4 | Loader / spinner | Load | Tidak ada loader, spinner, progress bar, atau teks loading di load awal, reload, atau sub-page; capture pertama /pricing, /about, /blog hanya blank shell (header + "Design Engineer" + footer, main kosong) — mungkin loading state singkat, tanpa grafik loader | 0 "loader"/"spinner"/"loading" di HTML mentah | TIDAK ada |
| 5 | Reload | Load | Halaman setelah reload identik — URL, judul, teks sama, tanpa loader, tanpa cookie dialog, tanpa perubahan; pola teks scrambled di tombol Latest berubah lagi | tanpa nilai durasi di CSS; reload tidak mengubah tampilan (halaman muat satu viewport) | Terverifikasi |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 0 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://bramblelabs11.example — dicek terminal 28 Nov 2026, homepage 16.795 byte, CSS 1 file, total 27.451 karakter.
- Font: Inter (sans) + Inter Fallback. File woff2: tidak tercatat.
- Warna token: netral #0a0a0a, #171717, #262626, #404040, #525252, #a1a1a1, #d4d4d4, #e5e5e5, #f5f5f5, #fafafa; aksen #ffd7a8, #b9f8cf.
- Prompt box / elemen utama: tidak tercatat — tidak ada prompt box / form utama di homepage. Elemen utama: H1 class "text-lg font-medium" (18px) berisi link "Navigate home"; container max-width var(--container-2xl) = 42rem (672px).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Transisi default | 150ms (--default-transition-duration:.15s) | tidak tercatat | CSS |
  | Transisi umum | 0,15s (2x), 0,1s, 0,8s | ease (14x), ease-out (4x) | CSS |
  | Fade | 0,3s | tidak tercatat | CSS |
  | Reveal | 0,8s | cubic-bezier(.3,0,0,1) | CSS |
  | ScaleFade | 0,5s | var(--ease-bounce) = cubic-bezier(.2, -.25, 0, 1.6) | CSS |
  | Ping / pulse | keyframe ada di CSS | tidak tercatat | CSS |
  | Duration classes | 100 / 150 / 800ms | tidak tercatat | CSS |
  | Scramble tombol Latest | tidak tercatat di CSS | tidak tercatat | CSS (tidak ada keyframe scramble) |
- Layout & mobile: container max-width 42rem (672px); H1 18px (text-lg); grid tidak tercatat; breakpoint 40rem (640px) / 64rem (1024px); 0 position sticky/fixed di CSS; radius tersering pill 2147483647px (2x); font-size tidak tercatat di CSS (ukuran dari class Tailwind); prefers-reduced-motion 6 aturan @bramblelabs11; dark mode 1 aturan @bramblelabs11 (prefers-color-scheme:dark).
- Yang BELUM TERAMATI: durasi animasi scramble tombol Latest (tidak ada keyframe scramble di CSS; pola blok ada di HTML mentah, gerakan digerakkan JS); durasi redirect sub-page; apakah keyframe fade/reveal/scaleFade dipakai di tampilan observasi (class reveal 1x di HTML mentah, tetapi tidak ada fade/slide yang teramati); ukuran H1 di sub-page (tidak ada — redirect ke homepage); apakah loader muncul di cold load pertama (0 "loader"/"spinner"/"loading" di HTML mentah).

## GENERATION PROMPT

Bangun replika logan-liffick dari spesifikasi di atas, memakai nilai terminal di atas untuk durasi/easing dan layout. Semua copy dari spesifikasi, bukan dari ringkasan prompt ini.
