# SPESIFIKASI REPLIKA — Cinder Works Press (Cinder Works Press)
# URL: https://cinderworkspress.example
# JENIS SITUS: TIDAK TERVERIFIKASI — situs tidak dimuat saat Fase 0 (macet di boot screen 70%)
# Tanggal observasi: 22 Nov 2026 (research 14:44–15:02 WIB; Fase 0 19:17–19:30 WIB, desktop)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/cssda-research-2026-11-22.md bagian 10
# (observasi live + capture CSSDA) dan
# ~/workspace/replika-website/cssda-fase-0-batch1-2026-11-22.md bagian 10 (Fase 0).
# PERINGATAN: spesifikasi ini HANYA dari fakta kedua file di atas. Situs live tidak
# pernah melewati boot loader dalam observasi mana pun, jadi jenis situs, peta situs,
# dan isi dunia 3D TIDAK TERVERIFIKASI — jangan dikarang (lihat §1, §2, §12).

---

## 1. IDENTITAS
- Nama situs: Cinder Works Press (Cinder Works Press)
- URL: https://cinderworkspress.example
- JENIS SITUS: TIDAK TERVERIFIKASI — situs TIDAK dimuat saat Fase 0 (macet di boot screen 70% pada dua percobaan, termasuk setelah reload, total ~2 menit, tombol boot nonaktif). Tampaknya pengalaman 3D/WebGL interaktif ("Cinder Works Press", "Cinder Works Press OS 26.09"), bukan situs konvensional, tapi jenisnya tidak bisa dikonfirmasi dari apa yang termuat. BUKAN landing page konvensional, BUKAN toko, BUKAN blog, BUKAN portofolio, BUKAN SaaS — tidak ada yang bisa dipastikan dari apa yang termuat.
- Judul halaman (dari CSSDA): "Cinder Works Press"
- Award: Website of the Day CSSDA 12 Nov 2026; UI 8.28, UX 8.34, Innovation 8.63, judge 8.41; category Agency; tags Video & Sound, WebGL. Oleh Cinder Works Press Inc., Jepang.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: TIDAK DIKETAHUI — tidak ada halaman atau menu yang bisa dicapai. Situs tidak pernah melewati boot screen, jadi tidak diketahui apakah situs ini SATU HALAMAN atau BANYAK HALAMAN.
- PETA SITUS TIDAK DIKETAHUI — tidak ada URL halaman yang bisa diverifikasi. Satu-satunya URL yang terverifikasi adalah homepage itu sendiri: https://cinderworkspress.example
- Log boot hanya mengisyaratkan section yang sedang dibangun: [MUSEUM] dan [MONUMENT], sambil memuat 24 model, 48 tekstur, 68 file audio, font, dan data. [MUSEUM] dan [MONUMENT] adalah nama section yang muncul di log boot — BUKAN halaman yang terverifikasi, BUKAN URL, dan urutan/isi keduanya tidak diketahui.
- Halaman mana yang jadi halaman utama untuk ditiru dulu: TIDAK DAPAT DITENTUKAN — hanya boot loader yang teramati live, dan representasi dunia 3D dari CSSDA capture (lihat §7.2).
- Tidak ada login/paywall yang terlihat (tidak pernah melewati boot).
- Sifat konten: BERAT/DINAMIS BY DESIGN — WebGL2 (fallback) OK, model 3D/tekstur/shader, audio, boot dengan suara ("Boot Cinder Works Press.EXE (with sound)"). Konten di balik boot adalah dunia WebGL yang bisa dijelajahi (menurut CSSDA capture), bukan teks statis. Bahasa, tema, dan konten lebih lanjut tidak bisa diverifikasi karena boot tidak pernah selesai.

## 3. PALET WARNA (perkiraan visual)
- Latar boot loader: hitam pekat ~#000000 (perkiraan)
- Teks terminal di loader: hijau monospace ~#00FF41–#33FF66 (perkiraan) — teks hijau di atas hitam, dengan efek scanline
- Prompt ">" di loader: hijau besar ~#00FF41 (perkiraan), kursor blok bercahaya
- Dunia 3D (CSSDA capture): hitam malam ~#050508–#0A0A12 (perkiraan)
- Aksen neon biru/cyan: ~#00C8FF–#00E5FF (perkiraan) — disc bercahaya di bawah karakter robot, cincin neon
- Signage neon pink/merah: ~#FF2E63–#FF0033 (perkiraan) — papan bercahaya dan lampion merah di gang
- Tombol "Watch the film": oranye ~#FF6A00–#FF7A00 (perkiraan)
- Chip HUD: gelap semi-transparan ~#111111–#1A1A1A (perkiraan), teks putih
- Teks utama di dunia 3D: putih ~#FFFFFF (perkiraan, pada chip HUD dan kontrol)

