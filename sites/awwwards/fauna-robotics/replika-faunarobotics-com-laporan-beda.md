# Laporan Beda — SignalOps (replika vs situs asli)

- **URL asli:** https://signalops.example
- **Halaman kedua:** /product — https://signalops.example
- **Tanggal observasi:** 27 Nov 2026, Env 1

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

- Video hero asli diganti placeholder frame statis berlabel "[video hero: workshop, robot Sprout hijau pucat bersendi kuning di atas meja]" — tanpa autoplay, tanpa video. Tombol "Play video" inert di replika (asli: video sempat "buffering" dan 0:00 di awal, lalu terlihat bermain).
- Logo "Trusted by" memakai placeholder berlabel "[logo partner — nama tidak teramati]" — nama-nama logo tidak teramati sebagai teks, jadi tidak ada nama yang ditulis.
- Carousel "Real robots, real fun" memakai delapan placeholder foto berlabel "[foto carousel 1–8]" — bukan foto asli; carousel maju horizontal dengan tombol.
- Foto dan video produk di halaman /product memakai placeholder berlabel; keempat video section di /product tidak bisa diputar di browser observasi ("Unable to play media.") dan di replika juga tidak diputar.
- Area hero /product tampil kosong krem di replika (sesuai screenshot observasi: area hero kosong krem, heading "Meet Sprout" tidak terlihat). Heading "Meet" / "Sprout" / "Creator Edition" TIDAK masuk build.
- Bentuk geometris olive, pink, mustard, dan teal di section platform memakai bidang warna polos (bukan bentuk asli persis).
- Tab industri homepage ("Retail", "Warehouse", "Healthcare", "Hospitality", "Research &education", "Entertainment &experiences") tampil sebagai label statis; pergantian isi tab tidak diimplementasikan karena isi per tab tidak teramati.
- Tab "Technical specifications" di /product bisa diklik untuk mengganti nilai yang tampil (nilai tiap tab tercatat di spesifikasi); tab "Fun" tidak memiliki nilai tercatat sehingga menampilkan catatan "nilai tidak tercatat di laporan".

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim homepage: "Home", "Product", "Company", "Careers", "News", "Request Robot", "Capable, safe, fun. Robots for everyone.", "Trusted by", "Create new experiences.", "Shipping today.", "Play video", "Sprout brings modern workflows to SignalOps, from idea to deployment with confidence.", "Human-like dexterity" beserta deskripsinya, "A platform, not a product." beserta deskripsinya, ketiga blok audiens, "A platform that does more" beserta deskripsinya, empat blok platform (termasuk "Whole-body teleoperation" yang tampil hanya sebagai judul, tanpa deskripsi), "From idea to deployment in days" beserta deskripsinya, "Explore industries" beserta deskripsinya, tab industri (termasuk "Research &education" dan "Entertainment &experiences" tanpa spasi), "Real robots, real fun", "Make it yours", "Battery, grippers, and software included", footer lengkap termasuk "SignalOps, building a world where robots operate everywhere peopledo." (tanpa spasi), "Designed in New York City.", "Assembled in America.", "© 2026 SignalOps Inc", "Privacy Policy", "Data Processing Addendum".
- Semua teks verbatim /product: section kemampuan beserta tombol-tombolnya, "Technical specifications" beserta tab dan nilai-nilainya, "Full specs (PDF)", "Technical report", "Make it yours", "Request Robot", footer "© 2026 SignalOps Inc".
- Tiga deskripsi /product yang terpotong disalin sampai titik potongnya ("ready for re", "bu", "minimized pinch po") — tidak dilengkapi.
- Kontradiksi dipertahankan: "Research &education" / "Entertainment &experiences" / "everywhere peopledo." tanpa spasi; video hero sempat "buffering" di awal observasi.
- §8A: 3 Terverifikasi (fade/naik masuk saat scroll, video hero bermain, carousel maju horizontal), 1 BELUM TERAMATI (hover "Request Robot" dan "Product").

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Efek hover pada "Request Robot" dan "Product" (2× tanpa perubahan jelas).
- Heading "Meet" / "Sprout" / "Creator Edition" di /product (tidak terlihat di screenshot — hanya §12).
- Gerakan keempat video section di /product ("Unable to play media.").
- Isi per tab industri homepage (tab tidak diklik).
- Nilai tab "Fun" di "Technical specifications".
- Durasi / easing semua animasi: tidak tercatat.
