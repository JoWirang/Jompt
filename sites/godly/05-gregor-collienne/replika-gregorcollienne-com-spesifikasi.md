# SPESIFIKASI REPLIKA — Sora Takahashi House
# URL: https://soratakahashihouse.example
# JENIS SITUS: Portfolio (fotografer)
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: design-prompts/godly-research-2026-11-22.md bagian "5. Sora Takahashi House"
# dan replika-website/godly-fase-0-batch1-2026-11-22.md bagian "05. Sora Takahashi House".
# Sora Takahashi House detail: https://soratakahashihouse.example
# (337.7K impressions, 2.4K outbound; Style: Typographic, Minimal, Clean, Large Type,
# Editorial; Type: Portfolio; Plesk, Tailwind CSS, Nginx).

---

## 1. IDENTITAS
- Nama situs: Sora Takahashi House
- URL: https://soratakahashihouse.example
- JENIS SITUS: Portfolio (fotografer) — galeri karya foto, halaman proyek/detail, halaman kontak. Bukan toko, bukan blog, bukan SaaS, bukan company profile.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN. Tidak ada login, paywall, atau langganan di mana pun.
- Halaman utama (ditiru dulu): Overview / homepage — https://soratakahashihouse.example — berupa grid foto besar; tiap foto menaut ke tampilan proyek/detail.
- Halaman 2: WORK — dicapai dari navigasi atas. URL persis halaman WORK tidak tercatat dalam observasi ini (lihat section 12).
- Halaman 3: CONTACT ME — dicapai dari navigasi atas. URL persis halaman CONTACT ME tidak tercatat dalam observasi ini (lihat section 12).
- Halaman proyek/detail: tiap foto di homepage menaut ke tampilan proyek/detail. URL dan isi tiap halaman proyek/detail tidak tercatat dalam observasi ini (lihat section 12).
- Tautan eksternal: Picturegram dan Linkline (tautan eksternal dari navigasi atas). URL persis kedua profil tidak tercatat dalam observasi ini (lihat section 12).
- Hierarki: homepage/Overview halaman primer; WORK dan CONTACT ME halaman sekunder; halaman proyek/detail adalah anak dari homepage (dicapai lewat foto di grid).
- Urutan replikasi: homepage/Overview, lalu Work, lalu Contact.
- Sifat konten: STATIS (fotografi statis, banyak gambar, tanpa harga/feed). Tidak ada harga live, stok, feed, atau data API. Tidak ada video, audio, peta, 3D, atau embed di homepage. Bahasa: Inggris saja, tidak ada pengalih bahasa. Tema terang/off-white, tanpa toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: warm off-white/cream ~#F5F0E6–#F2EDE3 (perkiraan)
- Teks utama / wordmark: hitam ~#111111–#000000 (perkiraan)
- Teks UI sekunder (nav, label kecil): hitam ~#111111 (perkiraan) — tidak ada warna aksen yang tercatat
- Foto: warna foto asli (editorial, lanskap, dua kuda, kursi, wanita berbaju merah) — tidak bisa disalin mentah (berhak cipta); di replika diganti kotak warna/gradien dengan label nama file shoot yang tercatat
- Tidak ada warna aksen lain yang tercatat dalam observasi ini.

## 4. TIPOGRAFI
- Dua keluarga font (nama font tidak dipublikasikan — jangan karang nama font):
  1. Display: heavy condensed grotesque, huruf kapital semua, BERAT BOLD/HEAVY (teramati) — dipakai untuk wordmark raksasa "Sora Takahashi House".
  2. UI: small sans, huruf kapital semua, ukuran kecil — dipakai untuk semua teks UI (WELCOME, OVERVIEW, WORK, CONTACT ME, IN, LI, © 2026, GRID, LIST).
- Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai condensed grotesque bold + small sans yang mirip.
- Radius sudut: tidak tercatat dalam observasi ini (lihat section 12).
- Bayangan: tidak tercatat dalam observasi ini (lihat section 12).
- Garis pemisah: tidak tercatat dalam observasi ini (lihat section 12).

## 5. LAYOUT UMUM
- Homepage: kolase foto persegi panjang yang tersebar/mengambang (scattered, floating collage) dengan berbagai ukuran dan rotasi, di atas latar warm off-white/cream. Tidak ada header bar yang terlihat di hero.
- Wordmark raksasa "Sora Takahashi House" di tengah, di atas kolase foto.
- Tanda "+" kecil di tengah atas.
- Teks "WELCOME" di kiri-atas.
- Navigasi atas: OVERVIEW / WORK, CONTACT ME, tautan IN / LI.
- Baris "© 2026" — tidak ada footer yang terlihat selain baris © di tampilan hero.
- Toggle tampilan GRID / LIST di homepage.
- Lebar maksimum, padding sisi, dan jarak antar-section tidak tercatat dalam observasi ini (lihat section 12).

## 6. URUTAN SECTION PER HALAMAN
Homepage / Overview (atas ke bawah):
1. Teks "WELCOME" (kiri-atas) + navigasi atas (OVERVIEW / WORK, CONTACT ME, IN / LI) + tanda "+" kecil (tengah atas)
2. Kolase foto mengambang + wordmark raksasa "Sora Takahashi House" di tengah di atasnya
3. Toggle tampilan GRID / LIST
4. Daftar gambar panjang (grid foto besar; tiap foto menaut ke tampilan proyek/detail)
5. Baris "© 2026"
Halaman WORK: urutan section tidak tercatat dalam observasi ini (lihat section 12).
Halaman CONTACT ME: urutan section tidak tercatat dalam observasi ini (lihat section 12).

## 7. PER SECTION
### 7.1 Header / navigasi (semua halaman)
- Tidak ada header bar yang terlihat di hero.
- Teks kiri-atas: "WELCOME".
- Menu navigasi atas, berurutan: "OVERVIEW" / "WORK", "CONTACT ME".
- Tautan sosial eksternal: "IN" (Linkline) dan "LI" (tautan kedua tercatat sebagai "LI" dalam struktur halaman — bentuk persisnya mengikuti catatan; lihat section 12).
- OVERVIEW adalah homepage — https://soratakahashihouse.example
- Tidak ada: kolom pencarian, tombol CTA, ikon keranjang/akun, pengalih bahasa, jam live, hamburger (tidak tercatat).
- Perilaku header saat scroll tidak tercatat dalam observasi ini (lihat section 12).

### 7.2 Hero / kolase (homepage)
- Latar: warm off-white/cream.
- Kolase foto persegi panjang yang tersebar/mengambang dengan berbagai ukuran dan rotasi. Isi foto yang tercatat: editorial portraits, landscape, dua kuda, kursi, wanita berbaju merah.
- Wordmark raksasa hitam condensed bold uppercase, di tengah, di atas kolase: "Sora Takahashi House".
- Tanda "+" kecil di tengah atas.
- Teks "WELCOME" kiri-atas.
- Tombol: TIDAK ADA tombol CTA di hero — tidak ada tombol apa pun yang tercatat selain toggle GRID / LIST (lihat §7.3).
- Live, kolase yang sama muncul tapi gambar dimuat secara lazy (beberapa masih pending/0×0 di screenshot).

### 7.3 Toggle tampilan GRID / LIST (homepage)
- Toggle tampilan "GRID" / "LIST" di homepage.
- GRID menampilkan grid foto besar; LIST menampilkan daftar gambar. Tiap foto menaut ke tampilan proyek/detail.
- State default toggle (GRID atau LIST) tidak tercatat dalam observasi ini (lihat section 12).
- Tampilan LIST: daftar gambar panjang yang dinamai berdasarkan shoot/tanggal. Nama-nama yang tercatat dalam struktur halaman (verbatim, sesuai catatan):
  - "04"
  - "05"
  - "06"
  - "ST_18-01_VIF…"
  - "_DSC…"
  - "21-07_APULIA"
  - "24-07_LAGO DI GARDA"
  - "25-08_LANDES"
  - "22-08_ADRIA"
  - "19-04_LANZAROTE"