## 4. TIPOGRAFI
- Loader: monospace (typewriter/terminal), hijau, ukuran kecil untuk baris log; prompt ">" besar dengan kursor blok bercahaya. Berat: regular (teramati).
- Brand mark: logo bergaya graffiti untuk brand mark (teramati dari CSSDA capture — gaya graffiti, bukan grotesque bersih). Nama font tidak dipublikasikan — jangan karang nama font.
- HUD dunia 3D: sans kecil, putih, pada chip gelap (teramati dari CSSDA capture).
- Radius sudut: tidak terverifikasi dari catatan (loader dan chip HUD tampak bersudut tajam/kecil; jangan dikarang lebih detail).
- Bayangan: tidak ada yang terverifikasi dari catatan loader; dunia 3D memakai cahaya neon (glow) by design.
- Divider: tidak ada divider yang terverifikasi — loader memakai baris teks log, bukan garis pemisah.

## 5. LAYOUT UMUM
- Boot loader: satu layar penuh, hitam, teks monospace hijau, efek scanline. Tidak ada header/nav yang terlihat di loader. Tidak ada scroll yang teramati di loader (satu layar, boot screen).
- Dunia 3D (CSSDA capture): full-bleed viewport 3D — gang Tokyo cyberpunk neon di malam hari mengisi seluruh layar; kontrol di kanan-atas; chip HUD di tengah-bawah.
- Tidak ada container, padding sisi, atau jarak antar-section yang bisa dicatat — tidak ada section konvensional yang teramati.
- Tidak ada header/nav/footer konvensional yang terverifikasi.

## 6. URUTAN SECTION PER HALAMAN
- Halaman yang teramati live (satu-satunya yang terverifikasi): BOOT LOADER saja.
  1. Boot loader terminal (layar penuh, hitam, teks hijau, scanline) — macet di 70%.
- Dunia 3D yang dimaksud (HANYA dari CSSDA capture, BUKAN observasi live — urutan dan kelengkapan TIDAK terverifikasi):
  1. Scene gang neon — karakter robot 3D memakai headphone berdiri di disc biru bercahaya di dalam cincin neon; chip HUD "Hold to dance — 2.7 m to go"; kontrol kanan-atas "EN / SOUND OFF / ▶ Watch the film".
  2. Scene kedua — "Walk to the monument — 23 m to go" dengan karakter seperti patung.
- Urutan section di atas TIDAK BOLEH dianggap urutan pasti situs asli — scene 1 dan 2 hanya dua capture CSSDA; apa yang ada di antaranya, sebelum, atau sesudahnya TIDAK DIKETAHUI. Jangan tambah section lain.

## 7. PER SECTION
### 7.1 Boot loader (satu-satunya section yang teramati LIVE)
- Latar: hitam pekat, teks monospace hijau, efek scanline (garis-garis horizontal halus di seluruh layar).
- Teks log, verbatim, berurutan seperti tercatat:
  - "Cinder Works Press OS 26.09 · TTY1 · (C) 2026 Cinder Works Press INC."
  - "CLOCK 174 BPM · GPU WEBGL2 (FALLBACK) OK · MEM 65536M OK"
  - "loading code 10/10 ok"
  - "loading models 6/24"
  - "loading textures 10/48"
  - (Log boot juga mengisyaratkan: memuat 24 model, 48 tekstur, 68 file audio, font, dan data; section yang sedang dibangun: [MUSEUM] dan [MONUMENT]. Angka "6/24" dan "10/48" adalah nilai yang tercatat saat observasi — nilai ini BERUBAH seiring loading, bukan nilai tetap.)
- Prompt: ">" hijau besar dengan kursor blok bercahaya (block cursor) di bawah/samping baris log.
- Tombol: "Boot Cinder Works Press.EXE (with sound) — ENTER to boot" — NONAKTIF (disabled) selama loading; tidak bisa diklik saat observasi.
- Progres: mencapai 70% dan masih memuat model/tekstur setelah ~27 detik di sesi research; di Fase 0 macet di 70% pada dua percobaan (termasuk setelah reload, total ~2 menit). Boot TIDAK PERNAH selesai dalam observasi mana pun.
- TIDAK ADA di loader: logo besar, gambar, progress bar bergaya web biasa, teks "please wait", tautan, menu, atau footer.
- Perhatian: angka persen "70%" dan hitungan "6/24" / "10/48" adalah snapshot saat observasi — nilai loading yang bergerak, bukan angka tetap situs.

