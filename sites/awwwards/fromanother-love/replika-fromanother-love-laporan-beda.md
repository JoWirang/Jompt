# Laporan Beda — sightlinelab.example (replika vs situs asli)

- **URL asli:** https://sightlinelab.example (redirect ke https://sightlinelab.example)
- **Halaman kedua:** /work — https://sightlinelab.example
- **Tanggal observasi:** 27 Nov 2026, Env 1

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

- Figur berjalan oranye di loader memakai bentuk sederhana dari bidang warna (bukan figur asli); loop jalan diimplementasikan sebagai gerakan naik-turun dan ayunan. Persentase loader di replika menghitung 0% → 100% dalam sekitar 3 detik (asli: terlihat 49% pada load pertama dan 99% pada reload; durasi loader tidak diukur).
- Gambar proyek (globe Bumi fromearth, lingkaran oranye bercahaya Oriens Lumina Walks, kepala biru, poster award) memakai placeholder berlabel — bukan gambar asli; tidak ada aset gambar eksternal.
- Globe Bumi yang berputar di featured work diimplementasikan sebagai lingkaran berlabel "[globe Bumi — fromearth]" dengan rotasi CSS; efek blend judul di atas gambar diimplementasikan dengan mix-blend-mode.
- Transisi ke halaman Work dipercepat: layar biru gelap solid menutupi halaman sekitar 2 detik di replika (asli: sekitar sepuluh detik).
- Poster hijau keempat di Awards tampil sebagai placeholder sebagian di luar layar kanan (sesuai observasi: poster keempat sebagian di luar layar).
- Tombol "Deny" / "Allow" di cookie banner inert di replika (asli: tidak diklik saat observasi; banner tetap terlihat).
- Tombol "Menu" dan "Let's chat →" inert di replika (klik "Menu" tidak dideskripsikan di laporan observasi).
- Foto anggota tim memakai satu strip placeholder berlabel "[foto anggota tim — dilabel 'Anonymous' di halaman; nama tidak teramati]" — jumlah foto tidak tercatat di laporan, jadi tidak ada jumlah yang dikarang.
- Left rail memperbarui nomor dan label section aktif bersamaan di replika; lag transien yang teramati (angka 4 dengan label "Featured work") tidak direproduksi sebagai fitur — lag itu dicatat sebagai kontradiksi di spesifikasi §12.

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim homepage: "Menu", "Sightline Lab", "Let's chat →", "VN | CN | FR", "WE ARE AN ARTIST — LED CREATIVE", kata berputar "AGENCY" / "STUDIO" / "COLLECTIVE", "Since 2020", "Scroll", left rail 1–7, kedua paragraf About, keenam item "What we do", keenam proyek featured work beserta kategorinya, "VIEW ALL PROJECTS", "Our team" beserta paragrafnya, "They trust us" beserta 12 nama klien (termasuk "PeakRidge" tanpa spasi), "Awards" beserta 10 penghargaan, ketiga poster film ("Night Goggles / HALFTONE", "LOSS | 逝去", "NOW | 正念"), "We are on" beserta 10 nama media, footer lengkap ("Let's create something impact stories future together", "Start a brief", "Contact us", ketiga kantor beserta nomor telepon, "hello@sightlinelab.example", "Follow us", "193 Lantern Road, Hong Kong", "© 2027 All rights reserved.", "Sightline Lab"), cookie banner "We use cookies to enhance your experience." / "Deny" / "Allow".
- Semua teks verbatim /work: keenam filter beserta angkanya ("All projects 17", "CGI Production 13", "Brand Design 2", "Film 9", "Campaign 9", "Experiential 5").
- Kontradiksi dipertahankan: footer "© 2027 All rights reserved." (observasi 27 Nov 2026); "193 Lantern Road"; heading footer yang terbaca jumbled karena kata tengah berputar; lag angka/label left rail.
- §8A: 9 Terverifikasi (loader, kata hero berputar, latar berubah per section, featured work pinned, left rail, klien cascade diagonal, baris press, kata footer berputar, transisi ke Work), 1 BELUM TERAMATI (hover "VIEW ALL PROJECTS" dan thumbnail).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Efek hover pada "VIEW ALL PROJECTS" dan thumbnail proyek (2× tanpa perubahan jelas).
- "No work yet" di page text halaman Work (tidak terlihat di layar — hanya §12).
- Nama anggota tim (gambar dilabel "Anonymous").
- Teks laurel kecil di poster award (terlalu kecil, tidak teramati).
- Judul proyek sebagai teks di halaman /work (tidak tampil sebagai teks).
- Warna banner cookie (tidak tercatat di laporan).
- Durasi / easing semua animasi: tidak tercatat.
