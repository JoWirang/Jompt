Bangun ulang website VergeCloud 83 agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header sticky | Scroll | Header putih tetap terlihat di atas di setiap screenshot saat scroll; tidak berubah layout / warna / isi; tidak hilang | Tidak ditiming | Terverifikasi |
| 2 | Lazy loading gambar | Load / Scroll | Beberapa gambar blank / "pending" di screenshot tepat setelah scroll (hero, 3 kartu Pre-Sales, tile integrasi, area investor, wordmark footer), sebagian render di view berikutnya | Tidak ditiming | Terverifikasi |
| 3 | Testimonial carousel | Klik | Empat tombol "Show testimonial", tombol 1 tertekan; hanya testimonial 1 terlihat di screenshot; testimonial 2–4 dari page text | transisi opacity 0.6s (testimonial-item) + bilah progres 8s linear forwards (tBarFill, is-running pada tombol 1) | BELUM terverifikasi |
| 4 | Tab Pre-Sales / Post-Sales | Klik | Tab "Pre-Sales" terpilih; tab "Post-Sales" terlihat tapi TIDAK dipilih / diklik; isinya TIDAK terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 5 | Logo pelanggan / integrasi / investor sebagai gambar | Load | Di screenshot tile-tile tampil kotak putih kosong / area hitam kosong dan logo tidak terbaca; nama-nama dari label gambar / teks halaman, bukan dari membaca logo | marquee logo 45s linear infinite (wfLogoTickerMarquee; --wf-ticker-speed:45s) | BELUM terverifikasi |
| 6 | Loader | Load | Tidak ada loader yang terlihat di load pertama, saat scroll, maupun setelah reload | Tidak ada | TIDAK ada |
| 7 | Dialog cookie | Load | Tidak ada dialog cookie yang muncul; tombol "Cookie Settings" di footer TIDAK diklik | Tidak ada | TIDAK ada |
| 8 | Video autoplay / parallax | Otomatis | Tidak ada autoplay, perubahan carousel, parallax, atau animasi terjadwal yang teramati selama scroll bertahap | 12 <video> di HTML mentah (mux-video, muted + loop + playsInline, tanpa src/autoplay di markup; 1 di hero .fullbleed-asset) | TIDAK ada |
| 9 | Animasi count-up / angka | Otomatis | Tidak ada angka animasi yang teramati; testimoni menyebut skor CSAT naik tanpa angka | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 2 gerakan. Belum teramati: 3 gerakan. Tidak ada: 4 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vergecloud83.example — dicek terminal 27 Nov 2026, homepage 170.230 byte, CSS 8 file, total 144.988 karakter (Next.js).
- Font: season (Season_AuctorDisplay, woff2 Season_AuctorDisplay-s.p.03hdwv5608w7t.woff2) + skandia / skandiaBook (woff2 SkandiaSN_Black/Bold/Book/Light + Italic).
- Warna token: #f9ffeb, #184b48 (hijau gelap), #7ba987, #bedcb0, #ff6801, #1e1e1c.
- Prompt box / elemen utama: H1 `.heading-1.center`: 64px desktop / 9vw HP (base .heading-1 72px); radius tersering 8px (18x).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  |---|---|---|---|
  | Testimonial fade (.testimonial-item) | 0.6s | - (transition opacity) | CSS |
  | Bilah progres testimonial (tBarFill) | 8s | linear forwards | CSS |
  | Logo ticker marquee (wfLogoTickerMarquee) | 45s | linear infinite (--wf-ticker-speed:45s) | CSS |
  | Cookie banner masuk (cc-in) | 0.3s | ease-out | CSS |
  | deliverable-caret-blink | 1s | step-end infinite | CSS |
  | pulseRing | 2.18s | ease-in-out infinite alternate | CSS |
  | Transisi umum | 0.2s | ease tersering | CSS |
- Layout & mobile: breakpoint 479 / 480 / 767 / 768 / 991 / 992 px; H1 64px desktop / 9vw HP; radius 8px; `prefers-reduced-motion` ada (5 aturan).
- Yang BELUM TERAMATI: tidak ada aturan transition untuk header sticky; tidak ada durasi untuk tab Pre-Sales / Post-Sales; banner cookie `.cc-banner` ada di CSS (masuk 0.3s ease-out) tapi TIDAK ada di HTML mentah dan tidak tampil saat observasi; tidak ada elemen loader di HTML mentah (0 kemunculan "loader").
- Temuan video: 12 `<video>` di HTML mentah, semuanya `mux-video` (muted + loop + playsInline, tanpa src dan tanpa autoplay di markup; 1 di hero `.fullbleed-asset`) — observasi browser mencatat tidak ada autoplay yang terlihat.