### 7.2 Dunia 3D — scene gang neon (HANYA dari CSSDA capture, BUKAN live)
- Suasana: gang Tokyo cyberpunk neon di malam hari — papan bercahaya, lampion merah.
- Karakter: robot 3D memakai headphone, berdiri di disc biru bercahaya di dalam cincin neon.
- HUD chip (gelap, tengah-bawah): "Hold to dance — 2.7 m to go"
- Kontrol kanan-atas: "EN" / "SOUND OFF" / "▶ Watch the film" (tombol oranye).
- Mekanisme (dari capture): dunia WebGL yang bisa dijelajahi dengan prompt HUD jarak-ke-tujuan dan mekanisme hold-to-interact ("Hold to dance").
- TIDAK TERVERIFIKASI live: posisi persis tiap elemen di layar, ukuran karakter, teks lain di scene ini, warna hex persis, apakah ada elemen lain di scene ini. Semua deskripsi di atas berasal dari CSSDA capture.

### 7.3 Dunia 3D — scene kedua (HANYA dari CSSDA capture, BUKAN live)
- HUD chip: "Walk to the monument — 23 m to go"
- Karakter seperti patung (statue-like characters).
- TIDAK TERVERIFIKASI live: segala hal lain tentang scene ini — latar, kontrol, teks lain, urutan terhadap scene gang neon. Jangan dikarang.

