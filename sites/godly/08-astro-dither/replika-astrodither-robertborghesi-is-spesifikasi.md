# SPESIFIKASI REPLIKA — Harbor Craft Plus
# URL: https://harborcraftplus.example
# JENIS SITUS: Lain-lain — satu eksperimen interaktif WebGPU/Three.js (demo R&D oleh Rowan Bellamy)
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: godly-research-2026-11-22.md §8 (Harbor Craft Plus) + godly-fase-0-batch1-2026-11-22.md §08.
# PERINGATAN SUMBER: canvas live TIDAK merender apa pun di sesi observasi (tampil putih/kosong
# setelah klik tengah layar hitam) — tangan neon, efek glitch, dan gerakan reaktif didokumentasikan
# dari preview Godly dan judul/heading halaman itu sendiri, bukan dari render live di sini.
# Yang tidak ada di catatan ditulis di section 12 (YANG BELUM PASTI), JANGAN dikarang.

---

## 1. IDENTITAS
- Nama situs: Harbor Craft Plus (Harbor Craft Plus)
- URL: https://harborcraftplus.example
- JENIS SITUS: Lain-lain — satu eksperimen interaktif WebGPU/Three.js (demo R&D oleh Rowan Bellamy). BUKAN landing page biasa, bukan toko, bukan blog, bukan portofolio, bukan SaaS.
- Judul halaman (live): "Harbor Craft Plus — Rowan Bellamy LAB — [SIGNAL. LOST. BEAUTY. FOUND. DIGITAL. CHAOS.]"
- Heading (di code): "Harbor Craft Plus — Rowan Bellamy LAB" dan "Harbor Craft Plus, a Threejs /WebGPU experiment by Rowan Bellamy on dithering and fluid simulation with …" (kalimat kedua terpotong dengan "…" di catatan observasi — begitu adanya, jangan dilengkapi).
- Tanggal observasi: 22 Nov 2026
- Cantuman galeri (Harbor Craft Plus, bukan isi situs itu sendiri): https://harborcraftplus.example (307.7K impressions, 2.8K outbound; Style: Experimental, 3D, Interactive, Animation, Textured; Colour: Dark, Vibrant, Neon; Tailwind CSS, GSAP, Howler.js, Three.js, PWA, a tag manager/Analytics)

## 2. PETA SITUS
- Arsitektur: SATU halaman/pengalaman. Tidak ada halaman atau menu situs lain yang ditemukan.
- Halaman utama (ditiru dulu — satu-satunya halaman): Homepage/pengalaman — https://harborcraftplus.example — berupa gerbang masuk ("[:: CLICK TO ENTER + ENABLE AUDIO ::]"); setelah masuk, halaman yang sama menampilkan panel overlay "LEARN MORE" (dengan tautan ke @harborcraftplus di Chirper, harborcraftplus.example dan artikel Metro Review), timer live, dan kontrol "HOLD FOR SPEED 1:00x".
- Tidak ada hierarki halaman: tidak ada halaman induk/anak, tidak ada halaman legal yang ditemukan.
- Tautan eksternal yang tercatat (dari panel "LEARN MORE"): @harborcraftplus di Chirper, harborcraftplus.example dan artikel Metro Review. URL persis tiap tautan TIDAK tercatat dalam observasi (lihat §12).
- Sifat konten: DINAMIS/REAL-TIME — dithering WebGPU/TSL yang reaktif terhadap audio dan simulasi fluida (Three.js); digambarkan di halaman sebagai eksperimen tentang dithering dan simulasi fluida. Audio diaktifkan saat masuk. Catatan: canvas 3D tampil putih/kosong di browser observasi, jadi efek visual tidak bisa diverifikasi di sana. Tanpa peta, embed video, atau penampil model 3D selain eksperimen itu sendiri. Bahasa: Inggris saja; tanpa toggle gelap/terang atau pemilih bahasa. Tanpa login/paywall.

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: hitam pekat ~#000000 (perkiraan — "pure black" menurut catatan observasi)
- Tangan neon (kotak-kotak pixelated/dithered): pink neon ~#FF2E9A (perkiraan), ungu ~#8B5CF6 (perkiraan), putih ~#FFFFFF
- Teks: putih ~#FFFFFF (teks monospace, lihat §4)
- Tidak ada warna aksen lain yang tercatat. Semua hex di atas adalah PERKIRAAN VISUAL dari preview Godly dan deskripsi tertulis, bukan nilai dari stylesheet.