- Daftar lengkap (jumlah total gambar, urutan lengkap, dan nama-nama lain) tidak tercatat dalam observasi ini (lihat section 12).

### 7.4 Daftar gambar / grid foto (homepage)
- Grid foto besar; tiap foto menaut ke tampilan proyek/detail.
- Foto-foto dinamai berdasarkan shoot/tanggal (lihat nama-nama di §7.3).
- Caption foto tidak tercatat dalam observasi ini (lihat section 12).
- Jumlah total foto tidak tercatat dalam observasi ini (lihat section 12).

### 7.5 Halaman WORK
- Isi halaman WORK tidak tercatat dalam observasi ini (lihat section 12). Jangan dikarang.
- Yang tercatat: WORK dicapai dari navigasi atas; homepage berupa grid foto besar dan tiap foto menaut ke tampilan proyek/detail.

### 7.6 Halaman CONTACT ME
- Isi halaman CONTACT ME tidak tercatat dalam observasi ini (lihat section 12). Jangan dikarang.
- Yang tercatat: CONTACT ME dicapai dari navigasi atas.
- Alamat email, nomor telepon, alamat, atau form kontak tidak tercatat dalam observasi ini (lihat section 12).

### 7.7 Footer / baris ©
- Baris "© 2026" terlihat di tampilan hero.
- Tidak ada footer yang terlihat selain baris © di tampilan hero.
- Tautan legal, kredit, alamat, atau teks footer lain tidak tercatat dalam observasi ini (lihat section 12).