## 8. KOMPONEN & INTERAKSI
- Boot loader: loading aset bertahap (code 10/10, models 6/24, textures 10/48, audio 68 file, font, data) dengan persen naik ke 70% lalu MACET — perilaku macet di 70% adalah yang teramati, bukan perilaku yang diasumsikan selesai. Tombol boot NONAKTIF selama loading ("Boot Cinder Works Press.EXE (with sound) — ENTER to boot"); perilaku tombol setelah loading selesai TIDAK TERVERIFIKASI (tidak pernah tercapai).
- Dunia 3D (CSSDA capture): mekanisme hold-to-interact — tahan (hold) untuk berinteraksi ("Hold to dance"); prompt HUD menunjukkan jarak ke tujuan ("2.7 m to go", "23 m to go") yang berkurang saat berjalan mendekat. Model interaksi ini TIDAK TERVERIFIKASI live — jangan mengklaim cara kerja persisnya (durasi hold, apa yang terjadi setelah hold selesai, kontrol gerak).
- Kontrol kanan-atas (CSSDA capture): "EN" (pemilih bahasa — bahasa lain yang tersedia TIDAK TERVERIFIKASI), "SOUND OFF" (toggle suara — keadaan awal OFF menurut capture), "▶ Watch the film" (tombol oranye — isi film TIDAK TERVERIFIKASI).
- Animasi: efek scanline di loader (teramati live); dunia 3D memakai WebGL/shader dan audio by design (tidak teramati live).

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 9 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Sekuens boot terminal retro | load | Layar hitam, lalu terminal hijau-di-hitam: "Cinder Works Press OS 26.09 · TTY1 · (C) 2026 Cinder Works Press INC. / CLOCK 174 BPM · GPU WEBGPU OK · MEM 65536M OK", "Decoding audio 34/34", lalu baris shader/pass/warming hingga "100% READY" | ~45 detik | Terverifikasi (observer browser, 23 Nov 2026) |
| 2 | Counter compile shader | load | "Compiling shaders 120/125 → 246/250 → 407/408" — angka naik selama boot | tidak tercatat | Terverifikasi (observer browser, 23 Nov 2026) |
| 3 | Render pass berganti | load | Pass berganti: "Pass 1 of 5: WIREFRAME / Pass 4 of 5: CHROME…" | tidak tercatat | Terverifikasi (observer browser, 23 Nov 2026) |
| 4 | Daftar warming section | load | "warming BOOT / VOLT / MUSEUM / NEON / POSTER / BREAKOUT / RUN / SHATTER / LOGO … ok" | tidak tercatat | Terverifikasi (observer browser, 23 Nov 2026) |
| 5 | Progres Loading ke 100% READY | load | "Loading 70% → 82% (10 detik) → 94% → 100% READY"; siap ~45 detik setelah tab dibuka | ~45 detik | Terverifikasi (observer browser, 23 Nov 2026) |
| 6 | Timer kanan bawah berdetak terus | auto | Timer berdetak kontinu selama boot (00:00:06:24 → 00:00:16:06) | tidak tercatat | Terverifikasi (observer browser, 23 Nov 2026) |
| 7 | Kursor blok "> BOOT Cinder Works Press.EXE" berkedip | auto | Kursor blok setelah "> BOOT Cinder Works Press.EXE" berkedip; teks terminal sendiri statis | tidak tercatat | Terverifikasi (observer browser, 23 Nov 2026) |
| 8 | Efek scanline / CRT glow | load | Teks terminal hijau dengan glow scanline CRT; teks terminal statis | tidak tercatat | Terverifikasi (observer browser, 23 Nov 2026) |
| 9 | Hover tombol boot | hover | Hover tombol "Boot Cinder Works Press.EXE (with sound)" tidak menunjukkan perubahan terlihat | tidak tercatat | Terverifikasi (observer browser, 23 Nov 2026) |
| 10 | Klaim lama: boot macet di 70% | load | Klaim lama (riset/Fase 0 22 Nov): progres macet di 70%, tombol boot nonaktif, boot tidak pernah selesai | tidak tercatat | TIDAK terverifikasi di observasi 23 Nov 2026 — dibantah: boot selesai "100% READY" ~45 detik setelah tab dibuka di observer browser; tombol boot tampil sebagai prompt masuk setelah READY |
| 11 | Masuk dunia 3D via tombol boot / ENTER | klik | Satu-satunya jalan masuk: tombol "Boot Cinder Works Press.EXE (with sound)" / "ENTER to boot" — tidak diklik/ditekan (aturan tanpa audio), jadi transisi masuk dan isi setelah boot tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: perlu keputusan Jo apakah boot dengan suara boleh dilakukan, lalu klik tombol/ENTER dan catat transisi masuk |
| 12 | Hold-to-interact "Hold to dance" + HUD jarak | klik | Mekanisme tahan untuk berinteraksi; prompt HUD menunjukkan jarak ke tujuan ("2.7 m to go", "23 m to go") yang berkurang saat berjalan mendekat; hanya diketahui dari CSSDA capture, tidak terverifikasi live | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: lewati boot, tahan untuk berinteraksi, dan catat durasi hold serta kontrol gerak |
| 13 | Kontrol "EN / SOUND OFF / ▶ Watch the film" | klik | Kontrol kanan-atas hanya diketahui dari CSSDA capture; bahasa lain yang tersedia, keadaan toggle suara, dan isi film tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: lewati boot dan catat perilaku tiap kontrol |
| 14 | Dunia 3D WebGL/shader + audio pasca-boot; scroll/hover/klik di dalamnya | auto | Dunia 3D memakai WebGL/shader dan audio by design; tidak teramati live — pengalaman setelah boot (scroll/hover/klik di dalamnya) sama sekali tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: lewati boot (perlu keputusan Jo soal suara) dan catat tampilan serta perilaku dunia 3D |
| 15 | Pintasan footer "F1 HELP / F2 PASSES / F10 RENDER" | klik | Petunjuk footer terlihat di layar boot; tidak dites | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: lewati boot dan tes tiap pintasan |
- State komponen: loading state teramati (loader macet di 70%); disabled state teramati (tombol boot nonaktif). Empty/no-data state, error state, hover state, active/selected state: TIDAK TERVERIFIKASI. Filter/sort/search, pagination/load more/infinite scroll: tidak ada yang terverifikasi di situs ini (tidak ada di catatan).
## 9. ALUR (jika ada)
- Alur yang teramati live: buka URL → boot loader muncul → aset dimuat (code/models/textures/audio/font/data) → macet di 70% → tombol boot tetap nonaktif. Alur TIDAK PERNAH berlanjut melewati titik ini dalam observasi mana pun.
- Alur setelah boot (masuk dunia 3D, berjalan, hold-to-interact, menonton film): TIDAK TERVERIFIKASI. Jangan karang langkah-langkahnya.
- Tidak ada form, keranjang, checkout, atau pencarian yang terverifikasi di situs ini.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (sesi browser research dan Fase 0). Ukuran viewport persis tidak tercatat di file sumber — jangan dikarang.
- Layout tablet dan mobile BELUM TERVERIFIKASI — tidak ada viewport tablet/mobile yang tersedia, dan situs tidak pernah melewati boot di ukuran mana pun. Jangan asumsikan layout mobile dari layout desktop.

