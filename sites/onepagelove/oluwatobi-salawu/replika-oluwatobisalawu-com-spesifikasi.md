# SPESIFIKASI REPLIKA — Henrik Solberg Group (henriksolberggroup.example)
# URL: https://henriksolberggroup.example
# JENIS SITUS: Portfolio (multi-page: homepage + Project archive 41 proyek)
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: onepagelove-research-2-2026-11-22.md (section "=== 10. Henrik Solberg Group ===") dan
# onepagelove-fase-0-batch2-2026-11-22.md (entri 10. Henrik Solberg Group).

---

## 1. IDENTITAS
- Nama situs: Henrik Solberg Group
- URL: https://henriksolberggroup.example
- JENIS SITUS: Portfolio — full-stack engineer di London; layout kolom tunggal terpusat dengan anotasi tulisan tangan, doodle, ticker kuning, dan interaksi playful. Bukan toko, bukan blog, bukan SaaS.
- Judul halaman: tidak terekam verbatim saat observasi — lihat section 12.
- Tanggal observasi: 22 Nov 2026
- One Page Love: "Henrik Solberg Group is a full-stack engineer who built a portfolio to look and feel like his 10 year old self when he first started coding. Its centered single-column layout mixes playful handwritten annotations, doodles, a yellow news ticker and playful interactions such as 'Boring mode,' a light switch and an interactive drawing wall." Tech: Next.js, React, shadcn/ui, Tailwind CSS; One Page Love lists Typefaces: Caveat, Instrument Serif, Inter; Category: Personal, Portfolio; Style: Fun, Illustrative, Minimal; Color: Pastel, White; published 8 Nov 2026.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN, tapi hanya dua:
  - Homepage — https://henriksolberggroup.example — intro, "things i've built", "where i've been", "kind words", scrapbook, "say hi".
  - Project archive — https://henriksolberggroup.example — terverifikasi; 41 proyek sejak 2018, dikelompokkan per tahun 2026–2018.
- Baris proyek di homepage mengarah ke situs live ("visit") atau kode sumber. Juga tautan Resume (PDF) dan GitHub/LinkedIn/YouTube/Instagram (Fase 0; URL persis tidak terekam — lihat section 12).
- Hierarki: homepage halaman primer; Project archive halaman sekunder. Urutan replikasi: homepage, lalu Project archive.
- Tidak ada login/paywall.
- Sifat konten: daftar proyek/pengalaman STATIS dengan ilustrasi tangan/stick-figure. Tanpa video/audio/peta/3D/embed. Bahasa Inggris saja. Tema terang, dengan toggle gelap terverifikasi (tombol "lights off" → latar hitam, label jadi "lights on"; lihat §8).

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: putih ~#FFFFFF.
- Teks: hitam ~#111111.
- Ticker atas: kuning pucat ~#FFF3A0 (perkiraan).
- Doodle dan anotasi: biru gambar-tangan ~#2B6CB0 (perkiraan) — lingkaran, panah, stickman biru.
- Kartu proyek pastel (perkiraan visual):
  - TLevelled: kuning pastel ~#FFF3B0 (perkiraan)
  - KeyLeak: pink pastel ~#FFD6E0 (perkiraan)
  - Pathera: biru pucat ~#D6E8FF (perkiraan)
- Tombol "Book an intro call": hitam ~#111111, teks putih.
- Kartu scrapbook: putih dengan selotip (tape) kuning pucat di atasnya ~#FFF3A0 (perkiraan).

## 4. TIPOGRAFI
- Nama dan heading: sans-serif besar, bold, polos.
- Heading section: serif miring (italic serif) — "things i've built.", "where i've been.", "kind words.", "scrapbook.", "say hi." (semua huruf kecil, diakhiri titik).
- Anotasi: script gaya tulisan tangan — "i haven't updated this sh*t in a while", "too much going on?!", "+1000 aura", "psst. you can poke me".
- One Page Love lists Typefaces: Caveat, Instrument Serif, Inter — nama font tidak diverifikasi live; jangan klaim sebagai nilai stylesheet.
- Radius sudut: kartu-kartu membulat lembut (kartu proyek pastel, kartu scrapbook).
- Bayangan: tidak dideskripsikan secara eksplisit di research file (lihat section 12).

