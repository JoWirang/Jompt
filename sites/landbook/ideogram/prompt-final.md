# PROMPT FINAL — Driftless Nine

Buat replika 1:1 situs Driftless Nine (https://driftlessnine.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header sticky, latar transparan &rarr; putih solid | Scroll | Header tetap di atas viewport; di atas hero gelap tanpa latar solid, setelah scroll ke konten terang berlatar putih solid | Tidak ditiming | Terverifikasi |
| 2 | Gambar kartu tampil blank putih saat scroll | Load / Scroll | Area gambar sempat berupa kotak putih kosong saat pertama terlihat: baris kedua kartu APPS, kartu MODELS, banyak tile grid komunitas, dan gambar kartu Blog pertama (browser melaporkan gambar "pending") | Tidak ditiming | Terverifikasi |
| 3 | Dialog "Sign in to Driftless Nine" muncul otomatis di /about & /contact | Load | Di /about dan /contact, dialog sign-in muncul sendiri di tengah antarmuka aplikasi (Continue with Google / Apple / Microsoft / SSO, field email, "Send verification link", "Sign in with password") | Tidak ditiming | Terverifikasi |
| 4 | Loading spinner di /careers | Load | Halaman /careers pertama hanya menampilkan halaman putih kosong dengan loading spinner tanpa teks; setelah sekitar 30 detik halaman termuat penuh | Tidak ditiming | Terverifikasi |
| 5 | "Loading Driftless Nine" spinner di /about & /contact | Load | Saat dibuka, tab /about dan /contact hanya menampilkan "Loading Driftless Nine" dengan spinner dan tanpa elemen interaktif, sebelum antarmuka aplikasi muncul | Tidak ditiming | Terverifikasi |
| 6 | Animasi fade-in saat scroll | Scroll | Tidak ada durasi fade-in atau animasi scroll yang terukur; tidak bisa dikesampingkan dari foto diam | Tidak ditiming | BELUM terverifikasi |
| 7 | Video hero "Play release video" | Klik | Kontrol "Play release video" TIDAK dipakai — apakah ada video/animasi hero tidak terverifikasi | 2 <video> autoplay+loop+muted+playsInline terverifikasi di HTML mentah (poster sama 9a7936b884dad27c); 1 video modal dengan controls (release-video-modal-player) | BELUM terverifikasi |
| 8 | Tab "Credits" dan "API" di /pricing | Klik | Hanya tab "Subscription" yang terlihat (default); tab "Credits" dan "API" TIDAK diklik — isinya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Tampilan Monthly di /pricing | Klik | Hanya tampilan Yearly yang terlihat beserta angka Monthly di FAQ; tampilan Monthly dari toggle TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Jawaban FAQ #2–#13 homepage & /pricing | Klik | Hanya pertanyaan pertama yang terbuka di homepage dan /pricing; jawaban 12 pertanyaan lain di tiap halaman TIDAK dibuka dan tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 11 | Loader di homepage | Load | Tidak ada teks loader atau spinner di homepage saat load pertama; hero langsung terlihat (satu gambar dilaporkan masih pending) | Tidak ada | TIDAK ada |
| 12 | Cookie banner di homepage / Pricing / Blog | Load | Tidak ada cookie banner atau pop-up yang muncul di homepage, Pricing, maupun Blog selama observasi | Tidak ada | TIDAK ada |
| 13 | Pop-up newsletter / modal | Load / Scroll | Tidak ada pop-up newsletter atau modal lain yang muncul selama observasi | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 5 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://driftlessnine.example — dicek terminal 27 Nov 2026, homepage 242.138 byte, CSS eksternal 1 file DIBLOKIR (Cloudflare challenge — retry 1× tetap challenge, tidak dipakai), 7 blok <style> inline, total 99.974 karakter.
- Font: Geist Variable + Geist Mono Variable + Exposure (woff2 geist-latin, geist-mono-latin, exposure-0).
- Warna token: #fff, #ebebec, #272038 (teks gelap), #15101f, aksen ungu #a881f6.
- Prompt box / elemen utama: tidak tercatat (tidak ada form prompt di homepage; hero H1 + tombol "Get started").
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Transisi default | 150ms | ease | <style> inline (--default-transition-duration:.15s) |
  | Transisi tombol | 160ms | ease | <style> inline (dominan) |
  | Nav / popover | 0.18s | ease | <style> inline (opacity) |
  | Hero slide | 0.8s | ease | <style> inline (.home-hero-background.is-ready .home-hero-slide, opacity) |
  | Announcement slide | 0.45s | ease | <style> inline (.home-announcement-slide, opacity) |
  | Marquee logo pelanggan | 24s linear infinite | linear | <style> inline (home-customer-logos-marquee) — HANYA ≤1120px; di desktop strip logo statis |
  | Satu-satunya @driftlessnine | home-customer-logos-marquee | — | <style> inline |
- Layout & mobile: H1 .home-hero-copy h1 48px, line-height 50px, letter-spacing -.06em; container max-width 1120px / 1280px; breakpoint 700 / 720 / 800 / 810 / 1120 / 1280px; prefers-reduced-motion 6 aturan.
- Yang BELUM TERAMATI: durasi fade-in scroll, spinner /careers & "Loading Driftless Nine", dialog sign-in, tab /pricing, jawaban FAQ (tidak ada nilai di CSS inline; file CSS eksternal diblokir Cloudflare); 5 <video> di HTML mentah — 2 autoplay+loop+muted+playsInline (poster sama 9a7936b884dad27c), 2 muted+loop+playsInline tanpa autoplay (data-src), 1 video modal dengan controls (release-video-modal-player); 101 kemunculan "cookie" di HTML adalah UI cookie-settings, bukan banner (konsisten dengan observasi: tidak ada cookie banner); 1 kemunculan "loader" di HTML bukan elemen loader visual.
