# SPESIFIKASI REPLIKA — Atelier Nord Group

- URL: https://ateliernordgroup.example
- Jenis situs: Portofolio desainer produk digital / art director — satu layar gaya desktop-OS (SPA)
- Tanggal observasi: 27 Nov 2026 (04:00–04:09 +03), viewport desktop 1919×998; situs dibuka lalu di-reload sekali; scroll berulang (1, 2, 3, 5 dan 10 layar, delapan kali Page Down, End); kelima path dibuka di tab sendiri — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Atelier Nord Group
- URL: https://ateliernordgroup.example
- Jenis situs: Portofolio desainer produk digital — satu layar gaya desktop-OS (SPA)
- Tanggal observasi: 27 Nov 2026 (04:00–04:09 +03), viewport desktop 1919×998

## §2. PETA SITUS

Single-page app: kelima path memuat homepage yang SAMA — tanpa redirect, tanpa 404, judul browser tetap “Atelier Nord Group — Digital Product Designer”.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (satu layar) |
| Pricing | /pricing | Termuat — konten identik dengan homepage (SPA) |
| About | /about | Termuat — konten identik dengan homepage (SPA) |
| Blog | /blog | Termuat — konten identik dengan homepage (SPA) |
| Contact | /contact | Termuat — konten identik dengan homepage (SPA) |
| Careers | /careers | Termuat — konten identik dengan homepage (SPA) |

- JANGAN bangun pricing/about/blog/contact/careers.html terpisah dan JANGAN bangun 404.html (tidak ada 404 di situs asli).
- Header: logo “A” kotak ber-outline hitam di kiri atas; ikon LinkedIn, Dribbble dan Medium di kanan atas; bacaan tanggal/waktu live “Fri Nov 27” dan jam (04:01AM, kemudian 04:07AM–04:09AM seiring waktu berjalan).
- Tengah atas: timeline berbentuk pill dengan 1992 “My first computer”, 1998 “Started to learn coding”, 2007 “Got my first job as a designer”, 2026 “Present day” (titik hitam terisi, titik saat ini) dan 2077.
- Tepi kiri: tab vertikal hitam berbunyi “W.” di atas dan “Honors” tertulis vertikal di bawahnya.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih / off-white | #FAFAF8 | Latar hero |
| Hitam | #000000 | Loader, teks timeline, tab tepi |
| Abu-abu-putih sangat pucat | #EDEDEA | Huruf hero raksasa (kontras sengaja sangat rendah) |
| Merah-oranye | #FF5A2A | Ikon dock About |
| Ungu | #8B5CF6 | Ikon dock Gallery |
| Pink | #EC4899 | Ikon dock Reel |
| Biru | #3B82F6 | Ikon dock Experience |
| Oranye-kuning | #F59E0B | Ikon dock Awards |
| Teal | #14B8A6 | Ikon dock Book |
| Biru muda | #7DD3FC | Ikon dock Collaborations/Portfolio |
| Hijau | #22C55E | Ikon dock Contact |

## §4. TIPOGRAFI

- Hero: sans-serif uppercase tebal yang sangat besar, warna abu-abu-putih sangat pucat di atas putih, huruf sedikit blur/lembut di tepi (kontras sengaja sangat rendah).
- Loader: “Atelier Nord Group” / “PRODUCT DESIGNER” ber-outline besar.
- Body/header: sans-serif kecil.

## §5. LAYOUT UMUM

- Satu layar gaya desktop-OS: header di atas, hero tipografi raksasa mengisi viewport, dock desktop-OS di tengah bawah.
- Scroll TIDAK mengungkap section baru — hanya scroll-zoom/blur hero yang lambat.

## §6. URUTAN SECTION PER HALAMAN

Homepage (atas ke bawah): loader hitam → header (logo “A” + ikon sosial + tanggal/waktu live + timeline pill) → hero 4 baris tipografi raksasa → dock desktop-OS + tombol “Ask Atelier Nord Group”. TIDAK ADA section lain, TIDAK ADA footer yang terlihat saat scroll.

## §7. PER SECTION

### Loader
- Loader hitam: “Atelier Nord Group” / “PRODUCT DESIGNER” ber-outline besar, “88%” dan “Loading project data…” dengan progress bar tipis. Loader bertahan di 88% di beberapa observasi lalu hilang; durasi tidak tercatat.
- Replika: loader ditampilkan lalu hilang saat halaman selesai dimuat; durasi loader di replika adalah perkiraan praktis (tidak tercatat di situs asli — lihat §12).

### Hero
- Empat baris tipografi sans-serif uppercase tebal yang sangat besar dalam warna abu-abu-putih yang sangat pucat di atas putih, mengisi viewport: “Atelier Nord Group” / “Atelier Nord Group” / “PRODUCT” / “DESIGNER”. Kontras sengaja sangat rendah; huruf-hurufnya sedikit blur/lembut di tepi.
- Tidak ada headline lain, paragraf atau teks call-to-action yang terlihat di viewport.
- Scroll mendorong efek scroll-zoom/blur yang lambat: huruf-huruf raksasa membesar dan semakin blur, dan bentuk warna-warni kecil yang sangat blur (garis biru, kuning dan oranye) di tengah tumbuh sangat lambat.

