# PROMPT FINAL — Broadsheet Collective

Buat replika 1:1 situs Broadsheet Collective (https://broadsheetcollective.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Cookie dialog fixed di bawah viewport sepanjang kunjungan homepage | Load | Dialog cookie terlihat di bawah homepage pada first load, setiap scrolled view, di footer, dan setelah reload; tidak ditutup | banner cookie #cookieBanner position:fixed bottom:0 z-index:9999 (terverifikasi di CSS); tanpa aturan transition di CSS (ditampilkan JS dari display:none) | Terverifikasi |
| 2 | Cookie dialog muncul kembali setelah reload | Load | Setelah reload, dialog cookie terlihat lagi di area footer dengan wording dan tombol yang sama | banner cookie ditampilkan JS setelah reload (display:none → tampil); tanpa nilai durasi di CSS | Terverifikasi |
| 3 | Reload mengembalikan posisi scroll ke area footer | Load | Setelah reload, browser kembali ke area footer, bukan ke atas | posisi scroll setelah reload digerakkan browser (scroll restoration); tanpa nilai durasi di CSS | Terverifikasi |
| 4 | Header sticky | Scroll | Header sticky terlihat di atas halaman saat scroll (logo "Broadsheet Collective" + Features/Blog/Pricing/FAQ + "Log In" + "Get Started") | header .landing-nav position:fixed top:0 (terverifikasi di CSS — bukan sticky), backdrop blur 16px | Terverifikasi |
| 5 | Toggle Monthly / Annual ("Save 20%") | Klik | Toggle tidak diklik — perilaku dan harga saat toggle tidak terverifikasi | toggle Monthly/Annual tidak ada di HTML mentah (0 "Monthly"/"Annual"/"$12" di HTML mentah; pricing di-render JS); tanpa nilai durasi di CSS | BELUM terverifikasi |
| 6 | Video "Watch Broadsheet Collective in action" | Klik | Video tidak diputar — judul, durasi, dan transkrip tidak terverifikasi | 0 <video> di HTML mentah (video adalah iframe YouTube embed "Broadsheet Collective Full Walkthrough") | BELUM terverifikasi |
| 7 | FAQ expanders | Klik | Tidak ada jawaban FAQ yang dibuka — isi jawaban tidak terverifikasi | FAQ .faq-answer max-height 0 → 300px, transition max-height .3s ease, padding .3s ease; ikon plus rotate 45deg, transition transform .2s | BELUM terverifikasi |
| 8 | Tombol "Read the report" (Loneliness Report) | Klik | Tombol tidak diklik — tujuan tidak terverifikasi | tombol "Read the report" 0 di HTML mentah (section di-render JS); tanpa nilai durasi di CSS | BELUM terverifikasi |
| 9 | Tombol "Watch the Demo" | Klik | Tombol tidak diklik — perilaku dan tujuan tidak terverifikasi | tombol "Watch the Demo" 0 di HTML mentah (section di-render JS); tanpa nilai durasi di CSS | BELUM terverifikasi |
| 10 | Hero tidak berubah setelah reload | Load | Hero tidak diobservasi ulang setelah reload karena posisi scroll tetap di footer — apakah hero berubah tidak terverifikasi | hero tanpa animasi di CSS (0 @broadsheetcollective, 0 animation di seluruh CSS); tanpa nilai durasi | BELUM terverifikasi |
| 11 | Loader sebelum screenshot pertama | Load | View pertama sudah ter-render; apakah ada loader sebelum screenshot pertama tidak dapat diukur dan tidak dapat diverifikasi | 0 "loader" di HTML mentah dan CSS | BELUM terverifikasi |
| 12 | Pop-up / modal / interstitial | Load | Tidak ada pop-up, modal, atau interstitial lain yang terlihat di homepage | 0 elemen pop-up/modal/<dialog> di HTML mentah dan CSS | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 7 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://broadsheetcollective.example — dicek terminal 27 Nov 2026, homepage 107.691 byte, CSS 4 file, total 59.495 karakter (landing 27.373 + ecoi-report 25.889 + fonts 3.792 + product-updates 2.439) + 5 blok <style> inline 9.061 karakter; total gabungan 68.557 karakter.
- Font: Inter, Manrope, Playfair Display, Fira Code, Material Symbols Outlined (woff2).
- Warna token: biru #2563eb, #1d4ed8, #3b82f6; slate #0f172a, #1e293b, #64748b.
- Prompt box / elemen utama: nav .landing-nav position:fixed top:0 z-index:1000, backdrop blur 16px; H1 .hero-inner h1 3.25rem (52px) / 2.75rem (44px) ≤1024px.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Cookie banner | #cookieBanner position:fixed bottom:0 z-index:9999 (terverifikasi di CSS); tanpa aturan transition di CSS (ditampilkan JS dari display:none) | — | HTML mentah + CSS |
  | Cookie banner setelah reload | banner cookie ditampilkan JS setelah reload (display:none → tampil); tanpa nilai durasi di CSS | — | HTML mentah + CSS |
  | Reload (scroll restoration) | posisi scroll setelah reload digerakkan browser (scroll restoration); tanpa nilai durasi di CSS | — | — |
  | Header | .landing-nav position:fixed top:0 (terverifikasi di CSS — bukan sticky), backdrop blur 16px | — | CSS situs |
  | Toggle Monthly/Annual | toggle tidak ada di HTML mentah (0 "Monthly"/"Annual"/"$12" di HTML mentah; pricing di-render JS); tanpa nilai durasi di CSS | — | HTML mentah + CSS |
  | Video "Watch Broadsheet Collective in action" | 0 <video> di HTML mentah (video adalah iframe YouTube embed "Broadsheet Collective Full Walkthrough") | — | HTML mentah |
  | FAQ | .faq-answer max-height 0 → 300px, transition max-height .3s ease, padding .3s ease; ikon plus rotate 45deg, transition transform .2s | ease | CSS situs |
  | Tombol "Read the report" | tombol 0 di HTML mentah (section di-render JS); tanpa nilai durasi di CSS | — | HTML mentah + CSS |
  | Tombol "Watch the Demo" | tombol 0 di HTML mentah (section di-render JS); tanpa nilai durasi di CSS | — | HTML mentah + CSS |
  | Hero | 0 @broadsheetcollective, 0 animation di seluruh CSS; tanpa nilai durasi | — | CSS situs |
  | Loader | 0 "loader" di HTML mentah dan CSS | — | HTML mentah + CSS |
  | Pop-up / modal | 0 elemen pop-up/modal/<dialog> di HTML mentah dan CSS | — | HTML mentah + CSS |
  | Lainnya | carousel .ao-slide opacity .5s ease, visibility .5s, auto-advance setInterval 5000ms (JS); tombol .btn-primary-landing background .2s, transform .15s; transisi umum .15s/.2s/.3s | — | CSS situs + HTML |
- Layout & mobile: breakpoint max-width 1100/1024/900/768/680/640/600/480px; radius 12px/20px/999px; prefers-reduced-motion 1 aturan.
- Yang BELUM TERAMATI: durasi tampil/hilang cookie banner (JS, tanpa transition); durasi toggle pricing dan tombol report/demo (elemen tidak ada di HTML mentah, di-render JS).
- TEMUAN PENTING: HTML mentah adalah varian berbeda dari observasi browser — H1 mentah "Remember everyone. Walk into every conversation prepared." (bukan "Stay close to the people who matter most."); heading section tentang "stakeholder management" (bukan personal CRM); harga "$12"/"$24" dan toggle Monthly/Annual tidak ada di HTML mentah. Dicatat untuk Moy; replika tidak diubah sepihak.