## 11. YANG TIDAK ADA
- Tidak ada header/nav konvensional, menu, atau footer yang terverifikasi di situs ini (tidak ada yang terlihat melewati boot loader).
- Tidak ada form apa pun yang terverifikasi (tidak ada form kontak, pencarian, signup newsletter, login).
- Tidak ada tombol CTA konvensional yang terverifikasi di luar tombol boot "Boot Cinder Works Press.EXE (with sound) — ENTER to boot" dan kontrol "▶ Watch the film" (capture).
- Tidak ada popup, modal, atau banner persetujuan cookie yang terverifikasi selama kunjungan (tidak pernah melewati boot).
- Tidak ada newsletter, langganan, akun/login, keranjang, checkout, atau harga yang terverifikasi.
- Tidak ada pagination, "load more", atau infinite scroll yang terverifikasi.
- Tidak ada halaman legal (Privacy/Terms) yang terverifikasi — tidak ada tautan legal yang bisa dicapai.
- Checklist Fase 0 yang tidak ada/tidak terverifikasi: peta situs, halaman di balik login/paywall (tidak ada yang terlihat), empty/no-data state, error state, filter/sort/search, pagination — semuanya TIDAK TERVERIFIKASI, bukan dipastikan tidak ada.

## 12. YANG BELUM PASTI
- KONFLIK 23 Nov 2026 (observer browser): boot TIDAK macet di 70% — boot selesai "100% READY" ~45 detik setelah tab dibuka, dengan "GPU WEBGPU OK" (bukan "GPU WEBGL2 (FALLBACK) OK"), "Decoding audio 34/34", dan counter shader "Compiling shaders 120/125 → 246/250 → 407/408". Klaim §1/§7/§8 lama (macet 70%, WEBGL2 fallback, tombol boot nonaktif) dibantah observasi ini dan perlu diperbarui; pengalaman setelah boot tetap BELUM TERAMATI (sound-gated — perlu keputusan Jo).
- JENIS SITUS — tidak terverifikasi; situs tidak dimuat melewati boot screen saat Fase 0 (macet di 70% pada dua percobaan, termasuk setelah reload, total ~2 menit).
- PETA SITUS — tidak diketahui; tidak ada halaman atau menu yang bisa dicapai; tidak ada URL yang bisa diverifikasi selain homepage itu sendiri.
- ISI DUNIA 3D — tidak terverifikasi live; yang diketahui hanya dari CSSDA capture (gang neon, robot ber-headphone, chip "Hold to dance — 2.7 m to go", kontrol "EN / SOUND OFF / ▶ Watch the film", scene kedua "Walk to the monument — 23 m to go"). Urutan scene, jumlah scene, teks lain, dan isi [MUSEUM] dan [MONUMENT] TIDAK DIKETAHUI.
- Apakah boot loader akhirnya selesai jika ditunggu lebih lama — tidak terverifikasi; dua percobaan berhenti di 70% setelah total ~2 menit. Mungkin situs memang berat/lambat, mungkin gagal memuat di browser ini — tidak bisa dipastikan.
- Bahasa (kontrol "EN" di capture mengisyaratkan pemilih bahasa, tapi bahasa lain yang tersedia tidak terverifikasi), tema gelap/terang (dunia 3D gelap by design; toggle tema tidak terverifikasi), dan konten lebih lanjut — semuanya tidak bisa diverifikasi karena boot tidak pernah selesai.
- Layout tablet/mobile — belum terverifikasi.
- Semua hex di §3 adalah perkiraan visual dari deskripsi/catatan, bukan nilai dari stylesheet.
- Nama font tidak dipublikasikan — "monospace di loader" dan "logo bergaya graffiti" adalah deskripsi gaya yang teramati, bukan nama font.
- Dunia WebGL TIDAK BISA direplikasi 1:1 dari catatan tertulis — replika meniru boot loader terminal + representasi scene dari catatan; representasi itu adalah pendekatan, bukan WebGL asli. Lihat laporan perbedaan.
- Foto/3D berhak cipta: tidak ada aset asli yang bisa dipakai ulang — replika memakai pengganti (siluet/gradien) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Konten dinamis: angka loading (6/24, 10/48, 70%) adalah snapshot saat observasi — nilai yang bergerak, bukan angka tetap.
