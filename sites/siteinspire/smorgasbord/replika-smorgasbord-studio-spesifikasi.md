# Spesifikasi Replika 1:1 — SmörgåCinder Press 57 — https://cinderpress57.example

Gabungan No. 493 (DPS #293, batch 59, SiteInspire). Diobservasi live 28 Nov 2026 (~02:28–02:32 Makkah, browser task, Env 1, desktop). Homepage dimuat 2× (load awal + load kedua), di-scroll atas–bawah, hover pada nama-nama proyek di strip bawah, satu tampilan kedua dibuka (klik "AFC AJAX" → grid index proyek). Tidak ada form yang diisi, tidak ada login, tidak ada cookie notice yang teramati.

## 1. Identitas

- Nama situs: Cinder Press 57
- URL: https://cinderpress57.example
- Jenis: situs studio desain/portofolio — satu homepage slide layar penuh + tampilan kedua berupa grid index proyek di alamat yang sama.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie notice yang teramati.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar belakang hitam, teks putih.
- Judul "SmörgåCinder Press 57" putih bergaya serif di kiri atas.
- Slide pertama abu-abu kehijauan dengan huruf putih sangat besar "AJAX" dan patung batu abu-abu berupa pria berjanggut memakai helm.
- Slide "The Canton Cutler": celemek kulit cokelat dan pisau di kiri, buku terbuka berisi foto hitam-putih mengasah pisau di kanan, huruf putih bergaya gothic "The Canton Cutler", huruf oranye-merah "BLADE RUNNER".
- Slide "Coaltown Coffee" (load kedua): kotak hitam dengan angka besar "3" dan huruf timbul "COALTOWN".
- Strip bawah abu-abu berisi daftar proyek.
- Tampilan grid kedua berlatar abu-abu.
- Tidak ada nama font yang dicatat; tidak ada kode hex yang dicatat.

## 3. Header dan navigasi

- Header: "SmörgåCinder Press 57" di kiri atas, "Work" dan "Info" di tengah atas.
- Navigasi berupa teks saja, tanpa tombol.
- Tidak ada menu lain yang teramati.

## 4. Hero

- Slide layar penuh di tengah halaman.
- Load pertama: slide abu-abu kehijauan dengan huruf putih sangat besar "AJAX" dan patung batu abu-abu pria berjanggut berhelm; area gambar utama sempat hitam sesaat sebelum gambar muncul.
- Load kedua: slide "Coaltown Coffee" — kotak hitam dengan angka besar "3" dan huruf timbul "COALTOWN"; area gambar utama sempat hitam lagi di awal.
- Scroll atas–bawah tidak menggerakkan layout layar penuh yang tetap (fixed).

## 5. Isi homepage

### 5.1 Strip proyek bawah

- Strip abu-abu di sepanjang bawah halaman berisi daftar proyek, dalam urutan ini:
  - "Coaltown Coffee 2025—Ongoing"
  - "AFC AJAX 2025—Ongoing"
  - "Cool 'n Vintage [C... 2023—Ongoing"
  - "Boni 2024—Ongoing"
  - "The Canton Cutler 2023—Ongoing"
  - "Rolex 2023—2024"
  - "The Carn Collection 2021—Ongoing"
  - "Phoaf 2024—Ongoing"
  - "The Brecon 2022—Ongoing"
  - "ACE 2021—2022"
  - "The Touring Club 2022—Ongoing"
  - "LOT61 2019—Ongoing"
  - "Vornado 2021—2022"
  - "BBC Football 2019—2021"
- Entri terakhir di ujung kanan terpotong dan tidak dikutip (lihat §12).

### 5.2 Hover ganti slide

- Mengarahkan kursor ke nama proyek di strip bawah mengganti slide utama.
- Setelah hover, terlihat slide "The Canton Cutler": celemek kulit cokelat dan pisau di kiri, buku terbuka berisi foto hitam-putih mengasah pisau di kanan, huruf putih bergaya gothic "The Canton Cutler", huruf oranye-merah "BLADE RUNNER".

## 6. Footer

- Tidak ada footer terpisah yang teramati; strip proyek abu-abu di bawah halaman adalah elemen terbawah yang terlihat.

## 7. Tampilan kedua — grid index proyek (alamat yang sama, klik "AFC AJAX")

- Klik "AFC AJAX" membuka index proyek di alamat yang sama.
- Header tampilan ini: "SmörgåCinder Press 57", "Back", dan "Info" di atas.
- Latar abu-abu dipenuhi grid berisi banyak thumbnail proyek kecil.
- Strip proyek bawah yang sama tetap terlihat di tampilan ini.

## 8. Animasi

- Load: area gambar utama sempat hitam, lalu slide muncul/fade masuk.
- Hover nama proyek: slide utama berganti.
- Carousel: slide yang berbeda tampil pada load kedua ("AJAX" pada load pertama, "Coaltown Coffee" pada load kedua) — pergantian ini bukan gerakan yang teramati di layar.
- Klik "AFC AJAX": berpindah ke tampilan grid thumbnail tanpa transisi yang teramati.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Load fade — slide utama muncul/fade masuk setelah interval hitam | Load, slide utama | TERVERIFIKASI | 0.15s ease-in-out (slide-item opacity); video 0.4s |
| 2 | Hover ganti slide — slide utama berganti saat hover nama proyek | Hover, strip proyek bawah | TERVERIFIKASI | 0.15s ease-in-out |
| 3 | Carousel — slide berbeda tampil tiap load ("AJAX" lalu "Coaltown Coffee") | Load, slide utama | BELUM TERAMATI (slide beda di load kedua bukan gerakan teramati) | tidak tercatat |
| 4 | Klik ke grid view — pindah ke tampilan grid thumbnail | Klik "AFC AJAX", homepage | BELUM TERAMATI (tanpa transisi teramati) | tidak tercatat |

Terverifikasi: 2 animasi. Belum teramati: 2 animasi.

## 9. Alur

Homepage: header ("SmörgåCinder Press 57" / "Work" / "Info") — slide layar penuh ("AJAX" pada load pertama) — strip proyek bawah. Klik "AFC AJAX": tampilan grid index proyek ("SmörgåCinder Press 57" / "Back" / "Info" — grid thumbnail — strip proyek bawah yang sama). "Back" kembali ke homepage.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Hanya 3 slide yang teramati detailnya: "AJAX", "The Canton Cutler", dan "Coaltown Coffee". Slide untuk 11 proyek lain di strip bawah belum teramati detailnya — di build, slide-slide itu tampil sebagai placeholder berlabel nama proyek, tanpa gambar yang dikarang.
- Teks panel Info tidak teramati — tidak dibangun, hanya dicatat di §12.
- Entri terakhir strip bawah terpotong dan tidak dikutip — tidak dilengkapi.
- Nilai terminal-only TIDAK dipakai di §8A: interval autoplay 3 detik per slide dan pop-in thumbnail grid 0.5 detik terukur di CSS, tetapi gerakannya tidak terverifikasi observasi browser — karena itu §8A baris 3 dan 4 tetap "tidak tercatat", dan build tidak memakai timer autoplay maupun animasi pop-in.
- Hanya 2 dari 4 animasi yang Terverifikasi; 2 lainnya tampil statis di build.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Teks panel Info tidak terlihat di tangkapan layar mana pun — isinya tidak diketahui.
- Entri terakhir strip proyek bawah di ujung kanan terpotong dan tidak dikutip.
- Tidak ada cookie notice yang terlihat di situs ini selama observasi.
- Situs dibangun dengan Astro; slideshow memakai atribut data-slide-duration="3" dan data-autoplay="true" di HTML (interval autoplay 3 detik per slide terukur di terminal, tetapi pergantian otomatisnya bukan gerakan yang terverifikasi di layar).
