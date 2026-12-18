# PROMPT FINAL — SignalOps Digital

Buat replika 1:1 situs SignalOps Digital (https://signalopsdigital.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header tidak sticky | Scroll | Header putih hilang saat scroll — tidak tetap di atas viewport | header tanpa transisi di CSS | Terverifikasi |
| 2 | Banner hero berganti antar load | Load | Load pertama: area putih kosong + path file sebagai teks; setelah reload: foto 2 unit proyektor laser + panggung biru | 13 gambar banner (b1–b13), hanya b1 tampil, sisanya display:none; rotasi digerakkan JS (jquery.cycle), interval tidak ada di HTML/CSS mentah | Terverifikasi |
| 3 | Dialog cookie berbahasa Slovakia muncul | Load | Kartu putih kanan-bawah "Vážime si Vaše súkromie" muncul di load pertama + /about, tidak ada setelah reload + tab lain | dialog cookie diinjeksikan JS (CookieYes); tidak ada elemen cookie di HTML mentah | Terverifikasi |
| 4 | Rotasi banner tanpa reload | Load | Banner kemungkinan berotasi, tetapi rotasi tanpa reload TIDAK teramati | 13 gambar banner (b1–b13), hanya b1 tampil, sisanya display:none; rotasi digerakkan JS (jquery.cycle), interval tidak ada di HTML/CSS mentah | BELUM terverifikasi |
| 5 | Animasi scroll / fade-in | Scroll | Animasi saat scroll tidak teramati secara terpisah | tidak ada animasi scroll di CSS; kartu tile hanya transisi hover all 300ms linear | BELUM terverifikasi |
| 6 | Loader / splash screen | Load | Tidak ada loader, spinner, atau layar loading yang terlihat | tidak ada elemen loader di HTML mentah | TIDAK ada |
| 7 | Pop-up / modal lain | Load / Scroll | Tidak ada pop-up/modal selain dialog cookie | tidak ada elemen dialog/modal di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 2 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Sumber: https://signalopsdigital.example (redirect ke https://signalopsdigital.example) — diunduh 27 Nov 2026 via curl (homepage 58.497 byte; 5 file CSS, total 192.479 karakter: theme style.css 13.657, bootstrap.min.css 155.758, baguetteBox.min.css 3.566, dynamic-mobmenu.css 10.898, mobmenu.css 8.600). Tidak ada blokir. Situs WordPress. Catatan: link stylesheet memakai tanda kutip tunggal + query ?ver= — regex .css kutip ganda saja akan melewatkannya.

Font: Raleway (Google Fonts). Tidak ada H1 di HTML mentah (sesuai observasi browser).

Warna token: merah merek #E12621 (11x di theme style.css); sisanya palet Bootstrap (#fff, #6c757d, #007bff, #212529, #dc3545, #28a745).

Elemen utama: banner hero terdiri dari 13 gambar .bannerImg (b1–b13); hanya b1 tampil, sisanya display:none; rotasi digerakkan JS (jquery.cycle, script cycle.all.min.js) — interval rotasi tidak ada di HTML/CSS mentah. Kartu tile area operasional: transisi all 300ms linear (hover). #bigimg: transisi all 500ms linear di CSS, tetapi elemen #bigimg TIDAK ada di HTML mentah — tidak dipetakan ke §8A. Menu mobile: overlay transform .5s, panel opacity 0.5s + visibility 0s 0.5s, sub-menu height 1s linear 0s. Link: transisi color 0.2s.

Durasi & easing:

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Kartu tile (hover) | 300ms | linear | theme style.css |
| Menu mobile overlay | .5s | — | mobmenu.css |
| Menu mobile panel | opacity 0.5s, visibility 0s 0.5s | — | mobmenu.css |
| Sub-menu mobile | height 1s linear 0s | linear | mobmenu.css |
| Link | color 0.2s | — | theme style.css |
| Banner hero (rotasi) | digerakkan JS, interval tidak ada di HTML/CSS | — | homepage.html, cycle.all.min.js |
| Keyframe bounce (baguetteBox, library) | 2s infinite ease-in-out | ease-in-out | baguetteBox.min.css |

Layout & mobile: container max-width 1317px; breakpoint 768px / 992px / 1200px; menu mobile (mobmenu) aktif di layar kecil.

Yang BELUM TERAMATI: interval rotasi banner tidak ada di HTML/CSS mentah (config di file JS eksternal yang tidak diunduh); tidak ada elemen loader di HTML mentah; dialog cookie diinjeksikan JS (CookieYes, cdn-cookieyes.com) — tidak ada elemen cookie di HTML mentah; tidak ada elemen dialog/modal di HTML mentah; 0 <video> di HTML mentah.
