# Spesifikasi Replika 1:1 — Kern & Measure Two — https://kernmeasuretwo.example

Gabungan No. 351 (DPS batch 31, Godly). Diobservasi live 27 Nov 2026 (17:02–17:12 UTC / 20:02–20:12 +03). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada WORK, STUDIO, dan APPROACH, satu halaman kedua dibuka (WORK). Tidak ada form yang diisi, tidak ada login, tidak ada tombol like/aksi yang diklik, tidak ada banner cookie yang diterima atau ditutup.

## 1. Identitas

- Nama situs: Kern & Measure Two (Kern & Measure Two — Make A Difference®).
- URL: https://kernmeasuretwo.example
- Jenis: creative agency, satu homepage + overlay work di homepage yang sama.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada banner cookie yang teramati.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar abu-abu sangat pucat; teks dan ikon hitam; kartu putih; kartu pemberitahuan abu-abu; blob hitam di atas latar putih berbintik di dalam kartu.
- Huruf polos, tebal, tegak, kotak dan bergaya piksel untuk ikon tengah; teks kecil polos di kartu-kartu.
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Tidak ada bar header konvensional, hero section, atau section footer; kartu kiri bawah berperan sebagai footer.
- Di tengah: empat ikon besar bergaya piksel dalam satu baris, masing-masing dengan label huruf kapital di bawahnya: WORK, STUDIO, APPROACH, CONTACT.
- Tautan tengah WORK, STUDIO, APPROACH dan tombol CONTACT; tautan "WebGPU" dan "What does it mean?" serta tombol "Dismiss" di pemberitahuan kanan bawah; tautan "Privacy" dan "Legal" di kartu kiri bawah.
- Tidak ada tombol menu.

## 4. Hero

- Tidak ada hero terpisah; seluruh homepage adalah satu viewport tetap dengan empat ikon tengah, kartu kiri bawah, dan kartu pemberitahuan kanan bawah.

## 5. Isi homepage

- Empat ikon besar bergaya piksel dalam satu baris di tengah, masing-masing dengan label huruf kapital di bawahnya: "WORK", "STUDIO", "APPROACH", "CONTACT".
- Kiri bawah: kartu putih kecil dengan gambar blob organik hitam besar di atas teks. Teks verbatim: "Kern & Measure Two - Make A Difference®" dan "A creative studio for strategic, human-centric interactions and experiences. We exercise radical, forward-thinking design solutions that marry systems-thinking with artistry." dan "Privacy" "Legal" "© 2018—2026".
- Kanan bawah: kartu pemberitahuan abu-abu kecil. Teks verbatim: "Sometimes what we make outpaces the browsers that render it. Catch up on WebGPU in the latest browsers." "What does it mean?" "Dismiss".
- Homepage tidak bisa di-scroll (scroll naik/turun tidak mengubah apa pun).
- Teks berikut ada di konten halaman tetapi TIDAK terlihat di layar homepage (milik overlay kontak yang tersembunyi): "General Inquiries" "hello@kernmeasuretwo.example" "New Business" "hello@kernmeasuretwo.example" "Apply" "hello@kernmeasuretwo.example" "Studio Address" "Lindenweg 8" "10000 Valmarin" "Northmere" "Socials" "Snapgram" "Boardly" "Linkwork" "Privacy" "Legal" "© 2018—2026".

## 6. Footer

- Tidak ada footer konvensional; kartu kiri bawah berperan sebagai footer.

## 7. Halaman kedua — WORK, URL yang sama https://kernmeasuretwo.example