### Dock bawah
- Di tengah bawah ada dock putih bulat gaya desktop-OS dengan delapan ikon app glossy berwarna: About (merah-oranye, “A”), Gallery (ungu, gambar), Reel (pink, play), Experience (biru, dokumen), Awards (oranye-kuning, medali), Book (teal, buku), Collaborations/Portfolio (biru muda, folder) dan Contact (hijau, amplop).
- Di kanannya ada tombol bundar putih terpisah “Ask Atelier Nord Group” (ditampilkan sebagai “…” dengan glow pelangi samar di screenshot).
- Label dock TIDAK terbaca jelas di screenshot — label dari konten halaman; replika menampilkan label dengan catatan.
- Setelah scrolling, label dock tidak lagi ditampilkan dan “Ask Atelier Nord Group” hanya muncul sebagai lingkaran “…”.
- App dock TIDAK dibuka saat observasi — konten di baliknya tidak terverifikasi; ikon dock non-fungsional di replika.

### Yang TIDAK terlihat saat scroll
- Scrolling tidak mengungkapkan section baru, heading, paragraf, grid proyek, footer atau blok contact. Menekan Home dan End tidak mengembalikan tampilan ke atas atau mencapai footer.
- Daftar konten halaman memang berisi footer (logo “A”, “↑ Desktop”, tautan LinkedIn/Dribbble/Medium yang berulang dan tanggal/waktu) dan lima tautan proyek — “Halo OS”, “Drive OS”, “Aubrey”, “Metaform” dan “Synthwave” — tetapi TIDAK SATU PUN yang terlihat di viewport 1919×998 di atas atau di titik mana pun saat scrolling. Jangan klaim terlihat (lihat §12).

## §8. KOMPONEN & INTERAKSI

- Jam/tanggal live ter-update (replika pakai jam JS live).
- Timeline pill: tombol tahun TIDAK diklik.
- Dock dan “Ask Atelier Nord Group”: tidak dibuka/diklik.
- Tautan LinkedIn, Dribbble, Medium, kelima tautan proyek, “W. Honors”, “↑ Desktop” tidak diklik.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Loader hitam 88% | Page load | Loader “88%” + “Loading project data…” bertahan di 88% di beberapa observasi lalu hilang | tidak tercatat | Terverifikasi |
| 2 | Jam/tanggal live | Page load | Tanggal/waktu live ter-update (“Fri Nov 27”, 04:01AM → 04:07–04:09AM) | tidak tercatat | Terverifikasi |
| 3 | Scroll zoom/blur hero | Scroll | Huruf raksasa membesar dan semakin blur; bentuk warna-warni kecil di tengah tumbuh sangat lambat | tidak tercatat | Terverifikasi |
| 4 | Video | Page load | TIDAK ADA video yang terlihat | 1 <video> tersembunyi di HTML mentah (opacity:0, tanpa autoplay — sumber render ASCII; reel utama iframe video eksternal) | TIDAK ada |
| 5 | Carousel | Page load | TIDAK ADA carousel atau slideshow autoplay | tidak tercatat | TIDAK ada |
| 6 | App dock | Klik | App dock tidak dibuka; konten di baliknya tidak terverifikasi | 250ms ease-out (winOpen — jendela dibuka dari dock) | BELUM terverifikasi |
| 7 | Tautan proyek | Klik | Lima tautan proyek (Halo OS, Drive OS, Aubrey, Metaform, Synthwave) tidak diklik | tidak tercatat | BELUM terverifikasi |
| 8 | Tombol tahun timeline | Klik | Tombol tahun timeline tidak diklik | tidak tercatat | BELUM terverifikasi |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 3 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.
## §9. ALUR

- Tidak ada form, keranjang, atau checkout.

## §10. RESPONSIF

- Hanya viewport desktop 1919×998 yang teramati; tampilan mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- TIDAK ADA harga atau angka uang di halaman mana pun. TIDAK ADA video, carousel, slideshow autoplay, dialog cookie, form, atau halaman terpisah (SPA). TIDAK ADA footer yang terlihat saat scroll.

## §12. YANG BELUM PASTI

- Durasi loader di replika adalah perkiraan praktis — di situs asli loader bertahan di 88% di beberapa observasi lalu hilang; durasi tidak tercatat.
- Footer dan lima tautan proyek (“Halo OS”, “Car OS”, “Aubrey”, “Metaform”, “Synthwave”) hanya ada di konten halaman, TIDAK terlihat saat scroll — jangan klaim terlihat; replika TIDAK membangun footer/proyek tersebut.
- Label dock TIDAK terbaca jelas di screenshot — label dari konten halaman.
- App dock dan tautan proyek TIDAK dibuka — konten di baliknya tidak terverifikasi.
- Tombol tahun timeline tidak diklik.
