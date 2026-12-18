# SPESIFIKASI REPLIKA — EchoShift Works
# URL: https://echoshiftworks.example
# JENIS SITUS: Company profile / landing page (satu halaman demo interaktif full-viewport + halaman Legal)
# Tanggal observasi: 22 Nov 2026, 14:44–14:59 WIB (bagian dari riset OnePageGallery, 10 situs)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet. Research menegaskan
# tidak ada hex yang terlihat di situs — warna dideskripsikan seperti yang terlihat, tidak pernah dikarang.
# Sumber: onepagelove-research-2026-11-22.md (Fase 1, bagian 2 EchoShift Works — sumber utama isi/teks)
# dan onepagelove-fase-0-batch1-2026-11-22.md (Fase 0, bagian 02 EchoShift Works — jenis situs + peta situs).

---

## 1. IDENTITAS
- Nama situs: EchoShift Works
- URL: https://echoshiftworks.example
- JENIS SITUS: Company profile / landing page — landing page satu produk: aplikasi Mac menu-bar $1 yang menampilkan jalur matahari (busur sunrise/sunset) sebagai cahaya di dinding. Seluruh halaman ADALAH demo produk — simulasi desktop Mac full-viewport, bukan landing page dengan section yang di-scroll. Bukan toko, bukan blog, bukan portofolio, bukan SaaS.
- Judul halaman: tidak terekam verbatim di catatan observasi — lihat §12.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: SATU HALAMAN utama (demo interaktif full-viewport) + halaman sekunder kecil. Tidak ada login, paywall, atau langganan.
- Halaman utama (ditiru dulu): Homepage — https://echoshiftworks.example — seluruh isi ada dalam satu viewport demo; tidak ada navigasi antar-section.
- Halaman 2: Legal — https://echoshiftworks.example — dicapai dari tautan legal di pojok kanan-bawah homepage. Isi halaman Legal TIDAK terekam verbatim di catatan observasi — lihat §12.
- Halaman 3 (dicatat Fase 0, TIDAK dibangun di pass ini karena isi tidak terekam): /thanks/ — "Lost your download link?" — halaman pemulihan tautan download. Lihat §12.
- Tautan eksternal: "Download for Mac · $1" mengarah ke checkout PayFlow eksternal (pay.payflow.example/…) — checkout eksternal TIDAK dibangun. Tombol "Download on the Desktop App Store" ada di bawah halaman (lihat §7.5).
- Sifat konten: STATIS (teks dan angka tetap), kecuali jam/tanggal di menu bar yang real-time dan cahaya/shadow dinding yang berubah mengikuti slider waktu. Tidak ada video, audio, peta, 3D, atau embed; ilustrasi jalur matahari animasi adalah visual inti. Bahasa: Inggris saja, tidak ada pengalih bahasa. Tidak ada toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual)
- Dinding: putih ~#FFFFFF (perkiraan) — dinding putih dengan cahaya hangat fotografis di atasnya.
- Cahaya matahari di dinding: hangat keemasan ~#FFD98A–#FFC46B (perkiraan) — cahaya hangat fotografis, bukan flat color.
- Bayangan jendela (window-blind shadows): abu hangat gelap lembut ~#8A7A66 (perkiraan), semi-transparan.
- Panel kontrol: frosted glass — putih tembus pandang ~rgba(255,255,255,0.55) (perkiraan) di atas blur, dengan teks gelap.
- Teks utama: hitam pekat ~#111111 (perkiraan).
- Teks sekunder: abu ~#6E6E6E (perkiraan).
- Menu bar macOS palsu: putih tembus pandang ~rgba(255,255,255,0.6) (perkiraan) dengan teks/ikon hitam.
- Aksen toggle iOS: hijau saat aktif ~#34C759 (perkiraan — warna toggle iOS standar; tidak terverifikasi dari catatan, lihat §12).
- Semua hex di atas adalah PERKIRAAN VISUAL dari deskripsi research ("warm photographic light on white wall", "frosted-glass panel") — research menegaskan tidak ada hex yang terlihat di situs, jadi jangan klaim sebagai nilai stylesheet.

## 4. TIPOGRAFI
- Dua keluarga font (menurut metadata OnePageGallery: Script Display B, Sans One):
  1. Display/heading: grotesque sans BESAR dan BOLD (teramati) — dipakai untuk "EchoShift Works" dan headings, termasuk headline "It's always the golden hour."
  2. Isi: sans kecil (teramati) — dipakai untuk body, label panel, dan tautan kecil.
  3. Serif playful: serif ITALIC BESAR (teramati) — dipakai untuk SATU kata: "sunlight" dalam kalimat "The sunlight on your wall, right on your desktop".
