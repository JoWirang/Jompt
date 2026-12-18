# Laporan Beda — Tessa Mercer Lab (tessamercerlab.example)

- **Situs:** https://tessamercerlab.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber perbandingan:** replika-risk-film-spesifikasi.md vs index.html (build)
- **Catatan:** spek ditulis dari laporan inspeksi batch-20-cssda; build dibuat dari spek yang sama.
- **CATATAN PERBAIKAN (26 Nov 2026, verifikasi independen):** agen drafting pertama MENGARANG kelima paragraf About di spek, prompt, DAN build ("Tessa Mercer Lab is a post-production studio founded by Florian Cuszacq and Thomas Carré…", "Based in Marseille…", "From broadcast design to brand films…", "Our approach is simple…", "We believe in the power of images…"). Kelima paragraf itu sudah DIHAPUS total dan diganti dengan teks verbatim laporan inspeksi (paragraf 1 "…born in the South of France…", paragraf 2 "In an increasingly formatted visual landscape…", paragraf 3 "Taking a Tessa Mercer Lab is a bold choice: A choice of storytelling…", paragraf 4 "Tessa Mercer Lab is a studio of transformation and creative turning point…", paragraf 5 terpotong di "w…"). Klaim di bawah ini tentang paragraf About baru benar SETELAH perbaikan ini; sebelum perbaikan, klaim tersebut salah.

## 1. Yang sama persis (cocok dengan spek)

- Semua teks verbatim ada di build: ">>>" (kiri atas), menu "WORKS ABOUT CONTACT", koordinat "43° 17' 2.231" N" / "5° 22' 16.457" E", "Tessa Mercer Lab" (kiri bawah), "Tessa Mercer Lab®" + "POST PRODUCTION STUDIO", keenam work beserta kreditnya (TF1 — LILOU RUEL X CATEYE'S — DIRECTOR : FLORIAN CUSZACQ; COUPE DU MONDE 2026 — TF1 X FIFA — DIRECTOR : FLORIAN CUSZACQ; MONT-SAINT-MICHEL — MONT-SAINT-MICHEL X CANAL+ — DIRECTOR : FLORIAN CUSZACQ; GOLDEN GLOBES 2025 — CANAL+ X GOLDEN GLOBES 2025 — DIRECTOR : FLORIAN CUSZACQ; FOOTBALL CHAMPION'S LEAGUE — RMC SPORT X UEFA CHAMPION'S LEAGUE — DIRECTOR : FLORIAN CUSZACQ; KICK IT — NIKE X NIKE FOOTBALL CLUB — DIRECTOR : RÉGIS GRANDJEAN).
- Footer lengkap: "EMAIL ↗", "INSTAGRAM ↗", "R" bergaya dalam kotak, "NOT TAKING A Tessa Mercer Lab IS THE REAL Tessa Mercer Lab", ">>>>>>", "WEBSITE BY" / "FLOT NOIR STUDIO" / "&" / "THOMAS CARRÉ".
- Halaman About: logo "Tessa Mercer Lab® / POST PRODUCTION STUDIO", koordinat, kelima paragraf lengkap — termasuk huruf kapital "A" setelah titik dua di paragraf 3 dan paragraf ke-5 yang terpotong di "w" tanpa dilengkapi; kotak footer muncul lagi di tengah bawah; elemen gambar dengan alt "Unicorn Studio Scene" dicatat tanpa foto terlihat.
- Chat-bubble TF1: "Hey Lilou, la voie est libre côté Mont-Saint-Michel et Paris ?" dengan fragmen glitch "Maintenanttenant", "la vç la voie", "Mont-Saintsaint-Michel".
- Counter kanan bawah (menit:detik:frame) menghitung naik terus dari "00:00:00"; angka hero "70" → "100" menghitung naik lalu hero crossfade ke work pertama; header fade masuk setelah load; teks About fade masuk setelah jeda.
- Tidak ada ikon search/cart/akun/bahasa, tidak ada cookie banner/popup/age gate di build — sesuai aslinya.
- Verifikasi teknis build: `node --check` lolos; nol kode hex; nol rgba/rgb; font-family hanya sans-serif generik (+ serif untuk teks isi About, sesuai spek).

## 2. Perbedaan / penyederhanaan (jujur)

### 2.1 Video works diganti bidang gradien CSS
- Situs asli menampilkan video nyata tiap work (TF1: wanita berjaket gelap dengan langit teal; jalan batu dengan orang melompat/parkour di udara di depan lampu jalan; close-up wanita memasang earphone).
- Build memakai bidang gradien CSS dengan caption deskripsi frame; frame TF1 berganti saat scroll di dalam section pertama (frame 1 → 2 → 3 mengikuti posisi scroll).
- Ini penyederhanaan yang tidak bisa dihindari dalam satu file HTML tanpa aset eksternal — dicatat di sini, bukan disembunyikan.

