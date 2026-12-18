# PROMPT FINAL — rauno-freiberg

Buat replika 1:1 situs rauno-freiberg (https://aurelialabeast.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Hero intro reveal | Load | Baris headline hero terpotong / hanya sebagian ada di capture pertama, lalu tampil penuh di capture berikutnya (load pertama dan setelah reload) | clipReveal span inline transform translateY(100px); fade .25s ease .2s forwards; index_fadeFrames .35s ease-in-out .8s forwards (terverifikasi di CSS/HTML mentah) | Terverifikasi |
| 2 | Scroll vertikal menggerakkan kartu horizontal | Scroll | Deretan kartu bergeser ke kiri saat halaman di-scroll ke bawah; panel masuk dari kanan dan keluar ke kiri, huruf raksasa dan lingkaran terpotong di tepi kartu dan viewport saat bergerak | digeser scroll (terverifikasi observasi); tanpa nilai durasi di CSS (gerakan digerakkan JS) | Terverifikasi |
| 3 | Indikator tick tengah atas | Scroll | Kotak kecil bergaris bergerak ke kanan sepanjang baris tick vertikal abu tipis saat scroll ke bawah | keyframe animate 5s linear infinite (offset-distance 100%) ada di CSS; pasangan ke indikator tick tidak terkonfirmasi; gerakan indikator digerakkan scroll | Terverifikasi |
| 4 | Lingkaran hero & panel "Devouring Details" | Scroll | Lingkaran kuning hero dan lingkaran oranye panel "Devouring Details" bergerak ke kiri bersama kartunya dan makin terpotong / terungkap di tepi panel saat scroll | bergerak bersama kartu saat scroll (terverifikasi observasi); tanpa nilai durasi di CSS | Terverifikasi |
| 5 | Loader / spinner | Load | Tidak ada spinner, teks loading, atau progress bar yang terlihat di load pertama maupun setelah reload | 0 elemen loader/spinner di HTML mentah (satu-satunya kemunculan kata "loader" adalah "scriptLoader" di data Next.js) | TIDAK ada |
| 6 | Video | Load | Tidak ada video player, autoplay, mute, atau kontrol loop yang terlihat di mana pun | 0 <video> di HTML mentah | TIDAK ada |
| 7 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog atau pop-up di homepage maupun sub-page; tidak ada teks atau tombol dialog yang bisa dikutip | tidak ada cookie dialog yang teramati di browser | TIDAK ada |
| 8 | Header / nav | Load | Tidak ada header, logo, menu, atau nav di situs ini — hanya tick strip tengah atas yang bukan nav | tidak ada header/nav di situs (terverifikasi observasi) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 0 gerakan. Tidak ada: 4 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://aurelialabeast.example — dicek terminal 28 Nov 2026, homepage 35.620 byte, CSS 2 file, total 12.227 karakter (+ 1 blok <style> inline Stitches di homepage).
- Font: Georgia, serif; JetBrains Mono; font body (variabel --fonts-body). File woff2: dd.woff2.
- Warna token: hitam #000; kuning #FFFF02 / #FFEF00; oranye #FF6100 / #FF4D00; putih #fff; biru #3291ff / #1e90ff; abu #666.
- Prompt box / elemen utama: tidak tercatat — tidak ada prompt box / form utama di homepage. Elemen utama: H1 class "c-lesPJm" dengan span clipReveal inline style transform translateY(100px) (varian offset margin-left 64px); tick strip tengah atas (tracker, 13 kemunculan di CSS); variabel --transition-duration:200ms, --line-fade-duration:150ms, --line-fade-delay:calc(150ms * 2).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Hero intro reveal | fade .25s ease .2s forwards; index_fadeFrames .35s ease-in-out .8s forwards | ease / ease-in-out | CSS/HTML (clipReveal translateY(100px)) |
  | Scroll → kartu horizontal | tidak tercatat di CSS | tidak tercatat | CSS (gerakan digerakkan JS) |
  | Indikator tick | animate 5s linear infinite (pasangan tidak terkonfirmasi) | linear | CSS (@aurelialabeast animate offset-distance 100%) |
  | Lingkaran hero & panel DD | tidak tercatat di CSS | tidak tercatat | CSS (bergerak bersama kartu saat scroll, observasi) |
  | Loader | tidak tercatat di CSS | tidak tercatat | HTML (0 elemen loader/spinner) |
  | Video | 0 <video> di HTML mentah | tidak tercatat | HTML mentah |
  | Cookie dialog | tidak tercatat di CSS | tidak tercatat | HTML (tidak ada cookie dialog yang teramati) |
  | Header / nav | tidak tercatat di CSS | tidak tercatat | HTML (tidak ada header/nav di situs) |
- Nilai animasi lain di CSS (tidak terpasang ke gerakan §8A): fade .5s ease forwards; transition memakai var(--transition-duration) 200ms dan var(--line-fade-duration) 150ms; easing ease (5x), ease-in-out (5x).
- Layout & mobile: breakpoint max-width 400px / 960px; pointer:coarse; font-size di CSS 85px, 75px, 24px, 14px; radius 9999px, 16px, 12px; position:fixed 3x, position:sticky 0x; prefers-reduced-motion tidak ada di CSS.
- Yang BELUM TERAMATI: nilai --transition-duration (200ms) terpasang ke gerakan apa (variabel dipakai di transition, pasangannya tidak terkonfirmasi); apakah keyframe animate 5s menggerakkan indikator tick; durasi/easing gerakan kartu horizontal (digerakkan JS, nilainya tidak ada di CSS/HTML yang terambil); ukuran H1 HP/desktop; apakah lingkaran beranimasi sendiri.

## GENERATION PROMPT

Bangun replika rauno-freiberg dari spesifikasi di atas, memakai nilai terminal di atas untuk durasi/easing dan layout. Semua copy dari spesifikasi, bukan dari ringkasan prompt ini.
