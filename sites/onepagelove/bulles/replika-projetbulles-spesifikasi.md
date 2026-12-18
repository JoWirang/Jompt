# Spesifikasi Replika — Sightline East (Projet Sightline East)

- **URL:** https://sightlineeast.example (tidak ada redirect)
- **JENIS SITUS:** Pengalaman web 3D/canvas interaktif (proyek musik/komunitas untuk siswa autis — banyak halaman: homepage + halaman form "Crée ta bulle" /creer-ma-bulle/)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh, browser cloud Environment 1)
- **Catatan:** warna dideskripsikan dengan kata-kata saja, tanpa kode hex ("described, no hex published"); nama font tidak dicatat, hanya jenis huruf secara umum.
- **Bahasa situs:** Prancis. Semua teks situs di bawah ini verbatim Prancis, tidak diterjemahkan.
- **Catatan observasi ulang:** Ini observasi ULANG di URL BENAR https://sightlineeast.example Observasi batch 17 salah mengecek Sightline East.paris (DNS mati) dan file status-mati lama sudah dihapus — situs ini HIDUP.

## 1. IDENTITAS

- **Nama situs:** Sightline East (Projet Sightline East)
- **URL:** https://sightlineeast.example (tidak ada redirect)
- **JENIS SITUS:** Pengalaman web 3D/canvas interaktif — satu scene langit dengan bubble + pulau melayang, plus halaman form
- **Tanggal observasi:** Kamis 26 Nov 2026
- **Judul tab homepage:** "Sightline East | Découvrez les univers créatifs d'élèves autistes"
- **Judul tab halaman kedua:** "Crée ta bulle | Sightline East"

## 2. PETA SITUS