## 4. TIPOGRAFI
- Satu keluarga font yang teramati: monospace — teks gerbang masuk adalah "monospace text" (tercatat di preview Godly: "[:: CLICK TO ENTER - ENABLE AUDIO ::]" tampil sebagai teks monospace).
- Berat font: TIDAK tercatat dalam observasi — jangan ditebak; tulis regular.
- Ukuran relatif: teks gerbang kecil; ukuran persis tidak tercatat.
- Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai monospace sistem yang mirip.
- Radius sudut: tidak tercatat (tidak ada komponen berkotak yang teramati selain kotak-kotak pixel tangan).
- Bayangan: tidak ada yang tercatat.
- Garis pemisah: tidak ada yang tercatat.

## 5. LAYOUT UMUM
- Full-bleed, satu pengalaman layar penuh di atas latar hitam pekat; tidak ada container sempit yang tercatat.
- Tidak ada header/navigasi/footer yang terlihat: setelah mengklik tengah layar hitam, live canvas tetap tidak merender apa pun di sesi ini — no hand, no enter prompt, no visible nav/footer.
- Elemen yang posisinya tercatat: teks gerbang "[:: CLICK TO ENTER - ENABLE AUDIO ::]" di KANAN-ATAS (menurut preview Godly); tangan neon pixelated/dithered kecil di TENGAH (menurut preview Godly).
- Posisi panel overlay "LEARN MORE", timer live, dan kontrol "HOLD FOR SPEED 1:00x" TIDAK tercatat — lihat §12.

## 6. URUTAN SECTION PER HALAMAN
Halaman pengalaman tunggal (atas ke bawah — urutan ini adalah urutan keadaan, bukan section halaman panjang):
1. Gerbang masuk — layar hitam dengan teks "[:: CLICK TO ENTER - ENABLE AUDIO ::]" (kanan-atas, monospace); klik untuk masuk + mengaktifkan audio.
2. Pengalaman — canvas eksperimen (tangan dithered neon di tengah, menurut preview Godly) dengan panel overlay "LEARN MORE", timer live, dan kontrol "HOLD FOR SPEED 1:00x" di halaman yang sama.
- Tidak ada section lain: tidak ada hero, fitur, pricing, footer, atau section halaman panjang lainnya yang tercatat.

## 7. PER SECTION
### 7.1 Gerbang masuk
- Latar: hitam pekat, satu layar penuh.
- Teks (verbatim, monospace, kanan-atas menurut preview Godly): "[:: CLICK TO ENTER - ENABLE AUDIO ::]"
- Varian teks kedua yang tercatat di Fase 0 untuk gerbang yang sama: "[:: CLICK TO ENTER + ENABLE AUDIO ::]" — perhatikan tanda "+" di varian ini vs "-" di varian preview. KEDUA varian tercatat di sumber; konflik ini dicatat di §12, jangan pilih satu lalu hapus yang lain dari catatan.
- Interaksi: klik (diuji: klik tengah layar hitam) untuk masuk + mengaktifkan audio. Setelah klik, live canvas tetap tidak merender apa pun di sesi observasi ini — no hand, no enter prompt, no visible nav/footer.
- TIDAK ADA di gerbang: logo, menu, tombol lain, teks lain, gambar, form.