## 5. LAYOUT UMUM
- Layout kolom tunggal terpusat (centered single-column).
- Ticker kuning membentang di seluruh lebar atas halaman.
- Doodle stickman biru di kanan dengan anotasi "psst. you can poke me".
- Section demi section dari atas ke bawah; heading section serif miring huruf kecil diakhiri titik.
- Footer berisi baris-baris meta (last updated, aura points, "psst: type 67", tombol poke kedua, "bye", "+100 aura").

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Ticker kuning (atas)
2. Stickman doodle + "psst. you can poke me" + tombol "Poke the stickman"
3. Profil: "Henrik Solberg Group" / "Member of Technical Staff at SUNA" + switch "Boring mode" (off) + anotasi "too much going on?!"
4. Intro + jam live London + tombol "lights off" + "say hi ↓"
5. Grafik kontribusi GitHub ("loading contributions...")
6. "Building something? Let's talk." + tombol "Book an intro call" + tautan "Send an email"
7. "things i've built." — 3 kartu pastel + tautan Project archive
8. "where i've been." — riwayat kerja
9. "kind words." — 3 testimoni (collapsed, tombol "read the whole note")
10. "scrapbook." — 3 foto gaya Polaroid ber-selotip
11. "say hi." — email + copy button + sosial + tombol "or draw on my wall ✎"
12. Footer: "last updated 2026-09-27", "your aura points: 100 (lowkey)", "psst: type 67", tombol "Poke the stickman" kedua, "bye", "+100 aura"
Project archive (project-archive.html):
1. Judul arsip ("Project archive, 41 projects" / "Archive (41)")
2. Kelompok per tahun 2026–2018 — daftar proyek per tahun TIDAK terekam verbatim (lihat §7.12 dan section 12)

## 7. PER SECTION
### 7.1 Ticker (atas halaman)
- Strip kuning pucat di seluruh lebar atas, teks BERULANG, verbatim:
  - "i built this sh*t myself. (i'm not a designer.) …" (terverifikasi live batch 10, 23 Nov 2026; teks setelah "(i'm not a designer.)" tidak terekam verbatim di observasi).
- Teks ticker 22 Nov 2026 ("i haven't updated this sh*t in a while ✏️ 56 days since i last touched this.") adalah rotasi sebelumnya — situs merotasi pesan marquee. Angka "56 days" adalah SNAPSHOT 22 Nov 2026 (screenshot One Page Love menunjukkan 38 days — angka berubah seiring waktu dan tidak diverifikasi secara independen); cara hitung dari "last updated 2026-09-27" adalah INFERENSI yang ditandai di sini, bukan fakta terverifikasi.

### 7.2 Stickman doodle
- Doodle stickman biru gambar-tangan di kanan.
- Anotasi tulisan tangan, verbatim: "psst. you can poke me"
- Tombol: "Poke the stickman".
- Perilaku tombol TERVERIFIKASI live Fase 2 batch 10: klik memunculkan label mengambang "+100 aura" / "+67 aura" dan menaikkan counter aura (teramati 0 → 67, lalu 167) — lihat §8A.

### 7.3 Profil
- Nama (sans-serif besar, bold): "Henrik Solberg Group"
- Peran: "Member of Technical Staff at SUNA"
- Switch "Boring mode" (posisi off) — klik TERVERIFIKASI live Fase 2 batch 10: seluruh page restyle (marquee kuning dan stickman hilang, teks hitam di putih polos); toggle balik mengembalikan — lihat §8A.
- Anotasi tulisan tangan, verbatim: "too much going on?!"

### 7.4 Intro
- Teks, verbatim:
  - "Building things people actually use. I'm on the founding team at SUNA, the wearable for your gut, working across web, mobile, backend, infra and AI."
  - "19, based in London. Skipped uni to build. Coding since 10, and I've won 4 of the 7 hackathons I've entered."