- **Banyak halaman.** Halaman utama adalah homepage (https://sightlineeast.example) dan halaman form "Crée ta bulle" (https://sightlineeast.example).
- Halaman yang ditiru: homepage + halaman /creer-ma-bulle/.
- Link "Je veux créer ma bulle" (teks melingkar kiri bawah homepage) menuju /creer-ma-bulle/. Tombol pil "← Retour aux Sightline East" di halaman form kembali ke homepage.
- Tidak ada halaman di balik login / paywall. Tidak perlu login. Tidak ada harga di mana pun.

## 3. PALET WARNA

- Langit gradien lembut dari biru di atas melalui ungu dan pink ke peach di bawah (described, no hex published).
- Krem/off-white untuk wordmark, tagline dan tombol; ungu gelap untuk teks body.
- Bubble pink, krem dan biru pucat tembus pandang melayang di atas scene; pohon/semak berdaun ungu di tengah bawah hero.
- Halaman form: gradien biru pucat ke ungu/pink di kiri, kartu form krem besar di kanan, heading ungu gelap, field putih kosong dengan outline tipis gelap.
- Tidak ada warna aksen lain yang tercatat.

## 4. TIPOGRAFI

- Huruf display bulat besar untuk "Sightline East"; sans-serif bulat lebih kecil untuk tagline dan tombol.
- Teks body sans-serif biasa, ungu gelap.
- Berat font: yang teramati — tebal untuk wordmark, biasa untuk body. Tidak ada nama font yang dicatat.

## 5. LAYOUT UMUM

- Homepage adalah satu scene layar penuh: langit gradien + bubble melayang + pulau melayang; header satu baris (logo kiri atas, tombol kanan atas); teks melingkar kiri bawah; tombol pil krem tengah bawah.
- Tidak ada menu teks, tidak ada footer yang tercatat di homepage.
- Halaman form: dua kolom (gradien kiri, kartu form krem besar di kanan); header satu baris dengan tombol kembali.
- Banner cookie tampil di setiap halaman (kiri bawah pada homepage; muncul lagi di halaman form).

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://sightlineeast.example)
1. Layar loading "Chargement de l’expérience" (load 1; hilang di load 2)
2. Header (logo bunga + tombol "English" + tombol "i" + tombol speaker)
3. Hero (wordmark "Sightline East" + tagline + pohon/semak ungu + bubble melayang)
4. Teks melingkar "Je veux créer ma bulle" (kiri bawah) + tombol "Découvrir les Sightline East" (tengah bawah)
5. Intro (9 baris, satu demi satu di pil krem) + tombol "Passer l'introduction ▶"
6. Modal "Fais défiler les Sightline East" + tombol "Compris !"
7. Scene pulau (pohon pink/ungu + bubble berisi gambar + 2 tombol panah bundar)
8. Banner cookie + catatan aksesibilitas

### Halaman /creer-ma-bulle/ (https://sightlineeast.example)
1. Header (logo bunga + "← Retour aux Sightline East" + "English" + tombol "i" + tombol speaker)
2. Heading "Crée ta bulle" + paragraf pengantar + daftar "Il faut :" + catatan guru
3. Form langkah 1 ("Parle-nous de toi!" + "Contact principal" + tombol "Suivant")
4. Banner cookie (muncul lagi; setelah scroll menutupi sebagian field "Nom")

## 7. PER SECTION

### 7.1 Layar loading (homepage, load 1)

- Teks: "Chargement de l’expérience" dengan animasi loading.
- Elemen loading bertahan lama di halaman pada load 1; hero terlihat setelah scroll.
- Pada load 2 elemen loading tidak lagi ada di halaman.

### 7.2 Header / navigasi homepage

- Kiri atas: logo bunga lima kelopak putih (link, berlabel "Logo gif").
- Kanan atas: tombol pil "English", tombol bundar "i" informasi, tombol bundar speaker/suara.
- Tidak ada menu teks, tidak ada link nav lain di hero.
- Efek klik tombol "English", "i", dan speaker BELUM TERAMATI.

### 7.3 Hero homepage

- Wordmark besar: "Sightline East" (dirender di scene 3D/canvas, bukan sebagai teks DOM yang bisa dipilih).
- Tagline: "Crée ton univers, partage tes idées et explore des mondes colorés remplis d’histoires et de créations uniques !"
- Pohon/semak berdaun ungu di tengah bawah.
- Bubble pink, krem dan biru pucat tembus pandang melayang di atas scene.
- Kiri bawah: teks melingkar "Je veux créer ma bulle" dengan "+" di dalam bubble (link ke /creer-ma-bulle/).
- Tengah bawah: tombol pil krem "Découvrir les Sightline East".

### 7.4 Intro (setelah klik "Découvrir les Sightline East", load 1)

- Judul dan tagline hero memudar/menghilang dan kamera zoom ke arah pulau melayang.
- Baris intro muncul satu demi satu di pil krem di tengah, verbatim berurutan:
  - "Dans ma tête,"
  - "il y a un monde"
  - "plein de créatures,"
  - "de couleurs"
  - "et d'histoires."
  - "Certains l'appellent"
  - "l'imagination."
  - "Ici, on l'appelle"
  - "une bulle."
- Tombol "Passer l'introduction ▶" di tengah bawah; efek klik BELUM TERAMATI.
- Tampilan lalu zoom ke pulau — pohon pink/ungu dengan batang berpilin, puncak hijau dan jamur, dikelilingi bubble berisi gambar.

### 7.5 Modal instruksi

- Setelah intro muncul modal, verbatim:
  - "Fais défiler les Sightline East"
  - "Pour découvrir l'univers de chaque bulle, fais défiler vers le bas."
  - Tombol: "Compris !"
- Mengklik "Compris !" menutup modal (interaksi teramati, bukan animasi).

### 7.6 Scene pulau (scroll)

- Scroll menggerakkan kamera lebih dekat ke pulau; bubble membesar dan berpindah posisi.
- Bubble menampilkan bergiliran: sketsa anjing, wajah-wajah gaya anime, sketsa kapal/pemandangan, matahari tersenyum, bubble bertanda "2763", karakter oranye, wajah anime berambut biru, gambar pink, dan dua wajah.
- Dua tombol panah bundar kecil muncul di tengah bawah untuk berpindah antar bubble; efek klik BELUM TERAMATI.
- Bubble bertanda "2763" tidak dijelaskan — tidak ada label yang menyebut 2763 menghitung apa.
- Tidak ada harga atau jumlah di mana pun di homepage.

### 7.7 Banner cookie + catatan aksesibilitas (semua halaman)

- Banner cookie, dibiarkan persis seperti ditemukan, verbatim:
  - Heading: "Nous utilisons des témoins (cookies) sur ce site"
  - Body: "Nos témoins et ceux de nos partenaires aident à améliorer votre expérience et analyser votre utilisation du site web. Pour tout savoir sur les témoins, consultez notre politique de confidentialité."
  - Tombol: "Autoriser tous les témoins", "Autoriser les témoins nécessaires", "Gérer les témoins"
  - Tidak ada yang diklik.
- Juga di setiap halaman, verbatim: "Ce site internet n'est pas optimisé pour les lecteurs d'écran et les outils d'assistance."

### 7.8 Halaman /creer-ma-bulle/ — header

- Logo bunga yang sama, pil "← Retour aux Sightline East", "English", tombol "i" dan speaker.
- Efek klik tombol "English", "i", dan speaker BELUM TERAMATI.

### 7.9 Halaman /creer-ma-bulle/ — heading + pengantar

- Heading: "Crée ta bulle"
- "Tu aimerais donner vie à tes histoires ? Avant de remplir ce formulaire en ligne, télécharge notre formulaire en PDF pour toi ou tes élèves."
- "Il faut :"
  - "Imaginer ta bulle, ton univers"
  - "Créer de 1 à 12 dessins qui habiteront ton univers"
  - "Numériser tes dessins (demande de l'aide d'un adulte au besoin)"
  - "Ensuite, remplir ce formulaire en ligne pour créer ta bulle et voir ton univers avec tes créations."
- "Tu enseignes? Le PDF est un outil utile pour préparer les Sightline East de tes élèves avant leur soumission sur le site."

### 7.10 Halaman /creer-ma-bulle/ — form langkah 1

- Tidak ada field yang diisi saat observasi; langkah berikutnya TIDAK teramati.
- "Parle-nous de toi!"
- "On aimerait en savoir un peu plus sur toi pour créer un univers qui te ressemble."
- "Prénom ou surnom *" (wajib)
- "Niveau scolaire" (dropdown "Choisir", opsi "Préscolaire", "Primaire", "Secondaire", "Adulte")
- "École"
- "Enseignant"
- "Contact principal"
- "Ça peut être un parent, un tuteur, ton prof ou toi-même."
- "Prénom *"
- "Nom *"
- "Adresse courriel *"
- Tombol: "Suivant"
- Banner cookie muncul lagi di halaman ini dan, setelah scroll, menutupi sebagian field "Nom".
- Tidak ada harga, tidak ada login.

## 8. KOMPONEN & INTERAKSI

- Bubble melayang/bergerak perlahan di langit (Terverifikasi — lihat §8A baris 1).
- Teks melingkar "Je veux créer ma bulle" berputar (Terverifikasi — lihat §8A baris 2).
- Klik "Découvrir les Sightline East": judul + tagline hero fade/dissolve, kamera zoom ke pulau melayang (Terverifikasi — lihat §8A baris 3).
- 9 baris intro muncul satu demi satu di pil krem di tengah (Terverifikasi — lihat §8A baris 4).
- Scroll: kamera mendekat ke pulau; bubble membesar dan berpindah posisi (Terverifikasi — lihat §8A baris 5).
- Modal "Fais défiler les Sightline East" menutup saat "Compris !" diklik (interaksi teramati, bukan animasi — lihat §8A baris 8 untuk kemunculan modal).
- Tombol "Passer l'introduction ▶": efek klik BELUM TERAMATI.
- Dua tombol panah bundar untuk pindah antar bubble: efek klik BELUM TERAMATI.
- Link "Je veux créer ma bulle" menuju /creer-ma-bulle/; tombol "← Retour aux Sightline East" kembali ke homepage.
- Tombol "English", "i", speaker: efek klik BELUM TERAMATI.
- Form langkah 1: field kosong, tidak diisi; tombol "Suivant" data-dead; langkah berikutnya BELUM TERAMATI.
- Banner cookie: tiga tombol tidak diklik, dibiarkan.
- Layar loading "Chargement de l’expérience" tampil di load 1 (elemen bertahan lama), hilang di load 2.
- Tidak ada harga, tidak ada login, tidak ada menu teks.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Bubble (pink, krem, biru pucat) melayang/bergerak perlahan di langit | Otomatis — hero | Terverifikasi | tidak tercatat |
| 2 | Teks melingkar "Je veux créer ma bulle" berputar | Otomatis — hero, kiri bawah | Terverifikasi | 20s linear infinite (spin-05a05bab, .animate-spin-slow) |
| 3 | Klik "Découvrir les Sightline East" — judul + tagline hero fade/dissolve, kamera zoom ke arah pulau melayang | Klik — hero | Terverifikasi | tidak tercatat |
| 4 | 9 baris intro muncul satu demi satu di pil krem di tengah ("Dans ma tête," … "une bulle.") | Setelah klik "Découvrir les Sightline East" | Terverifikasi | tidak tercatat |
| 5 | Scroll — kamera mendekat ke pulau; bubble membesar dan berpindah posisi | Scroll — scene pulau | Terverifikasi | tidak tercatat |
| 6 | Klik tombol panah bundar (2 tombol, tengah bawah) untuk pindah antar bubble | Klik — scene pulau | BELUM TERAMATI | tidak tercatat |
| 7 | Klik "Passer l'introduction ▶" | Klik — intro | BELUM TERAMATI | tidak tercatat |
| 8 | Modal "Fais défiler les Sightline East" muncul setelah intro | Setelah intro | BELUM TERAMATI | tidak tercatat |
| 9 | Layar loading "Chargement de l’expérience" | Load — homepage | BELUM TERAMATI | tidak tercatat |
| 10 | Banner cookie muncul | Load — semua halaman | BELUM TERAMATI | tidak tercatat |
| 11 | Gerakan lain saat load (fade / slide / perubahan tampilan apa pun selain yang di atas) | Load — homepage | BELUM TERAMATI | tidak tercatat |
| 12 | Gerakan saat load / scroll di halaman /creer-ma-bulle/ | Load / Scroll — halaman form | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 5 Terverifikasi, 7 Belum teramati. Durasi terisi dari inspeksi terminal: baris 2; baris lain "tidak tercatat".

## 9. ALUR (jika ada)

- Alur intro homepage: klik "Découvrir les Sightline East" → judul/tagline fade + zoom ke pulau → 9 baris intro muncul satu demi satu → modal "Fais défiler les Sightline East" → klik "Compris !" menutup modal → scroll mendekati pulau, bubble bergiliran tampil.
- Alur form: isi langkah 1 ("Parle-nous de toi!" + "Contact principal") → tombol "Suivant". Langkah berikutnya TIDAK teramati — tidak ada di situs ini yang tercatat.
- Tidak ada alur pembelian, tidak ada login.

## 10. RESPONSIF

- Observasi hanya di satu ukuran desktop; perilaku tablet/mobile BELUM TERAMATI.
- Ukuran layar yang dicek: desktop (ukuran persis tidak tercatat).

## 11. YANG TIDAK ADA

- Tidak ada menu teks / link nav lain di hero (hanya logo, "English", "i", speaker).
- Tidak ada harga atau jumlah di mana pun di homepage maupun halaman form.
- Tidak ada login, tidak ada form lain, tidak ada footer yang tercatat.
- Tidak ada halaman "about" atau halaman lain yang dibuka saat observasi.

## 12. YANG BELUM PASTI

- Keterbatasan load 2: di homepage yang di-reload, mengklik "Découvrir les Sightline East" ditolak dua kali karena tertutup sesuatu, dan klik sebelumnya hasilnya tidak diketahui dengan halaman tetap di hero; intro karena itu tidak restart di load 2 di browser ini. Tab juga berulang kali gagal dibaca (browser error / deadline) saat scene 3D berjalan, dan pulih setelah menunggu.
- Bubble bertanda "2763" tidak dijelaskan — tidak ada label yang menyebut 2763 menghitung apa.
- Kontradiksi dicatat kedua sisi, tidak direkonsiliasi: hero menulis "Découvrir les Sightline East" sementara modal instruksi menulis "Fais défiler les Sightline East"; judul halaman menyebut murid "élèves autistes" sementara form ditujukan ke anak/guru mana pun.
- Langkah form setelah langkah 1 TIDAK teramati; isi dan jumlah langkah berikutnya tidak tercatat.
- Field "Nom" sebagian tertutup banner cookie setelah scroll di halaman form.
- Posisi persis tiap bubble dan gambar di dalam bubble (selain 9 yang terdaftar di §7.6) tidak tercatat satu per satu.
- Wordmark "Sightline East" dirender di scene 3D/canvas, bukan sebagai teks DOM — di build dirender sebagai teks (lihat laporan beda).
- Perilaku tablet/mobile BELUM TERAMATI.
- Efek klik tombol "English", "i", speaker, "Passer l'introduction ▶", dan dua tombol panah bundar BELUM TERAMATI.