### 7.2 Pengalaman — canvas eksperimen (tangan dithered neon)
- Isi visual (menurut preview Godly, BUKAN render live): tangan neon pixelated/dithered kecil (kotak pink, ungu, dan putih) di tengah layar, di atas latar hitam pekat.
- Sifat yang didokumentasikan: dithering WebGPU/TSL yang reaktif terhadap audio dan simulasi fluida (Three.js); eksperimen tentang dithering dan simulasi fluida.
- Efek glitch dan gerakan reaktif: didokumentasikan dari preview Godly dan judul/heading halaman itu sendiri, bukan dari render live di sini (canvas live tidak merender).
- Judul halaman yang tampil (verbatim): "Harbor Craft Plus — Rowan Bellamy LAB — [SIGNAL. LOST. BEAUTY. FOUND. DIGITAL. CHAOS.]"
- Heading di code (verbatim): "Harbor Craft Plus — Rowan Bellamy LAB" dan "Harbor Craft Plus, a Threejs /WebGPU experiment by Rowan Bellamy on dithering and fluid simulation with …"

### 7.3 Panel overlay "LEARN MORE"
- Panel overlay berlabel "LEARN MORE" tampil di halaman yang sama setelah masuk.
- Isi tautan yang tercatat di panel: tautan ke @harborcraftplus di Chirper, harborcraftplus.example dan artikel Metro Review.
- Teks lain di dalam panel, urutan tautan, dan posisi panel TIDAK tercatat dalam observasi — lihat §12.

### 7.4 Timer live
- Timer live tampil di halaman yang sama setelah masuk.
- Format angka timer (mis. HH:MM:SS atau MM:SS), posisi, dan titik awal hitungan TIDAK tercatat — lihat §12.

### 7.5 Kontrol "HOLD FOR SPEED 1:00x"
- Kontrol berlabel (verbatim): "HOLD FOR SPEED 1:00x" — ditahan (hold) untuk kecepatan (speed).
- Posisi kontrol, kecepatan yang dihasilkan saat ditahan, dan apakah label berubah saat ditahan TIDAK tercatat — lihat §12.

