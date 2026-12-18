# Laporan Beda — Civic Press Lab (gabungan No. 792)

Perbandingan antara situs asli (laporan inspeksi batch 119) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Teks sudut tetap | Kiri atas "Plastikman & Chilly Gonzales", kanan atas "Civic Press Lab", kiri bawah "Listen | Buy", kanan bawah "Turbo Recordings" (di section cerita "Links | Credits") | Dibangun fixed di keempat sudut; kanan bawah berubah jadi "Links | Credits" saat section cerita terlihat | Tidak |
| 2 | #1 hero | Persegi hitam | Persegi hitam vertikal tinggi di tengah; tanpa gambar/gerak di kedua load | Placeholder berlabel "HERO — PERSEGI HITAM" | Tidak — §11 |
| 3 | #2 pengantar | Heading | "Turbo Recordings presents its grandest achievement yet, a reimagining of Plastikman's 1998 magnum opus 'Civic Press Lab', transformed as a new collaborative composition between original artist Richie Hawtin and sad musical genius Chilly Gonzales." + baris miring rilis | Dibangun apa adanya di halaman putih | Tidak |
| 4 | #3 video | Still video | Still gelap industrial (pria berbaju hitam di ruangan beton dengan pipa) + "Audio" putih di tengah | Placeholder berlabel dengan deskripsi gambar + "Audio" | Tidak — video asli tidak bisa dipakai |
| 5 | #4 carousel | Foto + counter | Foto hitam-putih dua pria di tepi danau berkabut + "1 — 3"; gambar blank abu-abu pucat lebih dari 8 detik sebelum termuat; kontrol next-slide tidak memajukan carousel | Placeholder berlabel + "1 — 3"; tombol next-slide diklik tetap di "1 — 3"; gambar tampil langsung tanpa delay blank | Tidak — §8A r2 BELUM (loading); §11 |
| 6 | #5 tracklist | Daftar lagu | Dua kolom A1–F2 (12 lagu), "01.04.2022", "3LP Vinyl", baris rilis, baris recycled materials, foto sleeve vinyl miring | Dibangun apa adanya; sleeve diganti placeholder berlabel | Tidak |
| 7 | #6 cerita | Kolom tahun | "The 30-year story of 'Civic Press Lab'" + pengantar + kolom 1992, 1998, 2007, 2018, 2020, 2022 + penutup "Now, forget the story. Forget the words. Listen." | Dibangun apa adanya, termasuk typo ganda "modern modern" di 2018 | Tidak |
| 8 | #6 cerita | Bagian 2020 | Terpotong di fold ("...and then once finished"); lanjutannya dikutip dari closing view | Disajikan utuh dengan sambungan dari closing view ("for each of the tracks. A thousand light bulbs flash. … Destiny calls." + paragraf Hawtin mix) | Tidak — §11 |
| 9 | Halaman link | "Listen | Buy" | Membuka https://civicpresslab.example di tab baru (halaman eksternal) | Dibangun sebagai tautan keluar ke alamat itu; halaman link TIDAK dibangun sebagai view | Tidak — didokumentasikan, bukan dibangun (§9) |
| 10 | Homepage | Hover | Hover link utama, kontrol carousel, video, kolom cerita: tanpa perubahan terlihat | Tanpa efek hover | Tidak — §8A r4 BELUM |
| 11 | Homepage | Scroll snap | Section snap layar penuh, hash #1→#6 | Section setinggi satu layar, scroll biasa tanpa snap | Tidak — §8A r1 BELUM (scroll snap = perilaku scroll) |
| 12 | Halaman link | Baris cookie footer | "This page may contain affiliate links.", "By using this service, you agree to the use of cookies. Click here to manage your permissions." | TIDAK dibangun — teks hanya di §12 spec | Tidak — §12 saja |

## Yang tidak bisa direplika (dan kenapa)

- §8A 0/5 — TIDAK ADA fill terminal. Semua nilai terminal (video scale-in 1500 ms, hover link 500 ms, transisi slide 500 ms, fade section 2000 ms) adalah terminal-only dan tidak dipakai sebagai durasi build; build tanpa animasi durasi apa pun.
- Koreksi terminal: Scrollify dipanggil tanpa opsi (default library 1100 ms bukan nilai situs); slider carousel autoplay false (data-delay 4000 tidak berjalan).
- Hero #1 persegi hitam tanpa gambar/gerak — placeholder berlabel.
- Gambar carousel blank lebih dari 8 detik — loading tidak direplika; placeholder tampil langsung.
- Halaman link eksternal civicpresslab.example — didokumentasikan di §9, bukan dibangun sebagai view.
- Gambar/foto asli (still video, foto carousel, sleeve vinyl, cover art halaman link) tidak bisa dipakai — placeholder berlabel.
- Baris cookie footer halaman link hanya di §12 spec, tidak dibangun.
