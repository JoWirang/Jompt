# SPESIFIKASI REPLIKA — Axis Collective Nine
# URL: https://axiscollectivenine.example
# JENIS SITUS: Company profile / landing page (studio kreatif; index satu halaman + halaman terpisah)
# Tanggal observasi: 22 Nov 2026, 14:44–15:02 WIB (research) dan 19:17–19:30 WIB (Fase 0)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/cssda-research-2026-11-22.md bagian 6
# (observasi live) dan ~/workspace/replika-website/cssda-fase-0-batch1-2026-11-22.md
# bagian 06 (Fase 0). Semua teks disalin verbatim dalam Bahasa Jerman — JANGAN diterjemahkan.

---

## 1. IDENTITAS
- Nama situs: Axis Collective Nine
- URL: https://axiscollectivenine.example
- JENIS SITUS: Company profile / landing page — studio kreatif (Tokyo, didirikan 2010 sebagai HIVE&COMB). Index satu halaman + halaman terpisah (Contact dan halaman detail episode). Bukan toko, bukan blog, bukan portofolio biasa, bukan SaaS.
- Tagline: "Wahr, Gut, Schön"
- Tanggal observasi: 22 Nov 2026
- Penghargaan (data CSSDA, BUKAN teks di situs — jangan ditampilkan sebagai isi situs): Website of the Day 16 Nov 2026; UI 8.35, UX 8.20, Innovation 8.38, judge 8.31; category Agency; tags Typographic, Video & Sound, WebGL. Japan.

## 2. PETA SITUS
- Arsitektur: INDEX SATU HALAMAN + HALAMAN TERPISAH. Tidak ada login, paywall, atau langganan.
- Halaman utama (ditiru dulu): Homepage — https://axiscollectivenine.example — index satu halaman dengan section Introduction (scene carousel), Epilogue, Episode, Credits.
- Halaman 2: Contact — https://axiscollectivenine.example (terverifikasi). Dicapai dari "Contact" di top bar dan di bottom bar.
- Halaman 3+: halaman detail episode di bawah /episode/<slug>/, mis. /episode/aurin/ (terverifikasi). 17 episode tercantum (lihat §7.5). Replikasi dulu: satu episode (Aurin).
- Hierarki: homepage halaman primer; Contact dan halaman episode halaman sekunder. Urutan replikasi: Home, lalu Contact, lalu satu episode (Aurin).
- Tautan eksternal: tidak ada yang terverifikasi dari catatan observasi — jangan ditambah.
- Sifat konten: STATIS di balik intro loading animasi (0–100%) dan toggle suara on/off (audio). Bahasa: Jerman saja, tidak ada pengalih bahasa. Mode gelap (hitam) saja, tidak ada toggle gelap/terang. Tidak ada video, peta, atau 3D yang terkonfirmasi (selain pengalaman WebGL itu sendiri — lihat §12).

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: hitam nyaris pekat ~#050505–#0A0A0A (perkiraan)
- Latar loader: hitam ~#000000–#050505 (perkiraan)
- Objek 3D / tipografi besar: putih ~#FFFFFF
- Teks utama: putih ~#FFFFFF
- Teks sekunder/navigasi: putih/abu terang ~#CCCCCC–#FFFFFF (perkiraan) — teks navigasi kecil berwarna terang di atas hitam
- Aksen warna: warna fotografi (foto-foto kecil yang melayang: rumah hutan, meja beton) — warna berasal dari foto, bukan dari aksen UI
- Tidak ada aksen warna UI yang terkonfirmasi (tidak ada warna aksen seperti oranye/merah yang tercatat).

## 4. TIPOGRAFI
- Dua gaya huruf yang teramati:
  1. Serif kecil — dipakai untuk motto/kutipan, mis. "Behold, all things new." di loader dan tagline "Wahr, Gut, Schön".
  2. Grotesque kecil — dipakai untuk navigasi (top bar dan bottom bar) dan label section.
- Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai serif kecil + grotesque kecil yang mirip.
- Tipografi besar "Axis Collective Nine" dibawa oleh objek 3D putih (lihat §7.3) — bentuk persis hurufnya (berat, outline/solid) tidak terverifikasi dari catatan.
- Radius sudut: tidak ada yang terkonfirmasi — jangan ditambah.
- Bayangan: tidak ada yang terkonfirmasi.
- Divider/garis pemisah: tidak ada yang terkonfirmasi dari catatan.

## 5. LAYOUT UMUM
- Full-bleed: kanvas nyaris-hitam memenuhi viewport, dengan foto-foto kecil melayang di atasnya.
- Top bar: satu baris, minimal. Kiri: "( Axis Collective Nine ) Wahr, Gut, Schön"; tengah: "Index"; kanan: "Contact".
- Bottom bar: satu baris. Item berurutan: "Intro" / "Episode" / "TDM" / "TDM Corporate" / "Scene" / "Close" / "Contact".
- Tidak ada informasi terverifikasi tentang: lebar maksimum/container, padding sisi, jarak antar-section, perilaku header saat scroll (fixed atau tidak), atau perubahan layout saat scroll — semua itu masuk §12.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah, sesuai yang terkonfirmasi di DOM/catatan):
1. Loader (setiap kali halaman dimuat)
2. Top bar: "( Axis Collective Nine ) Wahr, Gut, Schön" | "Index" | "Contact"
3. Kanvas utama: objek 3D putih besar membawa tipografi "Axis Collective Nine" + foto-foto kecil melayang (rumah hutan, meja beton)
4. Bottom bar: Intro / Episode / TDM / TDM Corporate / Scene / Close / Contact
5. Section "Introduction" — scene carousel (Scene 01–07) + toggle "Sound On"
6. Section "Epilogue"
7. Section "Episode" — daftar chapter (17 episode)
8. Section "Credits"
9. Footer: "© 2025 Axis Collective Nine" + tautan legal (label tautan tidak terekam — lihat §12)

Halaman Contact (/contact/): halaman terpisah — isi detailnya TIDAK terekam (lihat §12); hanya keberadaan halaman dan URL-nya yang terverifikasi.

Halaman episode (/episode/aurin/): halaman detail episode Aurin — isi detailnya TIDAK terekam (lihat §12); hanya keberadaan halaman dan URL-nya yang terverifikasi.

## 7. PER SECTION
### 7.1 Loader
- Latar: hitam.
- Teks kiri-bawah: baris serif kecil "Behold, all things new."
- Teks kanan-bawah: "( 0 % )" — kurung dengan spasi di dalam, seperti tertulis.
- Perilaku teramati: loader dimuat SANGAT lambat — hanya mencapai 1% setelah ~10 detik (aset WebGL berat). Persen akhir 100% dan tampilan setelah loader selesai TIDAK teramati dalam sesi ini (situs tidak pernah melewati loader di sesi observasi live).
- TIDAK ADA yang terkonfirmasi selain dua baris teks di atas: tidak ada logo, progress bar, spinner, atau teks lain yang tercatat di loader.
- Catatan: karena situs live tidak pernah melewati loader dalam sesi observasi, SEMUA isi di bawah ini (kanvas, section Introduction, Epilogue, Episode, Credits) berasal dari (a) tangkapan CSSDA atas situs yang dimaksud dan (b) struktur DOM yang termuat — bukan dari pengamatan visual langsung halaman yang sudah termuat penuh. Lihat §12.

### 7.2 Top bar
- Satu baris, minimal, di atas kanvas.
- Kiri: "( Axis Collective Nine ) Wahr, Gut, Schön" — tanda kurung dan spasi seperti tertulis.
- Tengah: "Index"
- Kanan: "Contact" (tautan ke /contact/)
- Tidak ada elemen lain yang terkonfirmasi di top bar (tidak ada logo terpisah, jam, tombol CTA, pencarian, atau ikon).