## 8. KOMPONEN & INTERAKSI
- Gerbang klik-untuk-masuk: klik (tengah layar) → masuk + audio diaktifkan. Model interaksi ini teramati; teks gerbangnya sendiri tidak tampil di render live sesi ini (hanya di preview Godly).
- Dithering WebGPU/TSL reaktif terhadap audio + simulasi fluida (Three.js): efek real-time; TIDAK bisa diverifikasi tampilannya di sesi observasi karena canvas tampil putih/kosong.
- Efek glitch dan gerakan reaktif: didokumentasikan dari preview Godly dan judul/heading halaman, bukan dari render live.
- Audio: diaktifkan saat masuk (Howler.js tercatat di cantuman galeri Harbor Craft Plus; perilaku audio persisnya — jenis suara, volume, kontrol mute — TIDAK tercatat).
- "LEARN MORE": panel overlay; cara buka/tutup persisnya TIDAK tercatat.
- Timer: live (berjalan); format dan titik awal TIDAK tercatat.
- "HOLD FOR SPEED 1:00x": kontrol tahan (hold); efek persis saat ditahan TIDAK tercatat.
- State komponen: loading state TIDAK teramati (tidak ada loader yang tercatat); empty/no-data state, error state, hover state, active/selected state, disabled state — TIDAK ADA yang tercatat di situs ini. Filter/sort/search, pagination, "load more", infinite scroll — TIDAK ADA di situs ini.
- Teks scramble/glitch: TIDAK ada teks scramble yang terverifikasi sebagai keadaan akhir yang bisa dibaca — judul halaman memakai tanda baca "[SIGNAL. LOST. BEAUTY. FOUND. DIGITAL. CHAOS.]" apa adanya (verbatim, jangan diubah).

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 3 gerakan. Belum teramati: 7 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Render awal gerbang (layar hitam → bentuk dithered muncul) | load | Capture pertama hitam seluruhnya; setelah ~25 detik muncul bentuk pixel dithered pink/ungu kecil di tengah dengan teks gerbang; tidak ada pesan error dan tidak ada pesan "WebGPU unsupported" — sesuatu berbasis canvas/WebGPU ter-render | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 13) |
| 2 | Bentuk dithered bermorph lambat | auto | Bentuk berubah antara capture +25 detik dan +35 detik: blob pink/ungu padat, lalu kolom vertikal bertitik kotak ungu/putih/pink di bawah teks; tidak ada marquee, counter, atau gerakan lain yang teramati | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 13) |
| 3 | Teks gerbang "[:: CLICK TO ENTER + ENABLE AUDIO ::]" tampil live | load | Teks gerbang tampil live dengan tanda "+" (varian "+" terkonfirmasi; varian "-" tidak terlihat di sesi ini) | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 13) |
| 4 | Dithering WebGPU/TSL reaktif audio + simulasi fluida | auto | Dithering ter-render dan bermorph lambat sebelum masuk, tetapi reaktivitas terhadap audio dan simulasi fluida tidak bisa diamati — audio tidak diaktifkan dan gate tidak diklik | tidak tercatat | BELUM TERAMATI — perlu observasi ulang di Chrome Jo: klik gate (aktifkan audio), amati apakah dithering berubah mengikuti audio/fluida |
| 5 | Tangan neon dithered (tengah layar) | load | Bentuk yang tampil live bukan tangan — blob pink/ungu lalu kolom vertikal bertitik; tidak ada bentuk tangan neon yang teramati di gerbang | tidak tercatat | TIDAK terverifikasi di observasi (klaim dari preview Godly; bentuk live bukan tangan) — perlu observasi ulang: apakah tangan neon tampil setelah masuk di balik gate |
| 6 | Efek glitch | auto | Tidak ada efek glitch yang teramati di gerbang; yang teramati hanya morphing lambat bentuk dithered | tidak tercatat | TIDAK terverifikasi di observasi (klaim dari preview Godly + judul halaman; tidak ada glitch yang teramati) — perlu observasi ulang: glitch apa yang bergerak di balik gate |
| 7 | Timer live | waktu | Timer live diklaim tampil setelah masuk (Fase 0); tidak bisa diamati di sesi ini karena gate tidak diklik — format, posisi, dan titik awal tetap tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang di Chrome Jo: klik gate, amati timer live setelah masuk (format, posisi, titik awal) |
| 8 | Gerbang klik-untuk-masuk + audio aktif | klik | Klik gate sengaja tidak dilakukan (akan mengaktifkan audio); perubahan visual/audio setelah masuk tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang di Chrome Jo: klik gate, amati tampilan setelah masuk dan apakah audio benar-benar aktif |
| 9 | "HOLD FOR SPEED 1:00x" | klik (tahan) | Kontrol tahan (hold); efek persis saat ditahan tidak tercatat dan tidak bisa diamati di balik gate | tidak tercatat | BELUM TERAMATI — perlu observasi ulang di Chrome Jo: tahan kontrol di balik gate, amati efek terhadap kecepatan simulasi |
| 10 | Panel overlay "LEARN MORE" | klik | Panel overlay dengan tautan; cara buka/tutup persisnya tidak tercatat dan tidak bisa diamati di balik gate | tidak tercatat | BELUM TERAMATI — perlu observasi ulang di Chrome Jo: buka panel di balik gate, amati cara membuka/menutup dan isinya |
## 9. ALUR (jika ada)
- Satu-satunya alur: klik gerbang masuk → audio diaktifkan → pengalaman tampil (panel overlay "LEARN MORE", timer live, kontrol "HOLD FOR SPEED 1:00x" di halaman yang sama).
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini. Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Ukuran layar sesi observasi TIDAK tercatat dalam catatan (tidak ada viewport desktop/tablet/mobile yang disebut). Perilaku desktop, tablet, dan mobile BELUM TERVERIFIKASI — jangan ditebak dari satu ukuran layar. (Tidak ada menu hamburger yang teramati; apakah muncul di mobile BELUM TERVERIFIKASI.)

