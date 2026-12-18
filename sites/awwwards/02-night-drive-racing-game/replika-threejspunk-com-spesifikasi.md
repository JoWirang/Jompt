# SPESIFIKASI REPLIKA — VoxelForge (VOXEL-PUNK Drive)
# URL: https://voxelforge.example
# JENIS SITUS: Lain-lain — game mengemudi WebGL/WebGPU yang bisa dimainkan, dengan layar awal ala landing page (SATU halaman)
# Tanggal observasi: 22 Nov 2026, 14:35–14:46 WIB (Fase 1, research file) + 22 Nov 2026, 19:31–19:48 WIB (Fase 0, browser)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/awwwards-research-2026-11-22.md (bagian "2. VoxelForge")
# dan ~/workspace/replika-website/awwwards-fase-0-batch1-2026-11-22.md (bagian "02. VoxelForge")

---

## 1. IDENTITAS
- Nama situs: VoxelForge (VOXEL-PUNK Drive)
- URL: https://voxelforge.example
- Awwwards: https://voxelforge.example
- JENIS SITUS: Lain-lain — game mengemudi WebGL/WebGPU yang bisa dimainkan, dengan layar awal ala landing page. Bukan company profile, bukan toko, bukan blog, bukan portofolio, bukan SaaS.
- Award: Site of the Day, 21 Nov 2026 — 7.29/10; Developer Award 7.69/10. By Marlo Vessani (with Ketta). Tech: Three.js, WebGL, GSAP.
- Deskripsi Awwwards (verbatim): "Rain Run is a free-to-play racing game built with Three.js and WebGPU, featuring 50+ missions, garage customization, and a unique map view, all packed into a fast, lightweight experience."
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: SATU HALAMAN. Tanpa menu navigasi atau sub-halaman; seluruh pengalaman (judul, "Press ENTER to start", kontrol, radio, HUD dengan kecepatan/gigi/waktu) ada di https://voxelforge.example
- Satu-satunya tautan keluar adalah credit (Marlo Vessani, Ketta, GitHub, dst.) — URL credit tidak terekam satu per satu; lihat §12.
- Tanpa login/paywall.
- Replikasi dulu: halaman game tunggal ini sendiri.
- Sifat konten: DINAMIS — mengemudi 3D real-time (Three.js/WebGPU), kecepatan live, gigi, timer, dan minimap. Audio: radio dalam game dengan 5 stasiun plus opsi URL radio kustom. Kontrol keyboard (WASD/panah, Space, C, R, M, Esc). Inggris saja. Tema gelap/malam saja; tanpa toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual)
- Warna yang dipublikasikan Awwwards (verbatim, BUKAN perkiraan): #B555C6 (neon purple), #3F46DC (electric blue).
- Latar halaman: hitam ~#000000 (perkiraan).
- Live: hitam dengan lampu kota neon magenta/ungu/hijau/cyan (perkiraan), mobil merah dengan jejak cahaya pink (perkiraan).
- Teks utama: putih ~#FFFFFF (perkiraan).
- Aksen neon: ungu #B555C6 dan biru elektrik #3F46DC (dipublikasikan Awwwards); magenta/pink neon pada jejak cahaya mobil (perkiraan).
- Semua hex selain #B555C6 dan #3F46DC adalah PERKIRAAN VISUAL dari screenshot/deskripsi, bukan nilai dari stylesheet.

## 4. TIPOGRAFI
- Futuristic/technical sans, wide letter-spacing, uppercase — dipakai untuk label HUD kecil dan teks antarmuka.
- Numeral besar bergaya blocky pixel/segmented untuk persen loading dan wordmark "VOXEL-PUNK".
- Berat font: tidak terverifikasi secara pasti — tulis "medium (teramati)" untuk teks antarmuka; JANGAN klaim heavy/black.
- Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai technical sans + monospace/pixel-style yang mirip.
- Radius sudut: tidak terverifikasi — jangan dikarang; pakai sudut tajam/kecil sesuai tampilan HUD.
- Bayangan: tidak terverifikasi dari catatan.

## 5. LAYOUT UMUM
- Single-screen game, tanpa section, tanpa footer, tanpa scroll panjang yang teramati.
- Layar loading → layar judul → (setelah ENTER) tampilan mengemudi 3D.
- Elemen layar judul (posisi teramati):
  - Tengah: kota neon 3D melalui lensa/vignette melingkar "rain-on-glass" (tetes hujan, neon blur).
  - Headline tengah + subline di bawahnya.
  - "Press ENTER to start" (tengah).
  - Daftar kontrol: kiri-bawah.
  - Widget radio: tengah-bawah.
  - Panel "RACE STANDINGS": kanan-bawah.
  - Tombol "MAP": kanan-bawah.
  - Tombol "CONTINUE": (posisi persis tidak terekam — lihat §12); disabled selama loading.
  - Corner mark: "MARLO VESSANI" dan "TURBO RAIN / 60FPS / SEASON 1" (posisi sudut persis tidak terekam — lihat §12).