- Jam live London, verbatim saat observasi: "London 09:39" — JAM LIVE, bangun sebagai jam live (zona Europe/London), bukan statis.
- Tombol: "lights off".
- Tautan/teks: "say hi ↓".

### 7.5 Grafik kontribusi GitHub
- Teks yang tampil saat observasi (grafik tidak pernah ter-render): "loading contributions..."
- Screenshot One Page Love menunjukkan "5,010 contributions in the last year on @henriksolberggroup" — angka ini TIDAK terverifikasi live di observasi ini (grafik tetap loading); jangan tampilkan sebagai fakta terverifikasi (lihat section 12).

### 7.6 CTA intro call
- Teks, verbatim: "Building something? Let's talk."
- Tombol hitam: "Book an intro call".
- Tautan: "Send an email".

### 7.7 "things i've built."
- Heading serif miring, verbatim: "things i've built."
- Tiga kartu pastel:
  1. TLevelled (kuning pastel) — "uni course directory for T Level students — 2,300+ visitors, 5,200+ page views, featured in FE Week — 2026"
  2. KeyLeak (pink pastel) — "finds leaked API keys in live apps — Spotted 12 exposed API security vulnerabilities in 24 hours — 2026"
  3. Pathera (biru pucat) — "the whole product, as sole engineer — 7,000+ users — 2025"
- Tautan arsip, verbatim: "Project archive, 41 projects — Archive (41)".

### 7.8 "where i've been."
- Heading serif miring, verbatim: "where i've been."
- Entri riwayat, verbatim (termasuk yang terpotong — jangan dilengkapi):
  1. "2026 – Present — SUNA (current) — Member of Technical Staff — I work across the web, mobile app, backend, infra and AI, from shipping landing page features to kee… [truncated in page data]"
  2. "2025 – 2026 — National Highways — Software Developer Intern — Python / JavaScript / Power Apps"
  3. "2025 — Pathera — Founding Engineer — Next.js / Supabase / Stripe / Resend / Vercel / GitHub Actions — 7,000+ users!!"
  4. "2024 — Headstarter — Software Engineering Intern — React / Next.js / Firebase / OpenAI / Stripe / Vercel"
  5. "2023 — Fiilix Academy — Junior User Interface Designer"
  6. "2024 – 2026 — Hackathons — 4 of 7 won — top 10 in Europe at Bolt.new — Fun fact: in 2025 I got accepted into the Harvard TECH Summer Program."
- Deskripsi SUNA TERPOTONG di data ("kee…") — tulis apa adanya dengan penanda terpotong; jangan dilengkapi.

### 7.9 "kind words."
- Heading serif miring, verbatim: "kind words."
- Tiga testimoni, masing-masing dengan tombol "read the whole note" (collapsed — teks lengkap catatan TIDAK terekam):
  1. "“What Tobi has developed over little more than 6 months is outstanding.” — Ben Shaw, Padel Manager @ Powerleague Birmingham, Client · Leaversgear.com"
  2. "“What stood out most was his willingness to learn, and he even contributed to my own learning along the way.” — Tom Noake, National Technology Relationship Manager, Placement · National Highways"
  3. "“He is a fast learner and a great communicator, and always lightens the mood.” — Victoria Oyelola, Frontend Developer · 2x Hackathon Winner, Teammate · Headstarter Fellowship"

### 7.10 "scrapbook."
- Heading serif miring, verbatim: "scrapbook."
- Tiga foto gaya Polaroid putih dengan selotip kuning pucat di atasnya; caption, verbatim:
  1. "at SUNA"
  2. "coding at 2am"
  3. "Best Presenter, EY"
- Dua dari tiga foto masih loading/kartu putih kosong saat observasi — isi foto tidak sepenuhnya terverifikasi (lihat section 12).

### 7.11 "say hi."
- Heading serif miring, verbatim: "say hi."
- Teks, verbatim: "Email is best: hello@henriksolberggroup.example" + tombol "copy".
- Teks, verbatim: "I'm also on X, GitHub and LinkedIn."
- Tombol: "or draw on my wall ✎" — TIDAK diuji saat observasi.