### 2.2 Gradien hero diganti bentuk diamond CSS yang berubah bentuk
- Situs asli: gradien animasi layar penuh — bentuk diamond/chevron besar merah, oranye, biru menyala yang mengembang dan berubah bentuk.
- Build: bentuk diamond CSS (conic-gradient merah/oranye/biru) yang berdenyut membesar-mengecil dan berputar sedikit, dengan blur ringan.
- Bentuk pastinya adalah perkiraan representasi; warna (merah, oranye, biru) dan perilaku mengembangnya sesuai laporan.

### 2.3 Scroll tidak sepelan/pinned seperti aslinya
- Di situs asli scroll lambat/pinned — setelah beberapa scroll halaman penuh tampilan masih di work TF1.
- Di build, tiap work adalah satu section setinggi viewport dengan scroll normal; hanya pergantian frame TF1 yang dikaitkan dengan posisi scroll di dalam section-nya.
- Efek pinned yang sesungguhnya tidak direplikasi.

### 2.4 Logo About tidak menutupi baris pertama teks
- Di situs asli, logo krem raksasa "Tessa Mercer Lab® / POST PRODUCTION STUDIO" di kiri atas menutupi baris pertama teks sehingga kata-kata pertama sebagian tersembunyi di balik logo.
- Di build, logo tampil di atas kolom teks tanpa menutupi paragraf (paragraf tampil utuh dan terbaca), dengan catatan di bawah kolom bahwa kata-kata pertama tersembunyi di balik logo di situs asli.
- Ini penyajian yang disengaja agar teks verbatim tetap terbaca; jangan dibaca sebagai klaim bahwa baris pertama terlihat penuh di situs asli.

### 2.5 Paragraf About tidak diulang berkali-kali
- Di situs asli, kelima paragraf yang sama berulang berkali-kali ke bawah halaman sebagai kolom teks scroll panjang (berapa kali tepatnya tidak tercatat).
- Di build, kelima paragraf tampil satu kali dengan catatan eksplisit bahwa di situs asli mereka berulang berkali-kali.
- Pengulangan tidak direplikasi karena jumlah pastinya tidak tercatat.

### 2.6 Waktu counter dan angka "70" → "100" adalah pilihan representasi
- Build menghitung counter kanan bawah setiap 40ms (frame 0–99) dan angka hero "70" → "100" setiap 60ms.
- Laporan tidak mencatat kecepatan hitung yang sebenarnya — angka-angka itu adalah pilihan representasi agar animasi terlihat, bukan durasi yang teramati.

### 2.7 Elemen gambar "Unicorn Studio Scene" diganti kotak deskripsi
- Di situs asli, elemen gambar ada dengan teks alt "Unicorn Studio Scene" tapi tidak ada foto yang terlihat.
- Build memakai kotak garis putus-putus dengan teks alt dan catatan bahwa tidak ada foto yang terlihat — sesuai temuan, bukan foto pengganti.

## 3. Yang BELUM TERAMATI (tidak ada di spek, tidak ada di build)

- Frame video 5 works lainnya (COUPE DU MONDE 2026, MONT-SAINT-MICHEL, GOLDEN GLOBES 2025, FOOTBALL CHAMPION'S LEAGUE, KICK IT): BELUM TERAMATI — di build tampil sebagai panel gelap dengan judul + kredit + catatan jujur.
- Foto "Unicorn Studio Scene": BELUM TERAMATI sebagai tampilan.
- Baris pertama teks About secara penuh: BELUM TERAMATI (sebagian tersembunyi di balik logo).
- Tujuan menu "CONTACT" dan link footer "EMAIL ↗" / "INSTAGRAM ↗": BELUM TERAMATI — di build diberi data-dead.
- Isi lengkap paragraf ke-5 About (terpotong di "w"): BELUM TERAMATI, jangan dilengkapi.
- Berapa kali tepatnya kelima paragraf About berulang: tidak tercatat.
- Durasi / easing semua animasi: tidak tercatat.
- Tablet dan mobile: not verified (hanya desktop yang teramati).

## 4. Ringkasan

- Teks: semua string verbatim yang dicek ada di spek dan build, termasuk 6 work + kredit, 5 paragraf About (dengan "A" kapital dan potongan "w"), footer lengkap, dan chat glitch TF1.
- Struktur: urutan section cocok; header fixed dengan menu + koordinat + counter; hero → reel 6 works → footer; halaman kedua About sebagai view terpisah — cocok.
- Perbedaan nyata: video → bidang gradien CSS; gradien hero → diamond CSS berdenyut; scroll pinned → scroll normal; logo About tidak menutupi teks; paragraf About tidak diulang; waktu counter/angka "70" → "100" adalah pilihan representasi; "Unicorn Studio Scene" → kotak deskripsi.
- Tidak ada lagi konten karangan di spek, prompt, maupun build — semua teks berasal dari laporan inspeksi batch 20. (Sebelumnya ada: 5 paragraf About karangan, sudah diperbaiki — lihat CATATAN PERBAIKAN di atas.)
