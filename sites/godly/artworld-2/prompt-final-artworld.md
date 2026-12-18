# PROMPT FINAL — Metrik Plus

Buat replika 1:1 situs Metrik Plus (https://metrikplus.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Heading dan eyebrow hero muncul sangat pucat, lalu gelap penuh (first load) | Load | Saat first load, heading dan eyebrow hero pertama muncul sangat pucat/redup, dengan sub-copy dan tombol belum terlihat; di screenshot berikutnya teks yang sama tampil gelap/hitam dan terlihat penuh | fadeInUp 0,4 detik ease-out (H1 + sub-copy, delay 0,1 detik) | Terverifikasi |
| 2 | Heading dan eyebrow hero muncul pucat lagi setelah reload, lalu gelap penuh | Load | Setelah reload, hero kembali pertama muncul sangat pucat lalu gelap/terlihat penuh di tampilan berikutnya | fadeInUp 0,4 detik ease-out (sama seperti baris 1) | Terverifikasi |
| 3 | Kartu career di bawah viewport pertama tampak pucat/sebagian, lalu tampil penuh | Load | Kartu career di bagian bawah viewport pertama juga tampak pucat/hanya sebagian terlihat di awal, lalu terlihat penuh | fadeInUp 0,4 detik ease-out, stagger 80ms per kartu | Terverifikasi |
| 4 | Badge "Made in Bolt" persisten di kanan bawah | Load | Badge "Made in Bolt" dengan tanda "×" tetap terlihat di kanan bawah; di konten halaman juga tercantum tombol "Hide the Made in Bolt badge" | tidak ada aturan badge di CSS situs (badge dari script eksternal bolt.new) | Terverifikasi |
| 5 | Tombol "Sign In" / "Get Started" di header | Klik | Tombol header tidak diklik — tujuannya tidak terverifikasi | transisi umum .2s/.3s di CSS; tidak ada animasi khusus tombol | BELUM terverifikasi |
| 6 | Tombol "Enter Metrik Plus →" | Klik | Tombol hero tidak diklik — tujuannya tidak terverifikasi | transisi umum .2s/.3s di CSS; tidak ada animasi khusus tombol | BELUM terverifikasi |
| 7 | Tombol "I have an account" | Klik | Tombol hero tidak diklik — tujuannya tidak terverifikasi | transisi umum .2s/.3s di CSS; tidak ada animasi khusus tombol | BELUM terverifikasi |
| 8 | Tombol "Create your account" | Klik | Tombol CTA penutup tidak diklik — tujuannya tidak terverifikasi | transisi umum .2s/.3s di CSS; tidak ada animasi khusus tombol | BELUM terverifikasi |
| 9 | Tombol "Hide the Made in Bolt badge" | Klik | Tombol badge tidak diklik — perilakunya tidak terverifikasi | tidak ada aturan badge di CSS situs (script eksternal bolt.new) | BELUM terverifikasi |
| 10 | Konten di bawah atas sub-page | Load | Sub-page hanya dilihat di atas saja, tidak di-scroll penuh — konten berbeda di bawah atas halaman, bila ada, tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 11 | Loader / spinner | Load | Tidak ada loader text, spinner, atau pop-up yang terlihat di homepage maupun sub-page | 0 'loader' di HTML mentah dan CSS; 0 <video> | TIDAK ada |
| 12 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog yang muncul di kunjungan ini | 0 'cookie' di HTML mentah dan CSS; tidak ada elemen dialog cookie | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 6 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://metrikplus.example — dicek terminal 27 Nov 2026, homepage 801 byte (shell Vite, konten di-render JS), CSS 1 file, total 27.985 karakter (assets/index-D8Jjs5c3.css). JS bundle 413.751 byte (assets/index-sq5TSeWj.js) juga dicek untuk pemakaian class animasi.
- Font: Inter (sans) + Playfair Display (serif, H1).
- Warna token: --aw-bg #faf8f5, --aw-ink #1a1a1a, --aw-ink-2 #4a4a4a, --aw-ink-3 #8a8a8a, --aw-line #e0dcd3, --aw-line-2 #d0ccc2, --aw-gold #c4a44a, --aw-accent/--aw-error #c23434.
- Prompt box / elemen utama: tidak ada prompt box. H1 "Where art becomes a living economy" class font-serif text-5xl sm:text-7xl (48px HP / 72px desktop), class animate-fade-in-up. Badge "Made in Bolt" dari script eksternal bolt.new/badge.js (bukan CSS situs).
- Durasi & easing:

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Hero H1 + sub-copy + tombol + statistik | 0,4 detik | ease-out | keyframe fadeInUp .4s ease-out, class .animate-fade-in-up; sub-copy delay 0,1 detik, tombol delay 0,2 detik, statistik delay 0,3 detik |
| Kartu career / kartu stat | 0,4 detik, stagger 80ms per kartu | ease-out | class .animate-fade-in-up, inline style animationDelay `${index*80}ms` di JS bundle |
| Elemen masuk lain | 0,4–0,5 detik | ease-out | fadeIn .4s, fadeInDown .5s, slideInLeft/Right .4s, scaleIn .3s |
| Angka/statistik | 0,3 detik | ease-out | numberCount .3s ease-out |
| Dot/shimmer | 2 detik infinite | ease-in-out / linear | dotPulse 2s ease-in-out infinite, shimmer 2s linear infinite |
| Bid pulse | 0,4 detik | ease-out | bidPulse .4s ease-out |
| Transisi umum | 0,15 detik (default) / 0,2 detik / 0,3 detik | ease-out; cubic-bezier(.4,0,.2,1) 5× | transition-duration .15s; transition all .2s / all .3s; hover kartu border-color .2s, box-shadow .3s, transform .3s |
- Layout & mobile: breakpoint 640 / 768 / 1024 / 1280; grid kartu career 1 kolom HP / 2 kolom sm / 4 kolom lg; H1 48px HP / 72px desktop; radius .25rem, 3px, pill 9999px.
- Yang BELUM TERAMATI: 0 <h1>, 0 <video>, 0 'cookie', 0 'loader', 0 <dialog> di HTML mentah (semua konten di-render JS); sub-page tidak diinspeksi terminal (hanya homepage); durasi klik tombol tidak ada di CSS; perilaku badge "Made in Bolt" dari script eksternal, bukan CSS situs.
