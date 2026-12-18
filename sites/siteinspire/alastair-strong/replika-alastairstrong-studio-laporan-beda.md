# Laporan Beda — Nolan Reyes Collective (nolanreyescollective.example)

- Nomor gabungan: 471 (DPS-500 #271), SiteInspire.
- Sumber: laporan inspeksi batch 55 (observasi live 28 Nov 2026) + inspeksi terminal batch 55.
- Build: `index.html` — satu file mandiri (CSS/JS inline, tanpa aset eksternal, tanpa gambar).

## Yang direplika

1. Cover split layar penuh: putih di kiri, hitam di kanan, monogram "NRC" di tengah — tampil statis, tanpa animasi splash.
2. Header fixed: "NRC" kiri; "SELECTED / CATALOGUE / INFO" di atas, dengan titik solid penanda halaman aktif.
3. Daftar work satu kolom sesuai urutan teramati: "HOWARDIAN HILLS", "STILL LIFE" "[ 8 ]", "HORSES" "[ 13 ]", "TEMPO HAUSER", "TRUE BALANCE", "NIMBUS", "ORCHARD", "THE BALMORE", "222DERMA", "HERMIONE", "MACROSOFT", "1975 STUDIO", "FILM" — tiap bagian dengan judul besar dan deretan placeholder foto berlabel.
4. Halaman Info sebagai tampilan kedua di file yang sama (tautan "INFO" di header): "Nolan Reyes Collective", "PHOTOGRAPHER + DIRECTOR", kedua paragraf verbatim, "CO-FOUNDER OF HORSES.", "hello@nolanreyescollective.example", "INSTAGRAM", daftar "CLIENTS" (14 nama), daftar "PUBLICATIONS" (11 nama), "IMPRINT", dan wordmark raksasa "NolanReyesCollective" di bawah.
5. Tidak ada footer konvensional — homepage berakhir pada "FILM", sesuai observasi.

## Yang tidak direplika / berbeda

1. Semua foto proyek adalah placeholder abu-abu muda berlabel, bukan gambar asli; placeholder tetap terlihat sebagai kotak abu-abu (sesuai keadaan foto saat scroll cepat di observasi).
2. Tidak ada animasi splash 3.5s di build — observasi browser menunjukkan cover tampil statis tanpa gerakan, jadi nilai CSS `swipeOut 3.5s` / `counter 3.5s` / `fadeOut 500ms` hanya tercatat di section INSPEKSI TERMINAL prompt.md dan tidak dipakai di build maupun di §8A.
3. Tidak ada fade-in konten maupun perubahan hover di build — sesuai observasi (tidak ada perubahan yang terlihat); nilai CSS `transition: ease 500ms opacity` dan `transition: ease color 300ms` hanya tercatat di INSPEKSI TERMINAL.
4. Hitungan bracket hanya ada untuk "STILL LIFE" ("[ 8 ]") dan "HORSES" ("[ 13 ]"); proyek lain tanpa hitungan, sesuai yang teramati.
5. Tidak ada banner cookie/consent di build — tidak ada yang terlihat di observasi.
6. Durasi animasi: semua "tidak tercatat" di §8A (0/3 terverifikasi).
7. Hanya ukuran desktop yang diobservasi; tampilan lain tidak terverifikasi.
