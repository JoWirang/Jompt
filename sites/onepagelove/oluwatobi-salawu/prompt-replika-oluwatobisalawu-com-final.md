# PROMPT FINAL — REPLIKA 1:1 Henrik Solberg Group (henriksolberggroup.example)
# URL: https://henriksolberggroup.example
# JENIS SITUS: Portfolio (multi-page: homepage + Project archive 41 proyek)
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL. Spesifikasi lengkap:
# replika-oluwatobisalawu-com-spesifikasi.md. Laporan perbedaan:
# replika-oluwatobisalawu-com-laporan-beda.md. Replika hasil build:
# oluwatobisalawu/index.html (+ project-archive.html).
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
Henrik Solberg Group (https://henriksolberggroup.example) agar SAMA PERSIS 1:1 dengan situs
aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku —
tanpa menambah, mengubah, atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. Teks anotasi "i haven't updated this sh*t in a while"
  disalin verbatim — termasuk kata kasar dan emoji ✏️. Heading section huruf kecil
  diakhiri titik ("things i've built.") tetap begitu.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Jangan ubah angka, harga, tanggal. Teks ticker live 23 Nov 2026: "i built this sh*t myself. (i'm not a designer.) …". "56 days" adalah snapshot rotasi 22 Nov 2026 (screenshot OPL: 38 days) — JANGAN dipakai di ticker lagi.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker tambahan, ikon panah,
  atau hiasan lain yang tidak ada di spesifikasi.
- JANGAN UBAH MODEL INTERAKSI. Ticker aslinya berulang — jangan dibuat statis.
  Testimoni aslinya collapsed dengan tombol "read the whole note" — jangan dibuat
  tampil penuh sekaligus. Jam London aslinya live — jangan dibuat statis "09:39".
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page: homepage + Project
  archive; jangan jadikan satu halaman panjang, jangan tambah halaman.
- JANGAN PINDAH ELEMEN. "last updated 2026-09-27" aslinya di footer — tetap di footer.
- JANGAN UBAH BERAT FONT. Nama dan heading aslinya bold — jangan dibuat light.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada teks scramble di situs ini.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Foto scrapbook berhak cipta — pakai pengganti
  paling mirip (blok warna) dan catat sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.
- Deskripsi SUNA terpotong di data ("kee…") — tulis apa adanya dengan penanda terpotong.
- Tombol "lights off" TERVERIFIKASI berfungsi (Fase 2 batch 10): klik membalik latar
  putih → hitam, label jadi "lights on" — bangun sebagai toggle tema, bukan tombol mati.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
Henrik Solberg Group — https://henriksolberggroup.example — Portfolio full-stack engineer
di London. One Page Love: "Henrik Solberg Group is a full-stack engineer who built a
portfolio to look and feel like his 10 year old self when he first started coding.
Its centered single-column layout mixes playful handwritten annotations, doodles, a
yellow news ticker and playful interactions such as 'Boring mode,' a light switch
and an interactive drawing wall." Tech: Next.js, React, shadcn/ui, Tailwind CSS;
Typefaces (OPL): Caveat, Instrument Serif, Inter.

## 2. PETA SITUS
Multi-page, hanya dua: Homepage — https://henriksolberggroup.example Project archive
— https://henriksolberggroup.example (41 proyek sejak 2018, per tahun
2026–2018). Baris proyek mengarah ke situs live ("visit") atau kode sumber. Juga
tautan Resume (PDF) dan GitHub/LinkedIn/YouTube/Instagram (URL persis tidak terekam).
Tanpa login/paywall. Konten statis + ilustrasi tangan/stick-figure. Tanpa
video/audio/peta/3D/embed. Inggris saja. Terang, dengan toggle gelap terverifikasi
("lights off" → tema hitam, label jadi "lights on").

## 3. PALET WARNA (perkiraan visual)
Latar putih; teks hitam; ticker kuning pucat ~#FFF3A0; doodle/anotasi biru
gambar-tangan ~#2B6CB0; kartu proyek pastel — TLevelled kuning ~#FFF3B0, KeyLeak
pink ~#FFD6E0, Pathera biru pucat ~#D6E8FF; tombol "Book an intro call" hitam;
kartu scrapbook putih dengan selotip kuning pucat.

## 4. TIPOGRAFI
Nama dan heading: sans-serif besar, bold, polos. Heading section: serif miring —
"things i've built.", "where i've been.", "kind words.", "scrapbook.", "say hi."
(huruf kecil, diakhiri titik). Anotasi: script tulisan tangan — "i haven't updated
this sh*t in a while", "too much going on?!", "+1000 aura", "psst. you can poke me".

## 5. LAYOUT UMUM
Kolom tunggal terpusat. Ticker kuning di seluruh lebar atas. Stickman biru di kanan
dengan anotasi "psst. you can poke me". Heading section serif miring huruf kecil.
Footer berisi baris meta (last updated, aura points, "psst: type 67", tombol poke
kedua, "bye", "+100 aura").

