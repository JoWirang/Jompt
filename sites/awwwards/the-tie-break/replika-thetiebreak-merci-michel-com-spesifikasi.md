# Spesifikasi Replika 1:1 — Kestrel Works Prime (kestrelworksprime.example)

- **Nomor gabungan:** 214 (DPS #14, Awwwards)
- **URL:** https://kestrelworksprime.example (redirect ke /eu/en/)
- **Judul tab:** "Kestrel Works Prime!"
- **Sumber:** laporan inspeksi batch 03 DPS, observasi ulang live browser Env 2, 27 Nov 2026, 08:10–08:23 Makkah, viewport desktop. Homepage dimuat 2× (load awal + reload). Di Env 1 situs ini mentok di layar loading (tidak termuat melebihi loading setelah dua kali muat); di Env 2 situs TERBUKA penuh — spesifikasi ini memakai observasi Env 2 sebagai dasar.
- **Status:** hidup, dapat diobservasi penuh di Env 2 (halaman start game + layar-layar game + halaman kedua).

## 1. Identitas situs

Kestrel Works Prime adalah halaman start sebuah game Pong bertema tenis, promosi koleksi New Balance X Miu Miu bersama Coco Gauff. Situs ini satu layar tanpa section scroll dan tanpa footer. Klik "Start" masuk ke alur game: layar transisi, intro, instruksi, jeda foto, game live, dan overlay pause. Link "Discover the collection" di overlay pause membuka toko Miu Miu (situs berbeda) di tab baru — toko itu BUKAN bagian dari replika ini (lihat §7 dan §12).

## 2. Struktur homepage — halaman start game (satu layar, atas ke bawah)

### 2.1 Loading

- Layar loading navy gelap: logo New Balance (N putih) dan "miu miu" putih di tengah atas, ikon bola tenis putih kecil di tengah. Tidak ada teks lain, tidak ada persentase, tidak ada tombol.
- Load 1: homepage terlihat setelah tunggu 45 detik. Load 2 (reload): loader navy yang sama; homepage terlihat setelah tunggu 30 detik. Kedua load selesai dalam 30–45 detik (batas atas, bukan angka pasti).
- Di Env 1, loading tidak selesai setelah menunggu 40+ detik pada kedua percobaan (hanya satu gambar dengan alt "loading" di DOM). Perbedaan Env 1 vs Env 2 dicatat di §12.

### 2.2 Latar dan header

- Latar: foto blur Coco Gauff di lapangan tenis dengan garis lapangan putih. Framing foto berubah antar pengamatan (foto baju merah, lalu close-up jaket krem) — konsisten dengan pan/crossfade pelan gambar latar.
- Tengah atas: logo New Balance dan "miu miu".

### 2.3 Judul dan tombol

- Tengah, huruf serif miring besar: "Kestrel Works Prime!"
- Di bawahnya: "Play the game and discover the latest New Balance X Miu Miu collection with Coco Gauff."
- Tengah bawah, tombol putih persegi dengan ikon bola tenis: "Start".

## 3. Warna (kata-kata saja, tanpa kode warna)

Latar navy gelap; teks dan logo putih; garis lapangan biru pucat; latar foto blur bernuansa merah, krem dan abu-biru. Overlay pause gelap di atas foto blur. Bola tenis putih kecil dengan cetakan "miu miu".

## 4. Tipografi (kata-kata saja, tanpa nama font)

Huruf serif miring besar untuk "Kestrel Works Prime!"; teks sans-serif kecil polos untuk deskripsi dan tombol; label "OPPONENT" / "YOU" huruf besar.

## 5. Loading

Lihat §2.1. Loader dipercepat secara wajar di build (dicatat di laporan beda) — situs asli membutuhkan 30–45 detik sampai homepage terlihat di Env 2.

## 6. Interaksi

- Hover tombol "Start" 2×: tidak ada perubahan terlihat pada tombol (BELUM TERAMATI sebagai animasi).
- Klik "Start": masuk ke alur layar game (§6.1) — pergantian layar tanpa gerakan teramati (BELUM TERAMATI sebagai animasi).
- Game live: bola tenis bergerak real time; skor berubah sendiri saat diamati (OPPONENT 01, lalu 02, YOU 00). Instruksi layar: "Press ↑ or ↓ on your keyboard" — tetapi menekan tombol panah saat game live tidak menghasilkan gerakan paddle yang terlihat jelas (BELUM TERAMATI).
- Pause: game membeku di balik overlay "Set Kestrel Works Prime!" dengan "Discover the collection", "Share the game", "Want a rematch?", tombol bundar "Resume" di tengah atas, dan "Mute" di tengah bawah.

### 6.1 Layar-layar game (view kedua dalam file yang sama)

1. **Layar transisi** — "You" (kiri), "vs" (tengah) dan "Opponent" (kanan) di atas foto blur.
2. **Layar intro** — "You are about to play Kestrel Works Prime" dengan "OPPONENT" di atas, "YOU" di bawah dan "Next →" di tengah bawah.
3. **Layar instruksi** — "Press ↑ or ↓ on your keyboard" dengan lapangan gaya Pong (paddle vertikal kiri dan kanan, bola kecil).
4. **Jeda foto** — foto full-screen dengan "Click to continue →" di tengah bawah.
5. **Game live** — lapangan Pong dengan paddle kiri dan kanan; bola tenis putih kecil (bercetakan "miu miu") bergerak di lapangan secara real time; skor "OPPONENT 01, lalu 02, YOU 00" saat diamati.
6. **Overlay pause** — "Set Kestrel Works Prime!" dengan "Discover the collection", "Share the game", "Want a rematch?", tombol bundar "Resume" di tengah atas, "Mute" di tengah bawah.

## 7. Halaman kedua — toko Miu Miu (situs berbeda, dokumentasi saja, TIDAK direplika)

Link "Discover the collection" di overlay pause membuka tab baru ke toko Miu Miu. Judul tab: "New Balance X Miu Miu | Miu Miu - United Kingdom". URL: https://kestrelworksprime.example

Isi yang tercatat di laporan (dokumentasi saja — produk dan harga di halaman ini BUKAN bagian replika Kestrel Works Prime dan TIDAK masuk build):

- Banner atas: "The new New Balance X Miu Miu RC 150 sneakers are coming soon. Contact us to join the waitlist."
- "COLLECTIONS" — "View all", "Holiday", "New Balance X Miu Miu 27", "Miu Miu Signatures", "Miu Closet", "Miu Miu Custom Studio"; "FILTERS", "SORT BY: SUGGESTED".
- "New Balance X Miu Miu RC 150" — "New Balance X Miu Miu RC 150 sneakers in technical mesh and suede" "€ 890" "+3" "WAITLIST" "AVAILABLE SOON" (ditampilkan untuk enam varian warna).
- "NEW BALANCE X MIU MIU" — produk termasuk "New Balance X Miu Miu 530 SL deco' leather ballerinas" "€ 900"; "New Balance X Miu Miu 530 SL délavé suede ballerinas" "€ 900"; "New Balance X Miu Miu 530 SL suede sneakers" "€ 990"; "New Balance X Miu Miu 530 SL suede and mesh sneakers" "€ 990"; "New Balance X Miu Miu 530 SL crocodile embossed calfskin and technical fabric sneakers" "€ 990"; "New Balance X Miu Miu 530 SL sneakers in printed calf hair and technical fabric" "€ 1.000"; "New Balance X Miu Miu 530 SL Deco' leather sneakers" "€ 990"; "New Balance X Miu Miu 530 SL deco calf leather mules" "€ 990"; "New Balance X Miu Miu 530 SL faded suede mules" "€ 990". "Show more".
- Footer: "FOLLOW US", "CONTACTS" "+39 02 98 98 2583", "WRITE US ON WHATSAPP", "STORE LOCATOR", "SITEMAP", "SUPPORT" "MIU MIU SERVICES" "TRACK YOUR ORDER" "FAQS" "RETURNS", "COMPANY" "PRADA GROUP" "SUSTAINABILITY" "WORK WITH US", "LEGAL" "LEGAL NOTICE" "PRIVACY POLICY" "COOKIE POLICY" "COOKIE SETTING" "PURCHASE TERMS" "WITHDRAW FROM CONTRACT/ORDER" "LEGAL WARRANTY", "© PRADA 2005 - 2026 | VAT n. IT10115350158", "REST OF EUROPE/ENGLISH".
- Dialog "Cookie notice" terbuka di atas halaman ini ("This Site uses cookies and similar technologies, including third-party cookies, to function properly…", tombol "Cookie setting", "Reject all", "Accept all"). Tidak ada tombol yang diklik.

## 8. Animasi

Animasi yang teramati: latar foto homepage berubah framing secara pelan (pan/crossfade); bola tenis bergerak real time di lapangan saat game live; skor berubah sendiri saat diamati. Semua durasi tidak tercatat dari pengamatan visual — kecuali animasi bola preloader (baris §8A 4), yang terukur 0.8s dari CSS situs (inspeksi terminal 27 Nov 2026; --duration pada #preloader).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Latar foto homepage berubah framing secara pelan (pan/crossfade) — foto baju merah, lalu close-up jaket krem | Otomatis — latar homepage | Terverifikasi | tidak tercatat |
| 2 | Bola tenis putih kecil (bercetakan "miu miu") bergerak di lapangan secara real time | Game live — lapangan | Terverifikasi | tidak tercatat |
| 3 | Skor berubah sendiri saat diamati (OPPONENT 01, lalu 02, YOU 00) | Game live — papan skor | Terverifikasi | tidak tercatat |
| 4 | Loader navy gelap dengan ikon bola tenis putih — tidak ada gerakan ikon yang terkonfirmasi di tampilan still | Load — layar loading | BELUM TERAMATI | 0.8s (bounce/shadow/squish infinite; exit 0.3s, dari CSS) |
| 5 | Hover tombol "Start" 2× — tidak ada perubahan terlihat pada tombol | Hover — tombol "Start" | BELUM TERAMATI | tidak tercatat |
| 6 | Pergantian layar transisi ("You" / "vs" / "Opponent"), intro, instruksi, dan jeda foto — pergantian layar tanpa gerakan teramati | Klik "Start" — alur game | BELUM TERAMATI | tidak tercatat |
| 7 | Gerakan paddle saat tombol panah (↑ / ↓) ditekan — tidak terlihat jelas | Game live — paddle pemain | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 3 gerakan. Belum teramati: 4 gerakan/elemen.

## 9. Responsive

Tidak diverifikasi — hanya satu ukuran desktop yang diobservasi.

## 10. Kontradiksi internal (dicatat apa adanya, tidak didamaikan)

- Instruksi "Press ↑ or ↓ on your keyboard", padahal menekan tombol panah saat game live tidak menghasilkan gerakan paddle yang terlihat jelas dan game lanjut ke jeda foto; lawan mencetak dua poin sementara paddle pemain praktis diam.
- Pemain dilabeli "OPPONENT" di atas dan "YOU" di bawah, tapi paddle ada di kiri dan kanan lapangan, bukan atas dan bawah.
- Overlay pause berjudul "Set Kestrel Works Prime!" padahal skor saat itu baru 00–02, bukan set yang selesai.

## 11. Batasan observasi

- Tidak ada form diisi, tidak ada login, tidak ada pembelian, dan tidak ada tombol cookie Accept/Allow yang diklik.
- Suara tidak pernah dinyalakan; tombol "Mute" tidak diuji.
- Tiada nilai milisaat yang terukur dari pengamatan visual; tiada nilai CSS/JS yang disalin.
- Inspeksi terminal 27 Nov 2026 menemukan satu durasi dari CSS situs: bola preloader 0.8s (bounce/shadow/squish infinite; exit 0.3s) (baris §8A 4).

## 12. Catatan — teks struktur halaman / belum teramati

- Di Env 1 situs tidak termuat melebihi layar loading setelah dua kali muat dan menunggu 40+ detik setiap percobaan (DOM hanya berisi satu gambar dengan alt "loading"). Di Env 2 kedua load selesai dalam 30–45 detik. Perbedaan ini dicatat apa adanya; spesifikasi memakai observasi Env 2.
- Halaman kedua adalah toko Miu Miu (kestrelworksprime.example), situs berbeda dari kestrelworksprime.example. Produk, harga, dan footer toko Miu Miu didokumentasikan di §7 saja dan TIDAK masuk build. Tombol "Discover the collection" di build bersifat presentasional dan tidak membuka toko.
- Tombol "Share the game" dan "Mute" di overlay pause tidak diuji perilakunya di laporan — di build bersifat presentasional.
- Tidak ada footer di halaman start game situs asli; build tidak menambahkan footer.
