# Laporan Beda — MetricFlow One (gabungan No. 1094)

Perbandingan antara situs asli (laporan inspeksi batch 179) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load 1 | Hanya layar hijau gelap polos tanpa teks di semua screenshot (i45–i48); scroll + End tidak memunculkan apa-apa | Dibangun sebagai hero state settle (hero tampil penuh); load kosong dicatat di §11 | Tidak — dicatat §11 |
| 2 | Homepage | Load 2 | Hero baru muncul setelah tunggu 30 detik; reload sendiri tidak mengembalikan tampilan, dua pembacaan gagal | Dibangun sebagai hero state settle; jeda 30 detik dicatat di §11 | Tidak — dicatat §11 |
| 3 | Homepage | Video hero | Frame video berubah terus-menerus dalam satu load: hijau gelap → pink dengan bentuk 3D pink pucat → hijau terang dengan bentuk 3D hijau besar (§8A r1, Terverifikasi) | Dibangun sebagai area video dengan siklus frame 11,2 detik per putaran (fill terminal: autoplay muted loop, 1920×1080 vp9 30 fps) | Tidak |
| 4 | Homepage | Header | "MetricFlow One", "Services", "Work", "For", "About Us", "Blog", "Talk to the team" | Dibangun apa adanya; "Work" beralih ke view Work | Tidak |
| 5 | Homepage | Hero | "The GTM Agency for DevTools", "Branding, Websites, Product Design & Growth", "MetricFlow One is a go-to-market agency for B2B software, built for DevTools: branding, websites, product design, and growth. One team that stays on after launch.", "Book a call", "See the work" | Dibangun apa adanya | Tidak |
| 6 | Homepage | Trusted by | "Trusted by the best in DevTools" + grid 31 logo | Dibangun apa adanya sebagai grid nama logo | Tidak |
| 7 | Homepage | Specialists | "Specialists in first impressions", "You know your product inside out, and we make sure developers discover it just as fast.", huruf "A" yang sendirian (§8A r3, BELUM) | Dibangun apa adanya, termasuk huruf "A" | Tidak — §8A r3 BELUM |
| 8 | Homepage | Video showcase | "Ready to shape the future?", "Pause"; frame membesar saat scroll (§8A r2, BELUM — scroll-position-determined, demote parent) | Dibangun sebagai video statis dengan efek scale mengikuti scroll; §8A r2 tetap BELUM | Tidak — §8A r2 BELUM |
| 9 | Homepage | Hover tombol | "Book a call" dan "See the work" tidak menunjukkan perubahan; hanya video di belakangnya yang berubah (§8A r5, BELUM) | Dibangun statis, tanpa perubahan hover (§8A r5 BELUM) | Tidak — §8A r5 BELUM |
| 10 | Homepage | Footer | "Back to the top ↑", "Contact", "hello@metricflowone.example", "Based in", "Miami", "Buenos Aires", menu, services, "For", "Follow us", "Privacy Policy", "Cookie Policy", "Cookie preferences", "© 2026 MetricFlow One", "MetricFlow One" raksasa | Dibangun apa adanya | Tidak |
| 11 | Work | Halaman kedua | "Our work", "Explore how we've partnered with cutting-edge DevTools to create real, measurable impact on their businesses.", marquee "Growth in action" (§8A r4, BELUM) | Dibangun sebagai view terpisah di file yang sama; marquee dibangun statis sebagai teks berulang (§8A r4 BELUM) | Tidak — §8A r4 BELUM |
| 12 | Work | Gambar case-study | Kosong di tampilan pertama (i57, ruang pucat kosong); baru ter-load setelah reload final (i58, "CodeRabbit" pada billboard) | Dibangun sebagai placeholder gambar berlabel "[GAMBAR] CodeRabbit" | Tidak — dicatat §11 |

## Yang tidak bisa direplika (dan kenapa)

- Video hero (§8A r1, Terverifikasi): video autoplay muted loop, durasi 11,2 detik per putaran, 1920×1080 vp9 30 fps, terukur dari inspeksi terminal (ffprobe); build memakai area video dengan siklus frame 11,2 detik.
- Video showcase (§8A r2, BELUM): membesar saat scroll — scroll-position-determined; build memakai video statis dengan scale mengikuti scroll, tanpa durasi terjadwal. Durasi file video 75,04 detik adalah durasi file, bukan durasi efek — tidak dipakai.
- Reveal kata per kata (§8A r3, BELUM), marquee (§8A r4, BELUM), hover tombol (§8A r5, BELUM): tanpa nilai terukur yang tertangkap — build statis.
- Load 1 kosong dan jeda 30 detik di load 2: kondisi loading situs asli — build memakai hero state settle, dicatat di §11.
- Video dan gambar asli — dibangun sebagai area video dan placeholder gambar berlabel, bukan aset asli.
- Tidak ada banner cookie yang terlihat di screenshot MetricFlow One mana pun; banner cookie TIDAK PERNAH dibangun.
- Tidak ada stand-in di build situs ini.