- Mengklik WORK tidak bernavigasi; ia membuka overlay work di homepage.
- Teks terlihat, verbatim: delapan kartu proyek: "Kernel Motion" "Oba" "Hollis" "Rauk" "Hika" "Dance" "Evrin" "Kraft Stoffel", ditambah label tengah "WORK" "APPROACH" "CONTACT" dan kartu kiri bawah serta kanan bawah yang tidak berubah.
- Kartu "Rauk" menutupi sebagian ikon/label STUDIO, yang mengintip di sampingnya.
- Animasi di sana: ikon tengah dan blob kiri bawah terus morphing seperti di homepage (terus-menerus, otomatis, durasi tidak tercatat); kartu-kartu proyek itu sendiri tidak menunjukkan gerakan setelah terbuka.

## 8. Animasi

- (a) Keempat ikon tengah BERUBAH BENTUK (MORPHING) TERUS-MENERUS, otomatis, tanpa pemicu apa pun: bentuk pikselnya berubah antar screenshot yang diambil selisih beberapa detik (WORK berubah dari gugusan kecil menjadi kolom piksel yang lebih tinggi lalu kembali; bilah pinwheel STUDIO berubah posisi; APPROACH berubah bentuk). Ini gerakan nyata, animasi morphing/frame-cycling yang berulang. Status: **Terverifikasi**. Durasi: tidak tercatat.
- (b) Blob hitam di kartu kiri bawah juga BERUBAH BENTUK (MORPHING) TERUS-MENERUS, otomatis: bentuk organiknya berbeda di setiap screenshot (tonjolan berbeda dan lubang putih mirip mata muncul dan menghilang). Status: **Terverifikasi**. Durasi: tidak tercatat.
- (c) Mengklik WORK membuat delapan kartu proyek muncul berkelompok di sekitar ikon WORK — kartu-kartu itu ada di screenshot setelah klik; tidak ada slide atau fade yang terlihat bergerak, jadi tidak ada gerakan yang diklaim untuk kemunculan ini. Status: **BELUM**. Durasi: tidak tercatat.
- (d) Hover WORK, STUDIO, dan APPROACH dua kali tidak menghasilkan perubahan terlihat selain morphing terus-menerus yang sudah berjalan; tidak ada gerakan hover yang teramati. Status: **BELUM**.
- (e) Load pertama dan reload sama — tidak ada loader, tidak ada pop-up, tidak ada banner cookie. Halaman langsung muncul dalam layout akhirnya di kedua kali pemuatan. Saat reload, gambar blob kecil di kartu kiri bawah sempat masih loading (dilaporkan sebagai pending) lalu muncul. Pemberitahuan WebGPU ada di kedua pemuatan dan tidak ditutup. Status: **BELUM** (tidak ada gerakan load yang teramati).
- Perubahan instan saja: tidak ada yang teramati dengan jelas. Layout sticky/fixed tidak dihitung sebagai animasi.
- Ikon morphing adalah siklus frame JS — durasi tidak ada di CSS. Transisi CSS 150/250/300ms dan kursor blink 1s dari inspeksi terminal BUKAN durasi morphing dan JANGAN dipetakan ke baris §8A mana pun (lihat section INSPEKSI TERMINAL pada prompt.md).

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Ikon tengah (WORK, STUDIO, APPROACH, CONTACT) berubah bentuk (morphing) terus-menerus, otomatis | Otomatis, ikon tengah homepage | Terverifikasi | tidak tercatat |
| 2 | Blob hitam di kartu kiri bawah berubah bentuk (morphing) terus-menerus, otomatis | Otomatis, kartu kiri bawah | Terverifikasi | tidak tercatat |
| 3 | Klik WORK: delapan kartu proyek muncul berkelompok di sekitar ikon WORK | Klik, ikon WORK | BELUM TERAMATI (kartu ada di screenshot setelah klik; tidak ada slide atau fade yang terlihat bergerak) | tidak tercatat |
| 4 | Hover WORK, STUDIO, dan APPROACH | Hover, ikon tengah | BELUM TERAMATI (tidak ada perubahan terlihat selain morphing yang sudah berjalan) | tidak tercatat |
| 5 | Load: halaman langsung muncul dalam layout akhirnya | Load, homepage | BELUM TERAMATI (tidak ada loader, fade, atau gerakan yang tertangkap) | tidak tercatat |

