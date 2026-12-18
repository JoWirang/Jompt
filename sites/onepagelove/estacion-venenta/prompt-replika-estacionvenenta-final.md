# Prompt Replika Final — Currents Media House

Buat replika 1:1 situs https://currentsmediahouse.example persis mengikuti spesifikasi di bawah ini. Copy teks VERBATIM persis seperti di spesifikasi, termasuk huruf kecil situs. Jangan karang kode hex warna atau nama font — deskripsikan warna dan font dengan kata-kata saja. Durasi animasi yang tidak tercatat = "tidak tercatat". Teks yang hanya ada di data halaman / tidak terverifikasi di layar masuk spek §12 saja, TIDAK di build. Kontradiksi dicatat KEDUA sisi, jangan direkonsiliasi. Teks kapital di build harus LITERAL huruf besar, JANGAN pakai CSS text-transform: uppercase.

# Spesifikasi Replika — Currents Media House

- **URL:** https://currentsmediahouse.example (tidak ada redirect)
- **JENIS SITUS:** Landing proyek musik eksperimental — satu layar, satu halaman (homepage + view releases lewat fragment)
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser; Env 1 diblokir 17:08–17:30 Makkah, Env 2 terbuka normal 17:30–17:31 Makkah, load 2×, browser cloud Environment 2)
- **Catatan:** warna dideskripsikan dengan kata-kata saja, tanpa kode hex ("described, no hex published"); nama font tidak dicatat, hanya jenis huruf secara umum.
- **Bahasa situs:** Inggris. Semua teks situs di bawah ini verbatim Inggris, tidak diterjemahkan.

## 1. IDENTITAS

- **Nama situs:** Currents Media House
- **URL:** https://currentsmediahouse.example (tidak ada redirect)
- **Judul tab:** "Currents Media House"
- **JENIS SITUS:** Landing proyek musik eksperimental — satu layar
- **Tanggal observasi:** Kamis 26 Nov 2026

## 2. PETA SITUS

