# Laporan Beda — MetricFlow Nine (replika vs situs asli)

- **URL:** https://metricflownine.example
- **JENIS SITUS:** Situs produk / landing page aplikasi komunitas (SaaS)
- **Tanggal observasi:** 29 Nov 2026 (live browser, load 2× + scroll penuh + hover 2× + overlay Widgets + reload final)
- **Status observasi:** Teramati penuh (homepage + overlay Widgets sebagai halaman kedua)
- **Sumber:** laporan inspeksi DPS batch 185 SiteInspire (laporan-inspeksi-batch-185-dps.md) — bagian No. 1123 — + replika-idle-space-spesifikasi.md + terminal-inspeksi-batch-185.md (bagian 1123)
- **Build yang dibandingkan:** index.html (satu file; homepage + overlay Widgets)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Mockup ponsel adalah animasi vector-animation "Timeline 1" (rating card → poster "Flow" → chat), interval siklus tidak ada di kode situs | Mockup berganti frame setiap 4 detik (rating card → poster "Flow" → chat) — stand-in §11, bukan nilai terukur | Tidak ada perbaikan dari angka — interval asli tidak ada di kode; biarkan stand-in 4 detik/frame | Low |
| 2 | Homepage | Hero | Kata kedua heading kosong di load 1, "groups" di load 2 (kandidat rotating-word) | Kata "groups" ditampilkan statis (nilai load 2) | Tidak perlu diperbaiki — rotasi tidak terverifikasi dalam satu load | Low |
| 3 | Homepage | The Nursery | Kartu homepage: "May 3 - Oct 1" / "Buy Now · $296.68" | Nilai homepage dipakai di section homepage ("May 3 - Oct 1" / "$296.68") | Sudah sama — nilai homepage direplika | Low |
| 4 | Overlay Widgets | The Nursery | Kartu overlay: "May 2 - Oct 11" / "Buy Now · $264.68" (beda tanggal dan harga dari homepage) | Nilai overlay dipakai di overlay Widgets ("May 2 - Oct 11" / "$264.68") | Sudah sama — nilai overlay direplika; perbedaan antar kartu dicatat di §11 | Low |
| 5 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (abu pucat, hitam, putih, kuning terang, biru, pink, merah — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 6 | Homepage | Hero, section | Mockup ponsel dan kartu berisi foto/gambar asli (poster "Flow", foto profil, gambar latar) | Placeholder deskriptif berlabel "[GAMBAR]" / "[POSTER]" — gambar asli tidak disalin | Ganti placeholder dengan gambar asli bila tersedia | Medium |
| 7 | Homepage | Header, footer | Tautan "SNEAK PEEK", "Login", "Download", "Memo", "Join Waitlist", "Privacy Policy", "Terms of Service" menuju halaman/tujuan tertentu | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |
| 8 | Homepage | Semua section | Fragmen teks terpotong di tepi screenshot (mis. "nothing three hours please", "everyone thinks in our next meet", "I have strong feelings and need to", "reset", "Read it", "Qs for", "Background Image", "you can see teh breakdown be", "oof okay, paying now before I s", "queen behavior, wish everyone", "Communication is flowing. Lead the retro, your energy will", "Focus on the micro interactions. The magic is hiding in the details", "v4 drafted: … Added a "clear completed" action in", "Harborview Park Pier 5 (HVP), Harborview Field South (HVP-FS)", "fall dues are posted, due july 3", "# Growth and C...", "Jace Bramwell, league champi…") | Fragmen terpotong ditulis persis seperti dikutip di laporan — dibiarkan terpotong, tidak dilengkapi | Tidak perlu diperbaiki — sesuai aturan verbatim | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap: header, heading hero + subheading, isi mockup ponsel (chat "Rewatch Regroup", poster "Flow", rating card "Jonah rated The Glass Town 4 Stars"), kalender "June" "2026", "Own your weird little space!", "SWEAR JAR" "83 Swears", "Your Domain" / "Widget Tiles" / "Members Only" "$12 / month" / "Paid Spaces" "COMING SOON", "Make your space useful" + skor "FC Eastbank" "3-2" "vs" "Westgate United" "4-1", "Make widgets for each other", kartu horoskop, "Make your space fun" + "Background" / "Stickers" / "Inside Jokes" / "Name Tags", "It's widgets all the way down" + "Make Something Special" + "Widget Studio" + "Collaborate", "The Nursery" (kedua nilai), "Ready Mades" / "Integrate" / "Your space your rules", "Mountain Top" / "Rooms" / "Video Chat", footer "Join the waitlist" + "©MetricFlow Nine 2026" "Privacy Policy" "Terms of Service", dan seluruh kartu overlay Widgets.
- Panel download "IPhone" / "Mac Desktop" sticky di kiri-bawah sepanjang scroll.
- Overlay Widgets dibuka dari "Widgets" dan ditutup dengan "×"; URL tetap sama.
- Tidak ada banner cookie di situs; tidak ada yang dibangun terkait cookie.
- Animasi §8A: 1/6 Terverifikasi (r1 mockup ponsel — durasi "tidak tercatat"); 5 baris BELUM dengan durasi "tidak tercatat"; stand-in §11: siklus mockup ponsel 4 detik/frame.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Tujuan tautan "SNEAK PEEK", "Login", "Download", "Memo", dan "Join Waitlist".
- Durasi / easing semua baris §8A (tidak tercatat, termasuk r1).
- Tablet dan mobile: not verified.