### 7.12 Footer
- Teks, verbatim, berurutan:
  - "last updated 2026-09-27"
  - "your aura points: 100 (lowkey)"
  - "psst: type 67"
  - Tombol kedua: "Poke the stickman"
  - "bye"
  - "+100 aura"
- Anotasi tulisan tangan lain di halaman (posisi tidak dicatat persis): "+1000 aura".

### 7.13 Project archive (project-archive.html)
- Judul: "Project archive, 41 projects" — "Archive (41)".
- Total: 41 proyek sejak 2018, dikelompokkan per tahun 2026–2018 (9 kelompok tahun).
- Daftar 41 proyek TIDAK terekam verbatim saat observasi — JANGAN dikarang. Build memakai struktur pengelompokan per tahun (2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018) + penanda jujur "[daftar proyek per tahun tidak terekam verbatim saat observasi]" di tiap kelompok.

## 8. KOMPONEN & INTERAKSI
- Ticker: teks berulang di strip kuning atas; hitungan hari berubah seiring waktu (snapshot observasi: 56 days; screenshot OPL: 38 days).
- Jam London: LIVE — menampilkan jam saat itu (teramati "09:39").
- Tombol "lights off": klik MEMBALIK tema putih → hitam dan label tombol jadi "lights on" (terverifikasi live Fase 2 batch 10); stickman tampil fixed di tepi kanan tengah viewport saat scroll dalam dark mode.
- Switch "Boring mode" (off): klik merestyle seluruh page sekaligus — marquee kuning dan stickman hilang, ilustrasi fun-mode dan callout "+1000 aura" lenyap, tinggal teks hitam di putih polos; toggle balik mengembalikan semuanya (terverifikasi live Fase 2 batch 10; fase transisi tidak tertangkap).
- Tombol "Poke the stickman" (dua buah: di dekat doodle dan di footer): klik memunculkan label mengambang "+100 aura" / "+67 aura" dan menaikkan counter aura (teramati 0 → 67, lalu 167) (terverifikasi live Fase 2 batch 10).
- Testimoni: collapsed dengan tombol "read the whole note" — klik mengembang vertikal menampilkan note lengkap dan tombol berubah jadi "show less", reversibel (terverifikasi live Fase 2 batch 10); teks lengkap catatan tidak terekam verbatim. Di replika, klik tombol menampilkan penanda jujur bahwa teks lengkap tidak terekam (bukan teks karangan).
- Tombol "copy" (email): TIDAK diuji — di replika menyalin "hello@henriksolberggroup.example" ke clipboard (fungsi yang tersirat dari label tombol).
- Tombol "or draw on my wall ✎": TIDAK diuji — tampil apa adanya.
- Grafik GitHub: tetap pada status "loading contributions..." dan tidak pernah ter-render saat observasi.
- State komponen: loading state teramati (grafik GitHub "loading contributions..."; dua foto scrapbook masih blank). Empty/no-data, error, disabled state: tidak ada/tidak teramati. Hover state: tidak diverifikasi sistematis. Active/selected: switch "Boring mode" dalam posisi off.
- Animasi transien: tidak ada teks scramble/glitch di situs ini.

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 7 gerakan. Belum teramati: 5 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Marquee atas (ticker) | load, kontinu/autoplay | Banner kuning, teks "i built this sh*t myself. (i'm not a designer.) …" berulang, bergeser ke kiri terus-menerus; wording sudah bergeser ke kiri antar dua frame selisih ~2,8 detik; hitungan hari berubah seiring waktu (snapshot 56 days; OPL 38 days) | tidak tercatat | Terverifikasi (sumber: riset; Fase 2 batch 10) |
| 2 | Stickman / aura burst ("Poke the stickman") | klik "poke the stickman" | Label mengambang "+100 aura" / "+67 aura" muncul dan melayang ke atas; counter "aura" di bio naik (teramati 0 → 67, lalu 167 setelah poke lanjutan) | tidak tercatat | Terverifikasi (sumber: Fase 2 batch 10) |
| 3 | Switch fun mode / boring mode | klik toggle "fun mode / boring mode" (kanan atas) | Seluruh page restyle sekaligus: marquee kuning dan stickman hilang, ilustrasi fun-mode dan callout "+1000 aura" lenyap, tinggal teks hitam di putih polos; toggle balik mengembalikan semuanya | tidak tercatat | Terverifikasi (sumber: Fase 2 batch 10; end state saja, fase transisi tidak tertangkap) |
| 4 | Lights off / on | klik "lights off" | Latar page berbalik putih → hitam (dark theme) dan label tombol berubah jadi "lights on"; stickman lalu tampil fixed di tepi kanan tengah viewport dan tetap di sana saat scroll | tidak tercatat | Terverifikasi (sumber: Fase 2 batch 10; end state saja) |
| 5 | Expand testimonial ("read whole note") | klik "read whole note" / "show less" (Kind words) | Blok testimonial mengembang vertikal menampilkan note lengkap dan tombol berubah jadi "show less"; reversibel saat klik kedua | tidak tercatat | Terverifikasi (sumber: Fase 2 batch 10; end state saja) |
| 6 | Jam London live | waktu | Menampilkan jam saat itu (teramati "09:39") | tidak tercatat | Terverifikasi (sumber: riset) |
| 7 | Grafik GitHub "loading contributions..." | load | Tetap "loading contributions..." dan tidak pernah ter-render saat observasi | tidak tercatat | Terverifikasi (sumber: riset) |
| 8 | Tombol "lights off" tidak berfungsi (klaim lama) | klik | Klaim riset: klik tidak menunjukkan perubahan (halaman tetap putih, label tidak berubah) | tidak tercatat | TIDAK terverifikasi di observasi (Fase 2 batch 10 membantah: klik membalik tema putih → hitam, label jadi "lights on") |
| 9 | Tombol copy email | klik | Tidak diuji | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tombol copy, verifikasi email tersalin |
| 10 | Tombol "draw on my wall" | klik | Tidak diuji | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tombol, catat kanvas/alat gambar yang muncul |
| 11 | Teks scramble/glitch | load | Tidak ada teks scramble/glitch di situs ini (klaim riset) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati teks saat load/scroll, catat apakah ada scramble/glitch |
| 12 | Scroll reveal | scroll | TIDAK ada fade/slide-in reveal yang terdeteksi di batch 10: Projects, "The things people are saying", Scrapbook, dan "things I'm building" sudah terlihat utuh saat di-scroll ke view | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: amati fade/slide-in saat scroll pelan (batch 10 tidak mendeteksi reveal apa pun; bukan bukti tidak ada reveal) |
| 13 | Periode loop marquee, mekanik stickman, durasi/easing switch tema | load / klik | Periode loop marquee tidak terukur; mekanik jalan/ikuti stickman tidak teramati; durasi/easing persis switch fun/boring mode dan lights off/on tidak tertangkap (hanya end state) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ukur periode loop marquee, amati perilaku stickman, catat durasi/easing switch tema |

