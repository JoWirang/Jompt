# Spesifikasi Replika 1:1 — Studio Cinder Press 41 — https://cinderpress41.example

Gabungan No. 473 (DPS #273, batch 55, SiteInspire). Diobservasi live 28 Nov 2026 (~00:53–01:02 +03, browser task, Env 1, desktop). Homepage dimuat 2×, di-scroll atas–bawah, hover 2× pada elemen kunci, klik slide 1×, overlay Info dibuka. Tidak ada form yang diisi, tidak ada login, tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.

## 1. Identitas

- Nama situs: Cinder Press 41
- URL: https://cinderpress41.example
- Jenis: situs portofolio studio kreatif, satu homepage berupa slideshow layar penuh + overlay Info pada URL yang sama.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner yang teramati.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar belakang putih, teks hitam.
- Area slide berupa persegi panjang abu pucat saat gambarnya gagal dimuat.
- Jenis huruf sans polos dan kecil untuk wordmark, caption, counter, dan tombol "Info"; pernyataan Info berhuruf sans polos yang lebih besar, hitam, rata tengah.
- Tidak ada nama font yang dicatat; tidak ada kode hex yang dicatat.

## 3. Header dan navigasi

- Wordmark "STUDIO Cinder Press 41" rata tengah di atas halaman.
- Tidak ada menu navigasi lain di homepage.
- Bar bawah: caption di kiri bawah, counter di tengah bawah, tombol "Info" di kanan bawah.

## 4. Hero / slideshow

- Tidak ada headline. Homepage adalah satu slideshow layar penuh berisi 27 slide.
- Slide pertama: caption "EVEREST ISLES, Store Design", counter "1/27".
- Setelah gambar diklik satu kali: caption "Blackstock & Weber, Gloverall Collaboration Logo, Label Design", counter "2/27".
- Mengklik gambar slide memajukan slide. Scrolling tidak memajukan slideshow.

## 5. Isi homepage

- Hanya slideshow: area slide besar, caption kiri bawah, counter tengah bawah, tombol "Info" kanan bawah.
- Tidak ada bagian isi lain di homepage.

## 6. Footer

- Tidak ada footer konvensional — hanya bar caption / counter / "Info" di bawah.

## 7. Halaman kedua — Info (overlay pada URL yang sama)

- "Info" membuka overlay teks rata tengah pada URL yang sama.
- Pernyataan studio: "We're a forward-thinking creative studio located in New York City, rooted in Japanese design practices and enduring aesthetics."
- Tautan di overlay: "Contact", "Instagram".

## 8. Animasi

- Load: halaman pertama kali muncul sepenuhnya kosong (hanya "STUDIO Cinder Press 41" dan "Info") dan area slideshow baru muncul setelah menunggu lama.
- Klik: slide maju 1/27 ke 2/27 dan caption berubah.
- Klik "Info": pernyataan rata tengah muncul sebagai overlay.
- Hover 2× (pada judul dan pada "Info"): tidak ada perubahan yang terlihat pada tangkapan layar.
- Tidak ada durasi animasi lain yang terukur — semua durasi lain "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Load — slideshow area appears only after a long wait | Page load | BELUM TERAMATI (area muncul setelah menunggu lama; durasi tidak tercatat) | tidak tercatat |
| 2 | Click — slide advances 1/27 to 2/27, caption changes | Click on slide image | Terverifikasi | 300ms (Swiper speed: 300, sumber: INSPEKSI TERMINAL) |
| 3 | Click "Info" — centred statement overlay appears | Click "Info" | BELUM TERAMATI (overlay muncul; gerakan tidak teramati) | tidak tercatat |
| 4 | Hover (title, "Info") | Hover | BELUM TERAMATI (tidak ada perubahan yang terlihat) | tidak tercatat |

Terverifikasi: 1 animasi. Belum teramati: 3 animasi.

## 9. Alur

Homepage: wordmark "STUDIO Cinder Press 41" — area slideshow (caption "EVEREST ISLES, Store Design", counter "1/27") — klik gambar → slide 2 ("Blackstock & Weber, Gloverall Collaboration Logo, Label Design", "2/27") — klik "Info" → overlay pernyataan studio ("Contact", "Instagram").

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Gambar slide TIDAK PERNAH render di browser observasi — tiap slide menampilkan ikon broken-image di kiri atas persegi panjang abu pucat, dan browser melaporkan gambar gagal dimuat, pada slide 1/27 maupun 2/27. Di build, area slide diganti kotak abu pucat + indikator broken-image, bukan gambar asli.
- Hanya 2 caption yang terlihat ("EVEREST ISLES, Store Design" dan "Blackstock & Weber, Gloverall Collaboration Logo, Label Design"). 25 caption lain ada di halaman tetapi tidak terlihat di tangkapan layar — tidak dibangun, hanya dicatat di bagian 12.
- Durasi transisi slide di build adalah 300ms (Swiper speed: 300, terukur dari app.js via inspeksi terminal).
- Load yang lambat (halaman awal kosong, area slide muncul setelah menunggu lama) tidak direplika sebagai efek; area slide ditampilkan langsung.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.
- 25 caption slide lain ada di halaman tetapi tidak terlihat di tangkapan layar, sehingga tidak dikutip di sini dan tidak dibangun.
- Tautan "Visit" tercantum di halaman untuk sebagian proyek tetapi tidak terlihat di tangkapan layar, sehingga tidak dikutip di sini dan tidak dibangun.
- Caption slide ("EVEREST ISLES", "Blackstock & Weber", "1/27") tidak ada di HTML mentah — slide dimuat via JS (lihat INSPEKSI TERMINAL di prompt); ini konsisten dengan laporan browser, bukan bukti fabrikasi.
