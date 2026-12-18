Bangun ulang website VergeCloud Co agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header sticky + wordmark berubah menjadi monogram + blur | Scroll | Header tetap terlihat di atas saat scroll; wordmark "VergeCloud Co" di kiri berubah menjadi monogram kecil yang saling terkait dan band header tampak blur/translusen di atas konten | opacity 0.22s ease, transform 0.3s var(--ease-pop) (morph wordmark→monogram, inline <style>) | Terverifikasi |
| 2 | Logo strip bergerak horizontal | Otomatis | Logo berbeda terlihat di tepi kiri/kanan pada screenshot berurutan — konsisten dengan strip logo yang bergerak horizontal; kecepatan/durasi TIDAK terukur | 46s linear infinite (v2-ticker, inline <style>); pause saat hover | Terverifikasi |
| 3 | Empat kartu bertumpuk / overlap saat scroll | Scroll | Kartu-kartu besar (AirOps, Arrows, Lovable, Chief) bertumpuk dan saling menutupi sebagian saat scroll (satu screenshot menunjukkan kartu berikutnya menutupi sebagian kartu sebelumnya) | Tidak ditiming | Terverifikasi |
| 4 | Seksi 4–7 hilang setelah reload (diskrepansi) | Load | Seksi "How it works", tabel perbandingan, placements, "Designers, get scouted" dan "Become a Scout" ADA di scroll pertama tapi TIDAK ADA di page text setelah reload dan navigasi ulang — penyebabnya (gagal load / versi berbeda / efek render scroll) TIDAK terverifikasi | Tidak ditiming | Terverifikasi |
| 5 | Tabel perbandingan "How hiring with VergeCloud Co compares" | Scroll | Tabel terlihat visual di scroll pertama (kolom "VergeCloud Co", "Job boards", "Recruiters") tetapi nilai selnya TIDAK legible dan TIDAK bisa diverifikasi ulang setelah reload — TIDAK ADA angka harga yang dibangun | Tidak ditiming | BELUM terverifikasi |
| 6 | Tombol "Get started" / "Log In" dan tautan nav | Klik | Tautan "How it works", "Placements", "Become a Scout", tombol "Get started" dan "Log In" TIDAK diklik; tujuannya TIDAK terverifikasi | color 0.2s ease (tautan nav, .v2-nav-links a, inline <style>) | BELUM terverifikasi |
| 7 | Tab filter blog ("All" / "Hiring" / "Getting hired" / "State of Design") | Klik | Tab filter TIDAK diklik; hasil filternya TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Daftar placements ("See all placements") | Klik | Tautan "See all placements" TIDAK diklik; nama/role/perusahaan placement individual (selain Tommy di kutipan Chief) TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Loader / spinner saat load | Load | Tidak ada loader, spinner, atau splash screen di load pertama maupun reload; homepage langsung tampil di hero | Tidak ada | TIDAK ada |
| 10 | Dialog cookie / banner persetujuan | Load | Tidak ada dialog cookie, consent banner, pop-up, atau prompt newsletter di homepage, /blog, maupun halaman 404 | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 4 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vergecloudco.example — dicek terminal 27 Nov 2026, homepage 66.945 byte, CSS 2 file eksternal (0ruu.5pi9rgeq.css 5.397 karakter + 0ubg_p.7s-jpk.css 36.879 karakter = 42.276 karakter) + 5 blok <style> inline (34.986 karakter), total 77.262 karakter.
- Font: Geist (sans, --font-decimals-sans) + Martina Plantijn (serif, --font-decimals-serif); woff2 martina_plantijn_regular-s.p.0uf6_9p4gfscy.woff2, Geist Variable.
- Warna token: latar cream #ede8e1 (rgba(237,232,225)); teks ink #16130e / #3a3428; aksen pink #f4c9be.
- Prompt box / elemen utama: tidak ada form prompt; tombol CTA .v2-btn (press: opacity/transform var(--press-dur) ease).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Morph wordmark→monogram (header) | opacity 0.22s, transform 0.3s | ease / var(--ease-pop) | inline <style>, .v2-wordmark-mark |
  | Logo ticker | 46s linear infinite (pause saat hover) | linear | inline <style>, .v2-ticker-track (keyframes v2-ticker) |
  | Tautan nav | color 0.2s | ease | inline <style>, .v2-nav-links a |
  | Hero reveal | pageEnter .25s both; heroAutoReveal .6s, delay 2.6s, forwards | var(--ease-soft-out) = cubic-bezier(.22,1,.36,1) | 0ubg.css |
  | Ambient drift (blob latar hero) | 52s / 64s infinite | ease-in-out | 0ubg.css, site-ambient-drift-a/b |
  | Menu overlay mobile | buka clip-path 350ms, tutup 250ms | cubic-bezier(.34,1.25,.64,1) / cubic-bezier(.22,1,.36,1) | inline <style>, .v2m-overlay |
  | Default transition | .15s | — | 0ubg.css, --default-transition-duration:.15s |
- Layout & mobile: H1 clamp(44px, 30.2px + 3.46vw, 80px) serif Martina Plantijn, tracking -.031em; header .v2-nav sticky, backdrop-filter blur(12px), tanpa durasi transisi; breakpoint 40/48/64/80/96rem (640/768/1024/1280/1536px); prefers-reduced-motion ada (ticker + transisi logo dimatikan).
- Yang BELUM TERAMATI: durasi kartu bertumpuk (sticky scroll-driven, tanpa durasi di CSS); durasi tab filter blog; durasi placements; durasi seksi 4–7 (diskrepansi reload — masalah konten, bukan CSS). 0 <video> di HTML mentah; 0 "loader"/"spinner" di HTML + CSS.
