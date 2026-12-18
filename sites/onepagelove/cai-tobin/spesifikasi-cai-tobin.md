# Spesifikasi — ClearLedger 14 (batch 210, #1049)

Situs: clearledger14.example — portfolio personal springboard & platform diver (OnePageLove).
Sumber: laporan inspeksi visual batch 210 (`inspeksi-visual-batch210-2026-11-29.md`, bagian #1049).

## §1 Ringkasan
Portfolio diver satu halaman: panel kiri navy gelap + H1 "ClearLedger 14" (CL putih / ClearLedger 14 merah), foto diver di platform kanan, label seksi "Personal bests", "Dive List", "Results", "Meet the Diver" (semua TEKS BIASA, bukan heading — H1 satu-satunya heading di listing). 3 kartu hasil lomba SEEN (Coralport, Lumenne 2024, Vallecida). Footer hanya "@clearledger14", "@clearledger14", "2026" — tanpa email/alamat/telepon. Semua 5 sub-halaman adalah StaticHost Pages 404 (H1 "404"). 0 video/iframe di listing; 3 video di HTML mentah.

## §2 Struktur halaman
- `index.html` — homepage lengkap (H1 1).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — StaticHost Pages 404: H1 "404", "File not found", "The site configured at this address does not contain the requested file."
- Judul tab: homepage "ClearLedger 14"; sub-halaman "Page not found · StaticHost Pages".
- Tidak ada menu navigasi yang terlihat di atas halaman.

## §3 Homepage — top dan hero
- Atas halaman: panel kiri navy gelap dengan teks merah kecil di atas nama dua baris sangat besar, tautan "PHOTOS →" dan "CLIPS →" di bawahnya; kanan foto diver berdiri di platform tinggi di kolam indoor (panel berlabel, foto tidak dibangun).
- Eyebrow: "SPRINGBOARD & PLATFORM DIVER".
- H1 "ClearLedger 14" — SEEN ("CL" putih di atas "ClearLedger 14" merah). Satu-satunya heading di listing; tidak ada H2–H6.
- Video hero (herodive.mp4, autoplay muted loop, mentah) — panel berlabel, bukan elemen video.
- Teks hero sempat blank/delayed di screenshot awal (area gelap kosong di kiri sementara foto kanan terlihat), terlihat setelah scroll kembali ke atas pasca reload; satu screenshot segera setelah reload menunjukkan viewport gelap kosong dengan hanya bar footer putih, lalu konten hasil terlihat lagi di observasi berikutnya — dicatat di panel catatan; tidak ada ikon gambar rusak atau pesan error.

## §4 Homepage — personal bests, dive list, results
- Label seksi (teks biasa, BUKAN heading): "Personal bests", "Dive List", "Results", "Meet the Diver" — semua SEEN.
- "Personal bests": "10m platform", "3m springboard", "1m springboard".
- "Dive List": 2 video disc (loop muted, mentah) — panel berlabel.
- "Results" — 3 kartu SEEN: "World Diving Championships" / "Coralport" / "31st of 41 | 10m Platform"; "Summer Games 2024" / "Lumenne" / "38th of 40 | 3m Springboard"; "World Diving Diving World Cup" / "Vallecida" / "11th of 13 | 3m Synchronised".
- Detail event/tanggal listing-only: "World Diving Championships | Coralport | Feb 2024"; "National Open Championships | Bayreach | Jun 2024"; "National Diving Grand Prix 2 | 2023" — dicatat di panel catatan.

## §5 Homepage — meet the diver dan footer
- "Meet the Diver" / "My favourite dive is..." — SEEN.
- Paragraf intro (ringkasan): diver tumbuh di Harbourton, bermain di kolam dan pantai sejak kecil, menyukai air sejak muda, mulai diving sekitar usia 10 setelah mencoba gimnastik, berkembang lewat latihan klub dan squad.
- Tanpa produk/harga/testimoni.
- Footer SEEN: "@clearledger14", "@clearledger14", "2026" — tanpa email, alamat, atau telepon.

## §6 Sub-halaman
- /pricing, /about, /blog, /contact, /careers — StaticHost Pages 404 (lihat §2). Bukan halaman situs sendiri.

## §7 Warna dan tipografi (terukur dari terminal)
- Variabel :root: --navy #0f1f3d, --navy2 #1a3260, --navy-light #243b6e, --red #d63c2a, --gold #f0c040, --muted #6b7a99, --border #dde1ea, --off #f4f5f7.
- Font: --display 'Condensed Display', sans-serif; --serif 'Display Serif', Georgia, serif; --sans 'Neutral Grotesk', sans-serif.
- Transisi tersering: 0.2s (17×); lalu 0.25s, 0.5s, 0.4s, 0.45s cubic-bezier(0.22,1,0.36,1); opacity 0.8s ease, 1.2s ease.
- Tidak ada file CSS eksternal — 1 blok inline `<style>` (31.207 karakter).

## §8 Animasi — ringkasan
Hero load-in heroSlideUp 0.6s; ticker tick 22s (aturan ada, tanpa elemen ticker di HTML mentah); heroFadeIn keyframe ada tapi tidak dipakai aturan animation. Tidak ada video/carousel/elemen animasi yang berubah antar screenshot — hanya gerakan scroll normal.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Hero load-in (heroSlideUp 0.6s cubic-bezier(0.22,1,0.36,1) forwards) | 0,6 detik | cubic-bezier(0.22,1,0.36,1) | Terverifikasi |
| 2 | heroFadeIn keyframe (opacity 0→1) — tidak dipakai aturan animation | tidak tercatat (keyframe ada, tidak dipakai aturan animation) | tidak tercatat | Terverifikasi |
| 3 | Ticker tick (22s linear infinite; aturan .ticker-track di CSS, tanpa elemen ticker di HTML mentah) | 22 detik | linear infinite | Terverifikasi |
| 4 | Transisi tersering 0,2s | 0,2 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 5 | Transisi opacity/transform 0,5s cubic-bezier(0.22,1,0.36,1) | 0,5 detik | cubic-bezier(0.22,1,0.36,1) | Terverifikasi |
| 6 | Transisi opacity 0,8s ease | 0,8 detik | ease | Terverifikasi |
| 7 | Transisi opacity 1,2s ease | 1,2 detik | ease | Terverifikasi |
| 8 | Transisi transform 0,45s cubic-bezier(0.22,1,0.36,1) | 0,45 detik | cubic-bezier(0.22,1,0.36,1) | Terverifikasi |
| 9 | 3 <video> di HTML mentah (1 autoplay muted loop + 2 loop muted) | 3 <video> di HTML mentah (autoplay/muted/loop) | 3 <video> di HTML mentah (autoplay/muted/loop) | Terverifikasi |
| 10 | Tidak ada @clearledger14 lain selain 3 yang terukur (terverifikasi) | tidak ada @clearledger14 lain di CSS | tidak ada @clearledger14 lain di CSS | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 18/20.

## §9 Media
- Video: 0 di listing homepage; 0 SEEN; 3 di HTML mentah (herodive.mp4 autoplay muted loop; video2-small.mp4 + video3-small.mp4 loop muted).
- Iframe: 0 di listing; 0 SEEN; 0 di HTML mentah.
- Gambar: 0 `<img>` di HTML mentah (foto hero adalah poster video herodive.mp4: assets/img/hero.jpg).

## §10 Responsif
Breakpoint tidak diekstrak eksplisit dari CSS inline (layout memakai grid 220px + 1fr di #origin). Replica memakai 768px untuk hero.

## §11 Catatan teknis
- Terminal OK-PARTIAL: homepage 91.018 byte; TIDAK ADA href CSS eksternal — 1 blok inline `<style>` (31.207 karakter) dibedah sebagai gantinya.
- Raw: 3 `<video>` vs 0 di listing; 0 `<img>`; 0 `<iframe>`; 0 literal "USD". H1 mentah sama dengan listing (span .first "CL" / .last "ClearLedger 14").
- Keyframes mentah: heroFadeIn, heroSlideUp, tick. `scroll-behavior: smooth` di html.
- Raw statbar (hanya mentah, TIDAK dibangun — lihat §12): "3× Regional Champion", "1st Nationals 1m 2026", "2nd Nationals 3m 2026", "3rd Nationals Platform 2026", "215 PB · 3m Springboard".

## §12 Perbedaan dan yang menunggu Moy
- Raw vs browser — skor detail hasil (hanya mentah, tidak dibangun): 1m SB 95.50 / 141.40 / 210.40 (3/5/6 dives); 3m SB 88.05 / 127.80 / 214.65; PF 87.55 / 151.70 / 206.50; "Fernwick Diving Club Fernwick · Group C".
- Raw statbar (hanya mentah, tidak dibangun): "3× Regional Champion", "1st Nationals 1m 2026", "2nd Nationals 3m 2026", "3rd Nationals Platform 2026", "215 PB · 3m Springboard".
- Aturan ticker tick 22s ada di CSS tapi tidak ada elemen ticker di HTML mentah — animasi tidak berjalan di halaman yang dikirim; dicatat.
- Keyframe heroFadeIn ada tapi tidak dipakai aturan animation — dicatat.
- Teks hero sempat blank/delayed + satu screenshot pasca reload gelap kosong — dicatat; build memakai animasi load-in terukur (heroSlideUp 0.6s).
- Foto hero adalah poster video (assets/img/hero.jpg) — dibangun sebagai panel berlabel.
