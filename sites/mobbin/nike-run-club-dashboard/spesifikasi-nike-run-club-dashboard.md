# Spesifikasi — OrbitConsole Run Club iOS Dashboard (batch 274, #1367, Mobbin)

- Mobbin: https://orbitconsole.example
- Judul halaman Mobbin: "OrbitConsole Run Club iOS Dashboard Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: peta gaya aplikasi peta standar memenuhi kira-kira dua pertiga atas layar; panel bottom-sheet putih menutupi kira-kira sepertiga bawah (kotak stat + grafik elevasi). Sudut atas dan bawah membulat. Home indicator ada (bar hitam pendek di bawah).

## §2 Header & footer
- Status bar (tepi atas, langsung di atas latar peta): kiri "9:41" hitam tebal (dengan titik dua), diikuti langsung di kanannya panah layanan lokasi hitam kecil; kanan bar sinyal seluler (empat bar menaik), ikon kipas Wi-Fi, dan ikon baterai horizontal (outline hitam, terisi hitam), semuanya hitam. Tidak ada persentase baterai yang ditampilkan. Tidak ada notch dan tidak ada Dynamic Island yang terlihat.
- Tidak ada tab bar di layar OrbitConsole itu sendiri; tidak ada home-screen, header aplikasi, judul lari, tanggal, jarak, durasi, kalori, atau nama pengguna di layar. Tidak ada tombol Start/Pause/Stop, Share, Save, atau kembali di dalam gambar ponsel.
- Home indicator: ADA — bar horizontal hitam pendek dan tebal, di tengah di paling bawah layar, tepat di atas tepi bawah membulat.

## §3 Bagian layar
- Peta gaya aplikasi peta standar yang terang, dalam abu-abu pucat/off-white dengan grid jalan, area taman hijau muda, dan ikon tempat kecil. Rute adalah garis gradien tebal yang berjalan dari kiri bawah ke kanan atas, berubah dari hijau/kuning di awal melalui oranye ke merah di akhir. Titik lingkaran hijau kecil menandai awal rute di kiri bawah peta.
- Kanan atas, tumpang tindih dengan peta: tombol lingkaran hitam dengan "X" putih (tombol tutup). Tepat di kirinya ada label pill putih kecil "2 mi", dengan titik merah kecil di atasnya yang menandai akhir rute.
- Di tengah rute, label pill putih kecil "1 mi".
- Label peta, persis sebagaimana ditampilkan (beberapa redup/kecil): di atas, diagonal "SANTA MONICA BLVD" dan "SAWTELLE"; di tepi kiri, terpotong "ORTHEAST" dan "Joe's"; "OLYMPIC BLVD", "PICO", "SUNSET PARK"; kanan-tengah, ikon pesawat biru dengan "Santa Monica Airport (SMO)" berwarna biru; bawah-tengah, ikon golf hijau dengan "Penmar Golf Course"; kanan bawah, ikon oranye/kuning dengan "Crate & Co Wholesale"; tepi kanan bawah, terpotong "VENICE B…" (Venice Blvd); "MAR VISTA" di kanan. Satu huruf "K" di tepi kiri.
- Di bawah peta, panel bottom-sheet putih dengan drag handle abu-abu kecil di tengah (pill horizontal pendek) di tepi atasnya.
- Tiga kotak stat berjajar di panel putih:
  - Kiri, kotak putih dengan border abu-abu muda: "15'11"" dalam hitam tebal, dengan "Avg. Pace" abu-abu di bawahnya.
  - Tengah, kotak biru terang solid (tab yang terpilih): "36 ft" dalam putih tebal, dengan "Elevation" putih di bawahnya.
  - Kanan, kotak putih dengan border abu-abu muda: "0" dalam hitam tebal, dengan "BPM" abu-abu di bawahnya.
- Di bawah kotak stat, grafik elevasi di atas latar putih: garis biru dengan isi biru pucat di bawahnya, naik dari rendah di kiri ke lebih tinggi di kanan, dengan garis abu-abu yang lebih redup menyerupai skyline di belakangnya. Label sumbu-x adalah "1" (tengah, di bawah kotak biru) dan "2" (kanan). Di kanan atas grafik, berwarna biru: "192 ft" pada satu baris dan "Max" di bawahnya. Di kiri bawah grafik, berwarna biru: "14 ft" pada satu baris dan "Min" di bawahnya.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- "X" (tombol tutup), "2 mi", "1 mi".
- Label peta: "SANTA MONICA BLVD", "SAWTELLE", "ORTHEAST", "Joe's", "OLYMPIC BLVD", "PICO", "SUNSET PARK", "Santa Monica Airport (SMO)", "Penmar Golf Course", "Crate & Co Wholesale", "VENICE B…", "MAR VISTA", "K".
- Kotak stat: "15'11"", "Avg. Pace", "36 ft", "Elevation", "0", "BPM".
- Grafik: "192 ft", "Max", "14 ft", "Min", "1", "2".
- TIDAK ADA H1 di layar — layar hanya berisi peta + kotak stat + grafik; label "Avg. Pace"/"Elevation"/"BPM" adalah label, BUKAN heading.

## §5 Formulir
- Tidak ada kolom input. Tombol tutup "X" dan tiga kotak stat (tab) adalah interaksi layar.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" + panah lokasi (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Peta + rute gradien (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Label mil "1 mi" / "2 mi" + tombol tutup "X" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Label peta ("SANTA MONICA BLVD", "SAWTELLE", "OLYMPIC BLVD", "PICO", "SUNSET PARK", "Santa Monica Airport (SMO)", "Penmar Golf Course", "Crate & Co Wholesale", "MAR VISTA", "ORTHEAST", "Joe's", "VENICE B…") (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Kotak stat "15'11" Avg. Pace" / "36 ft Elevation" / "0 BPM" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Grafik elevasi + "192 ft Max" / "14 ft Min" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (peta dan grafik elevasi dibangun sebagai teks/panel CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "OrbitConsole Run Club iOS Dashboard Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Dashboard", "Charts", "Tab", pill "See similar" (UI Mobbin), bagian "Explore similar screens". Tag "Tab" milik Mobbin merujuk pada klasifikasinya, bukan pada tab bar yang terlihat di gambar ini.
- Terminal: halaman Mobbin terdownload (410.086 byte) — CSS-nya milik Mobbin, bukan layar OrbitConsole Run Club, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Tidak ada H1 di layar; kotak stat dan label peta adalah teks statistik/label, BUKAN heading dan BUKAN durasi. Penanda mil "1 mi"/"2 mi", "15'11" Avg. Pace", "36 ft Elevation", "0 BPM", "192 ft Max", "14 ft Min", dan sumbu "1"/"2" adalah teks statistik, BUKAN durasi (unit/arti penuh sumbu "1" dan "2" tidak bisa ditentukan dari gambar — tampak seperti penanda mil, tetapi gambar tidak melabelinya demikian).
- Label peta yang terpotong di file sumber Mobbin itu sendiri ("ORTHEAST", "Joe's", "VENICE B…", "K") dibangun persis sebagaimana terpotong; nama lengkap TIDAK ditebak. Beberapa nama jalan/tempat kecil di peta redup dan hanya sebagian terbaca; garis latar abu-abu di grafik elevasi tidak punya nilai yang terbaca.
- Panah mouse-pointer di area grafik adalah pointer browser live, TIDAK dibangun.
- Tidak ada tab bar di layar OrbitConsole itu sendiri (tab bar hanya terlihat di kartu aplikasi kebugaran lain terpisah di carousel layar serupa, bukan di layar OrbitConsole).
