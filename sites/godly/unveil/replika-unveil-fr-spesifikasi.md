# Spesifikasi Replika 1:1 — Studio Curriculum 17® — https://studiocurriculum17.example

Gabungan No. 331 (DPS batch 27, Godly). Diobservasi live 27 Nov 2026 (19:22–19:47 Makkah, Environment 1). Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada pil navigasi, satu halaman kedua dibuka (Research). Tidak ada form yang diisi, tidak ada login, tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.

## 1. Identitas

- Nama situs: Studio Curriculum 17
- URL: https://studiocurriculum17.example
- Jenis: situs agensi kreatif (homepage layar penuh hanya gambar, satu kaskade diagonal panjang), satu homepage + halaman kedua internal (Research).
- Bahasa: Inggris (navigasi dan caption); pernyataan Research dalam bahasa Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner yang teramati.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar putih polos; pil navigasi abu-abu muda; teks hitam untuk pil aktif "Studio Curriculum 17 ® PROJECTS" dan teks abu-abu untuk "RESEARCH", "STUDIO", dan "CONTACT"; teks hitam untuk "OVERVIEW", abu-abu untuk "INDEX".
- Huruf sans-serif kecil, polos, tegak, semua kapital.
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Tidak ada header atau menu terpisah: navigasi adalah empat pil persegi panjang abu-abu muda membulat di kiri atas — "Studio Curriculum 17 ® PROJECTS" (aktif, teks hitam), "RESEARCH", "STUDIO", "CONTACT" (teks abu-abu).
- Kanan bawah: pil abu-abu muda lagi dengan dua label — "OVERVIEW" (teks hitam) dan "INDEX" (teks abu-abu).
- Hover "RESEARCH" 2× mengubah teksnya dari abu-abu menjadi hitam secara instan, tanpa gerakan terlihat.

## 4. Hero

- Tidak ada hero terpisah; seluruh homepage adalah satu kaskade diagonal panjang kartu gambar persegi panjang yang tumpang tindih, surut dari kiri bawah ke kanan atas.
- Tidak ada headline, paragraf, atau section teks yang terlihat di homepage.

## 5. Isi homepage

- Kaskade kartu gambar full-bleed, tanpa caption terlihat kecuali dua yang dicatat di bawah. Kartu-kartu yang terlihat, dalam urutan teramati:
  - Atas stack (load pertama): wanita bertop cokelat bersandar di dinding; kartu hitam solid; bunga biru berduri; close-up wajah (hidung dan bibir); interior gelap; gambar blur oranye-hijau; sunset biru; sarung tangan kulit hitam (dua pasang); jalan gelap; interior; gambar hijau pucat.
  - Scroll lanjut: batang pohon menembus langit-langit; sketsa pria; lanskap berbatu; cermin jalan; grid pakaian; tas tote kulit hitam ber-caption "AFTERWEAR (FORM)"; sosok berjaket biru; close-up wajah dengan mata merah; cipratan merah; pakaian pink.
  - Setelah load kedua (posisi scroll tertahan, tengah stack): barisan sosok identik berbaju biru; wajah hitam-putih terdistorsi; wajah dengan mata merah; cipratan merah; pakaian pink.
- Caption kartu yang terlihat saat scroll (seperti ter-render, termasuk terpotong): "LE K" dan "144 X Studio Curriculum 17®" pada satu kartu; "AFTERWEAR (FORM)" dengan "2026" pada kartu yang menampilkan tas tote kulit hitam.
- Tidak ada harga, tidak ada teks lain yang terlihat di homepage.

## 6. Footer

- Tidak ada footer yang terlihat di screenshot; teks footer hanya ada di page data di akhir stack (§12).

## 7. Halaman kedua — Research — https://studiocurriculum17.example

- Dibuka dengan mengklik "RESEARCH" di navigasi atas. Layout: halaman putih polos, navigasi atas sama (kini dengan "RESEARCH" hitam sebagai pil aktif) dan pil kanan bawah "OVERVIEW" / "INDEX" yang sama.
- Di bawah navigasi, grid tersebar gambar kecil dalam tiga baris, kira-kira delapan per baris, dengan celah putih lebar; grid melanjut di bawah fold. Pada tangkapan pertama 8 gambar sudah ter-decode dan 16 masih loading; pada tampilan berikutnya 22 sudah ter-decode dan 2 masih loading (satu gambar lanskap kecil di baris kedua dan satu di baris ketiga).
- Pernyataan, verbatim: "Studio Curriculum 17® sees serendipity as an integral part of its creative process. Rather than resisting the randomness and chaos of AI, the studio leans into it, following its rabbit holes and exploring the unexpected. Studio Curriculum 17® is actively seeking out accidents, those magical, imperfect moments that elevate and sublimate its productions."
- Gambar di grid (seperti terlihat): kolase wajah dengan mata dan bunga oranye; orang ber-mantel panjang dan heels; kepala berkepang di air; sosok putih di bawah pohon; orang di air gelap; kepala berkerudung; ruangan gelap dengan bukaan terang; pakaian putih; close-up bibir; kaki bersepatu trainers di tengah lompat; bunga merah dan pink di ungu; orang berbaju pink di rumput hijau (dua gambar bertumpuk); objek hitam di dinding; dua bayangan di jalan bersalju; tangan meraih permukaan oranye; bunga blur; anak di bawah bulan kuning; hutan gelap; ruangan kosong; wajah wanita dengan rias mata merah; bunga putih berduri; lanskap hijau; dapur berantakan.
- Tidak ada cookie banner di halaman Research.