- Berat font: heading BOLD (teramati — "large bold grotesque sans"); body regular (teramati — "smaller sans for body"). Jangan menebak berat lain.
- Tidak ada ukuran font persis yang terekam — ukuran relatif mengikuti hierarki yang teramati (headline besar, body kecil).
- Radius sudut: BESAR pada panel frosted-glass dan thumbnail pola cahaya (rounded corners, teramati); thumbnail adalah "rounded-square" kecil.
- Bayangan: bayangan lembut pada panel frosted-glass dan thumbnail (glassmorphism, teramati); bayangan jendela di dinding adalah bagian dari demo cahaya, bukan bayangan UI.

## 5. LAYOUT UMUM
- Full-viewport, SATU LAYAR PENUH, tanpa scroll: seluruh halaman adalah simulasi desktop Mac. "No scrolling sections present." (research, verbatim).
- Tidak ada header/hero/footer konvensional ("no conventional header/hero/footer", research).
- Posisi elemen (tetap, tidak berubah saat scroll karena tidak ada scroll):
  - Kiri-atas: wordmark kecil "EchoShift Works" + headline "It's always the golden hour."
  - Kanan-atas: menu bar macOS palsu (satu baris, sepanjang lebar atas).
  - Tengah-bawah: panel kontrol frosted-glass.
  - Kiri-bawah: catatan kecil "A note about the demo" + tautan "Lost?".
  - Kanan-bawah: tautan legal kecil.
  - Bawah: tombol "Download on the Desktop App Store".
- Latar: dinding putih penuh dengan cahaya hangat fotografis dan bayangan jendela — latar adalah foto/ilustrasi dinding, bukan warna flat.

## 6. URUTAN SECTION PER HALAMAN
Homepage (satu viewport, bukan urutan scroll — posisi spasial, atas ke bawah):
1. Menu bar macOS palsu (bar atas)
2. Wordmark "EchoShift Works" + headline "It's always the golden hour." (kiri-atas)
3. Demo dinding: cahaya hangat + bayangan jendela di dinding putih (seluruh latar)
4. Panel kontrol frosted-glass "EchoShift Works" (tengah-bawah) — berisi subhead, grid thumbnail pola cahaya, dua toggle, slider waktu
5. Catatan "A note about the demo" + tautan "Lost?" (kiri-bawah)
6. Tautan legal (kanan-bawah)
7. Tombol "Download on the Desktop App Store" (bawah)
Halaman Legal (/legal): isi tidak terekam — lihat §12.

## 7. PER SECTION
### 7.1 Menu bar macOS palsu (bar atas, kanan-atas)
- Isi, berurutan: system logo, "EchoShift Works", ikon Wi-Fi, ikon baterai, "Sat 21 June 17:30".
- Jam "17:30" adalah jam REAL-TIME (teramati) dan tanggal "Sat 21 June" adalah tanggal yang tampil saat observasi. Di replika, jam dibangun sebagai jam live (lihat §8); nilai snapshot observasi: "Sat 21 June 17:30".
- Tidak ada menu lain di bar ini yang terekam.

### 7.2 Wordmark + headline (kiri-atas)
- Wordmark kecil: "EchoShift Works" (huruf kecil, seperti tertulis).
- Headline (verbatim): "It's always the golden hour."
- Tidak ada sub-teks lain yang terekam di area ini.

### 7.3 Demo dinding (latar seluruh viewport)
- Dinding putih dengan cahaya hangat fotografis dan bayangan jendela (window-blind shadows).
- Cahaya dan bayangan BERUBAH secara real-time mengikuti slider waktu (lihat §7.4 dan §8).
- Kalimat yang terkait dengan demo (verbatim): "The sunlight on your wall, right on your desktop" — kata "sunlight" tampil sebagai kata serif italic besar.
- Posisi persis kalimat ini di halaman TIDAK terekam secara eksplisit di catatan (kemungkinan bagian dari area headline/demo) — lihat §12.

