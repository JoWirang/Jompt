# PROMPT FINAL — wild-craft

Buat replika 1:1 situs wild-craft (https://cairnprovisions94.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Sticky header | Scroll | Header (logo + nav) tetap terlihat di atas saat konten di-scroll ke bawah, sampai footer dan setelah reload | header class "show"; position:fixed ada di CSS (11x) (terverifikasi di CSS) | Terverifikasi |
| 2 | Announcement bar menjauh saat scroll | Scroll | Bar kuning "Save 15% on Gift Certificates with code GIFT" hanya terlihat di paling atas dan hilang dari view setelah scroll ke bawah | .marquee-notification-wrapper position:absolute top:116px (167px di breakpoint lain); marquee 15s/20s/40s/60s linear infinite forwards ada di CSS — gerakan kontinu tidak terkonfirmasi dari observasi | Terverifikasi |
| 3 | Gambar muncul saat scroll | Scroll | Foto kelas, gift-guide, dan produk pertama muncul sebagai kotak placeholder abu polos lalu terlihat di view berikutnya (lazy load) | fadeIn 1s forwards (terverifikasi di CSS) | Terverifikasi |
| 4 | Loader /about (spinner kuning bertitik) | Load | Spinner melingkar kuning bertitik di tengah halaman pada view pertama /about, lalu hilang saat diobservasi ulang dan satu foto tim muncul | keyframe lds-roller 1s cubic-bezier(0.5, 0, 0.5, 1) infinite ada di CSS (terverifikasi di CSS) | Terverifikasi |
| 5 | Reload homepage | Load | Homepage sempat tidak menampilkan konten sesaat setelah reload, lalu muncul kembali di posisi scroll sebelumnya (dekat footer) | fadeIn 1s forwards (terverifikasi di CSS) | Terverifikasi |
| 6 | Video | Load | Tidak ada video player yang terlihat di homepage maupun di atas sub-page manapun; tidak ada autoplay, muted, loop, atau kontrol play | 0 <video> di HTML mentah; 0 YouTube/Vimeo/player di HTML mentah | TIDAK ada |
| 7 | Cookie dialog / pop-up | Load | Tidak ada cookie banner atau pop-up di mana pun; tidak ada teks atau tombol dialog yang teramati | 0 "cookie" di HTML mentah | TIDAK ada |
| 8 | Logo scroll marquee | Scroll | Tidak teramati di browser — gerakan ini hanya ada sebagai keyframe di CSS situs asli | logoscroll 30s linear infinite (terverifikasi di CSS) | BELUM terverifikasi |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 1 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://cairnprovisions94.example — dicek terminal 28 Nov 2026, homepage 98.239 byte, CSS 1 file, 137.883 byte (136.939 karakter).
- Font: Baskerville (Bold/Italic/Regular), Century-Gothic, Gouache Regular, Kleukens-EgyptienneRegular (+Italic), Marr Sans Web; Font Awesome 6.
- Warna token: #0d0d07 (71x), #979797, #fff, #ede941 (kuning, 36x), #8c1c00, #f2faf8, #000, #f2f2e4, #ccc, #6e6d4b, #ff4b45, #00449e.
- Prompt box / elemen utama: tidak tercatat — tidak ada prompt box / form utama di homepage. Elemen utama: header class "show"; announcement .marquee-notification-wrapper position:absolute top:116px (167px di breakpoint lain); hero foto full-width tanpa H1 (0 <h1> di HTML mentah).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Sticky header | tidak tercatat | tidak tercatat | CSS (header class "show"; position:fixed 11x) |
  | Announcement bar menjauh | marquee 15s/20s/40s/60s linear infinite forwards | linear | CSS (gerakan kontinu tidak terkonfirmasi observasi) |
  | Gambar muncul saat scroll | fadeIn 1s forwards | tidak tercatat | CSS |
  | Loader /about (spinner kuning bertitik) | lds-roller 1s cubic-bezier(0.5, 0, 0.5, 1) infinite | cubic-bezier(0.5, 0, 0.5, 1) | CSS |
  | Reload homepage | fadeIn 1s forwards | tidak tercatat | CSS |
  | Video | 0 <video> di HTML mentah; 0 YouTube/Vimeo/player di HTML mentah | tidak tercatat | HTML mentah |
  | Cookie dialog | 0 "cookie" di HTML mentah | tidak tercatat | HTML mentah |
  | Logo scroll marquee | logoscroll 30s linear infinite | linear | CSS (tidak teramati di browser) |
- Nilai animasi lain di CSS (tidak terpasang ke gerakan §8A): bounce 2s infinite ease-in-out; bounceFromLeft/Right .4s ease-out; bounceIn .75s ease .5s forwards; fadeOut 1s forwards; mmfadeIn/Out .3s cubic-bezier(0, 0, 0.2, 1); mmslideIn/Out .3s cubic-bezier(0, 0, 0.2, 1); spin 2s linear infinite. Easing tersering ease-out (70x), ease (18x), cubic-bezier(0, 0, 0.2, 1) (4x).
- Layout & mobile: breakpoint min-width 850px (89x), 1000px, 540px, 420px, max-width 1024px; font-size tersering 1.3rem, 1.2rem, 1rem, 1.5rem, 2rem; radius 3px (15x), 500px (6x); position:fixed 11x, position:sticky 0x; prefers-reduced-motion tidak ada di CSS.
- Yang BELUM TERAMATI: pasangan marquee 15s/20s/40s/60s ke announcement bar (nilai mana yang dipakai bar itu tidak terkonfirmasi); apakah logoscroll 30s dipakai di halaman (tidak teramati di browser); apakah keyframe lds-roller benar-benar menggerakkan spinner /about; durasi/easing sticky header; ukuran H1 HP/desktop (tidak ada H1).

## GENERATION PROMPT

Bangun replika wild-craft dari spesifikasi di atas, memakai nilai terminal di atas untuk durasi/easing dan layout. Semua copy dari spesifikasi, bukan dari ringkasan prompt ini.