## 8. KOMPONEN & INTERAKSI
- Kolase mengambang/parallax: interaksi berupa kolase mengambang/parallax TERSIRAT saat scroll/mouse. Sifat pastinya (parallax saat scroll vs mengikuti mouse, jarak gerak, kecepatan) tidak tercatat dalam observasi ini (lihat section 12) — jangan ditebak lebih jauh dari "mengambang/parallax tersirat".
- Toggle GRID / LIST: mengubah tampilan daftar gambar antara grid foto besar dan daftar (list). Perilaku persis animasi/transisinya tidak tercatat (lihat section 12).
- Foto → proyek/detail: tiap foto menaut ke tampilan proyek/detail. Isi tampilan proyek/detail tidak tercatat (lihat section 12).
- Gambar dimuat secara lazy (live, beberapa masih pending/0×0 di screenshot).
- Loader/preloader: tidak tercatat dalam observasi ini — tidak ada loader yang dicatat; jangan tambahkan loader karangan (lihat section 12).
- Animasi teks scramble/glitch: tidak tercatat di situs ini.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 8 gerakan. Belum teramati: 3 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Load halaman / lazy-load gambar | auto (load) | Saat tiba halaman kosong krem pucat, teks lengkap di DOM tetapi 0 gambar ter-decode; setelah ~5 detik kolase muncul (11 gambar ter-decode); tidak ada preloader bernama yang terlihat; apakah ada fade-in saat gambar muncul tidak tercatat | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 19) |
| 2 | Kolase melayang terikat scroll (parallax) | scroll | Hero adalah sekuens panjang terikat scroll: nama "Sora Takahashi House" tetap di tengah sementara foto-foto melayang ke atas dengan kecepatan berbeda dan foto baru masuk dari bawah (mis. wanita di dekat jendela berjeruji biru, pemandangan pantai, still life beri merah); apakah kolase juga mengikuti mouse tidak tercatat | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 19) |
| 3 | Toggle GRID / LIST | klik | Mengubah tampilan daftar gambar antara grid foto besar dan daftar (list); animasi/transisi persisnya tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "LIST" tidak bisa dites (klik ditolak sebagai covered saat scroll ke bawah); uji dari posisi atas tanpa scroll |
| 4 | Foto → tampilan focus/detail (hover/klik) | hover / klik | Hover foto tengah (wanita di dekat jendela berjeruji biru) tidak menghasilkan perubahan terlihat — tanpa zoom, caption, atau overlay; klik foto bernavigasi ke tampilan focus/detail https://soratakahashihouse.example (judul berubah menjadi "Sora Takahashi House - Focus"); tidak ada modal atau carousel yang teramati; isi tampilan focus tidak tercatat lebih jauh | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 19) |
| 5 | Animasi teks scramble/glitch | auto | Tidak ada teks scramble/glitch yang teramati di situs ini | tidak tercatat | BELUM TERAMATI — tidak ada scramble/glitch yang teramati di sesi ini (perlu observasi ulang untuk memastikan) |
| 6 | Gerakan kontinu di atas (marquee/video/counter) | auto | Tidak ada gerakan kontinu yang teramati di atas; sampel piksel 5 detik menunjukkan kolase statis | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 19 — tidak teramati di sesi ini, bukan berarti tidak ada) |
| 7 | Header/footer hilang saat scroll | scroll | Header/footer (OVERVIEW / WORK, CONTACT ME, IN / LI, GRID / LIST, "© Copyright 2026") terlihat di atas, tidak terlihat di tengah scroll | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, batch 19) |
| 8 | Reveal teks sambutan saat scroll | scroll | Teks sambutan di DOM — "WELCOME. I'M Sora Takahashi House, A PHOTOGRAPHER BASED IN BELGIUM, WORKING ACROSS PORTRAITS, FINE ART AND VISUAL STORYTELLING…" — tidak tercapai secara visual di sesi ini; perilaku reveal-nya tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll lebih jauh sampai teks sambutan terlihat dan catat perilaku reveal-nya |
- Filter/sort/pencarian: tidak tercatat di situs ini (selain toggle GRID / LIST).
- Pagination, "load more", infinite scroll: tidak tercatat di situs ini.
- State komponen: loading state teramati sebagian (gambar lazy, beberapa masih pending/0×0). Empty/no-data state, error state, hover state, active/selected state, disabled state: tidak tercatat dalam observasi ini (lihat section 12).
- Tautan eksternal: Picturegram dan Linkline (eksternal). URL persis tidak tercatat (lihat section 12).
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini. Satu-satunya alur adalah navigasi: klik OVERVIEW → homepage; klik WORK → halaman Work; klik CONTACT ME → halaman Contact; klik foto → tampilan proyek/detail; klik IN / LI → profil eksternal (Picturegram/Linkline).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Ukuran viewport observasi tidak tercatat dalam observasi ini (lihat section 12).
- Layout desktop, tablet, dan mobile BELUM TERVERIFIKASI — jangan ditebak dari catatan yang ada. (Tidak ada menu hamburger yang tercatat; apakah muncul di mobile BELUM TERVERIFIKASI.)

## 11. YANG TIDAK ADA
- Tidak ada harga/feed di homepage (fotografi statis, banyak gambar, tanpa harga/feed).
- Tidak ada video, audio, peta, 3D, atau embed di homepage.
- Tidak ada login/paywall.
- Tidak ada toggle gelap/terang (tema terang/off-white saja).
- Tidak ada pengalih bahasa (Inggris saja).
- Tidak ada footer yang terlihat selain baris © di tampilan hero.
- Tidak ada form, popup, modal, banner cookie, newsletter, keranjang, checkout, pagination, "load more", atau infinite scroll yang tercatat di situs ini.
- Tidak ada tombol CTA di hero yang tercatat (selain toggle GRID / LIST).