- Tidak ada header/navigasi, tidak ada footer, tidak ada menu.

## 6. URUTAN SECTION PER HALAMAN
Satu halaman, urutan tampilan (bukan scroll):
1. Loading screen (setiap kali halaman dimuat)
2. Title screen — lensa rain-on-glass, kota neon, headline, subline, "Press ENTER to start", daftar kontrol, widget radio, panel RACE STANDINGS, tombol MAP, tombol CONTINUE, corner marks
3. Tampilan mengemudi (HUD: kecepatan live, gigi, timer, minimap) — hanya setelah ENTER; detail HUD tidak terekam penuh (lihat §7.3 dan §12)

## 7. PER SECTION
### 7.1 Loading screen
- Latar: hitam.
- Bentuk: ring progress melingkar TIPIS (thin circular progress ring).
- Numeral besar: "35" (angka persen besar, gaya blocky pixel/segmented). Urutan persen yang teramati pada load pertama: 35% → 70% → "COMPILING SHADERS".
- Teks status (verbatim, berurutan): "STREAMING MESHES" → "WIRING WORLD" → "COMPILING SHADERS".
- TIDAK ADA (dari catatan): tidak ada progress bar, tidak ada logo besar, tidak ada teks lain yang terekam di layar loading.
- Perilaku load yang teramati: load pertama 35% → 70% → "COMPILING SHADERS", lalu title screen tampil dengan ENTER disabled; load kedua macet di 35% "STREAMING MESHES" selama 45+ detik (lihat §12).

### 7.2 Title screen (layar judul)
- Visual: kota neon 3D dilihat melalui lensa/vignette MELINGKAR "rain-on-glass" (tetes hujan, neon blur) — ini ciri khas situs ini.
- Headline (verbatim): "VOXEL-PUNK — A rain-soaked city under neon."
- Subline (verbatim): "Chase every light. Own the night."
- Perintah mulai (verbatim): "Press ENTER to start"
- Tombol "CONTINUE" — disabled selama loading (teks tombol "CONTINUE" verbatim; posisi persis tidak terekam).
- Tombol "MAP" — kanan-bawah (teks tombol "MAP" verbatim).
- Corner marks (verbatim): "MARLO VESSANI" dan "TURBO RAIN / 60FPS / SEASON 1".
- TIDAK ADA (dari catatan): tidak ada menu navigasi, tidak ada tombol CTA lain, tidak ada form, tidak ada footer di layar judul.

### 7.3 Daftar kontrol (kiri-bawah layar judul)
- Label HUD (verbatim, urutan sesuai catatan):
  - "WASD DRIVE"
  - "ARROWS STEER"
  - "SPACE HAND BRAKE"
  - "SHIFT NITRO"
  - "R RESET"
  - "ESC PAUSE"
  - "M MAP"
  - "L LIGHTS"
  - "1/2/3/4 CHASE CAM"
  - "C CAMERA MODE"
  - "F FLIP CAR"
- Kontrol keyboard (dari Fase 0): WASD/panah, Space, C, R, M, Esc.

### 7.4 Widget radio NEON·FM (tengah-bawah layar judul)
- Nama widget (verbatim): "NEON·FM"
- Stasiun yang tampil (verbatim): "NEON NIGHTS"
- Kontrol: play/pause + volume (keberadaan tombol play/pause dan volume terekam; label tombol persis tidak terekam — lihat §12).
- Radio dalam game: 5 stasiun plus opsi URL radio kustom (dari Fase 0; nama ke-5 stasiun TIDAK terekam — lihat §12).

### 7.5 Panel RACE STANDINGS (kanan-bawah layar judul)
- Judul panel (verbatim): "RACE STANDINGS"
- Angka posisi (verbatim): "1ST", "24TH", "7TH" (urutan/konteks persis tiap angka tidak terekam — lihat §12).
- TIDAK ADA (dari catatan): nama pembalap lain, waktu, atau isi panel lain yang terekam.

### 7.6 Tampilan mengemudi / HUD (setelah ENTER)
- HUD menampilkan: kecepatan live, gigi, timer, dan minimap (dari Fase 0).
- Nilai dan label persis HUD (angka kecepatan, format gigi, format timer, isi minimap) TIDAK terekam dalam catatan — lihat §12.
- Gameplay: mengemudi 3D real-time (Three.js/WebGPU) — drifting, nitro boost, garage customization, in-game map, color-grading dan camera view modes (dari research file).
- Detail gameplay (50+ misi, garage, map, nitro) berasal dari deskripsi Awwwards, BUKAN dari bermain — game tidak berhasil dimainkan saat observasi (load macet, ENTER disabled).

