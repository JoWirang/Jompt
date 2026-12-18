# Spesifikasi Replika 1:1 — Rule & Space 42 (rulespace42.example)

- Nomor gabungan: 422 (DPS-500 #222)
- Sumber: Lapa
- Jenis: Studio pengecatan sepeda / custom bike paint (Belanda, NL/EN/FR).
- URL: https://rulespace42.example
- Diobservasi live: 27 November 2026 (batch 45, sekitar 19:11–19:31 UTC / 22:11–22:31 Asia/Riyadh). Homepage dimuat 2× (load awal + reload), scroll atas-bawah dan kembali, hover 2× pada elemen kunci, satu halaman kedua dibuka (Projecten — https://rulespace42.example). Tidak ada formulir yang diisi, tidak ada login yang dicoba, tidak ada banner cookie yang diterima atau ditutup.
- Status: hidup, tidak butuh login.

## 1. Identitas

- Nama situs: Rule & Space 42
- Deskripsi: studio pengecatan sepeda — "Bij Rule & Space 42 maken we van jouw fiets een kunstwerk."
- Bahasa tampilan: Belanda (dengan pilihan NL/EN/FR).
- Judul halaman: "Rule & Space 42" (logo tulisan tangan).

## 2. Peta Situs

- Homepage: https://rulespace42.example
- Halaman kedua yang dibuka: Projecten — https://rulespace42.example
- Navigasi: email "hello@rulespace42.example" (kiri, dengan "COLOR" dalam huruf pelangi), "NL EN FR" dan "MENU +" (kanan); tautan footer "Spuiten", "Projecten", "Over ons", "Contact".

## 3. Header & Navigasi

- Bar ticker oranye bergulir di paling atas; di bawahnya header hitam dengan email "hello@rulespace42.example" (dengan "COLOR" dalam huruf pelangi) di kiri dan "NL", "EN", "FR" plus "MENU +" di kanan.
- Teks ticker persis tidak terbaca karena bergerak — hanya §12; yang terkonfirmasi sebagai isi ticker adalah "hello@rulespace42.example" (berulang di ticker).
- Hover (masing-masing 2×): hover "SPUITEN" dan "BEKIJK PROJECTEN" tidak menghasilkan perubahan yang terlihat jelas (lihat §8A #4).
- "MENU" hanya di-hover, tidak diklik — overlay menu TIDAK dibuka (lihat §12); tidak ada menu terbuka yang dibangun.

## 4. Hero

- Latar gelap; tiga foto besar sepeda balap yang dicat berdampingan.
- Logo "Rule & Space 42" gaya tulisan tangan di tengah atas.
- Tombol: "SPUITEN" dan "BEKIJK PROJECTEN".
- Loading: load pertama — layar hitam polos hanya dengan ticker oranye di atas, lalu setelah menunggu sekitar 4 detik foto-foto hero dan teks muncul. Reload berperilaku sama (layar hitam, lalu hero). Pada beberapa paint, browser melaporkan beberapa gambar gagal dimuat/tidak tersedia dan menampilkan kotak hitam di tempat foto sepeda seharusnya; pada scroll berikutnya gambar yang sama termuat dan terlihat.

## 5. Bagian Homepage

- "KUNST OP WIELEN" — paragraf: "Bij Rule & Space 42 maken we van jouw fiets een kunstwerk. Met onze expertise in spuitwerk transformeren we jouw fiets tot een uniek meesterwerk dat perfect past bij jouw stijl en persoonlijkheid." [terpotong — paragraf berlanjut di luar tampilan teks yang terlihat; tidak dilengkapi].
- Strip horizontal kata-kata layanan: "DESIGN", "SPUITEN", "POLIJSTEN", "ASSEMBLEREN".
- "HOE HET WERKT" — bagian proses. Laporan observasi menyebut bagian ini "HET PROCES" — penyebutan itu TIDAK ADA di HTML statis (pencarian "HET PROCES" = 0 hasil; yang benar-benar ada adalah "HOE HET WERKT", judul menu + tombol, 3× di HTML, dengan tautan /proces) dan hanya dicatat di §12; build memakai "HOE HET WERKT". Isi teks bagian ini tidak dikutip verbatim dalam laporan — jangan dikarang (lihat §12).
- "OVER ONS" — isi teks bagian ini tidak dikutip verbatim dalam laporan — jangan dikarang (lihat §12).
- Review besar: "★★★★★", "DANKZIJ JULLIE ZIET MIJN FIETS ER ONGELOOFLIJK UIT!".
- "WAT ONZE KLANTEN ZEGGEN".
- "VEELGESTELDE VRAGEN" — bagian FAQ; jawaban-jawaban FAQ [terpotong] di tampilan teks dan tidak dikutip — jangan dilengkapi (lihat §12).
- Blok kontak "START JOUW PROJECT", tombol "NEEM CONTACT OP".
- Beberapa paragraf panjang [terpotong] di tampilan teks dan tidak dikutip selain heading-heading di atas.

## 6. Projecten (Halaman Kedua)

- URL: https://rulespace42.example
- Layout: header hitam dan ticker oranye yang sama, lalu grid lebar penuh foto-foto sepeda besar (tiga kolom), dengan tile yang di-hover tampak terang dan tile lain meredup, serta caption besar di bawah tile yang di-hover.
- Teks verbatim: "KOM OP TEGEN KANKER – GEERT DE VLIEGER", "hello@rulespace42.example", "NL", "EN", "FR", "MENU", "Wij gebruiken cookies", "AANPASSEN", "WEIGEREN", "ACCEPTEREN".
- Judul-judul proyek pada tile lain tidak terbaca sebagai teks (hanya muncul saat hover) dan tidak dikutip — jangan dikarang (lihat §12).
- Animasi: efek hover terang/redup di atas (lihat §8A #5); durasi tidak tercatat.

## 7. Footer

- Footer hitam dengan logo, navigasi, alamat, dan tautan sosial.
- Teks verbatim: "Rule & Space 42" (logo), "Spuiten", "Projecten", "Over ons", "Contact", "Paleizenstraat 153", "B-1030 Schaarbeek", "Brussel", "hello@rulespace42.example", "+32 475 29 70 33", "BTW BE 0757.727.347", "© Rule & Space 42 — All rights reserved".

## 8. Animasi & Interaksi

- Load: layar hitam lalu hero muncul (sekitar 4 detik) — keterlambatan muat, bukan fade terukur; durasi tidak tercatat (lihat §8A #1).
- Otomatis: ticker oranye — teks bergeser/bergerak horizontal; pemicu: load halaman; elemen: bar atas; efek: teks bergeser horizontal; durasi tidak tercatat (lihat §8A #2).
- Scroll: foto-foto proyek dan heading fade/slide in saat masuk viewport; pemicu: scroll; efek: foto dan teks fade/slide ke dalam tampilan; durasi tidak tercatat (lihat §8A #3).
- Hover "SPUITEN" dan "BEKIJK PROJECTEN" (masing-masing 2×): tidak ada perubahan yang terlihat jelas; durasi tidak tercatat (lihat §8A #4).
- Hover tile grid (halaman Projecten): tile yang di-hover menjadi terang, tile lain meredup; pemicu: hover; elemen: tile foto proyek; efek: perubahan kecerahan/redup; durasi tidak tercatat (lihat §8A #5).
- Tidak ada animasi looping lain selain ticker yang teramati.
- Banner cookie muncul kembali saat reload (teks hanya §12, tidak dibangun).

### 8A. Tabel Per-Animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Load: layar hitam lalu hero muncul (~4 detik) — keterlambatan muat, bukan fade terukur | Load, seluruh halaman | BELUM TERAMATI | tidak tercatat |
| 2 | Otomatis: ticker oranye — teks bergeser/bergerak horizontal | Otomatis, bar atas | TERVERIFIKASI | tidak tercatat |
| 3 | Scroll: foto proyek + heading fade/slide saat masuk viewport | Scroll, foto + heading | TERVERIFIKASI | tidak tercatat |
| 4 | Hover "SPUITEN"/"BEKIJK PROJECTEN": tidak ada perubahan terlihat | Hover, tombol hero | BELUM TERAMATI | tidak tercatat |
| 5 | Hover tile grid (halaman Projecten): tile terang, tile lain meredup (perubahan kecerahan tanpa gerakan terukur) | Hover, grid Projecten | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 2. Belum teramati: 3.

## 9. Warna & Tipografi

- Latar dan header hitam; ticker oranye terang dan tombol aksen oranye; teks krem/putih pucat; logo script gaya tulisan tangan berwarna putih; heading bagian huruf kapital condensed sangat tebal berwarna krem pucat; body sans-serif kecil yang bersih. Tidak ada kode warna atau nama font yang diberikan di sini.
- Warna dideskripsikan dengan kata-kata di sini; nilai terukur dari stylesheet (kode hex dan nama font) ada di section INSPEKSI TERMINAL pada prompt final — nilai itu berasal dari file CSS situs, bukan karangan. Perhatian: oranye ticker + tombol TIDAK terukur sebagai hex dari terminal (nilai variabel merek tidak ada di CSS yang dibedah) — jangan karang.

## 10. Halaman Kedua — Projecten

- URL: https://rulespace42.example (lihat §6 untuk seluruh teks).
- Animasi di sana: efek hover terang/redup pada tile; durasi tidak tercatat.

## 11. Responsif & Batasan

- Hanya ukuran desktop yang diobservasi; tampilan lain (tablet/mobile) tidak terverifikasi.
- Tidak ada formulir yang diisi, tidak ada login yang dicoba.
- Ticker oranye di build memakai animasi geser horizontal dengan durasi 20 detik per siklus sebagai stand-in simulasi — nilai asli tidak tercatat (tidak ada keyframes/durasi ticker di CSS situs; gerakan digerakkan JS/GSAP).
- Scroll reveal di build memakai transisi opacity + transform 600ms ease-out sebagai stand-in simulasi — nilai asli tidak tercatat (tidak ada animasi scroll-reveal di CSS situs; kemungkinan digerakkan GSAP ScrollTrigger).
- Layar hitam saat load di build: hero muncul setelah jeda singkat (layar hitam dengan ticker saja) — meniru keterlambatan muat yang teramati; jeda itu BUKAN durasi animasi dan §8A #1 tetap "tidak tercatat".
- Hover tile grid di build: tile yang di-hover menjadi terang, tile lain meredup — perubahan keadaan instan tanpa transisi, sesuai observasi (perubahan kecerahan tanpa gerakan terukur).
- Hover "SPUITEN"/"BEKIJK PROJECTEN" di build tidak memberi perubahan terlihat, sesuai observasi.
- Foto-foto sepeda di build berupa blok placeholder netral berlabel (tidak ada foto asli); tile Projecten yang diberi caption adalah "KOM OP TEGEN KANKER – GEERT DE VLIEGER" (satu-satunya judul tile yang terkonfirmasi).
- Banner cookie TIDAK dibangun (lihat §12).
- Semua tombol/tautan data-dead (tidak berfungsi); tidak ada elemen audio di build.

## 12. Catatan — Tidak Terverifikasi / Hanya §12

- Banner cookie — HANYA §12, TIDAK di build. Teks verbatim: "Wij gebruiken cookies", tombol "AANPASSEN", "WEIGEREN", "ACCEPTEREN". Banner berada di kanan bawah sepanjang kunjungan dan muncul kembali saat reload; dibiarkan tak tersentuh, tidak diterima atau ditutup.
- Nama bagian "HET PROCES" menurut laporan — HANYA §12, TIDAK dipakai sebagai heading. Frasa "HET PROCES" tidak ada di HTML statis (0 hasil); yang benar-benar ada adalah "HOE HET WERKT" (judul menu + tombol, 3× di HTML) dengan tautan /proces. Build memakai "HOE HET WERKT".
- Overlay menu TIDAK dibuka (tombol "MENU" hanya di-hover, tidak diklik) — BELUM TERAMATI; tidak ada menu terbuka yang dibangun.
- Teks ticker persis tidak terbaca (bergerak) — BELUM TERAMATI; jangan dikarang. Yang terkonfirmasi sebagai isi ticker hanyalah "hello@rulespace42.example" (berulang di ticker).
- Paragraf panjang dan jawaban FAQ [terpotong] di tampilan teks — BELUM TERAMATI, tidak dilengkapi.
- Isi teks bagian "HOE HET WERKT" dan "OVER ONS" tidak dikutip verbatim dalam laporan — BELUM TERAMATI, tidak dikarang.
- Judul proyek di tile Projecten lain hanya muncul saat hover — BELUM TERAMATI, tidak dikarang.
- Halaman "SPUITEN" tidak dibuka — BELUM TERAMATI.
- Beberapa foto gagal dimuat pada beberapa paint (kotak hitam di tempat foto) — perilaku loading browser, bukan animasi.
