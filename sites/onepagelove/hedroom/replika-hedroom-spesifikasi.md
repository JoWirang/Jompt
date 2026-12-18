# SPESIFIKASI REPLIKA — SignalOps Studio (signalopsstudio.example)
# URL: https://signalopsstudio.example
# JENIS SITUS: Lainnya — platform komunitas musik/audio-artist (artist, rilisan,
# "artifacts") dengan aplikasi di balik login; homepage adalah pengalaman scroll
# eksperimental. Pilihan jenis terdekat: community / SaaS landing page.
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 — LIVE NOT VERIFIED (fetch live site
# ditolak 429 rate-limit; audit Tole dari halaman galeri One Page Love + case study
# desainer). Fase 0: 22 Nov 2026, 21:20–21:27 WIB (browser, live).
# Catatan: TIDAK ADA hex atau nama font yang dipublikasikan untuk situs ini —
# tidak ada hex yang diklaim di mana pun di bawah ini kecuali perkiraan visual
# yang ditandai eksplisit. Warna dan tipografi dideskripsikan, bukan dihitung.
# Sumber: ~/workspace/handoff-tole-98-sites/one-page-love/29-hedroom/prompt.md
# (catatan Fase 1 Tole) dan
# ~/workspace/replika-website-tole/onepagelove-fase-0-batch-2026-11-22.md
# (Fase 0, bagian 7. SignalOps Studio).
# PENTING: bila catatan Tole bertentangan dengan Fase 0, FASE 0 YANG MENANG.
# Scene kanvas homepage TIDAK TERLIHAT ter-render di browser Fase 0 — replika
# TIDAK mengarang scene visual itu (lihat section 12).

---

## 1. IDENTITAS
- Nama situs: SignalOps Studio (ditulis "SignalOps Studio" di header dan halaman login)
- URL: https://signalopsstudio.example
- JENIS SITUS: Lainnya — platform komunitas musik/audio-artist. Artist, rilisan, dan "artifacts"; aplikasi/komunitas ada di balik login. Homepage adalah pengalaman scroll eksperimental ("Scroll to Explore"). Pilihan jenis terdekat: community / SaaS landing page.
- Maker (dari galeri One Page Love, bukan dari live site): David McGillivray (Think with Your Eyes). Entri galeri: One Page Love — Published 15 Oct 2026, Updated 14 Oct 2026; "We spotlighted this site in Love Letter #95".
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 — LIVE NOT VERIFIED; Fase 0: 22 Nov 2026, 21:20–21:27 WIB (browser live).
- Sumber observasi: catatan Fase 1 Tole ditulis dari halaman galeri One Page Love (https://signalopsstudio.example) dan case study desainer (dmcg.co/work/SignalOps Studio) karena fetch live site ditolak 429 — TIDAK ADA satu pun copy live site yang terverifikasi di catatan Tole. Fase 0 membuka live site di browser dan mencatat header, prompt scroll, tombol artifact, paragraf intro, dan halaman login seperti teramati.

## 2. PETA SITUS
- Arsitektur: SATU HALAMAN PUBLIK + HALAMAN LOGIN. Bukan situs multi-page.
- Homepage: https://signalopsstudio.example — pengalaman scroll eksperimental, tanpa H1, tanpa footer.
- Header (terverifikasi di Fase 0, browser live): hanya tiga elemen — "SignalOps Studio" (kiri), "Login" dan "Join" (kanan). Tidak ada menu nav lain, tidak ada dropdown, tidak ada tautan sitemap.
- Halaman login: /login?mode=login — heading "Welcome to SignalOps Studio", tab Login/Join, field Email dan Password, "Forgot password ?", "Send Magic Link", "Submit →". Tidak dimasuki saat observasi (tidak ada sign-in). Aplikasi/komunitas di balik login tidak teramati isinya dan tidak dibangun.
- Tombol artifact di homepage (MOTE002, MOTE106, MOTE087, "1", "Padded", "Apollo", "Snap", "Attraction", "2", "WOOD", "Futura", "Only You", "September", "Is it True?") tampaknya adalah pintu masuk ke aplikasi/komunitas, BUKAN halaman publik terpisah — tidak ada URL tujuan yang tercatat, dan tidak ada halaman tujuan yang dibangun.
- Tanpa footer, tanpa tautan sitemap, tanpa halaman publik lain yang ditemukan dari homepage.
- Urutan replikasi (per Fase 0): homepage, lalu Login (/login?mode=login). Pada pass ini yang dibangun: homepage (SignalOps Studio/index.html) + login (SignalOps Studio/login.html).
- Sifat konten: terasa dinamis/eksperimental — kanvas yang digerakkan scroll ("Scroll to Explore"). Audio adalah subjek situs (artist/rilisan) tapi TIDAK ADA audio player terlihat di homepage publik. Tidak ada video, peta, atau 3D yang terkonfirmasi ter-render di browser Fase 0. Bahasa: Inggris saja seperti yang teramati — tidak ditemukan pemilih bahasa. Tema: terang (latar sebagian besar putih), tanpa toggle gelap/terang.
- Konsep produk menurut case study desainer (BUKAN dari live site — lihat section 12): homepage menampilkan "continuous conveyor of curated artifacts" sebagai pintu masuk menemukan musik; setiap user mendapat Listening Room ("a blank canvas that can be arranged however they like"); Artifact Studio adalah tempat tiap artifact dibuat dan dikustomisasi; tiap artifact adalah "a self-contained, interactive object that responds to the music it contains". Konsep ini TIDAK teramati live di homepage — yang teramati live hanyalah tombol-tombol artifact (lihat section 7.3).

## 3. PALET WARNA
- TIDAK ADA hex yang dipublikasikan untuk situs ini (dinyatakan eksplisit di catatan Tole: "no hex codes or font names are published for this site"). Tidak ada hex third-party reported.
- Latar: putih / sebagian besar putih — TERAMATI di Fase 0 (area kanvas ter-render sebagian besar putih kosong di screenshot). Perkiraan visual: #ffffff.
- Teks: gelap di atas putih (teks "Scroll to Explore", tombol artifact, dan paragraf intro terbaca di atas latar putih). Perkiraan visual: near-black #111111 — PERKIRAAN VISUAL, bukan nilai dari stylesheet.
- Warna lain: TIDAK TERAMATI ter-render di Fase 0. Galeri One Page Love mendeskripsikan lingkungan 3D putih dengan "soft neon-coloured light forms" (cahaya neon lembut — pink, cyan, violet — sebagai cahaya, bukan flat fill) — deskripsi galeri saja, BUKAN hasil observasi live, dan TIDAK ter-render di browser Fase 0. Tidak ada hex untuk bentuk cahaya itu; jangan dikarang.
- Tidak ada warna aksen lain yang teramati; tidak ada gradien yang teramati.

## 4. TIPOGRAFI
- TIDAK ADA nama font yang dipublikasikan untuk situs ini — jangan karang nama font.
- Yang teramati (Fase 0): presentasi minimal dan sparse; wordmark "SignalOps Studio" di header; teks kecil "Scroll to Explore" dengan panah; label tombol artifact pendek; paragraf intro teks isi biasa.
- Berat font: TIDAK tercatat — jangan klaim light/regular/medium/bold. Di replika dipakai sans-serif sistem dengan berat normal (400) untuk teks isi dan 500 untuk wordmark — ini pendekatan replika, bukan hasil observasi (lihat laporan verifikasi).
- Ukuran relatif: "Scroll to Explore" kecil; paragraf intro ukuran isi biasa; tidak ada H1 besar di homepage. Ukuran piksel persis TIDAK tercatat.
- Alignment: "Scroll to Explore" terpusat di area kanvas (seperti teramati); paragraf intro — alignment persis TIDAK tercatat.
- Radius sudut, bayangan, garis pemisah: TIDAK tercatat di kedua sumber — lihat section 12.

## 5. LAYOUT UMUM
- Full-bleed: homepage adalah pengalaman scroll satu halaman penuh; area kanvas menempati sebagian besar viewport awal (teramati sebagai area putih kosong yang besar).
- Header satu baris: "SignalOps Studio" kiri, "Login" dan "Join" kanan.
- Urutan vertikal yang teramati: header → area kanvas dengan prompt "Scroll to Explore" → (setelah scroll) tombol-tombol artifact → paragraf intro.
- Tanpa footer, tanpa kolom, tanpa container sempit yang teramati.
- Lebar maksimum, padding sisi, jarak antar-section: TIDAK tercatat — lihat section 12.
- Tidak ada garis pemisah, kartu, atau panel yang teramati di homepage publik.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — HANYA dari Fase 0 (observasi live):
1. Header — "SignalOps Studio", "Login", "Join"
2. Area kanvas / hero — prompt "Scroll to Explore" dengan panah; scene 3D/visual TIDAK TERLIHAT ter-render (area sebagian besar putih kosong)
3. Tombol artifact — MOTE002, MOTE106, MOTE087, "1", "Padded", "Apollo", "Snap", "Attraction", "2", "WOOD", "Futura", "Only You", "September", "Is it True?" (terungkap setelah scroll)
4. Paragraf intro — "Welcome to the home of artists…" (terungkap saat scroll)
5. TIDAK ADA footer, TIDAK ADA section lain.

Halaman login (/login?mode=login) — dari Fase 0:
1. Header — sama seperti homepage
2. Heading "Welcome to SignalOps Studio"
3. Tab Login / Join
4. Field Email, field Password
5. "Forgot password ?", "Send Magic Link", "Submit →"
6. Catatan: 3 gambar di halaman login gagal dimuat di browser Fase 0 (posisi dan isi TIDAK tercatat).

YANG TIDAK DIBANGUN (sengaja, mengikuti Fase 0 — lihat section 12): section "conveyor", "Listening Room", dan "Artifact Studio" dari generation prompt Tole (format lama) TIDAK teramati live sebagai section homepage dan TIDAK dibangun sebagai section; footer dengan credit line "SignalOps Studio — conceived, designed and built in-house under Think with Your Eyes" TIDAK dibangun karena Fase 0 menyatakan TIDAK ADA footer.

## 7. PER SECTION
### 7.1 Header (homepage dan login — sama)
- Kiri: "SignalOps Studio" (dengan tanda ™).
- Kanan: "Login" dan "Join" — hanya dua tautan/teks ini. Urutan: "Login" lalu "Join".
- Tidak ada: menu nav lain, dropdown, kolom pencarian, ikon keranjang/akun, pengalih bahasa, toggle gelap/terang.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat — lihat section 12.
- "Login" mengarah ke /login?mode=login. Tujuan "Join" TIDAK tercatat langsung; halaman login memiliki tab Login/Join, jadi "Join" diperlakukan sebagai halaman login yang sama dengan tab Join aktif (mode=join) — ini inferensi, dicatat di section 12.

### 7.2 Area kanvas / hero (homepage)
- TIDAK ADA teks H1 di homepage — jangan karang H1.
- Satu-satunya teks hero (verbatim): "Scroll to Explore" dengan panah.
- Scene visual: TIDAK TERLIHAT ter-render di browser Fase 0 — area sebagian besar putih kosong di screenshot; hanya header, prompt scroll, dan (setelah scroll) tombol artifact serta teks intro yang terlihat. Deskripsi galeri tentang lingkungan 3D putih (pixelated sculptures, low-poly objects, soft neon light forms) TIDAK terkonfirmasi ter-render di sini.
- TIDAK ADA tombol CTA di hero selain prompt scroll itu sendiri.
- TIDAK ADA subhead, statistik, atau teks lain di area hero.
- Loader/preloader: TIDAK tercatat di kedua sumber — lihat section 12.

### 7.3 Tombol artifact (homepage, terungkap setelah scroll)
- Daftar label persis, dalam urutan seperti tercantum di Fase 0:
  - MOTE002
  - MOTE106
  - MOTE087
  - 1
  - Padded
  - Apollo
  - Snap
  - Attraction
  - 2
  - WOOD
  - Futura
  - Only You
  - September
  - Is it True?
- Jumlah: 14 tombol/label.
- Sifat: tampaknya pintu masuk ke aplikasi/komunitas, bukan halaman publik terpisah. TIDAK ADA URL tujuan yang tercatat — di replika dibangun sebagai tombol/label tanpa halaman tujuan yang dikarang.
- Posisi persis tiap tombol di dalam area kanvas, ukuran, dan gaya visual persis TIDAK tercatat — lihat section 12.
- TIDAK ADA audio player di sekitar tombol-tombol ini di homepage publik — jangan dibangun sebagai pemutar audio.

### 7.4 Paragraf intro (homepage, terungkap saat scroll)
- Paragraf lengkap, verbatim (dari Fase 0, observasi live):
  > "Welcome to the home of artists who think in sounds, textures, and systems. In the SignalOps Studio, each artist grows one living world, collecting pieces that talk to each other. The rooms change as the music changes, the works, artifacts, people, and sounds are connected in a living ecosystem. SignalOps Studio is an artist-first space that turns albums into worlds, not files. There are two ways in: as an artist, to build your world; and as a listener, to wander it. Every artifact inside SignalOps Studio points back to its source and its community. Every sound, image, and voice belongs to a room that continues to grow. What you'll find inside is never finished, and never closed."
- Tidak ada judul/heading di atas paragraf ini yang tercatat.
- Posisi persis (di bawah tombol artifact, setelah scroll) mengikuti urutan teramati Fase 0.

### 7.5 Halaman login (/login?mode=login)
- Heading (verbatim): "Welcome to SignalOps Studio"
- Tab: "Login" dan "Join" (dua tab).
- Field: "Email" dan "Password" (dua field, dalam urutan itu).
- Elemen lain (verbatim): "Forgot password ?", "Send Magic Link", "Submit →".
- Placeholder field, label wajib/opsional, pesan error: TIDAK tercatat — lihat section 12.
- TIDAK dimasuki saat observasi — jangan bangun logika login; form statis saja.
- Catatan: 3 gambar di halaman login gagal dimuat di browser Fase 0 — posisi dan isi TIDAK tercatat; di replika ditandai dengan penanda (lihat section 12).
- TIDAK ADA footer di halaman login yang tercatat.

### 7.6 Konsep produk dari case study desainer (BUKAN section live — dicatat untuk konteks, JANGAN dibangun sebagai section homepage)
- Kutipan verbatim dari case study (dmcg.co/work/SignalOps Studio), copy desainer yang dipublikasikan — BUKAN copy live site:
  - "The homepage features a continuous conveyor of curated artifacts, serving as an entry point for discovering music across the platform."
  - "Each artifact is a self-contained, interactive object that responds to the music it contains."
  - "Every user gets a Listening Room, essentially a blank canvas that can be arranged however they like."
  - "The Artifact Studio is where each piece is created and customized."
  - "SignalOps Studio is a space for people making music to share what they're working on, without having to package everything as a finished release. Fragments, loops, experiments and finished tracks all have a place."
  - "Inspired by the freedom and individual expression of the early web, SignalOps Studio lets users create customizable, audio-reactive artifacts and arrange them freely in their own Listening Room."
  - Produk "conceived, designed and built in-house under Think with Your Eyes, the Design Office's incubator for independent projects."
- Kutipan-kutipan ini MENDESKRIPSIKAN konsep produk; tidak satu pun terverifikasi sebagai teks yang tampil di live homepage 22 Nov 2026. Karena Fase 0 (live) tidak menemukan section-section itu di homepage, kutipan ini TIDAK dibangun sebagai section — konflik ini dicatat di section 12.

## 8. KOMPONEN & INTERAKSI
- Header: tiga elemen teks ("SignalOps Studio", "Login", "Join"); "Login" → /login?mode=login.
- Prompt scroll: "Scroll to Explore" dengan panah — teks statis yang teramati; perilaku animasi panah TIDAK tercatat.
- Kanvas scroll: "Scroll to Explore" mengisyaratkan pengalaman yang digerakkan scroll (scroll-driven), tapi scene-nya TIDAK TERLIHAT ter-render di Fase 0 — pilot 22 Nov 2026 mengamati artifact ter-render (drift pelan + morph pola pixel) namun scroll/PageDown/drag TIDAK menghasilkan perubahan; model interaksi kanvas TIDAK terverifikasi; replika TIDAK membangun animasi kanvas/3D apa pun.
- Tombol artifact (14): 14 artifact adalah elemen <button>; pilot 22 Nov 2026: artifact muncul ~6 detik setelah load dan klik MOTE002 membuka stream playback (latar hitam, disc membesar, bar playback) — lihat §8A baris 3, 6–7; di replika tombol tidak mengarah ke mana pun (tidak ada halaman tujuan yang dikarang).
- Tab Login/Join di halaman login: dua tab; perilaku ganti tab TIDAK terverifikasi rinci (apakah field berubah saat tab Join?) — di replika tab hanya mengganti status aktif, field tetap Email + Password seperti tercatat.
- Form login: field Email + Password, "Forgot password ?", "Send Magic Link", "Submit →" — semuanya statis di replika; TIDAK ADA logika login, TIDAK ADA pengiriman form.
- TIDAK ADA: audio player, carousel, accordion, filter/sort/pencarian, pagination, "load more", infinite scroll, slider, counter, modal, popup, banner cookie, newsletter — di homepage publik.
- Animasi yang DIREKOMENDASIKAN generation prompt Tole (format lama) — conveyor bergerak terus dan berhenti saat hover, artifact berdenyut dan bereaksi terhadap musik saat diputar, patung pixelated berputar pelan, section fade-in saat scroll, mute control, path prefers-reduced-motion — TIDAK SATU PUN terverifikasi live dan TIDAK dibangun; itu rekomendasi audit lama, BUKAN situs asli (lihat section 12).

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 8 gerakan. Belum teramati: 10 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Artifact melayang / drift pelan | auto (saat load) | Tiga artifact yang terlihat (orb hijau-kuning, trapezoid biru, disc pixel abu-abu) bergeser pelan beberapa px antar stills | tidak tercatat | Terverifikasi (sumber: inspeksi animasi pilot 22 Nov 2026) |
| 2 | Pola pixel disc berubah / flicker | auto (terus-menerus) | Pola pixel internal disc abu-abu berubah — kotak abu-abu tersusun ulang, pola silang terbentuk kemudian | tidak tercatat | Terverifikasi (sumber: inspeksi animasi pilot 22 Nov 2026) |
| 3 | Artifact muncul setelah load | auto (saat load) | Saat load ruangan putih kosong (header + dua dot kecil di tengah); setelah ~6 detik tiga artifact melayang muncul | ~6 detik hingga muncul (dari stills); easing tidak tercatat | Terverifikasi (sumber: inspeksi animasi pilot 22 Nov 2026) |
| 4 | Indikator scroll — dot bergerak | auto (terus-menerus) | Kanan bawah: garis vertikal bertitik di atas outline pill dengan dua dot; posisi dot berubah antar stills (dot bergerak/memudar sepanjang garis) | tidak tercatat | Terverifikasi (sumber: inspeksi animasi pilot 22 Nov 2026) |
| 5 | Hover artifact: kursor bundar putih + label | hover | Kursor bundar putih ~100 px muncul di pointer dan label muncul kiri bawah ("mike MOTE002", menggantikan "Scroll to Explore") | tidak tercatat | Terverifikasi (sumber: inspeksi animasi pilot 22 Nov 2026) |
| 6 | Klik artifact → stream playback | klik | Klik MOTE002: latar putih→hitam; disc pixel membesar ke ~580 px di tengah; orb hijau pindah ke pojok kiri atas dan membesar; artifact lain keluar dari frame; bar playback muncul di tengah bawah ("■ ❚❚ MOTE002 00:00", Stop, Pause, Close X kanan atas) | tidak tercatat | Terverifikasi (sumber: inspeksi animasi pilot 22 Nov 2026) |
| 7 | Stream playback berjalan | auto (setelah klik) | Timer maju (00:00 → 00:08 selama ~4–8 detik tunggu); pola pixel/noise disc terus berubah; kotak putih kecil melayang di sekitar disc | 00:00 → 00:08 selama ~4–8 detik (dari stills); easing tidak tercatat | Terverifikasi (sumber: inspeksi animasi pilot 22 Nov 2026) |
| 8 | Tutup stream → ruangan kembali | klik (Close X) | Ruangan kembali putih; paragraf intro ("SignalOps Studio is a home for your music…") dan header fade-in dari hampir putih/opacity rendah (pucat di still tepat setelah tutup, hitam penuh setelah ~4 detik); artifact kembali lebih besar (disc ~440 px vs ~380 px saat load pertama) | ~2–4 detik (dari stills 4 detik); easing tidak tercatat | Terverifikasi (sumber: inspeksi animasi pilot 22 Nov 2026) |
| 9 | Tombol artifact terungkap setelah scroll | scroll | 14 tombol/label artifact terlihat setelah pengunjung menggulir | tidak tercatat | TIDAK terverifikasi di observasi (sumber: Fase 0; dibantah pilot 22 Nov 2026 — scroll/PageDown/drag tidak menghasilkan perubahan, artifact muncul ~6 detik setelah load; lihat §12) |
| 10 | Paragraf intro terungkap saat scroll | scroll | Paragraf intro "Welcome to the home of artists…" terlihat setelah scroll | tidak tercatat | TIDAK terverifikasi di observasi (sumber: Fase 0; dibantah pilot 22 Nov 2026 — scroll tidak menghasilkan perubahan, paragraf baru terlihat setelah tutup stream dengan fade-in ~2–4 detik; lihat §12) |
| 11 | Kamera 3D bergerak pelan mengikuti scroll | scroll | Lingkungan 3D putih (patung pixelated, objek low-poly, cahaya neon lembut) bergerak pelan saat pengunjung menggulir | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole — galeri One Page Love + case study desainer; live tidak terverifikasi, Fase 0: scene tidak ter-render; pilot 22 Nov 2026: scroll tidak menghasilkan perubahan) |
| 12 | Conveyor artifact bergerak terus + berhenti saat hover | auto | Conveyor artifact bergerak terus-menerus dan berhenti saat kursor di atasnya | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole — galeri One Page Love + case study desainer; live tidak terverifikasi) |
| 13 | Artifact berdenyut + bereaksi terhadap musik | auto | Tiap artifact berdenyut dan bereaksi visual terhadap musiknya saat diputar | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole — galeri One Page Love + case study desainer; live tidak terverifikasi; pilot 22 Nov 2026 mengamati drift + morph pola, bukan denyut/reaksi musik, dan tidak ada audio yang teramati) |
| 14 | Patung pixelated berputar sangat pelan | auto | Patung pixelated di lingkungan 3D berputar sangat pelan terus-menerus | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole — galeri One Page Love + case study desainer; live tidak terverifikasi; pilot 22 Nov 2026 mengamati drift + morph pola, bukan rotasi) |
| 15 | Section fade-in saat scroll | scroll | Section muncul dengan fade-in saat digulir | tidak tercatat | TIDAK terverifikasi di observasi (sumber: catatan Tole / generation prompt lama — klaim, bukan fakta; pilot 22 Nov 2026: scroll tidak menghasilkan perubahan, fade-in hanya teramati setelah tutup stream) |
| 16 | Scene kanvas ter-render + bergerak saat scroll | scroll | Scene kanvas/3D homepage ter-render dan bergerak mengikuti scroll | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: pilot 22 Nov 2026 mengamati artifact ter-render (drift + morph) tapi scroll/PageDown/drag tidak menghasilkan perubahan dan tidak ada <canvas> di tampilan DOM; catat bagaimana "Scroll to Explore" seharusnya menggerakkan kamera dan apakah scene memakai <canvas>/WebGL |
| 17 | Animasi panah "Scroll to Explore" | auto | Panah di samping teks "Scroll to Explore" bergerak/berdenyut | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati panah di hero, catat apakah panah bergerak |
| 18 | Tab Login/Join berganti tampilan | klik | Klik tab Join mengubah tampilan form login | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tab Join di halaman login, catat apakah field berubah |
- State komponen (kosong/loading/error/hover/aktif/nonaktif): TIDAK tercatat di kedua sumber.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di homepage publik.
- Satu-satunya alur yang teramati: navigasi header — klik "Login" → halaman login (/login?mode=login); klik tombol artifact → (tujuan tidak tercatat; kemungkinan aplikasi yang di-gate, tidak dimasuki).
- Alur login: TIDAK dimasuki saat observasi; langkah-langkah setelah "Submit →" TIDAK tercatat. Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (browser Fase 0; text fetch Tole gagal 429). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Perilaku kanvas/scene 3D di viewport kecil TIDAK terverifikasi — scene-nya bahkan tidak ter-render di desktop pada Fase 0.
- Generation prompt Tole (format lama) meminta conveyor menumpuk vertikal di lebar 390 px — itu rekomendasi audit, BUKAN observasi; replika TIDAK membangun layout mobile khusus dari rekomendasi itu. Replika memakai fallback responsif dasar (tombol membungkus, padding menyempit) yang ditandai sebagai asumsi, bukan hasil observasi.