### 7.3 Kanvas utama (homepage)
- Kanvas nyaris-hitam dengan foto-foto kecil melayang. Foto yang teridentifikasi dari tangkapan CSSDA: rumah hutan dan meja beton. (Foto-foto lain yang melayang tidak teridentifikasi satu per satu — lihat §12.)
- Objek 3D putih besar membawa tipografi "Axis Collective Nine".
- TIDAK ADA teks lain yang terkonfirmasi di kanvas selain "Axis Collective Nine" dan isi top bar / bottom bar.

### 7.4 Bottom bar
- Satu baris di bawah kanvas. Item berurutan, persis:
  "Intro" / "Episode" / "TDM" / "TDM Corporate" / "Scene" / "Close" / "Contact"
- Arti/fungsi tiap item (mis. apa itu "TDM" atau "TDM Corporate", dan ke mana tiap item menaut) TIDAK terekam — lihat §12. Jangan ditebak, jangan diberi tautan karangan.

### 7.5 Section "Introduction" — scene carousel
- Section bernama "Introduction" dengan scene carousel berisi Scene 01–07.
- Daftar scene, verbatim (termasuk pengulangan kata yang tampak di catatan — JANGAN diperbaiki):
  - Scene 01: Overture
  - Scene 02: A Moment of Quiet
  - Scene 03: Forest (Day) Day
  - Scene 04: Forest (Night) Night
  - Scene 05: An Open Field Day
  - Scene 06: Open Field Sunset
  - Scene 07: Rain Rainy Day
- Scene-scene ini adalah state waktu/hari/pencahayaan (siang/malam, senja, hujan).
- Toggle: "Sound On" (toggle suara on/off).
- Teks pengantar/isi lain di section Introduction TIDAK terekam — lihat §12.
- Model interaksi yang tercatat: carousel scene (scene berganti; satu scene tampil pada satu waktu). Kontrol carousel persisnya (panah, dot, klik nama scene) TIDAK terekam — lihat §12.

### 7.6 Section "Epilogue"
- Section bernama "Epilogue". Isi teksnya TIDAK terekam — lihat §12.

### 7.7 Section "Episode"
- Section bernama "Episode" dengan item chapter — 17 episode tercantum, verbatim, berurutan seperti tercatat:
  1. Aurin
  2. Otto Archer
  3. B&C Casa
  4. Brann
  5. Dillan Scoff
  6. Donal Jude
  7. Jean Provin
  8. Konrad Grell
  9. Mujo
  10. Richard Neuman
  11. Richard Sapp
  12. Shiro Kurahana
  13. The Desk Group
  14. Tom Sacks
  15. UMS
  16. Vitro
  17. Vitsø
- Halaman detail tiap episode di bawah /episode/<slug>/, mis. /episode/aurin/ (terverifikasi).
- Deskripsi, gambar, tanggal, atau teks lain per episode TIDAK terekam — lihat §12.

### 7.8 Section "Credits"
- Section bernama "Credits". Nama yang terekam, verbatim:
  - Akio Fujimara
  - Ryota Wanabe
  - Masaki Yamano
  - dst. ("etc." di catatan — nama-nama lain TIDAK terekam)
- Peran tiap nama (mis. siapa sutradara, siapa desainer) TIDAK terekam — lihat §12.

### 7.9 Footer
- Baris copyright: "© 2025 Axis Collective Nine"
- Tautan legal: ada, tetapi label dan URL-nya TIDAK terekam — lihat §12.
- Tidak ada teks footer lain yang terkonfirmasi (tidak ada alamat, email, telepon, atau tautan sosial media yang tercatat).

### 7.10 Halaman Contact (/contact/)
- Halaman terpisah, URL terverifikasi: https://axiscollectivenine.example
- Isi halaman (teks, form, alamat, email, telepon) TIDAK terekam — lihat §12.

### 7.11 Halaman episode Aurin (/episode/aurin/)
- Halaman detail episode, URL terverifikasi: https://axiscollectivenine.example
- Isi halaman (teks, gambar, deskripsi episode) TIDAK terekam — lihat §12.

