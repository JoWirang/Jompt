# Laporan Beda — Camille Laurent One (camillelaurentone.example)

- **Situs:** https://camillelaurentone.example → https://camillelaurentone.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber perbandingan:** replika-cobloc-archi-spesifikasi.md vs index.html (build)
- **Catatan:** spek ditulis dari laporan inspeksi batch-20-cssda; build dibuat dari spek yang sama.

## 1. Yang sama persis (cocok dengan spek)

- Semua teks verbatim ada di build: teks intro "Bonjour. Nous sommes Camille Laurent One Architecture. Nous façonnons une architecture qui puise dans l'existant pour inventer de nouveaux récits." dan "Camille Laurent One Architecture. Cotonou Paris"; filter "TOUT", "RÉSIDENCES", "CAMPUS", "SIÈGES SOCIAUX", "HÔTELLERIE", "COMMERCES", "ÉQUIPEMENTS", "RÉHABILITATION"; strip bawah "2018—2026 Camille Laurent One", "France — Bénin", "ACCÈS CLIENT", "INSTAGRAM", "LINKEDIN"; "L'agence", "Manifeste", "PASSER L'INTRO".
- Panel cookie lengkap dengan teks verbatim "CE SITE UTILISE DES COOKIES ET VOUS DONNE LE CONTRÔLE SUR CEUX QUE VOUS SOUHAITEZ ACTIVER" dan tombol "PARAMÈTRES", "TOUT REFUSER", "TOUT ACCEPTER" + X.
- Halaman L'agence: heading "L'agence" + "FERMER"; paragraf intro lengkap; seksi "Notre histoire" dengan kedua sub-heading dan fragmen terpotongnya; "Équipe multidisciplinaire" (3 fragmen); "Domaines d'intervention" (teks pembuka + 8 item); "Expertises" (teks pembuka + 8 item); kedua founder dengan semua fragmen terpotongnya; heading tim (3 baris, termasuk "Chaqu…"); daftar tim 19 orang lengkap dengan typo asli "Ingenieur" dan "Assitante".
- Daftar 21 proyek lengkap (01 CAMPUS AGORA s/d 21 RÉSIDENCE 10) — tampil sebagai strip bawah kecil yang blur, sesuai pengamatan bahwa nama proyek hanya terlihat kecil dan blur di layar, bukan sebagai daftar yang terbaca.
- Pembacaan koordinat mouse live ("X:960 / Y:499" saat load, berubah mengikuti pointer) dan bentuk hero blur yang terdistorsi mengikuti mouse — keduanya berfungsi di build.
- Homepage satu viewport tetap, tidak bisa di-scroll — sesuai aslinya.
- Verifikasi teknis build: `node --check` lolos; nol kode hex; nol rgba/rgb; font-family hanya sans-serif generik.

## 2. Perbedaan / penyederhanaan (jujur)

### 2.1 Gambar hero diganti bentuk CSS blur
- Situs asli menampilkan dua foto proyek nyata (gedung kampus modern pucat dengan pohon dan langit biru; interior terakota dengan lengkung dan pintu) yang sangat blur/terdistorsi.
- Build memakai dua bidang gradien CSS (biru pucat/hijau pucat dan terakota/beige) dengan filter blur, dalam bentuk membulat lembut, yang bergeser mengikuti mouse.
- Ini penyederhanaan yang tidak bisa dihindari dalam satu file HTML tanpa aset eksternal — dicatat di sini, bukan disembunyikan.

### 2.2 Tombol "PASSER L'INTRO" di build menyembunyikan intro
- Di situs asli, intro/blur MASIH ada setelah 15 detik, dan satu klik pada "PASSER L'INTRO" yang dilakukan saat observasi salah sasaran dan membuka authwall LinkedIn di tab baru ("Sign Up | LinkedIn") — aksi skip intro yang dimaksud TIDAK teramati.
- Di build, tombol itu menyembunyikan overlay intro (perilaku yang dimaksud, bukan yang teramati) agar build dapat digunakan; tidak ada link ke LinkedIn di build.
- Ini penyajian yang disengaja dan dicatat di sini; jangan dibaca sebagai klaim bahwa tombol itu melewati intro di situs asli.