### 7.4 Panel kontrol frosted-glass (tengah-bawah)
- Panel tembus pandang (frosted-glass/glassmorphism) dengan sudut membulat (rounded corners).
- Label panel (verbatim): "EchoShift Works"
- Subhead panel (verbatim): "Your new favorite way to chase the sun."
- Grid thumbnail pola cahaya: 16 thumbnail kotak kecil membulat (rounded-square) dalam grid. Nama pola yang terekam (verbatim, lengkap dengan nomor):
  - "1 Sunlight"
  - "2 Window Panes"
  - "4 Venetian Blinds"
  - "5 Rainy Window"
  - Nama 12 pola lainnya (nomor 3, 6–16) TIDAK terekam di catatan — lihat §12. Jangan dikarang.
- Dua toggle bergaya iOS (verbatim):
  - "Follow the sun"
  - "Overcast"
- Slider waktu (draggable) dengan ikon matahari dan label (verbatim):
  - "Sunrise 05:17"
  - "Sunset 21:18"
  - "08:42"
  - Format tampilan persis ketiga label: "Sunrise 05:17 / Sunset 21:18 / 08:42" (seperti tercatat di research).
- TIDAK ADA elemen lain di panel yang terekam (tidak ada tombol di dalam panel, tidak ada field teks).

### 7.5 Tombol download (bawah)
- Tombol (verbatim): "Download on the Desktop App Store"
- Posisi: "at bottom" (research) — di bawah halaman. Posisi persis relatif terhadap panel (di dalam/di luar panel) TIDAK terekam — lihat §12.
- Fase 0 mencatat label terkait: "Download for Mac · $1" mengarah ke checkout PayFlow eksternal (pay.payflow.example/…). Kedua label dicatat apa adanya; konflik/ketidakpastian posisi dan label dicatat di §12. Checkout PayFlow TIDAK dibangun.

### 7.6 Catatan demo + tautan (kiri-bawah)
- Catatan kecil (verbatim): "A note about the demo"
- Tautan (verbatim): "Lost?"
- Isi catatan "A note about the demo" TIDAK terekam — hanya judul/frasa itu yang tercatat. Lihat §12.

### 7.7 Tautan legal (kanan-bawah)
- Tautan legal kecil di pojok kanan-bawah. Teks persis tiap tautan TIDAK terekam, kecuali Fase 0 mencatat halaman Legal (/legal) dan "Lost your download link?" (/thanks/). Lihat §12.

## 8. KOMPONEN & INTERAKSI
- Slider waktu: DRAGGABLE — menarik slider mengubah sudut matahari, bayangan dinding, dan cahaya secara real-time. Termasuk state "After 17:30" (teramati saat waktu digeser melewati 17:30). Model interaksi ini adalah inti halaman — BUKAN scroll.
- Thumbnail pola cahaya: KLIK — mengklik thumbnail mengubah pola cahaya yang diproyeksikan di dinding.
- Toggle: dua toggle iOS — "Follow the sun" dan "Overcast" — mengganti mode Follow-the-sun dan Overcast. State awal (aktif/nonaktif) masing-masing toggle TIDAK terekam — lihat §12.
- Jam menu bar: REAL-TIME — jam "17:30" berdetak mengikuti waktu nyata; tanggal "Sat 21 June" tampil di menu bar.
- TIDAK ADA scroll: "No scrolling sections present." Halaman sepenuhnya interaktif, bukan di-scroll.
- Animasi: tidak ada animasi scroll, parallax, atau marquee yang teramati. Perubahan visual terjadi sebagai respons langsung terhadap interaksi (drag slider, klik thumbnail, toggle).

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 9 gerakan. Belum teramati: 2 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Load — tanpa preloader | load | Tidak ada preloader atau blank state; seluruh adegan sudah ada di screenshot pertama — heading, subline, dan panel 16 pola | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 15) |
| 2 | "Follow the sun" — waktu maju cepat, bercak matahari bergerak | klik (toggle dinyalakan) | Waktu yang ditampilkan maju cepat dan bercak matahari bergerak, berubah bentuk dan warna: 06:30 saat load (Sun 21 Jun, Munich, sunrise 05:13, sunset 21:17), 07:20 setelah klik Prism, 12:34 setelah menunggu 10 detik, lalu 14:50 dan 15:44; efek prisma pelangi muncul di kiri bawah | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 15) |
| 3 | Klik thumbnail pola ("Prism") | klik | Cincin seleksi pindah ke Prism dan preview berubah | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 15) |
| 4 | Toggle "Overcast" | klik | Dinyalakan dan adegan menjadi abu/dim | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 15) |
| 5 | Slider waktu mengubah cahaya | drag | Menarik slider mengubah sudut matahari, bayangan dinding, dan cahaya secara real-time; termasuk state "After 17:30" saat waktu digeser melewati 17:30 | tidak tercatat | Terverifikasi (sumber: riset) |
| 6 | Jam menu bar live | waktu | Jam "17:30" berdetak mengikuti waktu nyata; tanggal "Sat 21 June" tampil di menu bar | tidak tercatat | Terverifikasi (sumber: riset) |
| 7 | Elemen video | load | Elemen video ada di halaman tetapi bertuliskan "Unable to play media." — video tidak main di sesi ini | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 15) |
| 8 | Scroll | scroll | Halaman satu viewport; scroll ke bawah tidak melakukan apa-apa — tidak ada animasi scroll, parallax, atau marquee | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 15) |
| 9 | Hover "Download for Mac · $1" | hover | Tidak ada perubahan terlihat | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 15) |
| 10 | State awal kedua toggle | load | State awal aktif/nonaktif masing-masing toggle tidak dicatat eksplisit; "Follow the sun" diaktifkan selama sesi observasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: catat state awal kedua toggle saat load |
| 11 | Laju maju waktu & durasi load | load / waktu | Laju maju persis waktu saat "Follow the sun" aktif tidak tercatat; durasi load tidak tercatat; tidak ada durasi/easing gerakan yang diukur | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ukur laju maju waktu dan durasi load; ukur durasi/easing tiap gerakan |
- State komponen: state "After 17:30" teramati (setelah waktu 17:30). State kosong/loading/error: tidak ada di situs ini — tidak ada loader, terverifikasi live 23 Nov 2026 (adegan penuh di screenshot pertama). Hover state: hover "Download for Mac · $1" terverifikasi tanpa perubahan terlihat (23 Nov 2026); hover lain tidak diverifikasi sistematis. Filter/sort/search/pagination: tidak ada di situs ini.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout di dalam halaman. Satu-satunya alur keluar: tombol download → checkout PayFlow eksternal (pay.payflow.example/…) — TIDAK dibangun, hanya dicatat. Tautan "Lost?" → halaman /thanks/ (pemulihan tautan download, menurut Fase 0) — isi tidak terekam, tidak dibangun di pass ini.
- Tidak ada transaksi yang diselesaikan saat observasi; berhenti sebelum pembayaran (sesuai aturan observasi).

