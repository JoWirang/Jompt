# Spesifikasi — Bramble Labs North (batch 238, #1189)

Situs: https://bramblelabsnorth.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## §1 Ringkasan
- Homepage: https://bramblelabsnorth.example redirect ke https://bramblelabsnorth.example (tanpa garis miring akhir) — judul "Bramble Labs North".
- TIDAK ADA panel pemblokir di halaman mana pun: tidak ada cookie banner, modal, pop-up, sign-in wall, atau bot check.
- Header tetap menempel (fixed) selama scrolling beranda — logo "Bramble Labs North" di kiri atas, navigasi "Installation", "Specs", "About us", "Subscribe for updates", dan tombol bundar hijau limau di kanan atas — warnanya berbalik (putih di latar hitam, lalu hitam di latar limau/putih) mengikuti bagian halaman. #hf-nav position:sticky di CSS.
- Scrolling beranda umumnya berhasil, tetapi melambat/terasa macet di bagian hitam panjang yang disematkan (pinned) sebelum "DRAG TO SNAP": beberapa langkah berturut-turut hampir tidak mengubah tampilan, area tetap hitam kosong. Tekan Home sekali TIDAK berhasil: halaman tetap di footer/area "Subscribe for updates". Reload berhasil: halaman kembali ke atas, URL dan judul sama.
- Hero hampir seluruhnya hitam kosong; hanya potongan kecil baja di sudut kanan atas yang terlihat, dan header tidak terlihat jelas pada tangkapan awal maupun segera setelah reload.
- TUJUH H1 di homepage, SEMUA SEEN: "We reimagined steel framing from the ground up." (panel limau), "Time is money. It’s a lot of other things, too." (panel putih), "There's a lot to love about Bramble Labs North." (latar hitam), "Not just the fastest steel framing system, but safe and sturdy too." (panel limau), "But don’t take our word for it." (di atas testimoni), "The most premium framing is the least expensive to install. How did we do that?", "Subscribe for updates" (dekat footer).
- H2 "Meet Bramble Labs North, the steel framing system that snaps together." listing-only; H2 "Faster, safer easier steel framing is as simple as..." SEEN; H2 "Snap"/"Click"/"Built" SEEN (kata besar bergantian saat scrolling); H2 "No tools or training needed. And that's just the beginning." SEEN; H2 "Bramble Labs North is up to 15x faster than traditional framing" SEEN; H2 "No measuring, marking, cutting, screwing or squaring up." listing-only.
- Kartu manfaat H2 "Faster Production", "Improved Safety" (disorot limau), "TrueFlat™ Quality", "Accelerated Schedule", "Instant Adoption", "Cleaner & Quieter Worksites" (sebagian di tepi bawah) SEEN, "Zero Waste" listing-only. H2 "COMPLIANT TO ITS CORE" SEEN; H3 "Structural Rating" SEEN ("Code Report Pending"), H3 "Fire Rating" SEEN ("Fire Lab Classified (R00000)"), H3 "Acoustic Rating" SEEN. H2 "TESTIMONIALS" SEEN; empat H2 testimoni SEEN sebagai kartu (teks TIDAK dikutip); H2 "CURIOUS?" listing-only.
- TIDAK ADA produk/harga (hanya sistem rangka baja Bramble Labs North itu sendiri, tanpa harga). 4 NAMA testimoni saja: Dale Ferrow, Owen Pritcher, Silas Monroy, Ned Halvorsen (jabatan mis. "CEO", "PRESIDENT", potret hitam-putih lingkaran di sebagian kartu).
- Footer "Snap, Click, Built.", "100 Example Way", "Springfield, ST 00000", "hello@keyframes.example", "Home", "Installation", "Specs", "About us", "Patents", "©2026 Bramble Labs North. All rights reserved."
- 0 video, 0 iframe; 0 gambar HTML terdekod (gambar baja dari latar/canvas, bukan `<img>`).
- /pricing /blog /contact /careers 404 H1 "The page you are looking for wasn't found." — listing-only di /pricing, /blog, /careers, SEEN di /contact. /about → /about/ H1 "A story of construction, technology, and bike pedals." SEEN sebagian.