## 6. URUTAN SECTION (homepage, atas ke bawah)
Ticker kuning → Stickman + "Poke the stickman" → Profil ("Henrik Solberg Group" /
"Member of Technical Staff at SUNA" + switch "Boring mode" off + "too much going on?!")
→ Intro + jam live London + "lights off" + "say hi ↓" → Grafik GitHub
("loading contributions...") → "Building something? Let's talk." + "Book an intro call"
+ "Send an email" → "things i've built." (3 kartu pastel + arsip) → "where i've been."
→ "kind words." (3 testimoni) → "scrapbook." (3 Polaroid) → "say hi." → Footer.

## 7. PER SECTION (teks verbatim)
### Ticker (atas)
Strip kuning pucat, teks BERULANG: "i built this sh*t myself. (i'm not a designer.) …" (terverifikasi live batch 10, 23 Nov 2026).
Teks 22 Nov 2026 ("i haven't updated this sh*t in a while ✏️ 56 days since i last touched this.") adalah rotasi sebelumnya; situs merotasi pesan marquee.

### Stickman
Doodle stickman biru di kanan. Anotasi: "psst. you can poke me". Tombol:
"Poke the stickman". Klik TERVERIFIKASI (Fase 2 batch 10): label mengambang
"+100 aura" / "+67 aura" muncul dan counter aura naik (0 → 67, lalu 167).

### Profil
"Henrik Solberg Group" / "Member of Technical Staff at SUNA". Switch "Boring mode"
(off; klik terverifikasi — seluruh page restyle, lihat §8A). Anotasi: "too much going on?!"

### Intro
"Building things people actually use. I'm on the founding team at SUNA, the wearable for your gut, working across web, mobile, backend, infra and AI."
"19, based in London. Skipped uni to build. Coding since 10, and I've won 4 of the 7 hackathons I've entered."
"London 09:39" — JAM LIVE (bangun sebagai jam live Europe/London, bukan statis).
Tombol "lights off". Teks "say hi ↓".

### Grafik GitHub
"loading contributions..." (grafik tidak pernah ter-render saat observasi). Screenshot
OPL menunjukkan "5,010 contributions in the last year on @henriksolberggroup" — TIDAK
terverifikasi live; jangan tampilkan sebagai fakta terverifikasi.

### CTA intro call
"Building something? Let's talk." Tombol hitam "Book an intro call". Tautan "Send an email".

### "things i've built."
Tiga kartu pastel:
1. TLevelled (kuning) — "uni course directory for T Level students — 2,300+ visitors, 5,200+ page views, featured in FE Week — 2026"
2. KeyLeak (pink) — "finds leaked API keys in live apps — Spotted 12 exposed API security vulnerabilities in 24 hours — 2026"
3. Pathera (biru pucat) — "the whole product, as sole engineer — 7,000+ users — 2025"
Tautan arsip: "Project archive, 41 projects — Archive (41)".

### "where i've been."
1. "2026 – Present — SUNA (current) — Member of Technical Staff — I work across the web, mobile app, backend, infra and AI, from shipping landing page features to kee… [truncated in page data]"
2. "2025 – 2026 — National Highways — Software Developer Intern — Python / JavaScript / Power Apps"
3. "2025 — Pathera — Founding Engineer — Next.js / Supabase / Stripe / Resend / Vercel / GitHub Actions — 7,000+ users!!"
4. "2024 — Headstarter — Software Engineering Intern — React / Next.js / Firebase / OpenAI / Stripe / Vercel"
5. "2023 — Fiilix Academy — Junior User Interface Designer"
6. "2024 – 2026 — Hackathons — 4 of 7 won — top 10 in Europe at Bolt.new — Fun fact: in 2025 I got accepted into the Harvard TECH Summer Program."

### "kind words."
Tiga testimoni, masing-masing dengan tombol "read the whole note" (collapsed; teks
lengkap catatan TIDAK terekam):
1. "“What Tobi has developed over little more than 6 months is outstanding.” — Ben Shaw, Padel Manager @ Powerleague Birmingham, Client · Leaversgear.com"
2. "“What stood out most was his willingness to learn, and he even contributed to my own learning along the way.” — Tom Noake, National Technology Relationship Manager, Placement · National Highways"
3. "“He is a fast learner and a great communicator, and always lightens the mood.” — Victoria Oyelola, Frontend Developer · 2x Hackathon Winner, Teammate · Headstarter Fellowship"

### "scrapbook."
Tiga foto Polaroid putih ber-selotip kuning pucat; caption: "at SUNA",
"coding at 2am", "Best Presenter, EY". Dua dari tiga foto masih loading/blank
saat observasi.

### "say hi."
"Email is best: hello@henriksolberggroup.example" + tombol "copy". "I'm also on X, GitHub and LinkedIn."
Tombol "or draw on my wall ✎" (TIDAK diuji).