## 8. KOMPONEN & INTERAKSI
- Loading: ring tipis + numeral persen besar + teks status yang berganti ("STREAMING MESHES" → "WIRING WORLD" → "COMPILING SHADERS"). "CONTINUE" disabled selama loading; "Press ENTER to start" tampil di title screen.
- Title screen: lensa rain-on-glass melingkar di atas kota neon 3D (tetes hujan, neon blur).
- Radio NEON·FM: play/pause + volume; 5 stasiun + opsi URL radio kustom (nama stasiun selain "NEON NIGHTS" tidak terekam).
- Tombol MAP: membuka tampilan map (isi map tidak terekam).
- Kontrol keyboard: WASD DRIVE, ARROWS STEER, SPACE HAND BRAKE, SHIFT NITRO, R RESET, ESC PAUSE, M MAP, L LIGHTS, 1/2/3/4 CHASE CAM, C CAMERA MODE, F FLIP CAR.
- HUD mengemudi: kecepatan live, gigi, timer, minimap (dinamis, real-time).
- State: loading state teramati (loader di setiap load; load kedua macet 45+ detik di 35%). Empty/no-data state, error state, disabled state selain tombol CONTINUE, hover state: tidak terekam. Filter/sort/search, pagination, accordion, carousel: tidak ada di situs ini.
- Animasi: 3D real-time, tetes hujan pada lensa, lampu neon kota, jejak cahaya pink mobil merah.

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 2 gerakan. Belum teramati: 5 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Preloader (ring + persen + status, ENTER disabled) | load | Cincin progres melingkar + "35%" + "STREAMING MESHES"; tetap di 35% selama ~20 detik, lalu berubah menjadi "COMPILING SHADERS" dengan cincin masih belum lengkap; tombol "ENTER" tetap disabled ([disabled]) selama seluruh sesi; load pertama masih compiling setelah ~95 detik; setelah satu reload kembali stuck di "COMPILING SHADERS" selama >30 detik; total teramati ~2 menit dalam dua load, tidak pernah bisa dipakai | tidak tercatat | Terverifikasi (sumber: observasi batch 22, 23 Nov 2026) |
| 2 | Lensa/orb melingkar membesar menjadi kota neon hujan full-screen | load | Lensa/orb melingkar kecil di tengah perlahan membesar selama ~60 detik menjadi kota neon blur full-screen yang terlihat melalui hujan, dengan streak/tetes hujan yang terlihat | tidak tercatat | Terverifikasi (sumber: observasi batch 22, 23 Nov 2026) |
| 3 | Mengemudi 3D real-time (drift, nitro, garage, map, kamera) | auto | Mengemudi 3D real-time: drifting, nitro boost, garage customization, in-game map, mode kamera, jejak cahaya pink mobil merah; detail berasal dari deskripsi Awwwards, BUKAN dari bermain — game tidak pernah melewati kompilasi shader (ENTER disabled), jadi tidak ada driving yang teramati sama sekali | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: load sampai ENTER aktif di browser yang mampu WebGPU, lalu mainkan game dan verifikasi drifting, nitro, garage, map, dan mode kamera |
| 4 | HUD mengemudi live (kecepatan, gigi, timer, minimap) | auto | Kecepatan live, gigi, timer, minimap dinamis real-time; tidak teramati karena gameplay tidak berhasil dimainkan | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: mainkan game dan amati HUD berubah |
| 5 | Tampilan map (tombol MAP) | klik | Tombol MAP membuka tampilan map; isi map tidak terekam | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka map saat bermain dan catat isinya |
| 6 | Menu DOM (DRIVE, TOGGLE SOUND, SETTINGS, CREDITS, kualitas LOW–ULTRA, layout, CHROMEHOLD) | klik | Item menu ada di DOM ("DRIVE", "TOGGLE SOUND", "SETTINGS", "CREDITS", "VOXEL-PUNK DRIVE", "RAINY CITY RAIN RUN", "LOW", "MEDIUM", "HIGH", "ULTRA", "NIGHT CITY LAYOUT", "CHROMEHOLD") tetapi tidak pernah terlihat di screenshot mana pun — tampilan canvas/hujan menutupinya; tidak ada interaksi menu yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: load sampai ENTER aktif agar menu terlihat, lalu uji klik tiap item menu dan pengaturan kualitas |
| 7 | Scroll / hover / klik | scroll / hover / klik | Tidak bisa dicapai — satu canvas WebGPU, tidak ada konten scrollable yang teramati; tidak ada elemen klik yang pernah enabled/terlihat; "ENTER" tetap disabled sehingga tidak ada yang bisa diklik | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: load sampai game bisa dipakai, lalu uji scroll, hover, dan klik ENTER/menu |
## 9. ALUR (jika ada)
- Alur yang teramati: load halaman → loading screen (ring + persen + status) → title screen → tekan ENTER (atau CONTINUE setelah load selesai) → tampilan mengemudi.
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini. Tidak ada transaksi; tidak ada form yang dikirim saat observasi.
- Alur di dalam game (misi, garage, map) tidak teramati karena game tidak berhasil dimainkan.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (browser cloud; ukuran viewport persis tidak terekam). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop. Perilaku mobile (kontrol sentuh? tombol layar?) tidak terekam sama sekali.

