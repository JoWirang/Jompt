# SPESIFIKASI REPLIKA — VergeCloud House (vergecloudhouse.example)
# URL: https://vergecloudhouse.example
# JENIS SITUS: Company profile / landing page (aplikasi tutor matematika AI untuk anak, Kelas 1–6)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch live site + halaman galeri One Page Love).
# Fase 0: 22 Nov 2026, 21:20–21:27 WIB (browser, live)
# Catatan: TIDAK ADA hex yang dipublikasikan untuk situs ini — semua hex di bawah ini adalah
# PERKIRAAN VISUAL, bukan nilai dari stylesheet. Nama typeface (Atkinson Hyperlegible,
# Bricolage Grotesque) dan nama teknologi dipublikasikan oleh One Page Love (third-party
# reported), BUKAN oleh VergeCloud House — dilabeli "third-party reported" di tiap tempat muncul.
# Sumber: ~/workspace/handoff-tole-98-sites/one-page-love/26-kizupi/prompt.md (catatan Fase 1 Tole)
# dan ~/workspace/replika-website-tole/onepagelove-fase-0-batch-2026-11-22.md bagian 4 (Fase 0).
# PENTING: ada KONFLIK antara catatan Tole dan Fase 0 (urutan section, copy hero, isi FAQ —
# lihat section 12). Build mengikuti FASE 0 (observasi browser live, paling baru) untuk
# urutan section, H1/subhead hero, kartu harga, dan nama section; isi detail verbatim yang
# hanya ada di catatan Tole dipakai apa adanya dan sumbernya dicatat per section.

---