## 11. YANG TIDAK ADA
- Tidak ada menu navigasi atau footer yang terlihat (no visible nav/footer di render live).
- Tidak ada halaman lain selain halaman pengalaman tunggal ini.
- Tidak ada form apa pun (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada tombol CTA selain gerbang masuk itu sendiri.
- Tidak ada popup, modal, atau banner persetujuan cookie yang teramati.
- Tidak ada newsletter, langganan, akun/login, keranjang, checkout, atau harga.
- Tidak ada pagination, "load more", atau infinite scroll; tidak ada filter/sort/search.
- Tidak ada video player, peta, atau penampil model 3D selain eksperimen itu sendiri; tidak ada embed sosial di halaman.
- Tidak ada pengalih bahasa; tidak ada toggle gelap/terang.
- Tidak ada komentar, widget chat, atau tombol "back to top" yang teramati.

## 12. YANG BELUM PASTI
- Canvas eksperimen TIDAK merender di sesi observasi (tampil putih/kosong setelah klik tengah layar hitam) — bentuk persis tangan neon, ukuran, posisi, efek glitch, dan gerakan reaktif TIDAK terverifikasi live; semuanya bersandar pada preview Godly + judul/heading halaman. JANGAN dikarang; replika memakai pengganti paling mirip dan mencatatnya sebagai perbedaan.
- Revisi 23 Nov 2026 (batch 13) MEMBANTAH klaim di atas untuk sesi ini: situs TER-RENDER (bentuk dithered muncul setelah ~25 detik, tanpa pesan error dan tanpa pesan "WebGPU unsupported"); varian teks gerbang "+" terkonfirmasi tampil live, varian "-" tidak terlihat; semua perilaku di balik gate click-to-enter (tangan neon, glitch, timer, kontrol speed, panel, audio) BELUM TERAMATI dan perlu observasi ulang di Chrome Jo.
- KONFLIK TEKS GERBANG (perlu dicek ulang di situs asli): preview Godly mencatat "[:: CLICK TO ENTER - ENABLE AUDIO ::]" (tanda "-"), sedangkan catatan Fase 0 mencatat gerbang masuk sebagai "[:: CLICK TO ENTER + ENABLE AUDIO ::]" (tanda "+"). Kedua varian dipertahankan di spesifikasi ini; mana yang tampil live belum dipastikan.
- Panel overlay "LEARN MORE": teks lengkap di dalam panel, urutan dan URL persis ketiga tautan (@harborcraftplus di Chirper, harborcraftplus.example artikel Metro Review), posisi panel, dan cara buka/tutup TIDAK tercatat — perlu observasi ulang.
- Timer live: format angka, posisi, dan titik awal hitungan TIDAK tercatat — perlu observasi ulang.
- Kontrol "HOLD FOR SPEED 1:00x": posisi, kecepatan yang dihasilkan saat ditahan, dan apakah label berubah saat ditahan TIDAK tercatat — perlu observasi ulang.
- Heading kedua terpotong di catatan: "Harbor Craft Plus, a Threejs /WebGPU experiment by Rowan Bellamy on dithering and fluid simulation with …" — kelanjutan kalimat setelah "with" TIDAK tercatat; jangan dilengkapi dengan karangan.
- Audio: jenis suara, volume, dan ada/tidaknya kontrol mute TIDAK tercatat.
- Palet: hex adalah perkiraan visual dari preview/deskripsi (hitam pekat, pink neon, ungu, putih) — bukan nilai dari stylesheet.
- Tipografi: nama font tidak dipublikasikan; berat font tidak tercatat.
- Layout tablet/mobile — belum terverifikasi.
- Teknologi (Tailwind CSS, GSAP, Howler.js, Three.js, PWA, a tag manager/Analytics) berasal dari cantuman galeri Harbor Craft Plus, bukan verifikasi dari situs itu sendiri.
- Halaman di balik login/paywall: tidak ada — tidak ada halaman seperti itu di situs ini.
- Konten dinamis: efek dithering/fluid dan timer adalah live/real-time di situs asli — di replika, bangun sebagai animasi + timer live (snapshot tanggal observasi: 22 Nov 2026) dan catat di laporan verifikasi bahwa efek WebGPU asli diganti animasi canvas sederhana, bukan live WebGPU.
- Visual berhak cipta: tangan neon/aset visual asli tidak bisa disalin mentah — replika memakai pengganti yang paling mirip (pixel grid pink/ungu/putih) dan mencatatnya sebagai perbedaan di laporan verifikasi.
