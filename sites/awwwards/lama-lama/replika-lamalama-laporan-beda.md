# Laporan Beda — Henrik Solberg Nine

- **URL:** https://henriksolbergnine.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-30-awwwards (laporan-inspeksi-batch-30.md) + replika-lamalama-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://henriksolbergnine.example): preloader hitam + persentase menghitung naik, header (bar pill hitam "hs." + label tengah + hamburger; pill "GET IN TOUCH" + foto "nils"), hero video background + heading stagger ("WE MAKE BRANDS IMPOSSIBLE TO IGNORE." + body), "FEATURED WORK" (7 proyek + jumlah gambar + body, carousel), "WHAT WE DO" (intro + 4 layanan), "HAPPY CLIENTS" (marquee 7 nama klien diulang 4×), "LUMA TALK", seksi kantor ("BASED IN THE BEATING HEART OF SOLHAVN" + "93 %"), kontak ("BRIEF US SOMETHING." + "START A PROJECT" / "SCHEDULE A CALL" + telepon + form, tidak dikirim), bar bawah tetap (jam live Henrik Solberg Nine berdetak), dan widget video melayang "THIS IS US".
- Build juga mereplika HALAMAN KEDUA "Work" (https://henriksolbergnine.example) sebagai view terpisah dalam satu file: preloader persentase, heading "[ NOTHING MORE, NOTHING LESS ]" / "WORK THAT JUST WORKS", 42 entri proyek dengan tag + jumlah gambar + body yang tercatat (termasuk body Lorem ipsum "Nook" verbatim), pill filter sticky ("ALL" terpilih + 6 kategori + "[ 42 ]"), dan blok kontak "BRIEF US SOMETHING." yang sama.
- §8A spek ↔ prompt final: IDENTIK (prompt final meng-embed file spesifikasi yang sama; diverifikasi byte-per-byte).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya sans-serif generik + monospace generik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Preloader | Layar hitam + persentase besar di tengah (tertangkap "5%" / "77%" homepage; "4%" / "54%" halaman Work) | Overlay hitam dengan angka yang menghitung 0→100 lalu memudar, di kedua view | Angka yang tertangkap adalah snapshot tengah hitungan; hitungan naik dipertahankan. Waktu hitung adalah implementasi, bukan durasi teramati. |
| 2 | Video background hero | Video layar penuh yang bergerak; load pertama awan badai gelap, reload pola cairan glitter biru, hitam dan emas | Panel deskriptif layar penuh yang bergantian menampilkan salah satu dari dua deskripsi video teramati di tiap load ("[video: awan badai gelap]" / "[video: pola cairan glitter biru, hitam dan emas]") | Tanpa aset eksternal; tidak ada video yang dikarang. |
| 3 | Label tengah bar atas | Berubah saat scroll dan antar load: "NICE ENTRANCE" (load pertama), "LET'S DO DAMAGE" (reload), "THE REAL SECRET SAUCE" (tengah halaman), "SLIDE INTO OUR INBOX" (seksi kontak) | Label berubah mengikuti seksi saat scroll, dalam urutan teramati: hero "NICE ENTRANCE", featured "LET'S DO DAMAGE", tengah halaman "THE REAL SECRET SAUCE", kontak "SLIDE INTO OUR INBOX" | Hanya "THE REAL SECRET SAUCE" dan "SLIDE INTO OUR INBOX" yang terikat seksi di laporan; pemetaan dua label pertama adalah penugasan dalam urutan teramati, dicatat di spek §12. |
| 4 | Jam live | "[ ● 12 : 13 : 46 ]" (load pertama) dan "[ ● 12 : 16 : 25 ]" (reload), waktu Solhavn, berdetak tiap detik | Jam live zona waktu Europe/Henrik Solberg Nine yang berdetak tiap detik, format "[ ● HH : MM : SS ]" | Angka yang tampil adalah jam Henrik Solberg Nine saat ini; dua angka di laporan adalah snapshot saat observasi. |
| 5 | Menu hamburger | Menu terbuka di atas hero yang blur; isi menu TIDAK tercatat di laporan | Hamburger membuka overlay di atas hero yang blur berisi catatan "[isi menu tidak tercatat di laporan observasi]" + link "Work" yang berfungsi (halaman Work dicapai lewat navigasi situs sendiri) dan link "Home" untuk kembali; logo "hs." di header juga kembali ke homepage saat diklik | Tidak ada label menu yang dikarang; link "Work"/"Home" adalah navigasi antar-view dalam satu file. |
| 6 | Kata berputar Vikings | Dua bentuk tercatat: "Fans don't just see history. They it." (kata "experience" hilang di dua capture) vs "They experience it." (lengkap di screenshot dan capture lain) | Kalimat lengkap ditampilkan, kata "experience" dalam span yang memudar secara berkala (meniru kata berputar yang kadang absen) | Kedua bentuk dicatat di spek §12; kalimat lengkap adalah yang terkonfirmasi di screenshot. |
| 7 | Foto proyek & kantor | Foto/visual case portrait dan landscape; foto kantor di samping angka "93 %"; isi foto tiap proyek tidak dideskripsikan (hanya jumlah gambar) | Panel deskriptif per proyek ("[foto case — 10 gambar]" dst.) dan panel deskriptif foto kantor | Tanpa aset eksternal; tidak ada deskripsi foto yang dikarang. |
| 8 | Marquee klien | Nama klien di marquee scroll, diulang empat kali | Strip marquee (animasi scroll CSS) berisi 7 nama klien diulang 4× persis | — |
| 9 | Kontradiksi jumlah | Pill filter "[ 42 ]" vs sekitar 40 kartu bernama yang bisa dihitung dari data halaman | Pill filter menampilkan "[ 42 ]" dan daftar memuat 42 nama proyek seperti tercantum di laporan, plus catatan kontradiksi di bawah daftar | Tidak direkonsiliasi; kedua sisi dicatat. |
| 10 | Body "Nook" | Placeholder Latin verbatim: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. …" | Body Lorem ipsum ditampilkan verbatim persis seperti di laporan | Bukan karangan — placeholder asli situs. |
| 11 | Form kontak | Field "What kind of project?" (checkbox Website, Branding, E-commerce, Marketing), "What's your name?", "Your email", "What is your company's name? (optional)", "What should we know?" — tidak diisi/dikirim | Form ditampilkan lengkap; tombol kirim data-dead (tidak ada pengiriman) | Sesuai observasi. |
| 12 | Warna | Latar hampir hitam, heading off-white/krem, label monospace dalam kurung, merah hangat sebagai aksen, pill hitam, pill "GET IN TOUCH" abu-abu terang, gambar bundar merah "THIS IS US" | Nama warna CSS deskriptif saja (black, white, offwhite, lightgrey, red, dimgrey, grey, darkred) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |
| 13 | Judul tab | Homepage "Henrik Solberg Nine \| Creative Digital Agency Henrik Solberg Nine"; halaman Work "Work - Henrik Solberg Nine" | Judul tab berubah via JS saat ganti view | Sesuai aslinya. |
| 14 | "Unable to play media" | Banyak elemen video melaporkan "Unable to play media" di data halaman, meski video hero terlihat bergerak | Tidak ada pesan error di build; panel video deskriptif ditampilkan | Pesan error adalah artefak browser observasi, bukan konten halaman. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA isi menu hamburger — label menu tidak tercatat di laporan (overlay hanya berisi catatan + link "Work").
- TIDAK ADA isi foto tiap proyek — hanya jumlah gambar per proyek yang tercatat (panel deskriptif dipakai).
- TIDAK ADA efek klik "GET IN TOUCH", kontrol widget "THIS IS US" ("PAUSE" / "MUTE" / "Close video"), proyek featured, "SEE OUR OFFICE", "START A PROJECT" / "SCHEDULE A CALL", "Play the full Luma talk", filter Work, proyek Work, "PHOTOGRAM +" / "NETWORK +", toggle bahasa "EN ●—○ NL" — semua data-dead karena efek kliknya BELUM TERAMATI.
- TIDAK ADA pengiriman form kontak — form hanya ditampilkan.
- TIDAK ADA body untuk entri "Startwerk NEXT", "Alvera Impact Ventures", dan "10/10" — tidak tercatat di laporan.
- TIDAK ADA isi halaman di balik login — tidak ada login yang dibutuhkan.
- TIDAK ADA versi tablet/mobile — hanya desktop yang teramati (not verified).
