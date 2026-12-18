# PROMPT FINAL — Alder Systems House

Buat replika 1:1 situs Alder Systems House (https://aldersystemshouse.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Loader biru solid lalu hero muncul | Load | Screenshot pertama layar biru solid dengan hanya markah putih kecil di tengah dan header; di screenshot berikutnya foto hero dan H1 muncul. Loader yang sama muncul lagi saat reload dan saat membuka /about, /contact, /careers (oranye di /careers) | hero fadeIn 0,4 detik cubic-bezier(.33,1,.68,1) (--ease-out-cubic); layar biru = background #007ae5; 0 elemen loader di HTML mentah | Terverifikasi |
| 2 | H1 fade out saat scroll | Scroll | Saat scroll, H1 memudar dan foto hero berubah bertahap (penumpang, close-up sayap/baling-baling, pesawat terbang, pesawat di helipad), dan header tidak terlihat di screenshot setelah scroll ke bawah | tidak ada animation-timeline/view-timeline di CSS; fade-out H1 digerakkan JS (scroll) | Terverifikasi |
| 3 | Foto hero berubah frame demi frame (Dream of Flight) | Scroll | Sekuens scroll 22 gambar "Dream of Flight": foto hero berubah frame demi frame selagi scroll sebelum section "Nowhere to go but Up" muncul | tidak ada animation-timeline di CSS; pergantian frame Dream of Flight digerakkan JS (scroll) | Terverifikasi |
| 4 | Kategori Partners berubah saat scroll | Scroll | Section Partners berubah kategori aktif dan copy-nya selagi scroll (Car Service/Uber, lalu Technology/Garmin dan CAE, lalu Government) | pergantian kategori Partners digerakkan JS (scroll); tidak ada durasi di CSS | Terverifikasi |
| 5 | Pernyataan Future Vision berubah saat scroll | Scroll | Section Future Vision berubah pernyataannya selagi scroll (Vision 1, lalu Vision 2, lalu Vision 3) | pergantian pernyataan Future Vision digerakkan JS (scroll); tidak ada durasi di CSS | Terverifikasi |
| 6 | Fade-in / load halaman News | Load | Di /news, screenshot pertama halaman krem pucat dengan H1 belum terlihat dan placeholder abu-abu di gambar artikel pertama; di screenshot berikutnya "Newsroom" terlihat dan foto artikel pertama muncul | newsListFadeIn 0,3 detik cubic-bezier(.33,1,.68,1) (--ease-out-cubic); searchResultsFadeIn 0,3 detik | Terverifikasi |
| 7 | Video di halaman Company (4 video) | Klik | Empat video di halaman Company terdaftar sebagai "Unable to play media." — apakah video itu bisa diputar saat interaksi tidak diuji | 0 <video> di HTML mentah homepage; 4 video observasi ada di /company (di luar cakupan inspeksi homepage) | BELUM terverifikasi |
| 8 | Video "People of Alder Systems House" di halaman Careers | Klik | Video "People of Alder Systems House" / "1:15" terdaftar sebagai "Unable to play media." — apakah bisa diputar tidak diuji | 0 <video> di HTML mentah homepage; video 'People of Alder Systems House' ada di /careers (di luar cakupan inspeksi homepage) | BELUM terverifikasi |
| 9 | Menu hamburger "Toggle menu" | Klik | Menu hamburger tidak diklik — tujuan dan perilakunya tidak terverifikasi | line-in-out 0,6 detik cubic-bezier(.77,0,.175,1) (--ease-power4-inOut); translate-out-in-x-1 0,3 detik cubic-bezier(.2,.21,0,1) (--ease-snappy) | BELUM terverifikasi |
| 10 | Kartu promo "Electric Skies" | Klik | Kartu "Electric Skies: Alder Systems House's U.S. Tour 2026" tidak diklik — tujuannya tidak terverifikasi | keyframe fadeIn untuk ElectricSkiesPopover ada di CSS tapi tidak dipakai aturan animation mana pun di CSS yang diunduh; kartu muncul/hilang digerakkan JS | BELUM terverifikasi |
| 11 | Teks loader | Load | Tidak ada teks loader yang terlihat di layar loader biru solid | 0 teks loader di HTML mentah (kata 'loader' hanya 'scriptLoader' di JSON) | TIDAK ada |
| 12 | Pop-up lain selain cookie dialog dan "Electric Skies" | Load | Tidak ada dialog atau pop-up lain yang terlihat | tidak ada elemen pop-up lain di HTML mentah homepage; keyframe animateInPopover hanya definisi di CSS (tidak dipakai aturan animation) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 4 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://aldersystemshouse.example — dicek terminal 27 Nov 2026, homepage 171.056 byte, CSS 5 file Next.js, total 371.332 karakter.
- Font: Alder Systems House Sans Display (jobyDisplay), jobyText (file woff2 5174080c.woff2, cdf48502.woff2).
- Warna token: #f5f4df (krem), #007ae5 (biru terang — background layar loader), #0e1620, #ffcc54, #1c3f99.
- Prompt box / elemen utama: H1 "Skip traffic. Time to fly." class titlePage, font-size 8rem desktop / 4,8rem mobile (≤768px), letter-spacing -.24rem/-.144rem; cookie dialog ada di data JSON halaman ("We use cookies..."), elemennya di-render JS (0 'CookieConsent' di HTML mentah); 0 <video> di HTML mentah homepage.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Hero fadeIn | 0,4 detik | cubic-bezier(.33,1,.68,1) | animation fadeIn .4s var(--ease-out-cubic) |
| News list fadeIn | 0,3 detik | cubic-bezier(.33,1,.68,1) | newsListFadeIn .3s var(--ease-out-cubic) |
| Search results fadeIn | 0,3 detik | cubic-bezier(.33,1,.68,1) | searchResultsFadeIn .3s |
| Menu line-in-out | 0,6 detik | cubic-bezier(.77,0,.175,1) | line-in-out .6s var(--ease-power4-inOut) |
| Translate-out-in-x-1 | 0,3 detik | cubic-bezier(.2,.21,0,1) | translate-out-in-x-1 .3s var(--ease-snappy) |
| Cookie dialog masuk | 0,4 detik | cubic-bezier(.2,.21,0,1) | animateInCookie .4s var(--ease-snappy) forwards |
| Transisi umum | 0,2–0,4 detik | cubic-bezier(.33,1,.68,1) | transition opacity/transform .2s–.4s var(--ease-out-cubic) |
- Layout & mobile: breakpoint max-width 768px dominan (523×), min-width 768/1024/1600/2056px; H1 8rem desktop / 4,8rem mobile; container max-width 1024/1200px.
- Yang BELUM TERAMATI: tidak ada animation-timeline/view-timeline di CSS (semua gerakan scroll-driven — H1 fade-out, Dream of Flight, Partners, Future Vision — digerakkan JS); keyframe fadeIn ElectricSkiesPopover + animateInPopover hanya definisi di CSS (tidak dipakai aturan animation); 4 video /company dan video /careers ada di luar homepage (tidak diinspeksi terminal); 0 teks loader di HTML mentah; cookie dialog di-render JS.
