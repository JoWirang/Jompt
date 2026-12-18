# Laporan Beda — Kestrel Works 23 (replika vs situs asli)

- **URL:** https://kestrelworks23.example
- **JENIS SITUS:** Situs event / konferensi — "Kestrel Works 23", konferensi pertama Kestrel Works 23, "On the Road, 2026"
- **Tanggal observasi:** 28 Nov 2026, ~03:46–03:58 Makkah (00:46–00:58 UTC), Env 1, desktop 1919×998
- **Sumber:** laporan inspeksi DPS batch 68 (laporan-inspeksi-batch-68-dps.md) — bagian No. 537 — + replika-cursor-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + Amsterdam sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua gambar | Foto kota, potret pembicara, foto sesi (panggung, papan tulis), galeri foto, ilustrasi gedung Amsterdam | TANPA gambar sama sekali — semua diganti placeholder berlabel ("[Foto kota]", "[Foto pembicara]", "[Foto sesi]", "[Foto galeri]", "[Ilustrasi gedung Amsterdam]") | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih pudar hangat, hitam — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Hero wordmark | "Kestrel Works 23" berupa wordmark coretan tangan warna-warni (oranye, hijau, olive, lavender, cokelat, biru, hitam) | Teks besar polos "Kestrel Works 23" (coretan warna-warni tidak ditiru) | Tidak ada perbaikan sederhana — wordmark adalah gambar/SVG inline | Low |
| 4 | Homepage | Gambar kota/pembicara | Blank/kosong (persegi pucat) saat load 1; kartu Sydney menampilkan pola titik oranye setelah reload (varian load-2) | Placeholder "[Foto kota]" / "[Foto pembicara]" di semua kartu (mengikuti kondisi load 1); varian load-2 Sydney TIDAK dibangun sebagai gambar berbeda | Tidak perlu diperbaiki — kondisi load-2 adalah varian, bukan kondisi utama | Low |
| 5 | Homepage | Scroll reveal | Section muncul saat di-scroll | Reveal memakai transisi fade placeholder 0,6 detik (nilai stand-in, BUKAN durasi asli) | Ukur durasi reveal persis bila memungkinkan | Low |
| 6 | Homepage | Session carousel | Klik "Next session" menggeser kartu Main Stage (Michael Truell / Sam Lambert → Claire Vo / Farhan Thawar) | Carousel berfungsi dengan urutan kartu yang sama; geser memakai transisi placeholder 0,5 detik (nilai stand-in, BUKAN durasi asli) | Ukur durasi slide persis bila memungkinkan | Low |
| 7 | Homepage | Hover "Sign up for updates" | Di-hover dua kali, tidak ada perubahan terlihat — status §8A: BELUM TERAMATI | TIDAK ada efek hover di build | Tidak perlu diperbaiki — status BELUM TERAMATI, jangan dibangun dari tebakan | Low |
| 8 | Homepage | Cookie notice | Panel kecil kanan bawah: "Essential cookies keep the site working…" + "Cookies Settings" / "Reject All" / "Accept All Cookies" / "×" | TIDAK ADA di build — masuk §12 saja | Tidak perlu diperbaiki — cookie notice tidak pernah direplika di build | Low |
| 9 | Homepage | Galeri "From the day" | Sekitar 25 foto | 25 tile placeholder "[Foto galeri]" (jumlah stand-in mengikuti "sekitar 25" dari laporan) | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 10 | Amsterdam | Potret pembicara | Potret gaya halftone/ASCII berwarna (pink, lavender, oranye, biru) — MUNCUL di halaman ini | Placeholder "[Foto pembicara]" | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 11 | Amsterdam | Form registrasi | Kalimat persetujuan terpotong: "…for event oper[ations — truncated]" | Kalimat ditampilkan sampai "event oper…" (elipsis menandai potongan, kata TIDAK dilengkapi) | Tidak perlu diperbaiki — kata yang terpotong jangan dilengkapi | Low |
| 12 | Semua | Tautan | "Watch the full playlist", "Contact Sales →", "Sold out" / "Apply" kartu kota (kecuali Amsterdam), "Cookie Policy", "Privacy Policy", "Terms of Service" mengarah ke tujuannya masing-masing | Semua tautan itu inert (data-dead) karena tujuannya tidak tercatat saat observasi | Tidak perlu diperbaiki — tujuan tidak tercatat | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Hero: "Kestrel Works 23" / "An event by Kestrel Works 23" / "On the Road, 2026" / "Kestrel Works 23 brings together people and ideas shaping the future of software." / "Kestrel Works 23's first conference gathered engineers, researchers, and builders exploring the craft, culture, and future of software and now we're taking it on the road." / "Sign up for updates on future events." / placeholder "Enter your email" / tombol "Sign up for updates" (form statis).
- "Kestrel Works 23 on the Road" + "After a sold-out debut in New York, Kestrel Works 23 is coming to four more cities around the world." + "Four stops. One day each. Built for the people shaping the future of software." + kartu London "Sept 16" "Sold out", New York "Nov 5" "Sold out", Amsterdam "Jan 27" "Apply", Sydney "Feb 2027" "Apply".
- "Session recordings" + "Selected talks from Kestrel Works 23 in New York. Watch the full playlist" + "Main Stage" + Michael Truell "2026 Keynote.", Sam Lambert "Agents and Infrastructure", Claire Vo (nama saja, tanpa judul), "Chalk Talks Stage".
- "Speakers" + "Some of the people who took the stage at Kestrel Works 23 in New York." + Michael Truell "Kestrel Works 23", Sam Lambert "PlanetScale", Claire Vo "ChatPRD", Farhan Thawar.
- "From the day" + "A look inside Kestrel Works 23 in New York."
- Footer: "Develop enduring software at scale." + "Contact Sales →"; tidak ada baris copyright (sesuai laporan).
- Amsterdam: hero "Amsterdam" "Jan 27" + seluruh agenda (11:00 AM … 3:30 PM), pembicara Tomas Reimers / Lauren Tan / Murali Suriar / Luís Tavares, seluruh FAQ (termasuk "Kestrel Works 23 on the Road events are free to attend, but space is limited."), form registrasi statis dengan seluruh field.
- Animasi §8A: session carousel berfungsi; scroll reveal diterapkan; hover "Sign up" ditandai BELUM TERAMATI dan tidak dibuat sebagai animasi.
- Kontradiksi dipertahankan apa adanya: "Fa[rhan" (Speakers) vs "Farhan Thawar" (carousel); gambar blank load 1 vs pola titik oranye Sydney setelah reload.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Judul sesi Claire Vo di "Session recordings" (hanya nama yang terlihat, judul terpotong).
- Efek hover tombol "Sign up for updates" (§8A baris 2).
- Durasi / easing semua animasi (tidak tercatat; gallery-marquee-item-slide-up 1s, fade-in .14s, navItem .25s adalah animasi komponen lain, bukan carousel sesi atau reveal scroll).
- Tujuan tautan "Watch the full playlist", "Contact Sales →", "Sold out" / "Apply" kartu kota (kecuali Amsterdam), "Cookie Policy", "Privacy Policy", "Terms of Service".
- Lebar maksimum, padding sisi, dan radius sudut (tidak diukur).
- Tablet dan mobile: not verified.
- Tidak ada animasi looping atau auto-play yang teramati; hero scribble statis — JANGAN dinyatakan situs asli tanpa animasi lain di luar yang teramati.