## 10. RESPONSIF
- Diamati hanya di DESKTOP (viewport desktop, ukuran persis tidak terekam di catatan research/Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — tidak ada viewport tablet/mobile yang tersedia di catatan ini. Jangan asumsikan layout mobile dari layout desktop. (Demo full-viewport kemungkinan berperilaku berbeda di layar kecil — BELUM TERVERIFIKASI.)

## 11. YANG TIDAK ADA
- Tidak ada scrolling sections; tidak ada section hero/features/FAQ yang di-scroll (lihat konflik §12).
- Tidak ada form apa pun (tidak ada form kontak, email capture, newsletter, pencarian, login).
- Tidak ada popup, modal, atau banner persetujuan cookie yang teramati.
- Tidak ada harga yang ditampilkan sebagai section pricing di dalam demo (harga "$1 one-time" tercatat di Fase 0 sebagai harga produk, snapshot 22 Nov 2026 — bukan teks yang teramati di dalam demo itu sendiri; lihat §12).
- Tidak ada pagination, "load more", atau infinite scroll; tidak ada filter/sort/search; tidak ada video player, audio, peta, penampil 3D, atau embed sosial; tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tidak ada komentar; tidak ada widget chat; tidak ada tombol "back to top".
- Tidak ada loader/preloader yang terekam.

## 12. YANG BELUM PASTI
- KONFLIK FASE 0 vs FASE 1 (research) — perbedaan utama yang harus dicatat, bukan diselesaikan diam-diam:
  (1) Research (Fase 1) mencatat halaman INI adalah demo produk full-viewport (simulasi desktop Mac: cahaya hangat di dinding putih, jam real-time "17:30", tanggal "Sat 21 June", menu bar macOS palsu, panel kontrol frosted-glass dengan 16 thumbnail pola cahaya, dua toggle iOS, slider waktu draggable) dan menegaskan "No scrolling sections present."
  (2) Fase 0 mencatat homepage berisi section hero, Features, "In the wild", How it works, Pricing $1 one-time, FAQ, plus halaman Legal (/legal) dan /thanks/.
  Spesifikasi ini mengikuti RESEARCH (Fase 1) sebagai otoritatif untuk isi — demo interaktif adalah inti halaman — dan mencatat perbedaan Fase 0 di sini. Kemungkinan penjelasan (tidak terverifikasi): Fase 0 melihat tampilan/versi berbeda, atau section yang dimaksud adalah bagian dari demo. Perlu pengecekan ulang live untuk memastikan apakah section hero/Features/"In the wild"/How it works/Pricing/FAQ memang ada di bawah/di balik demo, atau tidak ada sama sekali.
- Harga "$1 one-time" adalah snapshot 22 Nov 2026 (dari Fase 0) — harga dapat berubah; catat tanggal snapshot ini. Harga ini TIDAK teramati sebagai teks di dalam demo itu sendiri.
- Checkout PayFlow eksternal (pay.payflow.example/…) TIDAK dibangun — batasan yang dicatat.
- Halaman Legal (/legal): isi TIDAK terekam verbatim di catatan observasi. Di replika, halaman legal hanya berisi penanda bahwa isinya belum terekam — bukan karangan.
- Halaman /thanks/ ("Lost your download link?"): isi TIDAK terekam; tidak dibangun di pass ini.
- Nama 12 dari 16 pola cahaya (nomor 3, 6–16) TIDAK terekam — hanya "1 Sunlight", "2 Window Panes", "4 Venetian Blinds", "5 Rainy Window" yang tercatat. Jangan dikarang.
- State awal toggle "Follow the sun" dan "Overcast" (aktif/nonaktif) TIDAK terekam.
- Posisi persis kalimat "The sunlight on your wall, right on your desktop" di halaman TIDAK terekam secara eksplisit.
- Posisi persis tombol "Download on the Desktop App Store" relatif terhadap panel (di dalam/di luar panel) TIDAK terekam — hanya "at bottom".
- Isi catatan "A note about the demo" TIDAK terekam — hanya frasa itu.
- Teks persis tautan legal di pojok kanan-bawah TIDAK terekam (selain halaman /legal dan /thanks/ yang dicatat Fase 0).
- Label "Download for Mac · $1" (Fase 0) vs tombol "Download on the Desktop App Store" (research): apakah keduanya elemen yang sama atau dua elemen berbeda TIDAK terverifikasi.
- Makna/posisi persis label "08:42" pada slider (di samping "Sunrise 05:17" dan "Sunset 21:18") TIDAK dijelaskan di catatan — direproduksi verbatim apa adanya.
- Bentuk/wujud persis state "After 17:30" (label teks? perubahan cahaya?) TIDAK dijelaskan detail di catatan — hanya keberadaan state itu yang terekam.
- Judul halaman (title tag) TIDAK terekam verbatim.
- Warna toggle iOS saat aktif TIDAK terverifikasi dari catatan (perkiraan hijau standar iOS di §3 ditandai sebagai tidak terverifikasi).
- Layout tablet/mobile — belum terverifikasi.
- Foto/ilustrasi dinding: cahaya hangat fotografis — replika memakai gradien + bayangan CSS sebagai pengganti foto asli; catat sebagai perbedaan di laporan verifikasi.
- Jam/tanggal menu bar adalah live di situs asli; di replika dibangun sebagai jam live juga, dengan nilai awal snapshot observasi ("Sat 21 June 17:30").
- REVISI 23 Nov 2026 (observasi live batch 15) — konflik/temuan baru vs spesifikasi lama:
  - Klaim "tidak ada video" (§2, §11) TERBANTAH: elemen video ada di halaman, hanya gagal main ("Unable to play media.") — video tidak main di sesi ini, bukan tidak ada video.
  - Heading/subline live berbeda: "Sunlight on your desktop." + "A live wallpaper of sunlight on a wall. It follows the real sun where you are, from first light to night." vs headline spesifikasi "It's always the golden hour." — perlu verifikasi ulang apakah versi/keadaan halaman berbeda.
  - Nama 16 pola live: Olive, Blinds, Prism, Suncatcher, Arch, Komorebi, Tidal, Rainlight, Copper, Opaline, Jali, Shoji, Glassblock, Porthole, Ribbon, Shutters — vs 4 nama bernomor di §7.4.
  - Sunrise/sunset live 05:13/21:17 (Munich, Sun 21 Jun) vs 05:17/21:18 di spesifikasi — kemungkinan bergantung lokasi/tanggal; perlu verifikasi.
  - Tautan "Download for Mac · $1" terkonfirmasi ada sebagai elemen (hover diuji, tanpa perubahan terlihat); apakah sama dengan tombol "Download on the Desktop App Store" masih TIDAK terverifikasi.