## 9. ALUR (jika ada)
- Navigasi: klik "Archive (41)" → halaman Project archive; baris proyek di homepage mengarah ke situs live ("visit") atau kode sumber (URL persis tiap proyek tidak terekam).
- "Book an intro call" → alur pemesanan panggilan (tidak diikuti saat observasi; URL tidak terekam).
- "Send an email" → email ke hello@henriksolberggroup.example.
- "copy" → menyalin alamat email.
- Tidak ada form, keranjang, atau checkout di situs ini.

## 10. RESPONSIF
- Ukuran layar observasi tidak dicatat eksplisit di research file untuk situs ini. Layout desktop/tablet/mobile BELUM TERVERIFIKASI secara terpisah — jangan ditebak dari satu ukuran layar. (Tidak ada menu hamburger yang teramati; apakah muncul di mobile BELUM TERVERIFIKASI.)

## 11. YANG TIDAK ADA
- Tidak ada form apa pun di homepage (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada popup, modal, atau banner persetujuan cookie yang teramati selama kunjungan.
- Tidak ada newsletter, langganan, akun/login, keranjang, checkout, atau harga.
- Tidak ada pagination, "load more", atau infinite scroll yang teramati.
- Tidak ada pengalih bahasa; toggle gelap/terang ("lights off" / "lights on") TERVERIFIKASI berfungsi (Fase 2 batch 10).
- Tidak ada video player, audio, peta, penampil 3D, atau embed sosial.
- Tidak ada tombol "back to top" yang teramati.

## 12. YANG BELUM PASTI
- Ticker "56 days since i last touched this" adalah SNAPSHOT 22 Nov 2026 (screenshot OPL: 38 days). Cara hitung hari (apakah sejak "last updated 2026-09-27") TIDAK diverifikasi secara independen — replika menghitung dari 2026-09-27 sebagai inferensi yang ditandai; cocok dengan 56 hari pada 22 Nov 2026.
- KONFLIK MARQUEE (observasi live batch 10, 23 Nov 2026): teks ticker live sekarang "i built this sh*t myself. (i'm not a designer.) …" — BUKAN teks 22 Nov "i haven't updated this sh*t in a while ✏️ 56 days since i last touched this.". Situs merotasi pesan marquee; §7.1 + prompt dikoreksi ke teks live 23 Nov 2026, teks 22 Nov tinggal sebagai rotasi sebelumnya.
- Jam London "09:39" adalah jam live — bangun sebagai jam live, bukan statis.
- Deskripsi SUNA terpotong di data ("kee…") — tulis apa adanya dengan penanda terpotong.
- Klaim lama "lights off tidak berfungsi" DIBANTAH observasi live Fase 2 batch 10 (23 Nov 2026): klik "lights off" membalik latar putih → hitam dan label tombol jadi "lights on"; stickman fixed di tepi kanan tengah viewport saat scroll dalam dark mode. §8A baris 4 (terverifikasi) menggantikan klaim lama (§8A baris 8, TIDAK terverifikasi); §8 dan §11 ikut dikoreksi.
- Teks anotasi "i haven't updated this sh*t in a while" disalin verbatim (termasuk kata kasar dan emoji ✏️).
- Grafik GitHub: tidak pernah ter-render ("loading contributions..."); angka "5,010 contributions in the last year on @henriksolberggroup" hanya dari screenshot One Page Love, TIDAK terverifikasi live.
- Dua dari tiga foto scrapbook masih loading/blank saat observasi — isi foto tidak sepenuhnya terverifikasi.
- "Boring mode", "Poke the stickman", dan "read the whole note" TERVERIFIKASI live Fase 2 batch 10 (lihat §8A). Tombol copy dan "draw on my wall" TIDAK diuji — perilakunya belum terverifikasi.
- Daftar 41 proyek di Project archive (per tahun 2026–2018) TIDAK terekam — jangan dikarang.
- URL persis tiap proyek ("visit"/sumber), URL Resume (PDF), dan URL profil X/GitHub/LinkedIn/YouTube/Instagram TIDAK terekam; posisi tautan Resume di homepage tidak tercatat — tautan Resume TIDAK dibangun di pass ini.
- Judul halaman (title tag), bayangan (shadow), dan posisi persis anotasi "+1000 aura" — tidak dideskripsikan di research file.
- Layout tablet/mobile — belum terverifikasi.
- Halaman di balik login/paywall: tidak ada — tidak ada halaman seperti itu di situs ini.
- Konten dinamis: ticker hari dan jam London adalah live; di replika dibangun sebagai nilai live (ticker dihitung dari 2026-09-27, jam dari zona Europe/London) dan dicatat sebagai snapshot/inferensi di atas.
- Foto berhak cipta: foto scrapbook (dan foto profil bila ada) tidak bisa disalin mentah — replika memakai pengganti yang paling mirip (blok warna/siluet) dan mencatatnya sebagai perbedaan di laporan verifikasi.