### Footer
"last updated 2026-09-27", "your aura points: 100 (lowkey)", "psst: type 67",
tombol kedua "Poke the stickman", "bye", "+100 aura". Anotasi lain: "+1000 aura".

### Project archive
"Project archive, 41 projects" — "Archive (41)". 41 proyek sejak 2018,
dikelompokkan per tahun 2026–2018. Daftar proyek TIDAK terekam — JANGAN dikarang.
Bangun halaman arsip dengan struktur pengelompokan per tahun + penanda jujur
"[daftar proyek per tahun tidak terekam verbatim saat observasi]".

## 8. KOMPONEN & INTERAKSI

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

## 9. ALUR
"Archive (41)" → Project archive. Baris proyek → situs live ("visit") atau kode
sumber (URL tidak terekam). "Book an intro call" → alur pemesanan (tidak diikuti;
URL tidak terekam). "Send an email" → hello@henriksolberggroup.example. "copy" → salin email.
Tidak ada form/keranjang/checkout.

## 10. RESPONSIF
Ukuran layar observasi tidak dicatat eksplisit. Layout desktop/tablet/mobile BELUM
TERVERIFIKASI — jangan ditebak.

## 11. YANG TIDAK ADA
Tidak ada form apa pun di homepage; tidak ada popup, modal, banner cookie; tidak
ada newsletter, langganan, akun/login, keranjang, checkout, harga; tidak ada
pagination/load more/infinite scroll; tidak ada pengalih bahasa; toggle
gelap/terang ("lights off" / "lights on") terverifikasi berfungsi (Fase 2 batch 10);
tidak ada video player, audio, peta, penampil 3D, embed sosial; tidak ada tombol "back to top".

## 12. YANG BELUM PASTI
- Ticker "56 days" snapshot 22 Nov 2026; cara hitung tidak diverifikasi independen
  (replika menghitung dari "last updated 2026-09-27" sebagai inferensi yang ditandai).
- Jam London "09:39" adalah jam live — bangun sebagai jam live.
- Deskripsi SUNA terpotong ("kee…") — tulis apa adanya dengan penanda terpotong.
- Klaim lama "lights off tidak berfungsi" DIBANTAH observasi live Fase 2 batch 10
  (23 Nov 2026): klik membalik tema putih → hitam, label jadi "lights on". §8A
  baris 4 (terverifikasi) menggantikan klaim lama (§8A baris 8, TIDAK terverifikasi).
- Grafik GitHub tidak pernah ter-render; angka "5,010 contributions…" hanya dari
  screenshot OPL, tidak terverifikasi live.
- Dua dari tiga foto scrapbook masih loading/blank.
- "Boring mode", "Poke the stickman", dan "read the whole note" TERVERIFIKASI live
  Fase 2 batch 10 (lihat §8A). Copy dan "draw on my wall" TIDAK diuji.
- Daftar 41 proyek per tahun TIDAK terekam.
- URL tiap proyek, Resume (PDF), dan profil X/GitHub/LinkedIn/YouTube/Instagram
  TIDAK terekam; posisi tautan Resume tidak tercatat.
- Judul halaman (title tag), bayangan, posisi persis "+1000 aura" — tidak dideskripsikan.
- Layout tablet/mobile — belum terverifikasi.
- Foto berhak cipta: pakai pengganti paling mirip dan catat sebagai perbedaan.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk
"menambah-nambah" di luar spesifikasi.
- Homepage: kolom tunggal terpusat sesuai urutan section di atas; ticker berulang;
  jam London live; grafik GitHub dalam status "loading contributions...".
- Project archive: halaman terpisah dengan kelompok tahun 2026–2018 + penanda jujur
  "[daftar proyek per tahun tidak terekam verbatim saat observasi]" — jangan karang
  daftar proyek.
- Teknologi: HTML + CSS + JS (framework bebas). Satu file per halaman, self-contained.
- Foto berhak cipta: pakai pengganti paling mirip (blok warna/siluet), catat sebagai
  perbedaan di laporan verifikasi.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah,
section demi section, halaman demi halaman. Buat laporan perbedaan dengan format:
No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang
diperlukan | Prioritas (Critical/High/Medium/Low). Urutkan dari yang paling merusak
kemiripan: (1) arsitektur salah, tipografi & pemecahan kata, model interaksi salah;
(2) elemen hilang dan elemen karangan yang harus dihapus; (3) teks diparafrase, typo
"diperbaiki", angka berubah; (4) detail kecil: spasi, tanda baca, posisi tanggal,
styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-oluwatobisalawu-com-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-oluwatobisalawu-com-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-oluwatobisalawu-com-final.md` — file ini.
4. Replika hasil build: `oluwatobisalawu/index.html`, `oluwatobisalawu/project-archive.html`.
