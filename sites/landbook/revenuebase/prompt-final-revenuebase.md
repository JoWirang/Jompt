# PROMPT FINAL — Traceline East

Buat replika 1:1 situs Traceline East (https://tracelineeast.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header tetap di atas saat scroll | Scroll | Header tetap terlihat di atas di setiap screenshot scroll | header .nav_component position:sticky top 0 di CSS; tanpa transisi | Terverifikasi |
| 2 | Cookie banner tetap di bawah viewport | Load / Scroll | Cookie banner hadir di bawah homepage dan tetap di bawah saat scroll | tidak ada elemen cookie banner di HTML mentah (0 'Cookie'; banner diinjeksikan JS) | Terverifikasi |
| 3 | Logo hero/logo strip pending lalu termuat | Load | Lima gambar logo di area hero/logo dilaporkan pending saat load pertama; satu gambar use-case (587 × 331 piksel) dilaporkan pending di tampilan scroll berikutnya | tidak ada transisi fade gambar di CSS | Terverifikasi |
| 4 | Logo strip bergerak sebagai marquee | Load | Logo yang duplikat di logo strip konsisten dengan layout marquee bergulir, tapi gerakannya sendiri tidak terlihat — tidak terkonfirmasi sebagai animasi | logo strip: animation none di desktop; marquee hero-marquee 12 detik linear infinite HANYA saat container ≤35em (mobile) | BELUM terverifikasi |
| 5 | Hero ilustrasi statis atau video | Load | Tidak ada video player atau kontrol play yang terlihat, tapi apakah ilustrasi hero gambar statis atau still dari video tidak dapat dipastikan dari screenshot diam | hero ADALAH <video> autoplay+muted+loop+playsinline (revenuebase-hero-v3-clean_mp4.mp4) di HTML mentah | BELUM terverifikasi |
| 6 | Jawaban FAQ homepage 02–10 | Klik | Hanya pertanyaan 01 yang expanded saat load; jawaban lain ada di page text tapi tidak expanded di screenshot — jawaban lengkapnya tidak terverifikasi secara visual | tidak ada aturan transisi/max-height accordion FAQ di CSS (digerakkan JS) | BELUM terverifikasi |
| 7 | Menu dropdown header "Platform" dan "Company" | Klik | Dropdown TIDAK dibuka — isinya tidak terverifikasi | dropdown .w-dropdown-list tanpa transisi di CSS (Webflow default) | BELUM terverifikasi |
| 8 | Kalkulator kredit di /pricing ("Buy credits", "Custom amount (credits)") | Klik | Kalkulator TIDAK diklik — perilakunya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Tab "Verify emails", "Power your product", "Clean your CRM COMING SOON" | Klik | Tab-tab itu TIDAK diklik — panel copy, gambar, dan statistiknya tidak terverifikasi | tab: garis progres width var(--progress) (JS); tidak ada transisi tab di CSS | BELUM terverifikasi |
| 10 | Loader / spinner | Load | Tidak ada loader, spinner, atau skeleton state yang terlihat | 0 elemen loader di HTML mentah ('loader' hanya HubSpot script-loader) | TIDAK ada |
| 11 | Video autoplay | Load | Tidak ada video autoplay yang terlihat berubah antar screenshot | 1 <video> autoplay+muted+loop+playsinline terverifikasi di HTML mentah | TIDAK ada |
| 12 | Pop-up selain cookie banner | Load / Scroll | Tidak ada pop-up lain yang terlihat | tidak ada elemen modal/pop-up di HTML mentah (0 'modal'/'dialog'/'popup') | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 6 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://tracelineeast.example (redirect dari tracelineeast.example) — dicek terminal 27 Nov 2026, homepage 243.520 byte, CSS 2 file, total 574.814 karakter (Webflow shared + Phosphor icons).
- Font: Dmsans (sans utama) / "Fraunces 72 Pt" (aksen serif) / Jetbrainsmono (mono) / Phosphor (ikon).
- Warna token: #c9413a (merah, 66×), #1a9e6f (hijau, 56×), #f2dcdd, #d9eae4, #0f537e, #0e1a2e.
- Prompt box / elemen utama: tidak ada prompt box; hero H1 "Grow your revenue on unlimited B2B data you can trust." — teks H1 ada di HTML mentah tapi BUKAN elemen <h1> (0 <h1>; div variant h1, ukuran font memakai var --_typography---font-size-sans--h1 yang nilainya tidak ditemukan di CSS yang didownload).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Transisi umum | 0,2 detik (19×) / 0,3 detik (6×) / 0,35 detik / 0,1 detik | ease (dominan) | CSS |
  | Spinner | 0,8 detik | linear infinite | CSS (Webflow) |
  | Logo strip (hero-marquee) | 12 detik | linear infinite | inline <style> di HTML — HANYA saat container ≤35em (mobile); animation:none di desktop |
  | Header (.nav_component) | position:sticky top 0 | tanpa transisi | CSS |
  | Dropdown (.w-dropdown-list) | — | tanpa transisi (Webflow default) | CSS |
- Layout & mobile: breakpoint max-width 479 / 767 / 991 px; header sticky top 0; H1 ukuran font tidak tercatat di CSS yang didownload.
- Yang BELUM TERAMATI: ukuran font H1 (var tidak terurai); jawaban FAQ 02–10 (accordion digerakkan JS, tidak ada aturan transisi/max-height di CSS); kalkulator kredit /pricing (halaman /pricing tidak diinspeksi); isi dropdown Platform/Company (tidak diklik); tab "Verify emails" / "Power your product" (panel digerakkan JS).
