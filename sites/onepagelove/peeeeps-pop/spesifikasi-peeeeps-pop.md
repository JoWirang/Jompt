# Spesifikasi — Meridian Studio 420 (batch 217, #1082)

Situs: https://meridianstudio420.example — "Meridian Studio 420". Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: PUTIH KOSONG — TIDAK ADA heading sama sekali (index H1 count 0), hanya klaster kontrol kanan atas: "Vertical" / "Horizontal" / "Circular" / "Swing" / "Slow" / "Fast" / "Music:" / "Off" / "On" / "⚡"; scrolling TIDAK bergerak (4 scroll, tanpa scrollbar); TANPA footer, TANPA email/alamat/telepon; konten utama tidak pernah render (first load, setelah scroll, setelah 1 reload).
- Semua 5 sub-halaman (/pricing, /about, /blog, /contact, /careers) 404 yang sama: H1 "404" + H2 "This page could not be found."
- **KANDIDAT PENGGANTI PENUH** — homepage tidak pernah me-render konten; build = klaster kontrol + panel catatan besar.
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0. Gambar mentah: 0 `<img>`.

## §2 Struktur halaman
- `index.html` — homepage putih kosong + klaster kontrol + panel catatan besar.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama.
- `style.css`, `script.js` — gaya + toggle status tombol kontrol.

## §3 Homepage
- Viewport putih polos; satu-satunya konten terlihat adalah klaster kecil kontrol di kanan atas; tidak ada logo, menu navigasi, teks hero, gambar atau heading.
- Kontrol (SEEN): "Vertical", "Horizontal", "Circular", "Swing", "Slow", "Fast", "Off" (di bawah "Music:"), "On" (di bawah "Music:"), "⚡" (tombol ikon petir). Label "Music:" listing-only (tidak terlihat sebagai teks terpisah di screenshot).
- TIDAK ADA copy lain, produk, harga, testimoni, footer, atau kontak.
- Scrolling TIDAK bergerak: 4 scroll ~0,7 layar tidak mengubah tampilan; tidak ada scrollbar; footer tidak bisa dicapai.
- Panel catatan BESAR di build menjelaskan konten utama tidak pernah render.

## §4 Sub-halaman
- Semua 5 sub-halaman 404 yang sama: H1 "404" (SEEN) + H2 "This page could not be found." (SEEN). Tidak ada heading atau copy lain di atas.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0. Gambar: 0 di listing (0 decoded/pending/unavailable).
- TIDAK ADA gerakan yang teramati: homepage statis dan kosong di setiap tampilan, sebelum dan sesudah reload; tidak ada karakter, gerakan atau animasi yang terlihat.
- Di CSS mentah ada 9 @meridianstudio420 (earthquake, blink, row-reveal, peep-scatter, bob-vertical/horizontal/circular, swing-left/right) — animasi untuk karakter "peep" yang tidak pernah render di browser.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif.
- Warna: latar #fdfbf9; teks #111; aksen biru #3b82f6.
- Breakpoint: max-width 640px. `prefers-reduced-motion: reduce` TIDAK ADA.

## §7 Animasi — ringkasan
- Keyframes (9): earthquake .25s ease-in-out infinite; blink .3s ease-in-out; row-reveal .5s cubic-bezier(.25,.46,.45,.94) forwards; peep-scatter 1.5s cubic-bezier(.25,.46,.45,.94) forwards; bob-vertical / bob-horizontal / bob-circular / swing-left / swing-right (animation-duration:var(--dur), nilai tidak tercatat di CSS).
- Transisi: opacity .6s; filter .6s ease-out / .4s ease-in; box-shadow .2s, transform .2s; background-color .2s, color .2s.
- .topbar position:fixed; top:16px; right:16px (klaster kontrol kanan atas).
- Teks "Loading peeps..." ada di HTML mentah (shell SSR) — tidak terlihat di browser.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | earthquake .25s ease-in-out infinite | 0,25 detik | ease-in-out | Terverifikasi |
| 2 | blink .3s ease-in-out | 0,3 detik | ease-in-out | Terverifikasi |
| 3 | row-reveal .5s cubic-bezier(.25,.46,.45,.94) forwards | 0,5 detik | cubic-bezier(.25,.46,.45,.94) | Terverifikasi |
| 4 | peep-scatter 1.5s cubic-bezier(.25,.46,.45,.94) forwards | 1,5 detik | cubic-bezier(.25,.46,.45,.94) | Terverifikasi |
| 5 | bob/swing (animation-duration:var(--dur)) | var(--dur) (nilai tidak tercatat di CSS; mekanisme bob/swing terverifikasi) | mekanisme bob/swing terverifikasi (easing tidak dinyatakan di CSS) | Terverifikasi |
| 6 | Transisi tersering 0.2s (box-shadow/transform, background-color/color) | 0,2 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 7 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |
| 8 | .topbar position:fixed (klaster kontrol kanan atas) | position:fixed (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 9 | Homepage putih kosong persisten (konten utama tidak pernah render) | konten tidak pernah render (persisten) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 10 | "Loading peeps..." (teks loading di HTML mentah, tanpa durasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=9, B=1, X=0. Filled: 17/20.

## §9 Media
- Video: 0 di HTML mentah; 0 di listing. Iframe: 0. Gambar mentah: 0 `<img>`.

## §10 Testimoni
- TANPA testimoni: tidak ada nama testimoni; tidak ada teks kutipan.

## §11 Harga
- TANPA harga: tidak ada nama produk atau harga.

## §12 Catatan dan perbedaan
- **KANDIDAT PENGGANTI PENUH:** homepage tidak pernah me-render konten di kedua observasi (first load, scroll, reload) — build ini hanya klaster kontrol + panel catatan. Perlu build pengganti penuh begitu observasi live atas konten asli berhasil.
- **Kontrol JS-rendered:** label kontrol ("Vertical", "Horizontal", "Circular", "Swing", "Slow", "Fast", "Music:", "Off", "On", "⚡") TIDAK ada di HTML mentah — dirender oleh JavaScript (aplikasi Next.js, 14 script src). Klaster kontrol dibangun dari observasi browser, bukan dari HTML mentah.
- **Raw HTML (terminal):** homepage 8.583 byte; 0 H1 / 0 H2 / 0 H3; 0 tag `<video>`; 0 `<iframe>`; 0 `<img>`; 0 literal "USD"; teks "Loading peeps..." ada di shell HTML mentah.
- **Animasi peep tidak pernah terlihat:** 9 @meridianstudio420 di CSS adalah animasi karakter "peep" (bob/swing/earthquake/blink) — tidak satu pun teramati di browser karena konten tidak pernah render. Nilai durasi di §8A berasal dari CSS, bukan dari gerakan yang terlihat.
- **Tab title semua halaman:** "Meridian Studio 420". Tidak ada redirect di halaman mana pun.
- **§8A counts:** V=9, B=1, X=0. Filled: 17/20.