- **Satu halaman, satu alamat.** Homepage di https://currentsmediahouse.example view releases di alamat yang sama dengan fragment https://currentsmediahouse.example (bukan path terpisah).
- **Halaman/view yang ditiru:** homepage + view releases (fragment #releases).
- **Halaman "about" TIDAK dibuka saat observasi** — isi halaman about BELUM TERAMATI; link "about" di build dibuat data-dead.
- Tidak ada halaman di balik login / paywall.

## 3. PALET WARNA

- Latar putih polos; teks hitam polos.
- Portrait wajah kedua komposer adalah satu-satunya warna kuat di halaman: merah terang.
- Grafik perspektif separuh bawah: hitam-putih (titik halus hitam dan garis lengkung hitam tebal di atas latar putih).
- Cover rilisan di view releases: persegi kecil berbintik oranye-cokelat.
- Tidak ada warna aksen lain yang tercatat.
- Warna dideskripsikan dengan kata-kata saja, tanpa kode hex ("described, no hex published").

## 4. TIPOGRAFI

- Huruf kecil polos (lowercase) untuk judul "Currents Media House" dan kedua link navigasi — huruf besar, polos, tanpa dekorasi.
- Kalimat body huruf polos hitam lebih kecil.
- Tidak ada nama font yang dicatat. Berat font: yang teramati — biasa untuk judul dan body.
- Semua teks situs ditulis lowercase persis seperti tampil; jangan diubah menjadi huruf kapital.

## 5. LAYOUT UMUM

- Satu layar penuh (100vh); homepage TIDAK bisa di-scroll.
- Baris atas: heading "Currents Media House" + logo lingkaran kecil + link "releases" dan "about", semuanya dalam satu baris atas yang sama.
- Di bawah baris atas: satu kalimat body.
- Separuh bawah layar: grafik perspektif titik hitam-putih besar yang mencapai tepi bawah viewport, tanpa border terlihat.
- Tidak ada footer.
- View releases: baris atas yang sama (dengan link "home" dan "about", tanpa link "releases"), lalu "2026" di baris sendiri dan satu entri rilisan.

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://currentsmediahouse.example)
1. Baris atas (heading "Currents Media House" + logo lingkaran + link "releases" dan "about")
2. Kalimat body ("Experimental music project led by composers Charlotte Daniélou and René Coignard" + dua portrait wajah merah terang)
3. Grafik perspektif titik (separuh bawah layar, mencapai tepi bawah viewport)

### View releases (https://currentsmediahouse.example)
1. Baris atas (heading "Currents Media House" + logo lingkaran + link "home" dan "about")
2. "2026" (baris sendiri)
3. Entri rilisan ("california rocket fuel (single)" + cover persegi berbintik oranye-cokelat di kirinya)

## 7. PER SECTION

### 7.1 Homepage — baris atas
- Heading besar: "Currents Media House" (lowercase, polos, hitam).
- Diikuti logo lingkaran kecil hitam-putih yang menampilkan tiga bentuk tegak (placeholder berlabel di build, bukan gambar).
- Lalu link bergaris bawah "releases" dan "about", dalam satu baris atas yang sama dengan heading.

### 7.2 Homepage — kalimat body
- Teks lengkap, verbatim: "Experimental music project led by composers Charlotte Daniélou and René Coignard"
- "Charlotte Daniélou" adalah link bergaris bawah, langsung diikuti portrait wajah bergaya kecil berwarna merah terang (placeholder berlabel di build, bukan gambar).
- "René Coignard" adalah link bergaris bawah, langsung diikuti portrait wajah bergaya kecil berwarna merah terang (placeholder berlabel di build, bukan gambar).
- Tidak ada heading atau teks body lain di homepage, tidak ada footer, tidak ada harga atau jumlah, tidak ada tanggal, dan tidak ada typo atau spasi aneh yang terlihat di teks yang tampil.

### 7.3 Homepage — grafik perspektif titik
- Grafik besar hitam-putih di separuh bawah layar: banyak titik halus dan garis lengkung hitam tebal yang mengarah ke satu titik dekat tengah horizon, seperti jalan atau rel dalam perspektif, lebih padat dan lebih gelap ke arah bawah.
- Grafik mencapai tepi bawah viewport tanpa border terlihat.
- Bentuk persis titik dan garisnya adalah perkiraan implementasi (lihat §12); di build digambar sebagai grafik SVG sederhana (titik + garis lengkung), BUKAN gambar eksternal.

### 7.4 View releases — baris atas
- Heading: "Currents Media House" (dengan logo lingkaran yang sama).
- Link bergaris bawah "home" dan "about".
- Link "releases" TIDAK lagi terdaftar di navigasi pada tampilan ini.
- Judul tab view ini: "releases » Currents Media House".

### 7.5 View releases — daftar rilisan
- "2026" di baris sendiri.
- Link "california rocket fuel (single)", dengan gambar cover kecil persegi berbintik oranye-cokelat tepat di kirinya (placeholder berlabel di build, bukan gambar).
- Itu satu-satunya rilisan yang terdaftar; tidak ada tahun, entri, harga, tanggal, deskripsi atau footer lain.

## 8. KOMPONEN & INTERAKSI

- Link nav "releases" di homepage → menampilkan view releases di alamat yang sama dengan fragment #releases; judul tab berubah menjadi "releases » Currents Media House".
- Link nav "home" di view releases → kembali ke homepage.
- Link "about" (di kedua tampilan) → tujuan BELUM TERAMATI (halaman about tidak dibuka); di build dibuat data-dead.
- Link nama "Charlotte Daniélou" dan "René Coignard" → tujuan BELUM TERAMATI; di build dibuat data-dead.
- Link "california rocket fuel (single)" → tujuan BELUM TERAMATI; di build dibuat data-dead.
- Homepage TIDAK bisa di-scroll: scroll ke bawah (dua kali), PageDown, ArrowDown dan End tidak menghasilkan gerakan dan tidak ada konten baru.
- View releases juga TIDAK bisa di-scroll — menekan End tidak menghasilkan gerakan dan tidak ada konten lebih lanjut.
- Tidak ada gerakan yang benar-benar terlihat: tidak ada yang bergerak saat load pertama, reload, scroll, atau saat hover di atas grafik titik; grafik dan semua teks tetap persis seperti di screenshot.
- Tidak ada popup/banner cookie di kedua load, tidak ada kontrol Accept/Allow yang diklik atau tampil.
- Tidak ada form, prompt login, atau elemen pembayaran.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Gerakan saat load (fade / slide / perubahan tampilan apa pun) | Load — homepage | BELUM TERAMATI | tidak tercatat |
| 2 | Grafik perspektif titik — gerakan saat hover di atas grafik | Hover — homepage | BELUM TERAMATI | tidak tercatat |
| 3 | Gerakan lain saat scroll | Scroll — homepage | BELUM TERAMATI | tidak tercatat |
| 4 | Klik nav "releases" (pindah ke view releases) | Klik — header | BELUM TERAMATI | tidak tercatat |
| 5 | Klik nav "about" | Klik — header | BELUM TERAMATI | tidak tercatat |
| 6 | Klik nama "Charlotte Daniélou" | Klik — body | BELUM TERAMATI | tidak tercatat |
| 7 | Klik nama "René Coignard" | Klik — body | BELUM TERAMATI | tidak tercatat |
| 8 | Gerakan saat load di view releases | Load — releases | BELUM TERAMATI | tidak tercatat |
| 9 | Gerakan saat scroll di view releases | Scroll — releases | BELUM TERAMATI | tidak tercatat |
| 10 | Klik nav "home" (kembali ke homepage) | Klik — header releases | BELUM TERAMATI | tidak tercatat |
| 11 | Klik link "california rocket fuel (single)" | Klik — releases | BELUM TERAMATI | tidak tercatat |
| 12 | Banner cookie muncul | Load — homepage | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 Terverifikasi, 12 Belum teramati. Semua durasi "tidak tercatat".

## 9. ALUR (jika ada)

- Klik nav "releases" di homepage → view releases (https://currentsmediahouse.example).
- Klik nav "home" di view releases → kembali ke homepage (https://currentsmediahouse.example).
- Tidak ada alur form / keranjang / checkout / pencarian di situs ini.
- Tujuan link "about", link nama komposer, dan link rilisan BELUM TERAMATI — tidak ada alur yang bisa ditulis.

## 10. RESPONSIF

- Observasi hanya di satu ukuran desktop (browser cloud Environment 2).
- Perilaku tablet/mobile: BELUM TERAMATI (tidak terverifikasi).

## 11. YANG TIDAK ADA

- Tidak ada footer di kedua tampilan.
- Tidak ada harga, tanggal, atau angka lain di situs ini.
- Tidak ada form, login, atau pembayaran.
- Tidak ada banner/popup cookie.
- Tidak ada animasi yang terverifikasi.
- Tidak ada heading atau teks body lain selain yang tercatat di §7.

## 12. YANG BELUM PASTI

- **Blokir Env 1:** di Environment 1 situs ini diblokir total — halaman putih polos dengan satu baris teks monospace kecil "Your request was blocked." (apex + www, 3× percobaan spesialis bot-challenge + 1 retry, 26 Nov 2026 17:08–17:30 Makkah). Di Environment 2 situs TERBUKA normal pada percobaan pertama (26 Nov 2026 17:30–17:31 Makkah, browser task a09a34fc) dan lagi saat reload; observasi lengkap di atas berasal dari Env 2. Blokir Env 1 dicatat di sini saja, bukan sebagai status situs.
- **Halaman "about" tidak dibuka** — isi halaman about BELUM TERAMATI; link "about" di build dibuat data-dead.
- **Tujuan link tidak teramati:** link nama "Charlotte Daniélou" dan "René Coignard" serta link "california rocket fuel (single)" — tujuannya BELUM TERAMATI; di build dibuat data-dead.
- **Grafik perspektif titik:** batas bawah grafik tidak bisa dinilai — grafik berjalan ke tepi bawah viewport tanpa border terlihat, dan halaman tidak di-scroll untuk menunjukkan lebih banyak. Posisi persis tiap titik dan garis lengkung TIDAK tercatat; bentuk di build adalah perkiraan implementasi.
- **Kembalinya lewat link "home":** setelah memeriksa view releases, link "home" dipakai untuk kembali ke homepage; kembalinya itu meninggalkan tab di https://currentsmediahouse.example (dengan fragment trailing). Dua load homepage yang tercatat di atas keduanya di alamat bersih https://currentsmediahouse.example tanpa fragment.
- Warna hanya dideskripsikan dengan kata-kata ("described, no hex published"); tidak ada kode warna yang dipublikasikan situs ini.
- Perilaku tablet/mobile BELUM TERAMATI.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

### #196 — Currents Media House

Sumber: https://currentsmediahouse.example — dicek terminal 27 Nov 2026, homepage 25 byte (HTTP 403).

BELUM TERAMATI — terminal diblokir/tidak bisa diakses: HTTP 403, homepage 25 byte, konten 25 karakter. STOP sesuai aturan (tanpa retry/bypass). Tidak ada file CSS yang berhasil diunduh; tidak ada nilai CSS yang bisa dicatat.

Pemetaan ke §8A: BELUM TERAMATI — terminal diblokir/tidak bisa diakses.

Yang BELUM TERAMATI: Semua baris §8A: homepage mengembalikan HTTP 403 (25 byte) — STOP sesuai aturan, tanpa retry/bypass. Tidak ada data CSS yang bisa dibedah.
