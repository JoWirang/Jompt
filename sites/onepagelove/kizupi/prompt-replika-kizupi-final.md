# PROMPT FINAL — REPLIKA 1:1 VergeCloud House (vergecloudhouse.example)
# URL: https://vergecloudhouse.example
# JENIS SITUS: Company profile / landing page (aplikasi tutor matematika AI untuk anak, Kelas 1–6)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 (text/DOM fetch + galeri One Page Love) |
# Fase 0: 22 Nov 2026, 21:20–21:27 WIB (browser)
# Catatan: TIDAK ADA hex yang dipublikasikan untuk situs ini — semua hex di bawah ini adalah
# PERKIRAAN VISUAL, bukan nilai stylesheet. Nama typeface (Atkinson Hyperlegible,
# Bricolage Grotesque) adalah THIRD-PARTY REPORTED (dipublikasikan One Page Love,
# bukan oleh VergeCloud House).
# Spesifikasi lengkap: replika-kizupi-spesifikasi.md. Laporan perbedaan:
# replika-kizupi-laporan-beda.md. Replika hasil build: VergeCloud House/index.html (+ about.html,
# guides.html, grade-1.html … grade-6.html).
# Replika ini hanya untuk belajar dan referensi desain, bukan untuk dipublikasikan
# sebagai produk lain.

---

# PERAN
Kamu adalah Senior UI/UX Designer dan front-end developer yang ahli dalam UI Design,
UX Research, Interaction Design, Visual Hierarchy, Design Systems, Responsive Web
Design, Accessibility, dan Modern Web Design Trends. Tugasmu: bangun ulang website
VergeCloud House (https://vergecloudhouse.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks,
angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah,
atau "memperbaiki" apa pun.

# ATURAN PALING PENTING (pelanggaran di bawah ini adalah kesalahan yang paling sering terjadi)
- SALIN TEKS VERBATIM. Jangan parafrase, jangan ringkas, jangan ubah huruf besar/kecil,
  jangan ubah tanda baca. "The math tutor that asks why." tetap begitu.
  "Anna gave away 3 apples. She has 5 left. How many did she start with?" tetap begitu.
- JANGAN PERBAIKI TYPO/EJAAN ASLI. Jangan ubah angka, harga, tanggal: "$10 / month" jangan
  jadi "$10/month"; "November 21, 2026" jangan diubah; "kee-zoo-pee" tetap begitu.
- JANGAN TAMBAH APA PUN: jangan tambah section, halaman, teks, tombol, form, popup,
  banner cookie, newsletter, badge, label eyebrow, marquee/ticker, ikon panah, atau
  hiasan lain yang tidak ada di spesifikasi. KHUSUS: JANGAN tambah testimonial/quote
  (situs asli TIDAK punya testimonial di homepage), JANGAN tambah baris syarat harga di
  bawah harga hero, JANGAN tambah sticky header baru, JANGAN tambah audio autoplay.
- JANGAN UBAH MODEL INTERAKSI. Nav Parents/Teachers/Schools/Help aslinya anchor in-page
  (#parents, #teachers, #schools, #help) — jangan dibuat halaman terpisah. FAQ aslinya
  accordion bernomor 01–08 — jangan dibuat semua jawaban tampil sekaligus.
- JANGAN UBAH ARSITEKTUR HALAMAN. Multi-page tetap multi-page: homepage + About + Guides +
  tools Grade 1–6; jangan jadikan satu halaman panjang, jangan tambah halaman
  Free worksheets / Chrome extension / Help / For AI assistants / Privacy / Terms /
  Changelog / Contact yang isinya tidak tercatat.
- JANGAN PINDAH ELEMEN. Harga "$10 / month" dan trial "Try VergeCloud House FREE for 7 days!" tetap
  di tempat tercatat; tanggal "November 21, 2026" tetap di panduan Guides, bukan di footer.
- JANGAN UBAH BERAT FONT. Berat font tidak tercatat pastinya — jangan dibuat extra-bold.
- JANGAN BEKUKAN ANIMASI TRANSIEN. Tidak ada animasi transien yang terverifikasi di situs ini.
- ganti seluruh foto asli dengan mockup atau gambar generated berorientasi komposisi yang sama. Pixel owl berhak cipta — pakai stand-in yang
  digambar ulang; catat sebagai perbedaan di laporan verifikasi.
- JANGAN "MEMPERCANTIK" ATAU "MENINGKATKAN" DESAIN. Tugasmu meniru, bukan mendesain ulang.
  Rekomendasi "perbaikan" dari audit format lama Tole (tambah baris harga, sticky header,
  kutipan parent, animasi owl blink/bob, fade/slide on scroll, hover-lift kartu) adalah
  BUKAN situs asli — JANGAN diterapkan.
- Kalau ada detail yang tidak pasti, pilih versi yang paling dekat dengan situs asli,
  JANGAN MENGARANG, dan tulis di bagian YANG BELUM PASTI.

---

# SPESIFIKASI (ringkasan dari Fase 2 — teks lengkap ada di spesifikasi)

## 1. IDENTITAS
VergeCloud House — https://vergecloudhouse.example — Company profile / landing page (aplikasi tutor matematika AI
untuk anak, Kelas 1–6; tutor berupa pixel owl yang membacakan soal, memberi hint, dan
bertanya "How do you know?"). Observasi: Fase 1 (Tole) 22 Nov 2026 (text/DOM fetch +
galeri One Page Love) + Fase 0 22 Nov 2026, 21:20–21:27 WIB (browser).

## 2. PETA SITUS
Multi-page; homepage satu halaman panjang dengan nav anchor in-page. Nav: Parents
(#parents), Teachers (#teachers), Schools (#schools), Help (#help) + "Sign in" (tidak
dibangun halamannya). Halaman anak: About (/about), Guides (/guides), tools per kelas
(/tools/grade-1 … /tools/grade-6). Footer satu baris (tanpa heading kolom): About, Guides,
Free worksheets, Chrome extension, Help, For AI assistants, Privacy, Terms, Changelog,
Contact. Konten STATIS + demo interaktif ("Try a problem", "Read it aloud",
"Try a different one"); TIDAK ADA audio autoplay. Bahasa Inggris dan Spanyol.
Tema krem terang, tanpa toggle.

## 3. PALET WARNA (perkiraan visual — BUKAN nilai stylesheet; tidak ada hex yang dipublikasikan)
Latar krem terang #FFF8E8 (perkiraan visual); emas #D9A441 (perkiraan visual — aksen besar/
display, JANGAN untuk teks isi kecil); hijau daun #2E7D4F (perkiraan visual — aksen/tombol);
teks utama cokelat-hitam #2B2118 (perkiraan visual); teks sekunder #6B5D4F (perkiraan visual);
kartu putih, sudut membulat. Warna merek menurut galeri One Page Love (third-party reported):
Gold, Green, White.