## 8. Animasi

- Animasi utama situs adalah kaskade kartu diagonal yang digerakkan scroll: saat halaman di-scroll, kartu meluncur diagonal ke kiri-bawah dan keluar tampilan di bawah sementara kartu baru masuk dari kanan atas; data footer hanya muncul di akhir stack. Gerakan mengikuti posisi scroll, bukan timer. Scroll ke atas menggerakkan stack kembali ke arah berlawanan.
- Preloader persentase menghitung 0% → 100% saat load (angka hitam di putih). Bacaan teramati load pertama: "0%" saat pertama terlihat, "1%" setelah sekitar 10 detik, "2%" setelah sekitar 23 detik, "4%" setelah sekitar 38 detik, "11%" setelah sekitar 68 detik, "43%" kemudian, "80%" lalu "100%". Homepage masih putih kosong pada "100%" dan stack gambar baru muncul setelah menunggu lebih lanjut. Load kedua (reload): preloader lagi mulai dari "0%", tapi stack terlihat dalam sekitar 30 detik — jauh lebih cepat dari load pertama. Preloader adalah indikator loading, bukan animasi — statusnya BELUM TERAMATI.
- Setelah "100%", layar putih kosong berganti ke stack gambar; tidak ada fade atau slide yang jelas bisa dibedakan di screenshot.
- Hover pil nav ("RESEARCH" abu-abu → hitam) adalah perubahan keadaan instan tanpa gerakan — bukan animasi.
- Di halaman Research, gambar termuat progresif (keadaan loading, bukan animasi); tidak ada gerakan, fade, atau efek scroll yang teramati.
- Tidak ada animasi lain, loop, video autoplay, marquee, atau skeleton loading yang teramati. Gambar-gambar itu sendiri tidak bergerak saat load atau hover seperti teramati.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Diagonal card cascade slides as the page scrolls — cards slide diagonally down-left and exit below while new cards enter from top-right; scrolling up moves the stack back the opposite way; movement follows scroll position, not a timer | Scroll, whole homepage | Terverifikasi | tidak tercatat |
| 2 | Preloader percentage counts 0% → 100% (large black numbers on white; first load readings 0/1/2/4/11/43/80/100% over minutes of wall-clock, second load within about 30 seconds) | Page load, full screen | BELUM TERAMATI (loading indicator, not an animation) | tidak tercatat |
| 3 | Reveal after "100%" — blank white screen switches to the image stack; no fade or slide distinguishable in screenshots | Load complete, homepage | BELUM TERAMATI (no distinguishable motion) | tidak tercatat |
| 4 | Hover on nav pills ("RESEARCH" grey → black) | Hover, top-left nav pills | BELUM TERAMATI (instant state change, no motion) | tidak tercatat |

Terdokumentasi: 1 animasi. Belum teramati: 3 animasi.

## 9. Alur

Homepage: kaskade kartu diagonal — scroll menggerakkan stack (kartu keluar kiri-bawah, kartu baru masuk kanan-atas); scroll ke atas membalikkan arah. Klik "RESEARCH" — halaman Research (grid gambar tersebar + pernyataan serendipity). Klik "Studio Curriculum 17 ® PROJECTS" — kembali ke homepage. Toggle "OVERVIEW" / "INDEX" di kanan bawah (tidak diklik saat observasi).

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Preloader adalah loading state — build menampilkan stack kaskade langsung, tanpa preloader lambat; angka persentase yang teramati saat load pertama (menit wall-clock, sebagian saat tab lain dimuat paralel) adalah kondisi lingkungan, bukan durasi animasi.
- Kartu-kartu gambar di build adalah placeholder netral (tanpa gambar asli); isi foto tiap kartu dideskripsikan di §5 dan §7, bukan direplika sebagai gambar. Hanya dua caption yang terlihat di layar ("LE K" / "144 X Studio Curriculum 17®" dan "AFTERWEAR (FORM)" / "2026") yang tampil sebagai teks di kartu build.
- Footer hanya ada di page data — tidak direplika di build (§12).
- Tidak ada durasi CSS yang jelas milik animasi yang diamati browser (lihat section INSPEKSI TERMINAL pada prompt.md): preloader dan kaskade digerakkan JS (Svelte), tanpa durasi CSS — durasi §8A semuanya "tidak tercatat".
- Gambar di halaman Research yang masih loading saat tangkapan (2 gambar) tidak dilengkapi — grid build memakai placeholder netral tanpa caption.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Footer (page data di akhir stack; tidak terlihat di screenshot): "hello@studiocurriculum17.example" / "INSTAGRAM" / "18 RUE DES SAULES, 00000 LUTERNE" / "COOKIE POLICY" / "PRIVACY POLICY" / "LEGAL NOTICE".
- Tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun.
- Hitungan kasar "5s" ×4 dan "15s" ×1 dari inspeksi terminal ternyata false positive — keduanya bagian dari `.15s` di `--default-transition-duration:.15s`, bukan durasi animasi.