## 8. KOMPONEN & INTERAKSI
- Loader: animasi persen "( 0 % )" → naik sangat lambat (1% setelah ~10 detik); penyelesaian ke 100% tidak teramati. (Catatan 23 Nov: klaim ini TIDAK terverifikasi di observasi live batch 24 — tidak ada teks preloader yang terlihat; lihat §8A baris 12 dan §12.)
- Scene carousel (Introduction): 7 scene dengan state waktu/hari/pencahayaan; scene berganti (carousel). Kontrol persisnya tidak terekam.
- Toggle "Sound On": toggle suara on/off (audio). Isi audio, perilaku saat off, dan apakah ada kontrol volume TIDAK terekam.
- Pengalaman WebGL scene/waktu-hari dengan suara adalah interaksi PENENTU situs ini. Pengalaman WebGL itu TIDAK bisa direplikasi 1:1 dari catatan tertulis — replika meniru struktur, teks, dan carousel scene dari catatan; catat jujur di laporan beda bagian mana yang tidak bisa direplikasi 1:1.
- Foto-foto kecil melayang di kanvas: posisi/animasi persisnya tidak terekam (apakah melayang mengikuti mouse, mengikuti scroll, atau statis — tidak terverifikasi).
- Objek 3D putih "Axis Collective Nine": bentuk, rotasi, dan interaksinya tidak terekam secara detail.
- State komponen: loading state teramati (loader). Empty/no-data state, error state, hover state, active/selected state, disabled state: tidak ada yang terverifikasi. Filter/sort/search, pagination, "load more", infinite scroll: tidak ada yang terkonfirmasi.
- Animasi scramble/glitch: tidak ada yang terkonfirmasi di situs ini.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 11 gerakan. Belum teramati: 10 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Layar hitam saat load (tanpa teks preloader) | load | Halaman terbuka ke layar hampir sepenuhnya hitam — hanya header "( Axis Collective Nine ) Wahr, Gut, Schön" kiri atas dan "Contact" kanan atas yang terlihat; masih hitam setelah tunggu 5 detik; gambar pesisir/kabin pertama terlihat setelah ~10 detik; baru bisa dipakai (header + gambar) dari titik itu; layar hitam ~10 detik ini perilaku load sungguhan, bukan load gagal | ~10 detik hingga gambar pertama terlihat; easing tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 24) |
| 2 | Diam saat istirahat (tanpa gerakan kontinu) | — | Setelah gambar settle, tidak ada gerakan kontinu — dua screenshot berjarak 5 detik identik | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 24) |
| 3 | Sekuens foto besar digerakkan scroll + smear vertikal | scroll | Scroll vertikal menggerakkan sekuens foto besar (kabin → handuk terlipat → kain berkerut → close-up wajah → mesin cuci); saat scroll, gambar mencoreng menjadi streak/distorsi vertikal yang kuat; settle tajam ~2–4 detik setelah scroll berhenti; header tetap fixed | ~2–4 detik hingga settle setelah scroll berhenti; easing tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 24) |
| 4 | Scroll halaman "Prologue" (teks + kolase muncul) | scroll | Scroll di halaman "Prologue" berbeda dari homepage: scroll vertikal normal, teks dan gambar kolase sekadar muncul saat scroll | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 24) |
| 5 | Label "Index" muncul saat hover | hover | Hover kontrol "Index" di tengah atas membuat label "Index" muncul (sebelumnya tersembunyi) | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 24) |
| 6 | Hover "Contact" — tanpa perubahan terlihat | hover | Hover "Contact" tidak menunjukkan perubahan terlihat | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 24) |
| 7 | Item menu meredup saat hover | hover | Di menu, item yang di-hover (mis. "About") meredup menjadi abu-abu | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 24) |
| 8 | Menu "Index" terbuka seketika (tanpa entrance bertahap) | klik | Klik "Index" seketika membuka menu hitam penuh — "Home Prologue Episode Scene Epilogue About Partner Belong Gestalting", "Close", "Contact", "Setting", "Axis Collective Nine" — statis selama 3 detik, tidak ada entrance bertahap yang teramati | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 24) |
| 9 | Navigasi ke /prologue/ — layar hitam lalu teks muncul | klik | Klik "Prologue" bernavigasi ke /prologue/; layar kembali hitam dan heading "( Prologue ) Where Gestalting begins" plus body text muncul setelah ~5 detik | ~5 detik hingga heading + teks muncul; easing tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 24) |
| 10 | Tautan proyek homepage tidak pernah terlihat di layar | load/scroll | Tautan proyek ada di struktur halaman tetapi tidak pernah terlihat di layar | tidak tercatat | Terverifikasi (sumber: observasi live 23 Nov 2026, batch 24) |
| 11 | Toggle "Sound On" | klik | Toggle suara on/off (audio); isi audio, perilaku saat off, dan apakah ada kontrol volume tidak terekam | tidak tercatat | Terverifikasi (sumber: riset) |
| 12 | Loader persen "( 0 % )" + "Behold, all things new." | load | Klaim lama: loader hitam dengan baris serif kecil "Behold, all things new." kiri-bawah dan persen "( 0 % )" kanan-bawah yang naik sangat lambat (1% setelah ~10 detik). Observasi live 23 Nov 2026 (batch 24): tidak ada teks preloader yang terlihat — halaman terbuka hitam dengan hanya header yang terlihat | tidak tercatat | TIDAK terverifikasi di observasi |
| 13 | Pergantian scene carousel (7 scene) | klik | 7 scene dengan state waktu/hari/pencahayaan (Overture, A Moment of Quiet, Forest Day/Night, Open Field Day/Sunset, Rain); kontrol persis pergantian scene tidak terekam | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: catat kontrol scene (panah/dot/klik nama) dan apakah scene berganti otomatis atau diklik |
| 14 | Foto-foto kecil melayang di kanvas | mouse | Foto kecil (rumah hutan, meja beton) di kanvas hitam; posisi/animasi persisnya tidak terekam — apakah melayang mengikuti mouse, mengikuti scroll, atau statis tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: gerakkan mouse/scroll dan catat apakah foto melayang |
| 15 | Objek 3D putih "Axis Collective Nine" | mouse | Objek 3D putih besar membawa tipografi "Axis Collective Nine"; bentuk, rotasi, dan interaksinya tidak terekam detail | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: catat bentuk, rotasi, dan interaksi objek 3D |
| 16 | Animasi scramble/glitch | load | Tidak ada scramble/glitch yang terkonfirmasi di situs ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: cek apakah ada teks scramble/glitch |
| 17 | Perilaku klik tautan proyek homepage | klik | Tautan proyek ada di struktur halaman tetapi tidak pernah terlihat di layar, sehingga perilaku kliknya tidak bisa diuji | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: temukan cara menampilkan tautan proyek lalu klik dan catat tujuannya |
| 18 | Panel Contact | klik | Panel/halaman Contact belum diobservasi isinya | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "Contact" dan catat isi + perilaku panel/halaman |
| 19 | Tombol "Setting" di menu | klik | Tombol "Setting" terlihat di menu tetapi perilakunya belum diobservasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "Setting" dan catat apa yang terjadi |
| 20 | Footer/bawah homepage | scroll | Footer/bawah homepage belum teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll ke bawah homepage dan catat footer |
| 21 | Halaman Episode / Scene / Epilogue | klik | Halaman Episode, Scene, dan Epilogue belum diobservasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka tiap halaman dari menu dan catat isi + animasinya |
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian yang terkonfirmasi di situs ini.
- Navigasi yang terkonfirmasi: "Contact" (top bar dan bottom bar) → /contact/; "Index" (top bar) — tujuannya tidak terekam; item bottom bar — tujuannya tidak terekam; item Episode → /episode/<slug>/.
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (viewport browser sesi observasi; ukuran persis tidak tercatat). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop.
- Apakah ada menu hamburger di mobile BELUM TERVERIFIKASI.

