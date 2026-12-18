# Spesifikasi Replika 1:1 — Cinder Press Craft — https://cinderpresscraft.example

Gabungan No. 588 (DPS batch 78, CSSDA; DPS #388). Diobservasi live 28 Nov 2026 (laporan inspeksi batch 78; keputusan §8A 28 Nov ~05:54 Makkah), browser cloud, desktop, homepage dimuat 2×, di-scroll atas–bawah, hover 2×, reload 1×, second view dibuka (klik "CONTACTS", dialog pager, URL sama). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie modal yang terlihat.

## 1. Identitas

- Nama situs: Cinder Press Craft (cinderpresscraft.example).
- URL: https://cinderpresscraft.example
- Jenis: situs portofolio personal interaktif berbentuk ruangan (kamar dengan TV CRT), satu view tetap full-screen + dialog CONTACTS di URL yang sama.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Satu ruangan tetap full-screen; TIDAK ada scroll vertikal normal.
- TV CRT di tengah; nama terhalang di kiri atas; baris atas tengah berganti kata; "CONTACTS" / "SOUND OFF" kanan atas; jam "BCN" vertikal di tepi kiri; "IP NOTICE" vertikal di tepi kanan; caption tulisan tangan di bawah tengah; "0/18 MEMORIES FOUND ↗" / "EXPLORE THE TV" kanan bawah; "AUTO SEARCH.." / peran kiri bawah.
- Navigasi lewat objek di ruangan (televisi, contacts, memories).
- Urutan halaman: loader auto-search (static TV + nomor channel berputar) — ruangan fade in — dialog CONTACTS (second view, URL sama).

## 3. Warna

- Kayu cokelat gelap, lampu hangat, layar televisi biru pekat, teks kecil abu-abu pucat, caption tulisan tangan.
- Dialog CONTACTS: layar hijau-abu pager.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Teks UI kecil memakai huruf sans-serif biasa.
- Caption bawah tengah memakai huruf tulisan tangan (script).
- Layar TV/pager memakai huruf monospace ala terminal.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Ruangan satu view tetap full-screen, tanpa scroll vertikal.
- TV di tengah; teks-teks kecil di tepi dan sudut layar.
- Dialog CONTACTS menutupi tengah ruangan yang digelapkan.

## 6. Komponen

- Layar TV biru: "PLAY" / "SP" / "CH02".
- Nomor channel di atas ruangan: "CH 07" / "CH 08" / "CH 10" (berubah saat auto-search).
- Baris atas tengah: "OPEN FOR NEW MISSIONS" / "OPEN FOR NEW PROJECTS" / "OPEN FOR NEW QUESTS" / "OPEN FOR NEW WEBSITES" (berganti).
- Jam tepi kiri vertikal: "BCN 03:42:09" (kemudian "03:44:26").
- "IP NOTICE" vertikal di tepi kanan.
- Objek ruangan: tote pink "In art we trust.", buku "MATRIX" dan "MUNCHKIN", buku merah "TOKYO STYLE", bola basket, trainers, kursi, figur kucing.
- Lingkaran putih "FLIP THROUGH THE CHANNELS" muncul di atas TV setelah scroll.
- Dialog CONTACTS: layar pager hijau-abu "EMAIL" / "1/3" / "Cinder Press Craft.sp[terpotong]", "PUT AWAY ×" di bawahnya.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Nama kiri atas terhalang: "D______ N______"
- Baris atas tengah: "OPEN FOR NEW MISSIONS" / "OPEN FOR NEW PROJECTS" / "OPEN FOR NEW QUESTS" / "OPEN FOR NEW WEBSITES"
- Kanan atas: "CONTACTS" / "SOUND OFF"
- Tepi kiri vertikal: "BCN 03:42:09" (kemudian "03:44:26")
- Tepi kanan vertikal: "IP NOTICE"
- Layar TV biru: "PLAY" / "SP" / "CH02"
- Nomor channel: "CH 07" / "CH 08" / "CH 10" / "CH 12"
- Kiri bawah: "AUTO SEARCH.." / "CREATIVE LOW_CODE DEVELOPER UX/UI DESIGNER"
- Caption bawah tengah (tulisan tangan, berganti): "Wait, what's that glowing screen?" / "Someone left the TV on." / "One more look around, then the TV." / "I could stay here all evening."
- Kanan bawah: "0/18 MEMORIES FOUND ↗" / "EXPLORE THE TV"
- Objek ruangan: tote "In art we trust.", buku "MATRIX", buku "MUNCHKIN", buku merah "TOKYO STYLE", bola basket, trainers, kursi, figur kucing
- Lingkaran putih: "FLIP THROUGH THE CHANNELS"
- Dialog CONTACTS: "EMAIL" / "1/3" / "Cinder Press Craft.sp[terpotong]" / "PUT AWAY ×"

## 8. Animasi

- Load: TV static/noise memenuhi layar, nomor channel berputar (CH 07/08/10/12) di bawah "AUTO SEARCH..", lalu ruangan fade in.
- Live: jam "BCN" tepi kiri tick per detik (03:42:09→03:44:26).
- Live: baris atas tengah "OPEN FOR NEW …" ganti kata (MISSIONS / PROJECTS / QUESTS / WEBSITES).
- Hover objek ruangan 2×: caption tulisan tangan bawah tengah berganti per objek (swap teks instan).
- Scroll TV: lingkaran putih "FLIP THROUGH THE CHANNELS" muncul di atas TV.
- Hover "CONTACTS" dan "MEMORIES FOUND" 2×: tidak ada perubahan warna.
- Tidak ada durasi animasi yang terukur dari observasi browser — semua durasi "tidak tercatat", kecuali yang terisi dari inspeksi terminal di §8A.

### 8A. Animasi per baris

1. Load — TV static/noise + nomor channel berputar (CH 07/08/10/12) di bawah "AUTO SEARCH..", lalu ruangan fade in — Terverifikasi — loader fade 0.45 detik ease; static mtRoll 3.2 detik linear infinite, mtFlicker 2.6 detik steps(1), mtJitter 4 detik steps(1) — Static TV + channel berputar saat load, ruangan fade in
2. Live — jam "BCN" tepi kiri tick per detik (03:42:09→03:44:26) — Terverifikasi — tidak tercatat — Jam JS nyata, tick per detik
3. Live — baris atas tengah "OPEN FOR NEW …" ganti kata (MISSIONS/PROJECTS/QUESTS/WEBSITES) — Terverifikasi — 0.38 detik steps(1) — Kata berganti dengan glitch
4. Hover objek ruangan — caption tulisan tangan bawah tengah berganti per objek — BELUM — tidak tercatat — Swap teks instan
5. Scroll TV — lingkaran putih "FLIP THROUGH THE CHANNELS" muncul — BELUM — tidak tercatat — Kemunculan lingkaran saat scroll
6. Hover "CONTACTS" / "MEMORIES FOUND" — tidak ada perubahan — BELUM — tidak tercatat — Di-hover 2×, tidak ada perubahan

Terverifikasi: 3 animasi. BELUM: 3 animasi.

## 9. Halaman kedua

- Second view: klik "CONTACTS" membuka dialog pager besar di tengah ruangan yang digelapkan, URL sama (bukan navigasi).
- Isi dialog (verbatim): layar hijau-abu "EMAIL" / "1/3" / "Cinder Press Craft.sp[terpotong]", dengan "PUT AWAY ×" di bawahnya (menutup dialog).
- Klik "Check out the project" (01/05) dilaporkan tertutup — tautan itu tersembunyi sampai televisi dijelajahi; halaman proyek TIDAK teramati dan TIDAK dibangun (§12).
- Tidak ada halaman lain yang dibuka.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- PARTIAL: halaman proyek TIDAK teramati (tautan tertutup sampai TV dijelajahi) — dicatat di §12.
- TIDAK ADA H1 polos — nama terhalang "D______ N______" (§12), JANGAN dilengkapi.
- Email di dialog CONTACTS terpotong: "Cinder Press Craft.sp[terpotong]" (§12), JANGAN dilengkapi.
- "0/18 MEMORIES FOUND" adalah teks state (0/18) — dibangun sebagai teks, bukan counter live.
- Ruangan adalah satu view tetap full-screen; TIDAK ada scroll vertikal.
- Jam "BCN" adalah jam JS nyata yang tick per detik; di build jam JS nyata tick per detik (zona Barcelona).
- KONFLIK observasi-vs-kode: CSS memiliki `.memories:hover` translateY(-3px) 0,3 detik + `.topright a:hover` opacity 0,7, tapi observasi browser tidak melihat perubahan pada "CONTACTS"/"MEMORIES FOUND". Baris §8A (f) tetap BELUM; durasi CSS itu TIDAK dipetakan ke §8A dan hanya tercatat di section INSPEKSI TERMINAL pada prompt final. Kedua catatan dicatat apa adanya, jangan direkonsiliasi.
- Nilai terminal-only (terukur di CSS, BUKAN isi kolom Durasi §8A — kolom §8A baris (d) dan (e) tetap "tidak tercatat"): transisi huruf caption `.thought` 0,35 detik (masuk) / 0,2 detik (keluar); lingkaran `.tag` fade 0,35 detik + teks membesar 0,45 detik. Nilai-nilai ini hanya tercatat di section INSPEKSI TERMINAL pada prompt final, tidak dipakai sebagai durasi build.
- Interval pergantian nomor channel (CH 07→08→10→12) dan interval ganti kata baris atas adalah JS — tidak terukur dari CSS; di build memakai interval stand-in yang diungkap di sini dan di laporan-beda: channel berganti tiap 0,6 detik, kata atas berganti tiap 4 detik.
- Pemetaan objek ruangan ke caption spesifik TIDAK tercatat di laporan — di build, hover atas objek mana pun mengganti caption ke caption berikutnya dari empat caption yang teramati, secara instan (tanpa transisi); perilaku urutan ini adalah stand-in, diungkap di sini dan di laporan-beda.
- Layar TV adalah layar biru statis di screenshot; tidak ada video yang terlihat diputar — di build TV memakai placeholder berlabel, tanpa pemutaran.
- Objek ruangan dibangun sebagai daftar objek berlabel, bukan gambar asli.

## 12. Yang TIDAK direplika / tidak teramati

- Halaman proyek (tautan "Check out the project" 01/05 tertutup) — tidak teramati dan tidak dibangun.
- Nama lengkap di kiri atas — terhalang "D______ N______"; tidak dilengkapi.
- Email lengkap di dialog CONTACTS — terpotong "Cinder Press Craft.sp[terpotong]"; tidak dilengkapi.
- Tidak ada cookie modal, pop-up, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
- Tidak ada harga, tanggal, atau teks cookie yang teramati.