## 11. YANG TIDAK ADA
- TIDAK ADA teks H1 di homepage — hanya "Scroll to Explore" dengan panah.
- TIDAK ADA footer di homepage maupun (seperti tercatat) di halaman login; TIDAK ADA tautan sitemap, TIDAK ADA halaman publik lain dari homepage.
- TIDAK ADA tombol CTA di hero selain prompt scroll.
- TIDAK ADA audio player di homepage publik (audio adalah subjek situs, tapi tidak ada pemutar yang terlihat).
- TIDAK ADA testimonial/quote di homepage.
- TIDAK ADA pengalih bahasa; TIDAK ADA toggle gelap/terang.
- TIDAK ADA form, kolom pencarian, keranjang, checkout, popup, modal, banner cookie, atau newsletter di homepage publik.
- TIDAK ADA video, peta, atau 3D yang terkonfirmasi ter-render di homepage publik (Fase 0).
- TIDAK ADA section "conveyor", "Listening Room", atau "Artifact Studio" yang teramati live di homepage — dan TIDAK ADA footer dengan credit line — meskipun generation prompt Tole (format lama) memerintahkan membangunnya. Aturan Moy melarang menambah elemen yang tidak ada di situs live: replika TIDAK membangunnya. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.
- Aplikasi/komunitas di balik login tidak dibangun; hanya tampilan luar halaman login yang direplikasi.