## 11. YANG TIDAK ADA
- Tidak ada pengalih bahasa (Bahasa Jerman saja).
- Tidak ada toggle gelap/terang (gelap/hitam saja).
- Tidak ada video, peta, atau 3D yang terkonfirmasi — selain pengalaman WebGL itu sendiri.
- Tidak ada form, keranjang, checkout, harga, popup, banner cookie, newsletter, login, komentar, atau tombol "back to top" yang terkonfirmasi di catatan.
- Tidak ada harga, tanggal acara, atau statistik lain yang tercatat di situs ini.

## 12. YANG BELUM PASTI
- Revisi 23 Nov 2026 (observasi live batch 24): klaim loader persen "( 0 % )" + "Behold, all things new." TIDAK terverifikasi di observasi — tidak ada teks preloader yang terlihat; halaman hitam ~10 detik dengan hanya header terlihat, lalu gambar muncul (lihat §8A baris 12). Homepage bisa disangka load gagal — layar hitam ~10 detik adalah perilaku load sungguhan.
- Homepage yang teramati 23 Nov 2026 adalah sekuens foto besar yang digerakkan scroll (dengan smear vertikal saat scroll), bukan kanvas objek 3D "Axis Collective Nine" + foto kecil melayang seperti dicatat di §7.3 — objek 3D dan foto melayang belum teramati ulang; jangan diklaim tidak ada.
- Tautan proyek ada di struktur halaman tetapi tidak pernah terlihat di layar (terverifikasi, batch 24); perilaku kliknya belum teramati.
- Tidak ada video yang teramati di homepage maupun halaman Prologue (batch 24).
- Perilaku klik tautan proyek homepage, panel Contact, tombol "Setting", footer/bawah homepage, dan halaman Episode / Scene / Epilogue belum teramati (batch 24).
- Situs live TIDAK PERNAH melewati loader dalam sesi observasi (hanya 1% setelah ~10 detik). Semua isi di §7.3–§7.9 berasal dari tangkapan CSSDA dan struktur DOM — bukan pengamatan visual langsung halaman yang termuat penuh. Perlu observasi ulang dengan koneksi/waktu muat yang cukup untuk memverifikasi tampilan kanvas, posisi foto melayang, dan isi tiap section secara visual.
- Isi teks section "Introduction" selain nama scene dan toggle "Sound On" — tidak terekam.
- Isi teks section "Epilogue" — tidak terekam sama sekali.
- Deskripsi/gambar/tanggal tiap episode (termasuk Aurin) — tidak terekam.
- Isi halaman Contact — tidak terekam sama sekali (teks, form, alamat, email, telepon).
- Label dan URL tautan legal di footer — ada, tetapi tidak terekam.
- Peran tiap nama di Credits (Akio Fujimara, Ryota Wanabe, Masaki Yamano, dst.) — tidak terekam; nama-nama selain ketiga itu juga tidak terekam.
- Arti/fungsi item bottom bar "TDM", "TDM Corporate", "Scene", "Close" — tidak terekam; jangan ditebak.
- Tujuan tautan "Index" di top bar — tidak terekam.
- Kontrol carousel scene yang persis (panah/dot/klik nama) — tidak terekam.
- Foto-foto melayang selain rumah hutan dan meja beton — tidak teridentifikasi.
- Bentuk persis tipografi "Axis Collective Nine" pada objek 3D (berat, outline/solid, ukuran) — tidak terverifikasi.
- Perilaku top bar / bottom bar saat scroll (fixed atau tidak) — tidak terverifikasi.
- Layout tablet/mobile — belum terverifikasi.
- Hex adalah perkiraan visual dari tangkapan CSSDA dan deskripsi observasi, bukan nilai dari stylesheet.
- Foto berhak cipta: foto-foto kecil (rumah hutan, meja beton) dan semua foto episode tidak bisa disalin mentah — replika memakai pengganti yang paling mirip (siluet/gradien) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Skor award (UI 8.35, UX 8.20, Innovation 8.38, judge 8.31, WOTD 16 Nov 2026) adalah data CSSDA, bukan teks di situs — jangan ditampilkan sebagai isi situs.
