# PROMPT FINAL — desktop-fm

Buat replika 1:1 situs desktop-fm (https://veloracollective.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Disc jatuh/berputar 3D (disc-tumble) | Load | CD/disc terus jatuh/berputar dalam 3D. Orientasinya berbeda di screenshot berurutan: disc oval miring, lalu oval lebih tegak, lalu irisan diagonal tipis nyaris edge-on, dan, segera setelah reload, close-up ekstrem memenuhi frame. Disc tidak pernah diam di satu pose tetap | tidak tercatat | Terverifikasi |
| 2 | Kilau iridescent disc | Load | Pita warna pink, hijau, biru, dan oranye seperti pelangi bergerak di permukaan disc saat sudutnya berubah | tidak tercatat | Terverifikasi |
| 3 | Garis diagonal hijau | Load | Dua garis paralel panjang plus beberapa dash/tanda hijau pendek berubah posisi/sudut sedikit antar capture, tampak bergerak bersama atau melintasi disc | tidak tercatat | BELUM terverifikasi |
| 4 | Close-up setelah reload (intro zoom-out) | Load | Setelah satu reload, disc tampak sangat besar/dekat lalu kembali ke framing normal; mungkin intro zoom-out atau bagian dari gerakan jatuh yang sama; penyebab pasti tidak terverifikasi | tidak tercatat | BELUM terverifikasi |
| 5 | Fade-in / fade-out (kartu) | Load | Fade masuk/keluar; kartu tampak statis di view yang tertangkap | 0,2s | BELUM terverifikasi |
| 6 | Shake | Load | Goyang horizontal (translateX ±10px); tidak teramati di browser | 0,5s, linear | BELUM terverifikasi |
| 7 | Spinner 12-bar (landing-card-spinner) | Load | Spinner 12 bar ada di HTML mentah (.landig-card-spinner, bar1–bar12, rotate 0–330°); tidak ada spinner yang terlihat di view browser mana pun | 1s, linear infinite | BELUM terverifikasi |
| 8 | Video | Load | Tidak ada video player, tombol play, kontrol video, atau elemen video di konten halaman | 0 <video> di HTML mentah | TIDAK ada |
| 9 | Cookie dialog / pop-up | Load | Tidak ada banner cookie, dialog consent, pop-up newsletter, atau overlay lain di homepage, sebelum/sesudah scroll, atau setelah reload | 0 elemen cookie/dialog di HTML mentah | TIDAK ada |
| 10 | Transisi umum (hover/fokus) | Hover | Token transisi ada di CSS; hover tidak diuji di browser | 0,05s / 0,1s / 0,2s, linear | BELUM terverifikasi |
| 11 | Scroll halaman | Scroll | Halaman tidak bergerak saat di-scroll; satu viewport tetap, tanpa scrollbar | tidak ada scroll — viewport tetap (terverifikasi observasi) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 2 gerakan. Belum teramati: 6 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://veloracollective.example — dicek terminal 28 Nov 2026, homepage 10.040 byte, CSS 2 file, total 3.547 karakter (+ inline <style> 5.695 karakter).
- Font: tidak tercatat — tidak ada font-family di file CSS yang terambil.
- Warna token: #bec2c4, #2d2d2d, #ddd, #b5adad, #6f6f6f.
- Prompt box / elemen utama: tidak tercatat — tidak ada prompt box / form utama di homepage (0 <form> di HTML mentah). Elemen utama: spinner 54×54px, border-radius 10px; kartu bawah-tengah (teks "veloracollective.example" + tombol "Join the waiting list" dirender JS saat runtime — tidak ada di HTML mentah).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Spinner fade (12 bar) | 1s | linear infinite | CSS inline |
  | Fade-in / fade-out | 0,2s | tidak tercatat | CSS inline |
  | Shake | 0,5s | linear | CSS inline |
  | Transisi umum | 0,05s / 0,1s / 0,2s | linear | CSS |
- Layout & mobile: breakpoint tidak tercatat; radius 10px, 20px, 50px, 13px, 50%; prefers-reduced-motion 0 aturan; position:sticky/fixed 0x di CSS.
- Yang BELUM TERAMATI: durasi putaran/jatuh disc 3D (tidak ada di CSS/HTML — dirender JS saat runtime; 0 <canvas> di HTML mentah); apakah garis hijau animasi terpisah atau menempel disc; penyebab close-up setelah reload; elemen pemakai keyframe shake dan fade-in/fade-out; font dan breakpoint (tidak ada di CSS yang terambil); spinner 12-bar ada di HTML mentah (.landig-card-spinner) tetapi tidak terlihat di view browser mana pun; 0 <h1> / 0 <video> / 0 <img> / 0 cookie / 0 dialog di HTML mentah; meta description "Virtual interhuman connection."

## GENERATION PROMPT

Bangun replika desktop-fm dari spesifikasi di atas, memakai nilai terminal di atas untuk durasi/easing dan layout. Semua copy dari spesifikasi, bukan dari ringkasan prompt ini.
