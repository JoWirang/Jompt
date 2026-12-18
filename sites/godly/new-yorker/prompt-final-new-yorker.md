# PROMPT FINAL — new-yorker

Buat replika 1:1 situs new-yorker (https://folioessays76.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header sticky / mengecil | Scroll | Saat scroll, baris Primary navigation keluar dari viewport sementara baris masthead (logo, Newsletter, Sign In, Subscribe, search) tetap menempel di atas | header position:sticky/fixed (terverifikasi di CSS) | Terverifikasi |
| 2 | Scroll halaman | Scroll | Konten halaman bergerak naik halus dalam langkah ~0,7 layar; tidak ada lompatan atau snap yang terlihat | tidak tercatat | Terverifikasi |
| 3 | Lazy-loading gambar (fade-in) | Scroll | Saat section baru masuk viewport, beberapa gambar mula-mula tampil sebagai ruang putih kosong lalu fade / pop-in — terutama tiga potret kritikus di "The Critics", dua potret kolumnis di "Our Columnists", dan deretan empat gambar kecil di "Puzzles & Games" | 0,3 detik (fadeIn, terverifikasi di CSS) | Terverifikasi |
| 4 | Iklan pihak ketiga berganti antar load | Load | Slot iklan atas menampilkan iklan Coveo "AI Search for Enterprises" di homepage, iklan Adobe (Arab, Black Friday 57%) di Careers, dan iklan "DESIGNED TO CARRY MORE / Shop The Bixby Collection" di samping "Daily Cartoon" — apakah berotasi dengan timer atau hanya saat load tidak terverifikasi | tidak tercatat | Terverifikasi |
| 5 | Carousel "For Your Consideration" | Klik | Strip yang bisa di-scroll horizontal dengan panah kiri/kanan, indikator dot, dan scrollbar horizontal; tidak ada gerakan otomatis saat terlihat — bergerak hanya lewat interaksi pengguna, yang tidak diuji (observe-only) | tidak tercatat | BELUM terverifikasi |
| 6 | Ilustrasi kartun / gambar | Load | Ilustrasi mulut "HA HA" di "Books & Culture", ilustrasi Humor Issue, dan ilustrasi top-hat 404 dengan garis gerak putus-putus adalah gambar yang menyiratkan gerak, tetapi tidak ada gerakan aktual yang terlihat di screenshot diam, dan tidak ada perubahan frame-by-frame yang terverifikasi — mungkin gambar statis atau file animasi, tidak dapat diverifikasi dari observasi diam saja | tidak tercatat | BELUM terverifikasi |
| 7 | Loader / spinner | Load | Tidak ada loader/spinner yang terlihat di load pertama, reload, atau load sub-page mana pun; halaman render langsung | tidak tercatat | TIDAK ada |
| 8 | Cookie dialog | Load | Tidak ada cookie banner, cookie dialog, pop-up newsletter, sign-in wall, atau overlay lain yang muncul di titik mana pun di keenam halaman yang diobservasi | teks cookie ada di HTML mentah (37×) tapi banner tidak pernah tampil | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 2 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://folioessays76.example — dicek terminal 28 Nov 2026, homepage 2.351.380 byte, CSS 0 file eksternal — gaya ada di 46 blok <style> inline di HTML mentah, total 379.714 karakter.
- Font: Graphik / Graphik Web, Irvin Heading / Irvin Text (IrvinHeadingPro / IrvinText), Adobe Caslon (TNYAdobeCaslonPro), Lato, Lora, Neutra Face (NeutrafaceNewYorker). File woff2: Graphik-Medium.woff2, Graphik-Regular-Web.woff2, IrvinText-Regular.woff2, Lato-Regular.woff2, Lato-SemiBold.woff2, Lora-Bold.woff2, Lora-Regular.woff2, TNYAdobeCaslonPro-Regular.woff2, TNYIrvinPro-HeadingSimple.woff2.
- Warna token: teks utama #231f20 (84× di CSS), #ffffff, #0066ff, #F6F6F6, #e0c04e.
- Prompt box / elemen utama: tidak tercatat — tidak ada prompt box / form utama di homepage. Header: position sticky 5× dan fixed 8× di CSS.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Fade-in (lazy image) | 0,3s (fadeIn) | tidak tercatat | CSS |
  | Transisi tersering | 0,2s (21×) | ease-in-out (43×) | CSS |
  | Transform (carousel/dll.) | 0,6s / 0,8s | cubic-bezier(0.23, 1, 0.32, 1) | CSS |
  | Opacity | 0,1s / 0,2s / 0,3s / 0,45s / 0,5s / 1s | ease-in-out / linear / ease | CSS |
  | Spin | 1200ms | tidak tercatat | CSS |
  | Easing tersering | — | ease-in-out (43×), cubic-bezier(0, 0.59, 0.32, 1) (22×) | CSS |
- Layout & mobile: breakpoint min-width 768 / 1024 / 1280 / 1600px dan max-width 767 / 768 / 1023px; prefers-reduced-motion: 0 aturan; keyframes: fadeIn, spin.
- Yang BELUM TERAMATI: durasi scroll halaman (tidak ada nilai scroll di CSS); durasi carousel "For Your Consideration" (transisi transform 0,6s/0,8s ada di CSS tapi tidak dapat diatribusikan ke carousel); durasi animasi ilustrasi kartun (mungkin statis atau file animasi — tidak terverifikasi); durasi loader/spinner (keyframe spin 1200ms ada di CSS tapi tidak ada elemen loader yang terlihat); ukuran H1 HP/desktop (tidak ada H1 di homepage).

## GENERATION PROMPT

Bangun replika new-yorker dari spesifikasi di atas, memakai nilai terminal di atas untuk durasi/easing dan layout. Semua copy dari spesifikasi, bukan dari ringkasan prompt ini.