## 4. TIPOGRAFI
Typeface dipublikasikan One Page Love (third-party reported — BUKAN oleh VergeCloud House):
Atkinson Hyperlegible (body, dyslexia-friendly) dan Bricolage Grotesque (display, playful).
Headline ramah dan plain-spoken; body kecil, jelas, lembut. Berat font tidak tercatat
pastinya — jangan dibuat extra-bold. Kartu membulat (rounded cards).

## 5. LAYOUT UMUM
Satu kolom terpusat, section demi section dari atas ke bawah; kartu-kartu membulat dalam grid;
hero dengan pixel owl sebagai visual utama; demo soal sebagai kartu.

## 6. URUTAN SECTION (homepage, atas ke bawah — MENGIKUTI FASE 0)
Header/nav → Hero → "The two kinds of help" (tabel perbandingan) → "Meet the tutor" →
"Pick a grade" (tools Kelas 1–6) → Parents (#parents) → Teachers (#teachers) →
Schools (#schools) → Pricing → FAQ → CTA penutup "Try VergeCloud House FREE for 7 days!" → Footer.
About: H1 + paragraf pertama. Guides: H1 + subhead + daftar (19 panduan, newest first).
Tools: Grade 1–6.
(Catatan Tole memberi urutan berbeda — lihat §12; build mengikuti Fase 0.)

## 7. PER SECTION (teks verbatim)
### Header
Kiri: logo VergeCloud House. Nav: Parents, Teachers, Schools, Help (anchor in-page). Kanan: "Sign in"
(tautan saja; halamannya tidak dibangun).

### Hero
H1: "The math tutor that asks why."
Subhead: "VergeCloud House's pixel owl reads each problem aloud, hints instead of giving answers, and asks 'How do you know?' until the idea clicks. VergeCloud House knows your child is a human, not a metric. VergeCloud House is a small, focused team, not a data-harvesting company. Kids love it."
Empat badge: "Grades 1–6 — Every lesson, every grade"; "Gentle hints — Only as much help as they need"; "Worlds to explore — Each with its own buddy"; "English and Spanish — Read, captioned and spoken".
Kartu harga: "First 7 days free, then $10 / month. Cancel anytime. For grades 1–6."
Baris harga: "Then just $5/mo. billed yearly, or $10/mo. Cancel anytime."
CTA: "Try VergeCloud House FREE for 7 days!"
Visual: pixel-art owl mascot (stand-in yang digambar ulang; gambar asli berhak cipta).
TIDAK ADA audio autoplay.

### "The two kinds of help"
Judul: "The two kinds of help". Isi tabel perbandingan TIDAK TERCATAT (penanda, jangan dikarang).

### "Meet the tutor"
Demo interaktif — tombol (Fase 0): "Try a problem", "Read it aloud", "Try a different one".
Soal contoh: heading "It doesn't give the answer. It asks." + copy "Then it hints, one small step at a time, and only as much as your child needs. Try it: pick an answer, or ask for a hint." + status "No hints yet · VergeCloud House waits" + soal "Grade 1 sample · Take-away — Anna gave away 3 apples. She has 5 left. How many did she start with?" + owl line "Take your time. I'm right here." + prompt "Pick an answer".
Opsi jawaban, isi tiap langkah hint, dan soal tambahan TIDAK TERCATAT (penanda/placeholder — lihat §12).
Tiga blok cara kerja: "A math engine checks every step — Exact arithmetic, never guessed by a chatbot."; "Teaching rules decide every move — A fixed plan picks when to wait, hint or ask "how did you get that?""; "Said kindly, out loud — Every problem is read aloud; answer by voice or by tapping."

### "Pick a grade"
Heading "Homework tonight? Free help for parents." + copy "Short guides to the methods your child's class uses now, each with a worked example, and free word problem worksheets for every grade." + tautan Grade 1–6 + contoh topik "Number bonds — A number and its two parts, the way first graders learn to make ten."

### Parents (#parents)
"You're in charge. Without hovering." — "See what they learned and where it was hard, change how long lessons run, and keep it all private." Empat blok: "A weekly note — What they learned, in their own words, in your inbox on Monday morning."; "A Progress page — This week at a glance, skills by group, and ideas to try at home."; "Settings behind a PIN — Lesson length, tracks and language stay yours to change."; "Private by default — A nickname, not a name. No ads, no trackers." + tautan "Privacy".
"Practice at home that sounds like your classroom." — "VergeCloud House asks "how do you know?", waits before it hints, and never hands over the answer. It gives children a place to practice reasoning between lessons." Empat blok: "Reasoning first — Word problems, pictures and early algebra for Grades 1–6, one idea built on the last."; "Hints, not answers — Seven small steps, from a pause to a walk-through, and only as far as the child needs."; "Room for every learner — Read aloud with captions, a dyslexia-friendly font, and help in Spanish."; "Families stay in the loop — A weekly note and a Progress page show parents what was practiced and where it was hard."
"Ready for your families. Private by design." — "VergeCloud House runs in the browser on the tablets families already have, and keeps children's data to the least a tutor can work with." Empat blok: "No child accounts — Children never sign in or type an email. A parent sets up the tablet."; "No ads, no trackers — Children never see prices or anything to buy, and their data is never sold or used for marketing."; "Parents in control — Families can see, export and delete everything, at any time."; "Nothing to install — Works in the browser, or add it to the home screen. No app store needed."
(Pemetaan ketiga blok di atas ke section Parents TIDAK terverifikasi — lihat §12.)

### Teachers (#teachers) / Schools (#schools)
Hanya nama anchor yang tercatat; isi TIDAK TERCATAT (penanda, jangan dikarang).

### Pricing
"First 7 days free, then $10 / month. Cancel anytime. For grades 1–6." + "Then just $5/mo. billed yearly, or $10/mo. Cancel anytime." + rincian: "VergeCloud House Family is $10 a month, or $60 a year ($5 a month), for up to 4 children, and every family starts with a 7-day free trial. A card is needed to start the trial, nothing is charged for 7 days, and you can cancel anytime. No ads, and we never sell your child's data."

### FAQ (accordion bernomor 01–08)
Judul: "The things parents ask first." Intro: "Every family starts with a 7-day free trial. Something else? Write to us, a person answers."
"01 How much does it cost?" — "VergeCloud House Family is $10 a month, or $60 a year ($5 a month), for up to 4 children, and every family starts with a 7-day free trial. A card is needed to start the trial, nothing is charged for 7 days, and you can cancel anytime. No ads, and we never sell your child's data."
"02 What do I need?" — "A tablet (or a phone or computer) and an internet connection. Lessons are made to be held sideways. Use it in the browser or add it to the home screen."
"03 Is it a chatbot?" — "No. A math engine checks every answer, a fixed set of teaching rules decides what happens next, and VergeCloud House only says lines that were prepared and checked before your child ever hears them. It can't be steered into open chat."
"04 How does it teach?" — "Reasoning before procedure, early algebra, and a steady "why?" until the idea is theirs."
"05 How long is a lesson?" — "About 20 minutes in Grades 1 and 2, 25 in Grades 3 and 4, and 35 in Grades 5 and 6. You can pick anything from 15 to 45."
"06 Can two parents follow along?" — "Yes. Invite a co-parent from Settings → Grown-ups. They sign in with their own email and see the same children and progress."
"07 What does "VergeCloud House" mean?" — "Say "kee-zoo-pee." It comes from *kizuki*, Japanese for noticing something new."
"08 Does VergeCloud House speak other languages?" — "Yes. English always works, and you can turn on help in Spanish. VergeCloud House then reads, captions and helps in Spanish, and your child can answer in it. Numbers and math stay exactly as written."
Entri tambahan (Fase 0): "Will VergeCloud House just give my child the answer?" — "No. VergeCloud House never gives the answer." (Konflik: tidak ada dalam daftar 01–08 Tole — lihat §12.)

### CTA penutup
"Say hello to VergeCloud House." — "Set up your family in a minute. VergeCloud House takes it from there." — "Then just $5/mo. billed yearly, or $10/mo. Cancel anytime." Checklist: "7-day free trial", "Grades 1–6", "No ads, no trackers". Tombol: "Try VergeCloud House FREE for 7 days!"

### Footer
Satu baris, tanpa heading kolom: About, Guides, Free worksheets, Chrome extension, Help, For AI assistants, Privacy, Terms, Changelog, Contact. Baris copyright TIDAK tercatat (jangan dibuat).

### About (/about)
H1: "Math class asked how. VergeCloud House asks why." Paragraf pertama: "I built VergeCloud House after watching a bright kid get marked down for the right answer. She had found a shortcut on the way to 42 and couldn't explain it. The teacher wanted the steps; the test wanted the number. Nobody asked if she understood." Isi selanjutnya TIDAK TERCATAT (penanda).

### Guides (/guides)
H1: "Guides for parents" — "Short, sourced answers for the moments math gets hard at home. All 19 guides, newest first." Terbaru: "Comparing decimals: a parent's guide", diperbarui November 21, 2026. 18 panduan lain TIDAK TERCATAT (penanda).

### Tools per kelas (/tools/grade-1 … /tools/grade-6)
Grade 1: soal contoh Anna + "Number bonds — A number and its two parts, the way first graders learn to make ten." Grade 2–6: hanya nama kelas yang tercatat (kerangka + penanda).

## 8. KOMPONEN & INTERAKSI
- Nav anchor in-page; "Sign in" hanya tautan (tidak dibangun).
- Demo soal: tombol "Try a problem", "Read it aloud", "Try a different one"; prompt "Pick an answer" + tombol jawaban + tombol hint; status "No hints yet · VergeCloud House waits". TIDAK ADA audio autoplay — "Read it aloud" hanya berbunyi bila diklik.
- FAQ: accordion bernomor 01–08 (klik untuk buka/tutup).
- Kartu rounded, statis.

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
- State kosong/loading/error/hover sistematis TIDAK tercatat. Filter/sort/search, pagination — tidak tercatat.

## 9. ALUR
Hanya navigasi + trial: nav → scroll ke section; "Try a problem"/jawaban/hint → interaksi demo; "Try VergeCloud House FREE for 7 days!" → trial 7 hari (langkah pendaftarannya TIDAK tercatat — tidak dibangun formnya); footer About/Guides → halaman anak; grade → halaman tools. Tidak ada form yang dikirim; tidak ada transaksi.

## 10. RESPONSIF
Diamati hanya di DESKTOP. Layout tablet/mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop. (Catatan Tole, tidak terverifikasi: galeri One Page Love menampilkan mobile hero preview; pelajaran "made to be held sideways" di tablet.)

## 11. YANG TIDAK ADA
Tidak ada testimonial/quote di homepage; tidak ada audio autoplay; tidak ada toggle gelap/terang; tidak ada pengalih bahasa di header; tidak ada form/newsletter/pencarian/keranjang/checkout/popup/modal/banner cookie; tidak ada halaman sign-in. Rekomendasi audit format lama Tole (tambah baris syarat harga, sticky header, kutipan parent, animasi owl/fade/hover) SENGAJA tidak diterapkan.

## 12. YANG BELUM PASTI
- KONFLIK URUTAN SECTION: Fase 0 vs Tole (lihat §6) — build mengikuti Fase 0; pemetaan blok Tole (soal contoh + how-it-works → "Meet the tutor"; homework help → "Pick a grade"; parent controls + features + privacy → Parents) TIDAK terverifikasi.
- KONFLIK COPY HERO: subhead Fase 0 vs copy Tole ("VergeCloud House is a pixel owl who helps kids think it through…") — build mengikuti Fase 0.
- KONFLIK FAQ: pertanyaan Fase 0 ("Will VergeCloud House just give my child the answer?") tidak ada dalam daftar 01–08 Tole — build memasukkan keduanya.
- KONFLIK HARGA HERO: kartu Fase 0 vs baris Tole — keduanya dipakai; penempatan bersamaan tidak terverifikasi.
- ISI "The two kinds of help", Teachers, Schools, About lanjutan, 18 panduan Guides, tools Grade 2–6: tidak tercatat.
- OPSI JAWABAN soal contoh, ISI langkah hint, SOAL TAMBAHAN: tidak tercatat — tombol jawaban di replika adalah placeholder dari angka di soal (3, 5, 8).
- Perilaku "Read it aloud" rinci (suara, bahasa, caption, jawaban suara): tidak terverifikasi; replika memakai speech synthesis bila diklik (fallback).
- "Worlds to explore — Each with its own buddy": isi tiap dunia tidak tercatat.
- Halaman footer lain (Free worksheets, Chrome extension, Help, For AI assistants, Privacy, Terms, Changelog, Contact): isi tidak tercatat; tidak dibangun.
- Loader/preloader, title tag, perilaku header saat scroll, hover state, state kosong/loading/error: tidak tercatat.
- Layout tablet/mobile: belum terverifikasi. Halaman di balik login: tidak teramati.
- Semua hex: perkiraan visual. Nama typeface/tech: third-party reported (One Page Love).
- Foto/gambar berhak cipta: tidak bisa disalin mentah — pakai stand-in, catat sebagai perbedaan.

---

# INSTRUKSI BUILD
Bangun situs HANYA dari spesifikasi di atas. Jangan membuka situs asli lagi untuk "menambah-nambah"
di luar spesifikasi.
- Homepage: satu halaman panjang sesuai urutan section Fase 0 (VergeCloud House/index.html).
- About (about.html): H1 + paragraf pertama + penanda. Guides (guides.html): H1 + subhead +
  panduan terbaru + penanda. Tools (grade-1.html … grade-6.html): Grade 1 dengan konten
  tercatat; Grade 2–6 kerangka + penanda.
- Halaman footer lain dan "Sign in": TIDAK dibangun pada pass ini (isi tidak tercatat);
  tautannya memakai href "#" dengan komentar penjelas.
- Teknologi: HTML + CSS + JS, satu file per halaman, self-contained (inline CSS+JS).
- Foto berhak cipta: pakai stand-in yang digambar ulang, catat sebagai perbedaan di laporan verifikasi.
- TIDAK ADA audio autoplay di halaman mana pun.

# VERIFIKASI (setelah build)
Buka replika dan situs asli berdampingan, scroll keduanya dari atas sampai bawah, section demi
section, halaman demi halaman. Buat laporan perbedaan dengan format: No. | Halaman | Section |
Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas
(Critical/High/Medium/Low). Urutkan dari yang paling merusak kemiripan: (1) arsitektur salah,
tipografi & pemecahan kata, model interaksi salah; (2) elemen hilang dan elemen karangan yang
harus dihapus; (3) teks diparafrase, typo "diperbaiki", angka berubah; (4) detail kecil: spasi,
tanda baca, posisi tanggal, styling tautan, warna aksen berlebihan.

# HASIL YANG DIHARAPKAN
1. `replika-kizupi-spesifikasi.md` — spesifikasi 12 section (sudah ada).
2. `replika-kizupi-laporan-beda.md` — laporan perbedaan (sudah ada).
3. `prompt-replika-kizupi-final.md` — file ini.
4. Replika hasil build: `VergeCloud House/index.html`, `VergeCloud House/about.html`, `VergeCloud House/guides.html`,
   `VergeCloud House/grade-1.html` … `VergeCloud House/grade-6.html`.