## 12. YANG BELUM PASTI
- Loader/preloader: tidak ada loader yang tercatat dalam observasi ini — apakah situs ini punya loader, dan seperti apa bentuknya, BELUM TERVERIFIKASI. Jangan tambahkan loader karangan. Observasi live 23 Nov 2026 (batch 19): tidak ada preloader bernama yang terlihat; halaman kosong krem pucat ~5 detik lalu kolase muncul (11 gambar ter-decode).
- URL persis halaman WORK dan halaman CONTACT ME — tidak tercatat; hanya diketahui keduanya dicapai dari navigasi atas.
- Isi halaman WORK dan halaman CONTACT ME — tidak tercatat sama sekali (tidak ada teks, gambar, email, telepon, alamat, atau form yang tercatat). Replika membangun kedua halaman hanya dengan navigasi dan penanda "[Content not recorded in observation]" — jangan dikarang.
- Isi dan URL tiap halaman proyek/detail (tampilan yang dibuka saat foto diklik) — tidak tercatat.
- URL persis profil Picturegram dan Linkline — tidak tercatat; hanya diketahui keduanya tautan eksternal dari navigasi atas.
- Tautan "LI" — catatan struktur halaman menulis tautan "IN / LI"; bentuk persis dan tujuan tautan "LI" tidak tercatat lebih jauh.
- Daftar gambar lengkap: hanya 10 nama yang tercatat ("04", "05", "06", "ST_18-01_VIF…", "_DSC…", "21-07_APULIA", "24-07_LAGO DI GARDA", "25-08_LANDES", "22-08_ADRIA", "19-04_LANZAROTE"). Jumlah total gambar, urutan lengkap, dan nama-nama lain tidak tercatat. Tanda "…" pada "ST_18-01_VIF…" dan "_DSC…" ADA di catatan (nama terpotong di struktur halaman) — jangan dilengkapi dengan tebakan.
- State default toggle GRID / LIST — tidak tercatat.
- Sifat pasti efek mengambang/parallax kolase (scroll vs mouse, jarak, kecepatan) — hanya "tersirat"; tidak tercatat detailnya. Observasi live 23 Nov 2026 (batch 19): parallax terikat scroll terverifikasi (foto melayang ke atas dengan kecepatan berbeda, nama tetap di tengah); apakah kolase juga mengikuti mouse BELUM teramati — drift mousemove di replika tetap asumsi, bukan hasil observasi (konflik dengan laporan beda item 6).
- Posisi persis tiap elemen (nav, WELCOME, "+", © 2026, toggle GRID / LIST) di luar yang tertulis di section 5 dan 7 — tidak tercatat lebih detail.
- Radius sudut, bayangan, garis pemisah, lebar maksimum, padding sisi, jarak antar-section — tidak tercatat.
- Hover state, active/selected state (mis. apakah OVERVIEW ditandai aktif di homepage), empty/no-data state, error state, disabled state — tidak tercatat.
- Perilaku header saat scroll (fixed? hilang? menyusut?) — tidak tercatat. Observasi live 23 Nov 2026 (batch 19): header/footer terlihat di atas, tidak terlihat di tengah scroll (detail transisi tidak tercatat).
- Caption foto dan jumlah total foto — tidak tercatat.
- Layout tablet/mobile — belum terverifikasi.
- Ukuran viewport observasi — tidak tercatat.
- Foto berhak cipta: semua foto (editorial portraits, landscape, dua kuda, kursi, wanita berbaju merah, dan seluruh daftar shoot) tidak bisa disalin mentah — replika memakai pengganti kotak warna/gradien dengan label nama file shoot yang tercatat, dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Sora Takahashi House detail page (https://soratakahashihouse.example): 337.7K impressions, 2.4K outbound; Style: Typographic, Minimal, Clean, Large Type, Editorial; Type: Portfolio; Plesk, Tailwind CSS, Nginx — angka dan label ini berasal dari halaman Sora Takahashi House, bukan dari situs live itu sendiri.
