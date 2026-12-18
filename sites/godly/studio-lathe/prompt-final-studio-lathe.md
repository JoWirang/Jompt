# PROMPT FINAL — Papertrail Plus

Buat replika 1:1 situs Papertrail Plus (https://papertrailplus.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Homepage tampil kuning terang saat first load, lalu memudar ke krem/kuning pucat | Load | Saat first load, halaman tampil kuning terang penuh viewport; setelah beberapa detik memudar menjadi krem/kuning pucat | splash all 1.25s cubic-bezier(.77,0,.18,1) (.splash, background #ff0; .hidden opacity 0) | Terverifikasi |
| 2 | Daftar proyek berubah warna saat scroll | Scroll | Saat scroll ke bawah, daftar proyek berubah menjadi abu-abu sangat pucat, kecuali baris yang paling dekat dengan kursor yang tampil hitam pekat dengan tag berbentuk pil berkotak | baris all .5s cubic-bezier(.23,1,.32,1); hover non-hover opacity .05, hovered 1; list opacity .85s | Terverifikasi |
| 3 | Daftar proyek di homepage | Load | Daftar 25 baris proyek dengan kolaborator dan tag terlihat di homepage | baris all .5s cubic-bezier(.23,1,.32,1) (.project-list) | Terverifikasi |
| 4 | Header "Papertrail Plus" / "Design & Development" / "Information" | Load | Header dengan "Papertrail Plus" / "Design & Development" / "Information" terlihat di atas homepage | nav-wrapper position:absolute (bukan sticky/fixed) | Terverifikasi |
| 5 | Footer kontak homepage | Load | Footer dengan "hello@papertrailplus.example" / "+61.(2)432.338.417" / "Twitter, Are.na, Instagram" terlihat di homepage | Tidak ditiming | Terverifikasi |
| 6 | Tautan header / footer (Information, Twitter, Are.na, Instagram) | Klik | Tautan header dan footer tidak diklik — tujuan dan perilakunya tidak terverifikasi | tautan nav/footer all .35s cubic-bezier(.77,0,.18,1); hover opacity .35 | BELUM terverifikasi |
| 7 | Baris proyek (kolaborator/tag) dapat diklik | Klik | Baris-baris proyek tidak diklik — tujuan dan perilakunya tidak terverifikasi | overlay transform .85s cubic-bezier(.77,0,.18,1) (.project-overlay, translate3d(0,100vh,0)) | BELUM terverifikasi |
| 8 | Tombol / tautan di halaman 404 | Klik | Tautan di halaman 404 tidak diklik — tujuan dan perilakunya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | "◾" marker di setiap baris proyek | Load | Setiap baris proyek menampilkan marker "◾" di ujung baris | baris all .5s cubic-bezier(.23,1,.32,1) (marker di dalam baris) | Terverifikasi |
| 10 | Loader / spinner | Load | Tidak ada loader yang terlihat (keadaan kuning terang di awal TIDAK terverifikasi sebagai loader — tidak ada kata atau spinner yang terlihat) | 0 'loader' di HTML mentah (splash #ff0 bukan loader — tanpa teks/spinner) | TIDAK ada |
| 11 | Cookie dialog | Load | Tidak ada cookie dialog yang muncul di kunjungan ini | 0 'cookie' di HTML mentah | TIDAK ada |
| 12 | Animasi / gerakan lain | Load | Tidak ada gerakan lain yang terlihat selain perubahan warna kuning dan perubahan warna daftar saat scroll | tidak ada animasi lain di CSS homepage (fade .5s; rotate 2.5s tidak dipakai di homepage) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 3 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://papertrailplus.example — dicek terminal 27 Nov 2026, homepage 84.036 byte, CSS 0 file eksternal (1 blok `<style>` inline di HTML), total 40.120 karakter.
- Font: system stack (-apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans), Maison (mono), Consolas/Monaco.
- Warna token: kuning #ff0 (splash), #fff, #000, #f7f5f3, #212121.
- Prompt box / elemen utama: tidak ada prompt box. `.splash` position:fixed inset:0, background-color:#ff0, z-index:2000, transition all 1.25s cubic-bezier(.77,0,.18,1); `.splash.hidden` opacity:0 + visibility:hidden — inilah keadaan kuning terang penuh viewport saat first load. Nav `.nav-wrapper` position:absolute (header ikut scroll menjauh, konsisten dengan observasi). `.project-overlay` position:fixed, transition transform .85s cubic-bezier(.77,0,.18,1), translate3d(0,100vh,0).
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Splash kuning → krem | 1,25 detik | cubic-bezier(.77,0,.18,1) | .splash transition all 1.25s |
| Gambar fade-in | 2 detik (delay 0,5 detik) | cubic-bezier(.77,0,.18,1) | img transition opacity 2s .5s |
| Daftar proyek (list) | 0,85 detik | cubic-bezier(.23,1,.32,1) | .project-list transition opacity .85s |
| Baris proyek | 0,5 detik | cubic-bezier(.23,1,.32,1) | .project-list>* transition all .5s |
| Baris hover | 0,5 detik (non-hover opacity .05) | cubic-bezier(.23,1,.32,1) | .project-list:hover>* opacity .05; :hover opacity 1 |
| Tautan nav/footer | 0,35 detik; hover opacity .35 | cubic-bezier(.77,0,.18,1) | .nav-wrapper a / .footer-wrapper a transition all .35s |
| Overlay proyek | 0,85 detik | cubic-bezier(.77,0,.18,1) | .project-overlay transition transform .85s |
| Fade in/out umum | 0,5 detik | ease | .fade-in / .fade-out .5s ease forwards |
| Pulse | 0,5 detik ease infinite | ease | pulse .5s ease infinite |
| Rotate (terdefinisi) | 2,5 detik linear infinite | linear | rotate 2.5s — TIDAK dipakai elemen mana pun di homepage |
- Layout & mobile: breakpoint 768 / 992 / 1281px; container max-width 1920px; font-size body 1.4rem.
- Yang BELUM TERAMATI: 0 `<video>`, 0 `<h1>`, 0 'cookie', 0 'loader' di HTML mentah; keyframe `rainbow` dan `slideIn`/`slideOut` terdefinisi tapi tidak dipakai di CSS homepage; `.rotate` (2.5s) tidak dipakai elemen mana pun di homepage; durasi perubahan warna daftar saat scroll adalah transisi baris .5s (bukan durasi scroll); splash #ff0 BUKAN loader (tanpa teks/spinner — sesuai catatan observasi).