## 12. YANG BELUM PASTI
- CRITICAL — Scene kanvas homepage TIDAK TERLIHAT ter-render di browser Fase 0 (area sebagian besar putih kosong di screenshot; hanya header, prompt scroll, dan setelah scroll tombol artifact + teks intro yang terlihat). Galeri mendeskripsikan lingkungan 3D putih dengan pixelated sculptures, low-poly objects, dan soft neon light forms — deskripsi itu TIDAK terkonfirmasi ter-render. Replika TIDAK mengarang scene visual itu; area kanvas dibangun sebagai area putih dengan prompt "Scroll to Explore" + penanda. Perlu observasi ulang live (browser dengan WebGL) untuk memastikan apakah scene memang gagal render di lingkungan itu atau memang tampil putih/sparse.
- KONFLIK TOLE-vs-FASE 0 (build mengikuti Fase 0): catatan Tole menyatakan live site TIDAK terverifikasi (429) dan merekomendasikan membangun dari konsep (conveyor + Listening Room + Artifact Studio + footer credit + animasi + mute control + reduced-motion + stacking 390 px). Fase 0 (browser live, 22 Nov 2026) menemukan homepage yang jauh lebih sederhana — header 3 elemen, "Scroll to Explore", 14 tombol artifact, satu paragraf intro, TANPA footer, TANPA H1, dan kanvas yang tidak ter-render. Build mengikuti Fase 0. Perlu cek ulang live untuk memastikan apakah section konsep (conveyor/Listening Room/Studio) memang tidak ada di homepage live, atau hanya tidak terlihat di screenshot Fase 0.
- KONFLIK PILOT 22 Nov 2026 vs FASE 0 (pemicu scroll): Fase 0 mencatat tombol artifact dan paragraf intro terungkap setelah scroll; pilot inspeksi animasi 22 Nov 2026 menemukan scroll/PageDown/drag TIDAK menghasilkan perubahan apa pun — artifact muncul ~6 detik setelah load, dan paragraf intro baru terlihat (fade-in ~2–4 detik) setelah menutup stream MOTE002. Pemicu scroll untuk kedua elemen itu TIDAK terverifikasi di observasi pilot (lihat §8A baris 9–10); perlu observasi ulang untuk memastikan apakah scroll memang tidak menggerakkan kamera/ruangan atau hanya tidak berfungsi di browser pilot. DevTools tidak bisa dibuka di browser pilot, jadi semua keyframes/durasi/easing tetap tidak tercatat kecuali yang ditiming dari stills (§8A baris 3, 7, 8).
- KONFLIK KUTIPAN CASE STUDY vs LIVE: kutipan case study di section 7.6 adalah copy desainer yang dipublikasikan, BUKAN copy live site — tidak satu pun terverifikasi tampil di homepage live 22 Nov 2026.
- Posisi persis, ukuran, dan gaya visual tiap tombol artifact (MOTE002, dst.) TIDAK tercatat — hanya label dan urutannya yang tercantum di Fase 0. Di replika tombol ditampilkan sebagai deretan label (chip) di bawah area kanvas — penempatan ini pendekatan, bukan hasil observasi.
- Alignment, ukuran, dan posisi persis paragraf intro TIDAK tercatat.
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat.
- Tujuan "Join" TIDAK tercatat langsung — diperlakukan sebagai halaman login dengan tab Join (mode=join); inferensi, bukan observasi.
- Field tab Join: apakah form tab Join berbeda dari tab Login (mis. field tambahan)? TIDAK tercatat — di replika kedua tab menampilkan field Email + Password yang sama.
- Placeholder field, label wajib/opsional, pesan error form login TIDAK tercatat.
- 3 gambar di halaman login gagal dimuat di Fase 0 — posisi dan isi TIDAK tercatat; di replika hanya ditandai dengan penanda.
- Judul halaman (title tag) TIDAK tercatat di kedua sumber.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.
- Semua nilai hex: TIDAK ADA yang dipublikasikan — nilai #ffffff / #111111 di section 3 adalah PERKIRAAN VISUAL dari screenshot Fase 0, bukan nilai stylesheet. Tidak ada nama font yang dipublikasikan.
- Radius sudut, bayangan, garis pemisah, lebar maksimum, padding sisi, jarak antar-section: TIDAK tercatat.
- Layout tablet/mobile: belum terverifikasi. Halaman di balik login (aplikasi/komunitas, Listening Room, Artifact Studio): isi tidak teramati, tidak dibangun.
- Konten dinamis: daftar artifact (MOTE002, dst.) adalah snapshot observasi 22 Nov 2026 — kemungkinan berubah; nilai yang ditampilkan adalah snapshot, bukan live.
- Foto/gambar berhak cipta: scene 3D, patung pixelated, dan objek low-poly TIDAK bisa disalin — replika tidak membangun scene itu sama sekali dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — dicatat di laporan verifikasi.