Terdokumentasi: 2 animasi. Belum teramati: 3 animasi.

## 9. Alur

Homepage: empat ikon tengah — klik WORK (overlay work dengan delapan kartu proyek muncul berkelompok; klik WORK lagi menutupnya) — klik CONTACT (overlay kontak tersembunyi) — tautan "Privacy" dan "Legal" di kartu kiri bawah; tautan "WebGPU" dan "What does it mean?" serta tombol "Dismiss" di pemberitahuan kanan bawah. Tidak ada navigasi ke halaman lain yang teramati.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Ikon morphing dibangun sebagai siklus frame JS (pola piksel berganti antar frame) dengan durasi tidak tercatat — interval pergantian frame di build adalah nilai simulasi netral yang diungkap di sini (ikon: 1000 ms/frame), bukan nilai terukur; §8A tetap "tidak tercatat". Bentuk piksel persis tiap frame tidak terekam satu per satu di laporan — build memakai pola piksel netral (gugusan kecil, kolom piksel lebih tinggi, bilah pinwheel, segitiga/kotak) yang mengikuti deskripsi perubahan yang teramati.
- Blob morphing dibangun sebagai siklus frame JS (bentuk organik berganti, lubang putih mirip mata muncul dan menghilang) dengan durasi tidak tercatat — interval pergantian frame di build adalah nilai simulasi netral yang diungkap di sini (blob: 1400 ms/frame), bukan nilai terukur; §8A tetap "tidak tercatat".
- Transisi CSS 150/250/300ms, kursor blink 1s, dan transisi dialog/panel 300ms dari inspeksi terminal BUKAN durasi morphing — tidak dipetakan ke baris §8A mana pun dan tidak direplika sebagai durasi animasi di build.
- Gambar blob di kartu kiri bawah diganti bentuk organik hitam dari CSS/JS (tanpa aset eksternal, tanpa gambar) — build tidak memakai gambar apa pun.
- Pembukaan overlay kontak lewat klik CONTACT tidak teramati langsung di sesi (hanya teksnya yang ada di konten halaman sebagai overlay tersembunyi) — di build, klik CONTACT menampilkan overlay berisi teks itu, sesuai tujuan overlay yang evidente; tata letak overlay tidak terekam di laporan, jadi build memakai panel tengah netral.
- Klik STUDIO dan APPROACH tidak menunjukkan tujuan yang teramati — di build keduanya tautan data-dead.
- Kartu "Rauk" menutupi sebagian ikon/label STUDIO di overlay work — build menempatkan kartu "Rauk" menutupi sebagian STUDIO seperti teramati.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Teks overlay kontak yang tersembunyi (hanya di konten halaman, tidak terlihat di layar homepage): "General Inquiries" "hello@kernmeasuretwo.example" "New Business" "hello@kernmeasuretwo.example" "Apply" "hello@kernmeasuretwo.example" "Studio Address" "Lindenweg 8" "10000 Valmarin" "Northmere" "Socials" "Snapgram" "Boardly" "Linkwork" "Privacy" "Legal" "© 2018—2026". Di build, teks ini tampil di dalam overlay kontak yang dibuka lewat klik CONTACT (lihat §11).
- Nilai CSS dari inspeksi terminal (lihat section INSPEKSI TERMINAL pada prompt.md): transisi umum 150/250/300ms ease/ease-in-out; kursor blink 1s step-end infinite; dialog/panel 300ms ease. Nilai-nilai ini BUKAN durasi morphing dan tidak dipetakan ke §8A.
- Tidak ada banner cookie yang teramati di situs ini pada tampilan mana pun. Pemberitahuan WebGPU adalah kartu pemberitahuan biasa, bukan banner cookie — direplika di build dengan tombol "Dismiss" yang menyembunyikannya.
- Tidak ada harga di situs ini.