## 1. IDENTITAS
- Nama situs: VergeCloud House
- URL: https://vergecloudhouse.example
- JENIS SITUS: Company profile / landing page — aplikasi tutor matematika AI untuk anak, Kelas 1–6. Tutor berupa burung hantu pixel ("pixel owl") yang membacakan soal, memberi hint (bukan jawaban), dan bertanya "How do you know?".
- Judul halaman (title tag): tidak tercatat di kedua sumber — lihat section 12.
- Tanggal observasi: Fase 1 (Tole): 22 Nov 2026; Fase 0: 22 Nov 2026, 21:20–21:27 WIB.
- Sumber observasi: catatan Fase 1 Tole ditulis dari text/DOM fetch live site (bukan screenshot visual) ditambah halaman galeri One Page Love (deskripsi, tech, typeface, kategori, gaya, warna; Published 18 Oct 2026, Updated 15 Oct 2026); Fase 0 dari pembukaan homepage di browser.

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN (multi-page), tapi homepage adalah satu halaman panjang yang nav atasnya berupa anchor in-page ke section halaman yang sama.
- Nav atas (terverifikasi di Fase 0, browser): Parents (#parents), Teachers (#teachers), Schools (#schools), Help (#help) — semuanya anchor in-page, BUKAN halaman terpisah. Tautan "Sign in" ada di header (tidak dipakai, tidak dimasuki, tidak dibangun halamannya).
- Halaman anak yang sesungguhnya (ada di footer dan section tools): About (/about), Guides (/guides), tools per kelas (/tools/grade-1 … /tools/grade-6).
- Footer (satu baris, tanpa heading kolom — terverifikasi Fase 0): About, Guides, Free worksheets, Chrome extension, Help, For AI assistants, Privacy, Terms, Changelog, Contact.
- Urutan replikasi (per Fase 0): homepage, About (/about), Guides (/guides), lalu tools per kelas (/tools/grade-1 … /tools/grade-6). Pada pass ini yang dibangun: homepage (index.html) + About (about.html) + Guides (guides.html) + tools per kelas (grade-1.html … grade-6.html — hanya dengan konten yang tercatat; lihat section 12). Halaman footer lain (Free worksheets, Chrome extension, Help, For AI assistants, Privacy, Terms, Changelog, Contact) TIDAK dibangun pada pass ini — isinya tidak tercatat di kedua sumber.
- Halaman login/paywall: "Sign in" di header mengarah ke akun (tidak dipakai saat observasi) — dicatat saja, tidak dibangun.
- Sifat konten: sebagian besar konten marketing STATIS + demo interaktif di halaman ("Try a problem", "Read it aloud", "Try a different one"; burung hantu "membacakan tiap soal dengan suara" — audio lisan adalah fitur produk, tapi TIDAK ADA audio yang autoplay di homepage). Tidak ada video, peta, atau 3D yang teramati. Bahasa: Inggris dan Spanyol (homepage menyatakan "English and Spanish"). Tema krem terang, tanpa toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual — BUKAN nilai stylesheet; tidak ada hex yang dipublikasikan)
- Latar: krem terang / putih hangat (perkiraan visual: #FFF8E8) — tema krem terang menurut Fase 0; "warm natural colours on white" menurut catatan Tole (dari galeri One Page Love).
- Warna merek (dilaporkan galeri One Page Love — third-party reported, tanpa hex): Gold, Green, White.
- Emas (perkiraan visual: #D9A441) — dipakai untuk aksen besar / elemen display dan ilustrasi; JANGAN dipakai untuk teks isi kecil (risiko kontras — catatan Tole).
- Hijau daun (perkiraan visual: #2E7D4F) — dipakai untuk aksen dan tombol.
- Teks utama: cokelat-hitam hangat gelap (perkiraan visual: #2B2118); teks sekunder: cokelat sedang (perkiraan visual: #6B5D4F).
- Kartu: putih dengan sudut membulat (rounded cards — terverifikasi dari deskripsi galeri).
- Tidak ada warna lain yang tercatat; tidak ada gradien yang tercatat.
- Semua hex di atas adalah PERKIRAAN VISUAL dari deskripsi "Gold, Green, White" + tema krem — bukan nilai dari stylesheet VergeCloud House dan bukan nilai yang dipublikasikan.

## 4. TIPOGRAFI
- Typeface yang dipublikasikan oleh One Page Love (third-party reported — BUKAN dipublikasikan VergeCloud House): Atkinson Hyperlegible (body — dyslexia-friendly face; copy live mengonfirmasi "a dyslexia-friendly font") dan Bricolage Grotesque (display — playful display face).
- Headline: ramah dan plain-spoken ("It doesn't give the answer. It asks."). Body copy: kecil, jelas, lembut.
- Berat font: tidak tercatat berat pastinya di kedua sumber — jangan mengarang berat (mis. jangan dibuat extra-bold); tampilkan headline dengan berat medium-bold yang teramati sebagai "friendly" dan body regular.
- Radius sudut: kartu membulat (rounded cards). Bayangan: tidak tercatat — jangan tambahkan bayangan berat. Garis pemisah: tidak tercatat rinci.

## 5. LAYOUT UMUM
- Satu kolom terpusat (centred single column), section demi section dari atas ke bawah; kartu-kartu membulat dalam grid.
- Hero di atas dengan burung hantu pixel sebagai visual utama; demo soal interaktif sebagai kartu; blok-blok berisi 3–4 kartu per section.
- Konsistensi sangat tinggi: kartu membulat, palet hangat emas/hijau/putih, suara yang lembut dan sama di semua section, ide "asks why" diulang di tiap section.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah) — MENGIKUTI FASE 0 (observasi browser live):
1. Header / nav (logo VergeCloud House, Parents, Teachers, Schools, Help — anchor in-page — + "Sign in")
2. Hero — H1 "The math tutor that asks why." + subhead + badge + kartu harga + demo/CTA trial
3. "The two kinds of help" (tabel perbandingan)
4. "Meet the tutor" (demo soal interaktif + cara kerja)
5. "Pick a grade" (tools Kelas 1–6)
6. Parents (#parents)
7. Teachers (#teachers)
8. Schools (#schools)
9. Pricing
10. FAQ
11. CTA penutup — "Try VergeCloud House FREE for 7 days!"
12. Footer — satu baris tautan

About (/about):
1. Header / nav (sama)
2. H1 "Math class asked how. VergeCloud House asks why." + paragraf pertama (tercatat) — isi selanjutnya TIDAK tercatat
3. Footer (sama)

Guides (/guides):
1. Header / nav (sama)
2. H1 "Guides for parents" + subhead "Short, sourced answers for the moments math gets hard at home. All 19 guides, newest first." + daftar panduan (hanya panduan terbaru yang tercatat judul + tanggalnya — lihat section 7)
3. Footer (sama)

Tools per kelas (/tools/grade-1 … /tools/grade-6):
1. Header / nav (sama)
2. Judul kelas + konten tools — hanya Grade 1 yang punya konten tercatat (soal contoh + topik "Number bonds"); Grade 2–6 hanya nama kelasnya yang tercatat
3. Footer (sama)

CATATAN: urutan section menurut catatan Tole BERBEDA (hero → sample problem → how it works → parent controls → homework help → features → privacy → FAQ → closing CTA). Urutan di atas mengikuti Fase 0; pemetaan blok Tole ke section Fase 0 dicatat di section 12 dan per section di bawah.

## 7. PER SECTION
### 7.1 Header / nav
- Kiri: logo/nama "VergeCloud House" (bentuk logo persis tidak tercatat — burung hantu pixel adalah maskot; jangan mengarang bentuk logo).
- Tengah/kanan: tautan "Parents", "Teachers", "Schools", "Help" — anchor in-page ke #parents, #teachers, #schools, #help di homepage (terverifikasi Fase 0).
- Kanan: tautan "Sign in" (ada, tidak dipakai, tidak dibangun halamannya).
- Perilaku header saat scroll (fixed? menyusut? hilang?) TIDAK tercatat di kedua sumber — lihat section 12.
- Tidak ada: kolom pencarian, ikon keranjang/akun, pengalih bahasa di header, toggle gelap/terang.

### 7.2 Hero
- H1 (verbatim, Fase 0): "The math tutor that asks why."
- Subhead (verbatim, Fase 0): "VergeCloud House's pixel owl reads each problem aloud, hints instead of giving answers, and asks 'How do you know?' until the idea clicks. VergeCloud House knows your child is a human, not a metric. VergeCloud House is a small, focused team, not a data-harvesting company. Kids love it."
- Catatan Tole memberi copy hero yang BERBEDA (lihat section 12 — konflik): judul "VergeCloud House · The math tutor that asks why" + copy "VergeCloud House is a pixel owl who helps kids think it through: it listens, asks "how do you know?", and never rushes to the answer." Build mengikuti Fase 0; copy Tole TIDAK dipakai sebagai subhead hero.
- Empat badge (verbatim, hanya catatan Tole — tidak dibantah Fase 0, dipakai apa adanya): "Grades 1–6 — Every lesson, every grade"; "Gentle hints — Only as much help as they need"; "Worlds to explore — Each with its own buddy"; "English and Spanish — Read, captioned and spoken".
- Kartu harga (verbatim, Fase 0): "First 7 days free, then $10 / month. Cancel anytime. For grades 1–6."
- Baris harga (verbatim, hanya catatan Tole): "Then just $5/mo. billed yearly, or $10/mo. Cancel anytime." — konsisten dengan kartu Fase 0 ($10/bulan, atau $5/bulan bila ditagih tahunan = $60/tahun — lihat FAQ 01) dan dipakai di hero + CTA penutup.
- Free trial (verbatim, Fase 0): "Try VergeCloud House FREE for 7 days!"
- Visual hero: pixel-art owl mascot (VergeCloud House) — gambar berhak cipta, tidak bisa disalin mentah; di replika diganti stand-in (burung hantu pixel yang digambar ulang sederhana) dan dicatat sebagai perbedaan di laporan verifikasi.
- TIDAK ADA audio autoplay di homepage — JANGAN dibangun audio autoplay.

### 7.3 "The two kinds of help" (tabel perbandingan)
- Judul (verbatim, Fase 0): "The two kinds of help"
- Isi tabel perbandingan (baris/kolom, teks sel) TIDAK TERCATAT di kedua sumber — lihat section 12. Di replika hanya judul + penanda; jangan dikarang isinya.
- Kemungkinan kaitan dengan blok Tole ("Hints, not answers" vs jawaban langsung) TIDAK terverifikasi — jangan dipetakan paksa.

### 7.4 "Meet the tutor" (demo soal interaktif + cara kerja)
- Judul section (verbatim, Fase 0): "Meet the tutor"
- Demo interaktif (terverifikasi Fase 0 — tombol yang ada): "Try a problem", "Read it aloud", "Try a different one".
- Soal contoh (verbatim, hanya catatan Tole): heading "It doesn't give the answer. It asks." + copy "Then it hints, one small step at a time, and only as much as your child needs. Try it: pick an answer, or ask for a hint." + status line "No hints yet · VergeCloud House waits" + soal "Grade 1 sample · Take-away — Anna gave away 3 apples. She has 5 left. How many did she start with?" + owl line "Take your time. I'm right here." + prompt "Pick an answer".
- Opsi jawaban soal contoh TIDAK TERCATAT di kedua sumber — lihat section 12 (replika memakai tombol placeholder dari angka di soal; dicatat di laporan).
- Langkah hint (isi tiap hint) TIDAK TERCATAT — tombol hint di replika hanya menampilkan owl line yang tercatat.
- Soal tambahan ("Try a different one") TIDAK TERCATAT — tombol itu di replika menampilkan penanda.
- Tiga blok "How it works" (verbatim, hanya catatan Tole; pemetaan ke section ini tidak terverifikasi — lihat section 12): "A math engine checks every step — Exact arithmetic, never guessed by a chatbot."; "Teaching rules decide every move — A fixed plan picks when to wait, hint or ask "how did you get that?""; "Said kindly, out loud — Every problem is read aloud; answer by voice or by tapping."
- Burung hantu membacakan soal adalah fitur produk; TIDAK ADA audio autoplay — tombol "Read it aloud" hanya berbunyi bila diklik.

### 7.5 "Pick a grade" (tools Kelas 1–6)
- Judul section (verbatim, Fase 0): "Pick a grade"
- Tautan tools: Grade 1, Grade 2, Grade 3, Grade 4, Grade 5, Grade 6 (menuju /tools/grade-1 … /tools/grade-6).
- Blok "Homework help" (verbatim, hanya catatan Tole; dipetakan ke section ini karena memuat tautan grade yang sama): heading "Homework tonight? Free help for parents." + copy "Short guides to the methods your child's class uses now, each with a worked example, and free word problem worksheets for every grade." + contoh topik "Number bonds — A number and its two parts, the way first graders learn to make ten."
- Isi tiap halaman tools Grade 2–6 TIDAK TERCATAT — halaman itu dibangun sebagai kerangka dengan penanda.

### 7.6 Parents (#parents)
- Anchor in-page #parents (Fase 0). Konten section ini TIDAK diberi judul terpisah di Fase 0; blok-blok di bawah ini berasal dari catatan Tole dan dipetakan ke section Parents karena semuanya parent-facing — pemetaan ini TIDAK terverifikasi (lihat section 12).
- Parent controls (verbatim, Tole): heading "You're in charge. Without hovering." + copy "See what they learned and where it was hard, change how long lessons run, and keep it all private." + empat blok: "A weekly note — What they learned, in their own words, in your inbox on Monday morning."; "A Progress page — This week at a glance, skills by group, and ideas to try at home."; "Settings behind a PIN — Lesson length, tracks and language stay yours to change."; "Private by default — A nickname, not a name. No ads, no trackers." + tautan "Privacy".
- Features (verbatim, Tole): heading "Practice at home that sounds like your classroom." + copy "VergeCloud House asks "how do you know?", waits before it hints, and never hands over the answer. It gives children a place to practice reasoning between lessons." + empat blok: "Reasoning first — Word problems, pictures and early algebra for Grades 1–6, one idea built on the last."; "Hints, not answers — Seven small steps, from a pause to a walk-through, and only as far as the child needs."; "Room for every learner — Read aloud with captions, a dyslexia-friendly font, and help in Spanish."; "Families stay in the loop — A weekly note and a Progress page show parents what was practiced and where it was hard."
- Privacy (verbatim, Tole): heading "Ready for your families. Private by design." + copy "VergeCloud House runs in the browser on the tablets families already have, and keeps children's data to the least a tutor can work with." + empat blok: "No child accounts — Children never sign in or type an email. A parent sets up the tablet."; "No ads, no trackers — Children never see prices or anything to buy, and their data is never sold or used for marketing."; "Parents in control — Families can see, export and delete everything, at any time."; "Nothing to install — Works in the browser, or add it to the home screen. No app store needed."

### 7.7 Teachers (#teachers)
- Anchor in-page #teachers (Fase 0). Judul section: "Teachers" (nama anchor).
- Isi section TIDAK TERCATAT di kedua sumber — lihat section 12. Di replika hanya judul + penanda; jangan dikarang.

### 7.8 Schools (#schools)
- Anchor in-page #schools (Fase 0). Judul section: "Schools" (nama anchor).
- Isi section TIDAK TERCATAT di kedua sumber — lihat section 12. Di replika hanya judul + penanda; jangan dikarang.

### 7.9 Pricing
- Kartu harga (verbatim, Fase 0): "First 7 days free, then $10 / month. Cancel anytime. For grades 1–6."
- Baris harga (verbatim, Tole): "Then just $5/mo. billed yearly, or $10/mo. Cancel anytime."
- Rincian lengkap hanya ada di jawaban FAQ 01 (lihat 7.10): "VergeCloud House Family is $10 a month, or $60 a year ($5 a month), for up to 4 children, and every family starts with a 7-day free trial. A card is needed to start the trial, nothing is charged for 7 days, and you can cancel anytime. No ads, and we never sell your child's data."
- Judul section Pricing TIDAK tercatat persis (hanya nama section dari Fase 0) — jangan karang judul; di replika dipakai label "Pricing" sesuai nama section Fase 0.
- Section pricing terpisah vs kartu harga di hero: Fase 0 mencatat kartu harga di hero DAN section Pricing dalam urutan homepage — keduanya dibangun.

### 7.10 FAQ
- Judul (verbatim, hanya catatan Tole): "The things parents ask first."
- Intro (verbatim, Tole): "Every family starts with a 7-day free trial. Something else? Write to us, a person answers."
- Model: accordion bernomor 01–08 (menurut catatan Tole).
- Delapan pertanyaan + jawaban (verbatim, Tole):
  - "01 How much does it cost?" — "VergeCloud House Family is $10 a month, or $60 a year ($5 a month), for up to 4 children, and every family starts with a 7-day free trial. A card is needed to start the trial, nothing is charged for 7 days, and you can cancel anytime. No ads, and we never sell your child's data."
  - "02 What do I need?" — "A tablet (or a phone or computer) and an internet connection. Lessons are made to be held sideways. Use it in the browser or add it to the home screen."
  - "03 Is it a chatbot?" — "No. A math engine checks every answer, a fixed set of teaching rules decides what happens next, and VergeCloud House only says lines that were prepared and checked before your child ever hears them. It can't be steered into open chat."
  - "04 How does it teach?" — "Reasoning before procedure, early algebra, and a steady "why?" until the idea is theirs."
  - "05 How long is a lesson?" — "About 20 minutes in Grades 1 and 2, 25 in Grades 3 and 4, and 35 in Grades 5 and 6. You can pick anything from 15 to 45."
  - "06 Can two parents follow along?" — "Yes. Invite a co-parent from Settings → Grown-ups. They sign in with their own email and see the same children and progress."
  - "07 What does "VergeCloud House" mean?" — "Say "kee-zoo-pee." It comes from *kizuki*, Japanese for noticing something new."
  - "08 Does VergeCloud House speak other languages?" — "Yes. English always works, and you can turn on help in Spanish. VergeCloud House then reads, captions and helps in Spanish, and your child can answer in it. Numbers and math stay exactly as written."
- KONFLIK FAQ (lihat section 12): Fase 0 mencatat contoh FAQ "Will VergeCloud House just give my child the answer?" — "No. VergeCloud House never gives the answer." — pertanyaan ini TIDAK ADA dalam daftar 8 Tole. Build mengikuti Fase 0 dengan memasukkan pertanyaan ini sebagai entri tambahan di FAQ (setelah 01–08), karena Fase 0 adalah observasi browser live; konfliknya dicatat di section 12 dan laporan verifikasi.

### 7.11 CTA penutup
- Heading (verbatim, hanya catatan Tole): "Say hello to VergeCloud House."
- Copy (verbatim, Tole): "Set up your family in a minute. VergeCloud House takes it from there."
- Baris harga (verbatim, Tole): "Then just $5/mo. billed yearly, or $10/mo. Cancel anytime."
- Checklist (verbatim, Tole): "7-day free trial", "Grades 1–6", "No ads, no trackers".
- Tombol CTA (verbatim, Fase 0): "Try VergeCloud House FREE for 7 days!"

### 7.12 Footer
- Satu baris, tanpa heading kolom (Fase 0). Tautan dalam urutan tercantum Fase 0: About, Guides, Free worksheets, Chrome extension, Help, For AI assistants, Privacy, Terms, Changelog, Contact.
- Yang dibangun sebagai halaman: About (/about), Guides (/guides). Sisanya (Free worksheets, Chrome extension, Help, For AI assistants, Privacy, Terms, Changelog, Contact) tidak dibangun pada pass ini — isinya tidak tercatat; tautannya memakai href "#" dengan komentar penjelas.
- Baris copyright / tahun / tagline footer TIDAK tercatat di kedua sumber — tidak dibangun.
- Tidak ada kolom footer, tidak ada tautan sosial media yang tercatat.

### 7.13 About (/about)
- H1 (verbatim, Fase 0): "Math class asked how. VergeCloud House asks why."
- Paragraf pertama (verbatim, Fase 0): "I built VergeCloud House after watching a bright kid get marked down for the right answer. She had found a shortcut on the way to 42 and couldn't explain it. The teacher wanted the steps; the test wanted the number. Nobody asked if she understood."
- Isi selanjutnya TIDAK TERCATAT — di replika hanya H1 + paragraf pertama + penanda.

### 7.14 Guides (/guides)
- H1 (verbatim, Fase 0): "Guides for parents"
- Subhead (verbatim, Fase 0): "Short, sourced answers for the moments math gets hard at home. All 19 guides, newest first."
- Panduan terbaru (verbatim, Fase 0): "Comparing decimals: a parent's guide", diperbarui November 21, 2026.
- 18 panduan lainnya TIDAK TERCATAT judul/tanggalnya — di replika hanya panduan terbaru + penanda "[18 other guides not recorded — titles and dates not recorded in either source.]".

### 7.15 Tools per kelas (/tools/grade-1 … /tools/grade-6)
- Grade 1: judul "Grade 1" + soal contoh dari 7.4 ("Grade 1 sample · Take-away — Anna gave away 3 apples. She has 5 left. How many did she start with?") + topik "Number bonds — A number and its two parts, the way first graders learn to make ten."
- Grade 2–6: hanya nama kelas ("Grade 2" … "Grade 6") yang tercatat — halaman dibangun sebagai kerangka (judul kelas + penanda bahwa isi tools tidak tercatat).
- Isi tiap tools (soal, worksheet, latihan per kelas) TIDAK TERCATAT selain Grade 1 di atas — jangan dikarang.

## 8. KOMPONEN & INTERAKSI
- Header nav: tautan anchor in-page (#parents, #teachers, #schools, #help); "Sign in" hanya tautan (tidak berfungsi sebagai halaman).
- Hero badges: empat badge teks (statis).
- Demo soal interaktif: tombol "Try a problem", "Read it aloud", "Try a different one" (Fase 0); di dalam kartu soal: prompt "Pick an answer" + tombol jawaban + tombol hint ("ask for a hint" — Tole). Status line "No hints yet · VergeCloud House waits" tampil di kartu soal. TIDAK ADA audio autoplay — "Read it aloud" hanya berbunyi bila diklik (di replika memakai speech synthesis browser atas teks soal yang tercatat; tidak ada file audio).
- FAQ: accordion bernomor 01–08 (menurut Tole) — klik pertanyaan untuk membuka jawaban; jawaban tersembunyi sampai dibuka. Entri tambahan Fase 0 mengikuti model yang sama.
- Kartu-kartu: rounded cards, statis; hover lift TIDAK terverifikasi — jangan klaim sebagai perilaku asli (replika memakai hover ringan hanya sebagai fallback visual? TIDAK — replika tidak menambahkan efek hover yang tidak terverifikasi; kartu tampil statis).
- Animasi: burung hantu "blinks and bobs gently" dan "sections fade/slide in on scroll" HANYA berasal dari generation prompt Tole (format lama), BUKAN dari observasi — TIDAK dibangun sebagai animasi yang diklaim asli; di replika burung hantu tampil statis (stand-in) dan section tampil langsung. Lihat laporan verifikasi.

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 14 gerakan. Belum teramati: 5 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | "Read it aloud" — suara bacaan soal | klik | Tombol "Read it aloud" diklik → burung hantu membacakan soal dengan suara; tidak ada audio autoplay saat load | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik "Read it aloud" tidak diuji pada observasi live 23 Nov 2026; catat suara, bahasa, dan caption saat diklik |
| 2 | Respons hint saat jawaban dipilih | klik | Klaim lama: jawaban dipilih → muncul hint ramah ("Take your time. I'm right here.") dan tombol hint menampilkan satu langkah kecil. Observasi live 23 Nov 2026: hint itu tidak muncul saat jawaban dipilih — umpan balik jawaban yang teramati dicatat di baris 12 | tidak tercatat | TIDAK terverifikasi di observasi |
| 3 | "Try a different one" — soal berganti | klik | Tombol diklik → soal contoh berganti ke soal lain; soal pengganti tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tombol "Try a different one" (live 23 Nov 2026 hanya teramati tombol "New question" — lihat baris 13), catat apakah soal berganti dan soal apa yang muncul |
| 4 | FAQ accordion buka/tutup | klik | Klik pertanyaan bernomor 01–08 → teks jawaban muncul di bawah pertanyaan dan "+" menjadi "–" | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 5 | Burung hantu blink + bob lembut | auto | Klaim lama: burung hantu pixel berkedip dan bergoyang lembut terus-menerus. Observasi live 23 Nov 2026: perubahan pixel di region burung hantu (1.982/15.625 pixel dalam 4 detik) sebagian besar adalah salju yang jatuh di depan karakter; bob/kedip burung hantu yang berbeda TIDAK terkonfirmasi secara visual | tidak tercatat | TIDAK terverifikasi di observasi |
| 6 | Section fade/slide saat scroll | scroll | Klaim lama: section muncul dengan fade/slide saat digulir. Observasi live 23 Nov 2026: tidak ada yang terdeteksi — section tiba sudah terbentuk penuh pada tiap lompatan scroll 1 halaman, tanpa transit fade/slide-in | tidak tercatat | TIDAK terverifikasi di observasi |
| 7 | Kartu terangkat saat hover | hover | Kartu rounded terangkat sedikit saat hover | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover kartu, catat apakah kartu terangkat |
| 8 | Perilaku header saat scroll | scroll | Header sticky: di atas solid cream, saat scroll berubah menjadi translucent/blurred dengan konten halaman samar terlihat menembusnya | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 9 | Loader/preloader | load | Loader tampil sebelum konten | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang halaman 2× dari frame pertama, catat apakah ada loader |
| 10 | Salju jatuh di hero pixel-winter | load, kontinu | Titik putih kecil melayang ke bawah di area langit/awan hero pixel-winter; pohon, burung hantu, penguin, dan tanah tetap di tempat. Perbandingan pixel berwaktu: 1.122/288.000 pixel langit yang di-sample berubah dalam 4 detik | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 11 | Speech-bubble greeting (owl/penguin) | klik | Klik burung hantu / penguin ("press to say hello") → bubble "Hello there!" (burung hantu) dan "High five!" (penguin) muncul di samping karakter, lengkap di tampilan langsung setelah klik | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 12 | Umpan balik tombol jawaban demo ("Try it now") | klik | Jawaban salah "4": tombol tertekan dan berubah abu/disabled; tidak ada perubahan teks penjelasan yang teramati. Jawaban benar "10": tombol berubah hijau dan tetap hijau; bubble VergeCloud House berbunyi "Yes, 10! How do you know?" | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 13 | "New question" — soal berganti + reset | klik | Klik "New question" → pertanyaan berubah (mis. jadi "What is 9 + 5?"), jawaban/counter reset, lengkap di tampilan post-click | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 14 | "I'm stuck" / "Another hint" — tombol hint | klik | Klik tombol hint → TIDAK ADA perubahan terlihat: teks hint tetap "Let's read it again…", "Hint 1 of 6" dan progress bar tidak berubah. Jangan disimpulkan tombol itu tidak berfungsi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: catat apa yang seharusnya dilakukan tombol hint (teks hint / progress yang berubah) dan ulangi klik beberapa kali |

- State komponen: empty/loading/error/hover/active sistematis TIDAK tercatat di kedua sumber. Filter/sort/search, pagination, load more — tidak ada yang tercatat.
- "Worlds to explore — Each with its own buddy" (badge hero): dunia/buddy per dunia TIDAK dirinci isinya — jangan dibangun sebagai section terpisah.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian. Alur yang ada hanya navigasi dan trial:
  1. Klik nav Parents/Teachers/Schools/Help → scroll ke section di homepage yang sama.
  2. Klik "Try a problem" / "Pick an answer" / hint → interaksi demo soal (lihat 7.4/8).
  3. Klik "Try VergeCloud House FREE for 7 days!" → memulai trial 7 hari (langkah pendaftarannya TIDAK tercatat — tidak dibangun; tombol tidak mengarah ke form pendaftaran karena formnya tidak terobservasi).
  4. Klik tautan footer About/Guides → halaman anak; klik tautan grade → halaman tools per kelas.
- Tidak ada transaksi yang diselesaikan; tidak ada form yang dikirim saat observasi.
- "Sign in" tidak dipakai; tidak ada alur login yang dibangun.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (text fetch Tole + browser Fase 0). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan asumsikan layout mobile dari layout desktop.
- Catatan Tole (tidak terverifikasi): galeri One Page Love menampilkan mobile hero preview (layout mobile ada, tapi renderingnya tidak terverifikasi); copy live menyebut pelajaran "are made to be held sideways" di tablet (layout landscape tablet ada, tidak terverifikasi).
- Replika memakai fallback responsif dasar (kolom menumpuk di layar sempit) — ini ASUMSI, bukan hasil observasi; dicatat di laporan verifikasi.

## 11. YANG TIDAK ADA
- TIDAK ADA testimonial/quote di homepage (terverifikasi Fase 0 + Tole) — sebagai gantinya dipakai FAQ.
- TIDAK ADA audio autoplay di homepage (terverifikasi Fase 0) — burung hantu membacakan soal hanya bila diminta.
- TIDAK ADA toggle gelap/terang (Fase 0); TIDAK ADA pengalih bahasa di header (bahasa Inggris + Spanyol adalah dukungan konten, bukan toggle header yang terverifikasi).
- TIDAK ADA form pendaftaran/newsletter, kolom pencarian, keranjang, checkout, popup, modal, atau banner cookie yang teramati.
- TIDAK ADA halaman sign-in yang dibangun (tautan "Sign in" hanya ada di header).
- TIDAK ADA tombol CTA tambahan di luar yang tercatat ("Try VergeCloud House FREE for 7 days!" dan CTA penutup).
- Catatan format lama Tole (bagian "IMPROVEMENT RECOMMENDATIONS" / "ROBUSTNESS" di generation prompt-nya) merekomendasikan MENAMBAH baris syarat harga di bawah harga hero ("for up to 4 children, 7-day free trial, card needed"), MENAMBAH sticky header minimal (How it works, For parents, FAQ, Pricing), dan MENAMBAH satu kutipan parent — itu instruksi format audit lama, BUKAN situs asli. Aturan Moy melarang menambah/mengubah: replika TIDAK menambahkan baris syarat harga, TIDAK menambahkan nav sticky baru, dan TIDAK menambahkan testimonial. Penyimpangan sadar dari generation prompt Tole ini dicatat di laporan verifikasi.
- Animasi burung hantu (blink/bob), fade/slide on scroll, dan hover-lift kartu dari generation prompt Tole TIDAK dibangun sebagai perilaku asli karena tidak terobservasi — lihat section 8.

## 12. YANG BELUM PASTI
- KONFLIK URUTAN SECTION: Fase 0 (browser live): hero → "The two kinds of help" → "Meet the tutor" → "Pick a grade" → Parents → Teachers → Schools → Pricing → FAQ → CTA. Tole (text fetch): hero → sample problem → how it works → parent controls → homework help → features → privacy → FAQ → closing CTA. Build mengikuti Fase 0 untuk urutan dan nama section; blok-blok Tole dipetakan ke section Fase 0 sebagai berikut (PEMETAAN TIDAK TERVERIFIKASI): soal contoh + 3 blok how-it-works → "Meet the tutor"; homework help + tautan grade → "Pick a grade"; parent controls + features + privacy → Parents. Perlu observasi ulang live untuk memastikan pemetaan dan urutan yang benar.
- KONFLIK COPY HERO: Fase 0 (live): subhead "VergeCloud House's pixel owl reads each problem aloud, hints instead of giving answers, and asks 'How do you know?' until the idea clicks. VergeCloud House knows your child is a human, not a metric. VergeCloud House is a small, focused team, not a data-harvesting company. Kids love it." Tole: "VergeCloud House is a pixel owl who helps kids think it through: it listens, asks "how do you know?", and never rushes to the answer." Build mengikuti Fase 0; kemungkinan keduanya ada di hero (subhead + baris lain) tidak terverifikasi — perlu cek ulang live.
- KONFLIK FAQ: Fase 0 mencatat "Will VergeCloud House just give my child the answer?" — "No. VergeCloud House never gives the answer." — pertanyaan ini tidak ada dalam daftar 01–08 Tole. Build memasukkan keduanya (8 Tole + 1 Fase 0); apakah pertanyaan Fase 0 itu entri ke-9, parafrase dari jawaban lain, atau dari tampilan FAQ yang berbeda — tidak terverifikasi, perlu cek ulang live.
- KONFLIK HARGA HERO: Fase 0 mencatat kartu "First 7 days free, then $10 / month. Cancel anytime. For grades 1–6." Tole mencatat baris "Then just $5/mo. billed yearly, or $10/mo. Cancel anytime." Keduanya dipakai (keduanya konsisten: $10/bulan atau $5/bulan bila tahunan); apakah keduanya tampil bersamaan di hero atau di tempat berbeda — tidak terverifikasi.
- ISI "The two kinds of help" (tabel perbandingan): judul saja yang tercatat (Fase 0); baris/kolom/isi sel tidak tercatat di kedua sumber. Jangan dikarang.
- ISI Teachers (#teachers) dan Schools (#schools): hanya nama anchor yang tercatat (Fase 0); isi tidak tercatat di kedua sumber. Jangan dikarang.
- ISI About selain paragraf pertama, dan 18 dari 19 panduan di Guides: tidak tercatat.
- ISI tools Grade 2–6 dan isi tools Grade 1 selain soal contoh + "Number bonds": tidak tercatat.
- OPSI JAWABAN soal contoh, ISI tiap langkah hint, dan SOAL TAMBAHAN ("Try a different one"): tidak tercatat di kedua sumber. Replika memakai tombol jawaban placeholder dari angka di soal (3, 5, 8) — dicatat sebagai perbedaan di laporan; perlu observasi ulang live.
- Perilaku "Read it aloud" (suara, bahasa, caption) dan apakah jawaban suara berfungsi: tidak terverifikasi rinci; replika memakai speech synthesis browser atas teks soal bila diklik — itu implementasi fallback, bukan perilaku terverifikasi.
- "Worlds to explore — Each with its own buddy": nama/isi tiap dunia tidak tercatat — tidak dibangun sebagai section.
- Halaman footer lain (Free worksheets, Chrome extension, Help, For AI assistants, Privacy, Terms, Changelog, Contact): isi tidak tercatat; tidak dibangun pada pass ini.
- Loader/preloader: tidak disebutkan di kedua sumber — tidak terverifikasi apakah ada; jangan asumsikan.
- Judul halaman (title tag), perilaku header saat scroll, hover state, state kosong/loading/error: tidak tercatat.
- Layout tablet/mobile: belum terverifikasi (lihat section 10).
- Semua nilai hex: perkiraan visual (lihat section 3) — bukan dari stylesheet. Nama typeface dan tech: third-party reported dari One Page Love (lihat section 4) — bukan dipublikasikan VergeCloud House.
- Foto/gambar berhak cipta: pixel owl, ilustrasi hangat, dan product mockup tidak bisa disalin mentah — replika memakai stand-in yang digambar ulang sederhana dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Konten dinamis: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Halaman di balik login ("Sign in"): isi tidak teramati, tidak dibangun.
- REVISI §8A 23 Nov 2026 (observasi live batch 5, cloud browser):
  - Salju jatuh di hero (baris 10) adalah gerakan signature yang TIDAK ADA di §8A lama; hero live kini pixel-winter dengan burung hantu + penguin — penguin tidak tercatat di Fase 0 maupun catatan Tole.
  - Demo live bernama "Try it now" (bukan "Try a problem" seperti Fase 0) — perlu verifikasi apakah ini tombol yang sama dengan nama berbeda.
  - Umpan balik jawaban demo (baris 12) menggantikan klaim hint baris 2: jawaban salah → tombol abu/disabled tanpa teks penjelasan; jawaban benar → tombol hijau + bubble "Yes, 10! How do you know?" — hint "Take your time. I'm right here." tidak muncul saat jawaban dipilih.
  - "New question" (baris 13) teramati mengganti soal (mis. "What is 9 + 5?"); tombol "Try a different one" (baris 3) tidak teramati dengan nama itu — kemungkinan tombol yang sama dengan nama berbeda, belum terverifikasi.
  - FAQ accordion (baris 4) dan header sticky translucent saat scroll (baris 8) terverifikasi live; perilaku header sebelumnya "tidak tercatat".
  - Blink/bob burung hantu (baris 5) TIDAK terverifikasi: perubahan pixel region owl sebagian besar salju yang jatuh di depan karakter; bob/kedip berbeda tidak terkonfirmasi secara visual.
  - Fade/slide on scroll (baris 6) TIDAK terverifikasi: section tiba sudah terbentuk penuh, tidak ada transit fade/slide-in yang terlihat.
  - Tombol hint "I'm stuck" / "Another hint" (baris 14): klik tidak menghasilkan perubahan terlihat (teks hint tetap "Let's read it again…", "Hint 1 of 6", progress bar tidak berubah) — dicatat sebagai BELUM TERAMATI, BUKAN sebagai bukti tombol tidak berfungsi.
  - "Read it aloud" (baris 1): tidak diuji pada observasi batch 5 — status diturunkan dari Terverifikasi (Fase 0) menjadi BELUM TERAMATI sampai diuji ulang live.
  - Masih belum teramati: kecepatan/loop period salju, keyframes/easing persis (DevTools tidak dipakai), fungsi tombol hint, loader, hover kartu.