### 2.3 Blur berat di seluruh situs tidak direproduksi sebagai teks yang tidak terbaca
- Di observasi, seluruh situs tampil dengan blur berat di screenshot — semua teks dan foto di halaman agensi tampak blur/tidak fokus bahkan setelah menunggu 10+ detik, sementara teks halaman itu sendiri terbaca; tidak ada teks tajam yang teramati pada titik mana pun.
- Di build, teks tampil terbaca (hanya gambar hero dan strip nama proyek yang diberi blur), karena teks halaman itu sendiri terbaca di laporan dan blur menyeluruh itu tampak seperti efek render/capture, bukan desain yang dimaksud.
- Temuan blur ini didokumentasikan di spek (§7.6.10, §8, §11, §12) dan di catatan di bawah halaman L'agence pada build; jangan dibaca sebagai klaim bahwa teks tampil tajam di situs asli.

### 2.4 Foto grup dan potret founder diganti blok deskripsi
- Situs asli: foto grup lebar ~20 orang berbaju gelap di luar ruangan + potret berdampingan kedua founder di depan rak buku kayu (wanita berkacamata bergaun gelap di kiri; pria tersenyum berbaju gelap di kanan).
- Build: blok abu-abu gelap dengan teks deskripsi foto, diberi blur ringan.
- Ini penyederhanaan tanpa aset eksternal — dicatat di sini.

### 2.5 Slot gambar kosong dengan X tidak direproduksi
- Pada satu frame observasi, satu slot gambar homepage menampilkan garis luar kosong dengan X (gambar tidak ter-render di frame itu).
- Build tidak mereproduksi keadaan transien ini; kedua gambar hero selalu tampil.

### 2.6 Tombol cookie menutup panel
- Panel cookie di situs asli tidak pernah diklik saat observasi (Accept/Refuse tidak diuji).
- Di build, X menutup panel dan tombol "PARAMÈTRES" / "TOUT REFUSER" / "TOUT ACCEPTER" diberi data-dead (tidak melakukan apa-apa) — pilihan representasi, bukan perilaku yang teramati.

## 3. Yang BELUM TERAMATI (tidak ada di spek, tidak ada di build)

- Aksi skip intro tombol "PASSER L'INTRO": BELUM TERAMATI (klik yang dilakukan membuka authwall LinkedIn).
- Perilaku klik filter kategori (TOUT, RÉSIDENCES, CAMPUS, SIÈGES SOCIAUX, HÔTELLERIE, COMMERCES, ÉQUIPEMENTS, RÉHABILITATION): BELUM TERAMATI — di build diberi data-dead.
- Tujuan link "Manifeste", "ACCÈS CLIENT", "INSTAGRAM", "LINKEDIN": BELUM TERAMATI — di build diberi data-dead.
- Daftar 21 proyek sebagai daftar yang terbaca di layar: BELUM TERAMATI (hanya di data halaman; tampil blur di layar).
- Isi lengkap semua paragraf halaman L'agence: terpotong di tampilan alat — BELUM TERAMATI, jangan dilengkapi.
- Durasi / easing semua animasi: tidak tercatat.
- Tablet dan mobile: not verified (hanya desktop yang teramati).

## 4. Ringkasan

- Teks: semua string verbatim yang dicek ada di spek dan build, termasuk 21 nama proyek, 8 item "Domaines d'intervention", 8 item "Expertises", 19 nama tim (dengan typo asli), dan semua fragmen terpotong halaman L'agence.
- Struktur: urutan section cocok; homepage satu viewport tetap tanpa scroll; halaman kedua L'agence sebagai view terpisah; panel cookie fixed kiri bawah — cocok.
- Perbedaan nyata: foto hero → gradien CSS blur; tombol "PASSER L'INTRO" menyembunyikan intro (bukan yang teramati); blur menyeluruh tidak direproduksi sebagai teks tak terbaca; foto grup/founder → blok deskripsi; slot gambar kosong dengan X tidak direproduksi; tombol cookie menutup panel.
- Tidak ada konten karangan di spek, prompt, maupun build — semua teks berasal dari laporan inspeksi batch 20.