## 11. YANG TIDAK ADA
- Tidak ada menu navigasi, tidak ada sub-halaman, tidak ada header, tidak ada footer, tidak ada section panjang.
- Tidak ada form apa pun (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada popup, modal, atau banner persetujuan cookie yang terekam.
- Tidak ada newsletter, langganan, akun/login, keranjang, checkout, atau harga jual.
- Tidak ada pagination, "load more", atau infinite scroll; tidak ada filter/sort/search; tidak ada komentar; tidak ada widget chat; tidak ada tombol "back to top".
- Tidak ada pengalih bahasa (Inggris saja); tidak ada toggle gelap/terang (tema gelap/malam saja).

## 12. YANG BELUM PASTI
- Load kedua macet di 35% "STREAMING MESHES" selama 45+ detik — ini BATASAN OBSERVASI: perilaku load penuh (durasi total, urutan status lengkap, apakah ENTER akhirnya aktif) tidak teramati sampai selesai. Jangan karang perilaku load yang tidak teramati.
- Observasi 23 Nov 2026 (batch 22, cloud browser): situs tidak pernah menjadi bisa dipakai — preloader macet di "COMPILING SHADERS" dan tombol ENTER tetap disabled selama ~2 menit dalam dua load; ini batasan browser/observasi, bukan klaim situs rusak. Angka 70% pada load pertama (catatan 22 Nov) TIDAK teramati pada batch 22 — load berhenti di 35% lalu langsung "COMPILING SHADERS".
- Detail gameplay (50+ misi, garage customization, map, nitro) berasal dari deskripsi Awwwards, BUKAN dari bermain — game tidak berhasil dimainkan saat observasi (load macet, ENTER disabled pada load pertama).
- Nama ke-5 stasiun radio (selain "NEON NIGHTS") tidak terekam; opsi URL radio kustom — label/field-nya tidak terekam.
- Label tombol play/pause dan volume widget radio persis tidak terekam.
- Posisi persis tombol "CONTINUE" tidak terekam; posisi persis corner mark "MARLO VESSANI" dan "TURBO RAIN / 60FPS / SEASON 1" (sudut mana) tidak terekam.
- Konteks/urutan angka "1ST 24TH 7TH" di panel RACE STANDINGS tidak terekam (apakah itu posisi pemain, balapan, atau musim).
- Nilai dan label persis HUD mengemudi (kecepatan, gigi, timer, minimap) tidak terekam — tidak ada screenshot HUD mengemudi yang berhasil diambil.
- URL credit (Marlo Vessani, Ketta, GitHub, dst.) tidak terekam satu per satu.
- Layout tablet/mobile belum terverifikasi; kontrol mobile tidak terekam.
- Berat font persis, radius sudut, dan bayangan tidak terverifikasi dari catatan.
- Warna selain #B555C6 dan #3F46DC (yang dipublikasikan Awwwards) adalah perkiraan visual — jangan klaim sebagai nilai stylesheet.
- Logika game penuh (mengemudi 3D real-time, 50+ misi, garage customization, map, nitro) TIDAK direplikasi 1:1 dalam replika ini (seperti preseden Don't Look Up di Awwwards 11–20) — replika meniru layar loading, layar judul, daftar kontrol, widget radio, panel RACE STANDINGS, HUD, dan tombol MAP/CONTINUE dari teks yang tercatat; keterbatasan ini dicatat jujur di laporan beda.
- Halaman di balik login/paywall: tidak ada — tidak ada halaman seperti itu di situs ini.
- Foto/gambar berhak cipta: kota neon 3D asli tidak bisa disalin mentah — replika memakai pengganti (canvas/gradien neon sesuai deskripsi) dan mencatatnya sebagai perbedaan di laporan verifikasi.