## §2 Struktur halaman
- `index.html` — homepage (header menempel + hero hitam + 7 H1 + H2 "Snap"/"Click"/"Built" + kartu manfaat + "COMPLIANT TO ITS CORE" + testimoni nama saja + "DRAG TO SNAP" + "Subscribe for updates" + footer).
- `pricing.html` — 404 (H1 listing-only + "ERROR 404" + "Go to homepage").
- `about.html` — H1 "A story of construction, technology, and bike pedals." (SEEN sebagian).
- `blog.html` — 404 (H1 listing-only + "ERROR 404" + "Go to homepage").
- `contact.html` — 404 (H1 SEEN + "ERROR 404" + "Go to homepage").
- `careers.html` — 404 (H1 listing-only + "ERROR 404" + "Go to homepage").
- `style.css` — gaya (hitam #151517, limau #cbfb45, putih #f3f3f3; token terukur dari terminal).
- `script.js` — catatan + kata Snap/Click/Built berganti saat scroll.

## §3 Homepage
- Bagian atas: hero hampir seluruhnya hitam kosong; hanya potongan kecil baja di sudut kanan atas yang terlihat, dan header tidak terlihat jelas pada tangkapan awal maupun segera setelah reload. Setelah sedikit scrolling, header putih di latar hitam menjadi terlihat. Tidak ada H1 yang terlihat di bagian atas.
- H2 "Meet Bramble Labs North, the steel framing system that snaps together." — listing-only (tidak terlihat di hero hitam).
- H1 "We reimagined steel framing from the ground up." — SEEN, di panel hijau limau. H1 "Time is money. It’s a lot of other things, too." — SEEN, di panel putih.
- H2 "Faster, safer easier steel framing is as simple as..." — SEEN. H2 "Snap" / "Click" / "Built" — SEEN (kata besar bergantian saat scrolling). H2 "No tools or training needed. And that's just the beginning." — SEEN.
- H1 "There's a lot to love about Bramble Labs North." — SEEN, di latar hitam.
- Kartu manfaat H2 SEEN: "Faster Production", "Improved Safety" (disorot hijau limau), "TrueFlat™ Quality", "Accelerated Schedule", "Instant Adoption", "Cleaner & Quieter Worksites" (sebagian di tepi bawah); "Zero Waste" listing-only. Isi kartu manfaat tampak sebagai kotak abu-abu gelap kosong tanpa teks/gambar yang terlihat.
- H1 "Not just the fastest steel framing system, but safe and sturdy too." — SEEN, di panel hijau limau.
- H2 "Bramble Labs North is up to 15x faster than traditional framing" — SEEN. H2 "No measuring, marking, cutting, screwing or squaring up." — listing-only.
- H2 "COMPLIANT TO ITS CORE" — SEEN. H3 "Structural Rating" — SEEN ("Code Report Pending"). H3 "Fire Rating" — SEEN ("Fire Lab Classified (R00000)"). H3 "Acoustic Rating" — SEEN.
- H1 "But don’t take our word for it." — SEEN, di atas testimoni. H2 "TESTIMONIALS" — SEEN. Empat kartu testimoni SEEN (teks tidak dikutip); nama: Dale Ferrow, Owen Pritcher, Silas Monroy, Ned Halvorsen.
- H1 "The most premium framing is the least expensive to install. How did we do that?" — SEEN. H2 "CURIOUS?" — listing-only.
- Bagian hitam panjang pinned sebelum "DRAG TO SNAP" (tetap hitam kosong); slider "DRAG TO SNAP" dengan lingkaran hijau limau di panel putih.
- H1 "Subscribe for updates" — SEEN, di dekat footer.
- Ringkasan: sistem rangka baja yang menyatu tanpa alat; perangkat lunak mengubah model BIM menjadi pesanan manufaktur, rangka dikemas per zona lokasi kerja, lalu potongan dipasang di tempat; klaim lebih cepat, lebih aman, dan berkualitas, tanpa pengukuran/pemotongan/penyekrupan manual.

## §4 Sub-halaman
- /pricing: halaman 404. H1 "The page you are looking for wasn't found." — listing-only pada tangkapan yang diambil (hanya "ERROR 404" kecil berwarna limau dan foto baja yang terlihat jelas); salinan atas diringkas: tidak ada konten harga, hanya pesan halaman tidak ditemukan dan tautan "Go to homepage". Judul "404 | Bramble Labs North". Dicoba ulang sekali, tetap 404.
- /about: H1 "A story of construction, technology, and bike pedals." — SEEN sebagian (baris pertama "A story of construction," terlihat di kiri bawah pada latar hitam; sisanya listing-only pada tampilan atas). Salinan atas diringkas: tidak ada paragraf pendahuluan yang terlihat di viewport atas selain awal H1. Halaman ada (bukan 404), judul "About | Bramble Labs North", URL akhir memakai garis miring akhir.
- /blog: halaman 404. H1 "The page you are looking for wasn't found." — listing-only pada tangkapan yang diambil (hanya "ERROR 404" dan foto baja yang terlihat jelas). Salinan atas diringkas: tidak ada konten blog, hanya pesan tidak ditemukan dan tautan "Go to homepage". Judul "404 | Bramble Labs North". Dicoba ulang sekali, tetap 404.
- /contact: halaman 404. H1 "The page you are looking for wasn't found." — SEEN (teks abu-abu dengan "wasn't found." berwarna hijau limau, di kiri tengah di atas foto baja). Salinan atas diringkas: tidak ada formulir atau detail kontak di atas, hanya pesan tidak ditemukan dan tautan "Go to homepage". Judul "404 | Bramble Labs North". Dicoba ulang sekali, tetap 404.
- /careers: halaman 404. H1 "The page you are looking for wasn't found." — listing-only pada tangkapan percobaan ulang (hanya "ERROR 404" kecil dan foto baja yang terlihat; teks H1 tidak muncul pada tangkapan itu, kemungkinan animasi/waktu tangkapan). Salinan atas diringkas: tidak ada lowongan atau konten karier, hanya pesan tidak ditemukan dan tautan "Go to homepage". Judul "404 | Bramble Labs North". Dicoba ulang sekali, tetap 404.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 0 `<img>` di HTML mentah; pemeriksaan gambar HTML menunjukkan 0 gambar HTML yang ter-decode — gambar baja yang terlihat tampaknya berasal dari latar/canvas, bukan elemen `<img>`.
- Animasi teramati browser: kata besar "Snap" / "Click" / "Built" berganti saat scrolling; header membalik warna; kartu "Improved Safety" berubah menjadi hijau limau; slider "DRAG TO SNAP" dengan lingkaran hijau limau terlihat di panel putih; bagian-bagian muncul saat scrolling. Tidak ada gerakan video yang terlihat — hero dan bagian hitam panjang tetap diam/hitam.
- Kegagalan: hero atas hampir seluruhnya hitam kosong; area hitam besar di antara bagian atas dan "Snap", serta bagian hitam panjang sebelum "DRAG TO SNAP" tidak menampilkan gambar/isi apa pun selama beberapa langkah scroll; isi kartu manfaat tampak sebagai kotak abu-abu gelap kosong; kartu testimoni pada satu tangkapan hanya menampilkan teks tanpa potret yang terlihat.
- Varian setelah reload: kembali ke atas dengan hero hitam yang sama, bahkan lebih kosong — hanya potongan baja kecil di kanan atas, header tidak terlihat pada tangkapan segera setelah reload.

## §6 Warna dan tipografi (terukur dari terminal)
- Warna token: #151517 (44×, hitam), #CBFB45 (44×, limau), #F3F3F3 (42×, putih), #232325, #898990, #70833C.
- Font: a neutral grotesque stack, sans-serif.

## §7 Animasi — ringkasan
- Keyframes di CSS: 42 nama, antara lain navFadeInUp (800ms ease), scroll-fade-in-up (500ms ease-out), ring-appear (1000ms cubic-bezier(0.65,0,0.35,1) / 1800ms ease-in-out), indicator-stretch/translate/hide (800ms cubic-bezier(0.16,1,0.3,1)/ease-in-out), indicator-rotate (800ms ease-out).
- Transisi terukur: 50ms–1200ms; easing tersering ease-in-out (59×), cubic-bezier(0.65,0,0.35,1) (17×), ease (11×), ease-out (8×).
- prefers-reduced-motion: TIDAK ADA di CSS (0 aturan).
- #hf-nav position:sticky, top:0, z-index 9, height 150px — header menempel, terverifikasi di CSS.
- .snap-sequence-renderer position:fixed (dalam satu state) — urutan snap scroll-driven, terverifikasi di CSS.
- scroll-snap: 3 kemunculan; scroll-timeline/animation-timeline: 0.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header (#hf-nav, menempel saat scroll) | position:sticky (terverifikasi di CSS: #hf-nav position:sticky, top:0) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Kata besar "Snap"/"Click"/"Built" berganti saat scrolling | terikat posisi scroll (snap-sequence, renderer position:fixed di CSS) | tidak berlaku (terikat posisi scroll) | Terverifikasi |
| 3 | Bagian hitam panjang pinned sebelum "DRAG TO SNAP" (macet, tanpa gerakan terukur) | tidak tercatat (tidak ada gerakan terukur) | tidak tercatat | Belum terverifikasi |
| 4 | Item navigasi muncul (navFadeInUp) | 800ms (terverifikasi di CSS) | ease | Terverifikasi |
| 5 | Elemen scroll-reveal (scroll-fade-in-up) | 500ms (terverifikasi di CSS) | ease-out | Terverifikasi |
| 6 | Indikator/ring (ring-appear) | 1000ms (terverifikasi di CSS) | cubic-bezier(0.65, 0, 0.35, 1) | Terverifikasi |
| 7 | Tombol Home tidak berfungsi (halaman tetap di footer) | tidak tercatat (perilaku scroll tanpa durasi terukur) | tidak tercatat | Belum terverifikasi |
| 8 | Hero hitam/kosong (tanpa gerakan) | tidak tercatat (area kosong tanpa konten timing) | tidak tercatat | Belum terverifikasi |
| 9 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 10 | prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | Terverifikasi |

§8A counts: V=7, B=3, X=0. Filled: 14/20.

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 0 `<img>` di HTML mentah; 0 gambar HTML terdekod.
- Hero dan bagian hitam panjang tampil hitam kosong di semua tangkapan; isi kartu manfaat tampak sebagai kotak abu-abu gelap kosong.

## §10 Testimoni
- Bagian testimoni ada: H2 "TESTIMONIALS" SEEN; empat H2 testimoni SEEN sebagai kartu — teks TIDAK dikutip (quote text not verified).
- Nama testimoni saja: Dale Ferrow, Owen Pritcher, Silas Monroy, Ned Halvorsen. Jabatan per nama tidak dilaporkan (laporan hanya menyebut contoh "CEO", "PRESIDENT" tanpa pemetaan per nama). Potret hitam-putih lingkaran terlihat pada sebagian kartu.

## §11 Harga
- Homepage: TIDAK ADA produk yang dijual dengan harga — tidak ada nama produk ber-harga dan tidak ada harga apa pun yang terlihat/di daftar.
- /pricing, /blog, /contact, /careers: halaman 404 — tidak ada konten harga, blog, kontak, atau karier.

## §12 Catatan dan perbedaan
- **Terminal OK:** homepage 155.273 byte; CSS 1 file, 104.064 karakter (home.css, 1 href CSS). H1 mentah ×16; video mentah 0; iframe mentah 0; img mentah 0.
- **Raw vs browser — H1:** HTML mentah homepage memuat 16 tag `<h1>`: 7 H1 SEEN + 7 judul kartu manfaat (di listing browser tercatat sebagai H2: "Faster Production", "Improved Safety", "TrueFlat™ Quality", "Accelerated Schedule", "Instant Adoption", "Cleaner & Quieter Worksites", "Zero Waste") + "Subscribe for updates" ×2 + "Thanks for subscribing. Stay tuned for updates." (state sukses formulir). Build mengikuti listing browser (7 H1 + kartu manfaat sebagai H2).
- **Raw vs browser — H1 404:** teks H1 404 tidak konsisten terlihat di tangkapan (SEEN di /contact, listing-only di /pricing, /blog, dan percobaan ulang /careers) — status SEEN vs listing-only dilaporkan per halaman.
- **Judul H2 kartu testimoni:** teks keempat H2 testimoni tidak dilaporkan di laporan observasi (hanya SEEN sebagai kartu) — tidak dibangun sebagai heading; kartu dibangun dengan nama saja + panel catatan "quote text not verified".
- **Judul tab:** homepage "Bramble Labs North"; /pricing /blog /contact /careers "404 | Bramble Labs North"; /about "About | Bramble Labs North".
- **Redirect:** semua halaman redirect ke www; /about memakai garis miring akhir; lainnya tanpa garis miring akhir.
- **§8A counts:** V=7, B=3, X=0. Filled: 14/20.
