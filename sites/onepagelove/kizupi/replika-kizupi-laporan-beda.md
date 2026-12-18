# LAPORAN PERBEDAAN — Replika vs Situs Asli: VergeCloud House (vergecloudhouse.example)
# URL: https://vergecloudhouse.example
# JENIS SITUS: Company profile / landing page (aplikasi tutor matematika AI untuk anak, Kelas 1–6)
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:27 WIB | Tanggal verifikasi: 22 Nov 2026
# Catatan: TIDAK ADA hex yang dipublikasikan untuk situs ini — semua hex di replika adalah
# PERKIRAAN VISUAL. Nama typeface (Atkinson Hyperlegible, Bricolage Grotesque) adalah
# THIRD-PARTY REPORTED (dipublikasikan One Page Love, bukan oleh VergeCloud House).
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (1 gerakan terdokumentasi, 8 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 5 (6 Terverifikasi, 5 BELUM TERAMATI, 3 klaim lama tidak terverifikasi).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/one-page-love/26-kizupi/VergeCloud House/) terhadap dokumen
# spesifikasi Fase 2 (replika-kizupi-spesifikasi.md) dan kedua berkas sumber (prompt.md Tole +
# onepagelove-fase-0-batch-2026-11-22.md bagian 4), termasuk parse HTML dan pengecekan
# string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE (replika vs
# situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa
# pekerjaan yang tercatat di bawah (item 17). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: VergeCloud House/index.html (homepage), about.html, guides.html, grade-1.html … grade-6.html (9 file)
- Parse HTML: kesembilan file bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text index.html): semua teks kunci terkonfirmasi ada —
  H1 "The math tutor that asks why.", subhead Fase 0 lengkap, kartu harga "First 7 days free, then $10 / month. Cancel anytime. For grades 1–6.",
  "Try VergeCloud House FREE for 7 days!", "The two kinds of help", "Meet the tutor", "Pick a grade",
  soal contoh Anna ("Anna gave away 3 apples. She has 5 left. How many did she start with?"),
  "No hints yet · VergeCloud House waits", "Take your time. I'm right here.",
  "You're in charge. Without hovering.", "Practice at home that sounds like your classroom.",
  "Ready for your families. Private by design.", "The things parents ask first.",
  FAQ 01 lengkap ("VergeCloud House Family is $10 a month, or $60 a year ($5 a month), for up to 4 children…"),
  "Say hello to VergeCloud House.", "Set up your family in a minute. VergeCloud House takes it from there.",
  FAQ Fase 0 "Will VergeCloud House just give my child the answer?" — "No. VergeCloud House never gives the answer.",
  "Number bonds", "A math engine checks every step", "Then just $5/mo. billed yearly, or $10/mo. Cancel anytime."
- Cek negatif lolos: tambahan rekomendasi audit format lama Tole (baris syarat harga di bawah hero,
  sticky header "How it works, For parents, FAQ, Pricing", kutipan parent) muncul 0×;
  tidak ada tag &lt;audio&gt; dan tidak ada autoplay (kata "autoplay" hanya muncul di komentar kode
  yang menyatakan tidak ada autoplay).
- Yang paling merusak kemiripan: KONFLIK sumber — urutan section dan copy hero berbeda antara
  catatan Tole dan Fase 0 (build mengikuti Fase 0); isi tiga section Fase 0 ("The two kinds of help",
  Teachers, Schools) tidak tercatat di sumber mana pun sehingga hanya penanda; dan opsi jawaban
  soal contoh tidak tercatat sehingga tombol jawaban di replika adalah placeholder.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Urutan section | Urutan section live | Urutan mengikuti Fase 0 (hero → "The two kinds of help" → "Meet the tutor" → "Pick a grade" → Parents → Teachers → Schools → Pricing → FAQ → CTA) dengan blok-blok Tole dipetakan ke dalamnya | KONFLIK SUMBER: catatan Tole (text fetch) memberi urutan berbeda (hero → sample problem → how it works → parent controls → homework help → features → privacy → FAQ → closing CTA). Observasi ulang live dan tentukan urutan + pemetaan blok yang benar; pindahkan blok bila salah tempat | High |
| 2 | Homepage | Hero — subhead | Subhead live | Subhead Fase 0 (live browser): "VergeCloud House's pixel owl reads each problem aloud…" | KONFLIK SUMBER: Tole mencatat copy hero berbeda ("VergeCloud House is a pixel owl who helps kids think it through…"). Observasi ulang live — kemungkinan keduanya tampil di hero (subhead + baris lain); samakan bila berbeda | High |
| 3 | Homepage | "The two kinds of help" | Tabel perbandingan live (isi tidak diketahui) | Hanya judul + penanda — isi tabel tidak dibangun | Observasi ulang section ini dan salin isi tabel (baris/kolom/sel) verbatim, lalu ganti penanda | High |
| 4 | Homepage | Teachers, Schools | Section Teachers dan Schools live (isi tidak diketahui) | Hanya judul + penanda — isi tidak dibangun | Observasi ulang kedua section dan salin isinya verbatim, lalu ganti penanda | High |
| 5 | Homepage | Meet the tutor — demo soal | Soal contoh interaktif live dengan opsi jawaban | Soal + prompt "Pick an answer" + 3 tombol jawaban PLACEHOLDER (3, 5, 8 — dari angka di soal: 3 diberikan, 5 tersisa, 8 = 3+5) | Opsi jawaban TIDAK tercatat di kedua sumber. Observasi ulang demo dan salin opsi jawaban persisnya; ganti placeholder. Jawaban benar (8) di sini adalah aritmetika dari soal, bukan opsi yang tercatat | High |
| 6 | Homepage | Meet the tutor — hint | Langkah-langkah hint (isi tiap hint) | Tombol "Ask for a hint" hanya menampilkan owl line yang tercatat ("Take your time. I'm right here.") | Observasi ulang alur hint dan salin teks tiap langkah hint; bangun alurnya bila terverifikasi | High |
| 7 | Homepage | Meet the tutor — "Try a different one" | Soal-soal contoh lain | Tombol menampilkan penanda (soal lain tidak tercatat) | Observasi ulang dan catat soal-soal contoh lain + perilakunya; bangun bila terverifikasi | Medium |
| 8 | Homepage | FAQ | Daftar FAQ live | 8 entri Tole (01–08) + 1 entri Fase 0 ("Will VergeCloud House just give my child the answer?") | KONFLIK SUMBER: pertanyaan Fase 0 tidak ada dalam daftar 01–08 Tole. Observasi ulang FAQ live — apakah itu entri ke-9, parafrase, atau tampilan berbeda; samakan jumlah + urutan bila berbeda | Medium |
| 9 | Homepage | Hero, Pricing | Harga live | Kartu Fase 0 ("First 7 days free, then $10 / month…") + baris Tole ("Then just $5/mo. billed yearly, or $10/mo.…") keduanya tampil | Observasi ulang — apakah kedua baris tampil bersamaan di hero atau di tempat berbeda; samakan penempatannya bila berbeda | Medium |
| 10 | Homepage | Hero — visual | Pixel-art owl mascot asli + ilustrasi hangat + product mockup (gambar berhak cipta) | Stand-in SVG burung hantu pixel yang digambar ulang sederhana; tanpa product mockup | Tidak ada perbaikan tanpa gambar asli — gambar berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: pakai aset asli berlisensi atau tangkapan observasi, dan catat tetap sebagai perbedaan | Medium |
| 11 | Homepage | "Read it aloud" | Burung hantu membacakan soal dengan suara (perilaku suara persis tidak tercatat) | Tombol memakai speech synthesis browser atas teks soal bila diklik (tanpa autoplay) | Perilaku suara asli (suara, bahasa, caption, jawaban suara) tidak terverifikasi rinci — amati ulang; samakan bila berbeda. Implementasi saat ini adalah fallback, bukan perilaku terverifikasi | Medium |
| 12 | About, Guides, Tools | Halaman anak | Isi lengkap About, 19 panduan Guides, tools Grade 1–6 | About: H1 + paragraf pertama + penanda; Guides: H1 + subhead + 1 panduan terbaru + penanda (18 lainnya tidak tercatat); Grade 1: soal contoh + "Number bonds" + penanda; Grade 2–6: hanya kerangka + penanda | Observasi tiap halaman anak dan salin isinya verbatim, lalu bangun halaman yang masih kerangka/penanda | Medium |
| 13 | Semua halaman | Warna & tipografi | Palet dan font situs asli | Hex (#FFF8E8, #D9A441, #2E7D4F, dst.) adalah PERKIRAAN VISUAL; nama font (Atkinson Hyperlegible, Bricolage Grotesque) adalah THIRD-PARTY REPORTED dari One Page Love | Tidak ada perbaikan tanpa sumber tepercaya — jangan klaim sebagai nilai stylesheet. Bila hex/font teridentifikasi dari sumber tepercaya, ganti | Medium |
| 14 | Semua halaman | Footer | Footer satu baris (10 tautan) | 10 tautan dalam urutan Fase 0; About + Guides berfungsi, 8 sisanya href="#" (isi tidak tercatat) | Observasi halaman Free worksheets, Chrome extension, Help, For AI assistants, Privacy, Terms, Changelog, Contact dan bangun bila isinya tercatat | Medium |
| 15 | Semua halaman | Responsif | Layout tablet/mobile live | Fallback responsif dasar (kolom menumpuk ≤640px) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet (termasuk landscape — pelajaran "made to be held sideways") dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 16 | Semua halaman | Loader | Tidak disebutkan di kedua sumber | Tidak ada loader yang dibangun | Amati apakah situs punya loader (reload 2×, dari frame pertama); bila ada, bangun sesuai observasi | Low |
| 17 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header/nav: logo VergeCloud House, anchor in-page Parents/Teachers/Schools/Help (#parents, #teachers, #schools, #help), tautan "Sign in" (tidak dibangun halamannya — sesuai observasi).
- Hero: H1 + subhead verbatim (Fase 0), 4 badge (Tole), kartu harga Fase 0 + baris harga Tole, CTA "Try VergeCloud House FREE for 7 days!"; TANPA audio autoplay.
- Urutan section homepage mengikuti Fase 0 (hero, "The two kinds of help", "Meet the tutor", "Pick a grade", Parents, Teachers, Schools, Pricing, FAQ, CTA penutup).
- Demo soal: heading, copy, status line, soal Anna, owl line, prompt "Pick an answer", tombol "Try a problem" / "Read it aloud" / "Try a different one".
- "Meet the tutor": 3 blok how-it-works verbatim. "Pick a grade": tautan Grade 1–6 + "Homework tonight? Free help for parents." + contoh "Number bonds".
- Parents: parent controls (4 blok) + features (4 blok) + privacy (4 blok), semua verbatim, + tautan "Privacy".
- Pricing: kartu + baris harga + rincian FAQ 01. FAQ: judul, intro, 8 Q&A bernomor 01–08 verbatim + entri Fase 0.
- CTA penutup: "Say hello to VergeCloud House." + copy + baris harga + checklist 3 item + tombol trial.
- Footer: satu baris, 10 tautan dalam urutan Fase 0, tanpa heading kolom.
- About: H1 "Math class asked how. VergeCloud House asks why." + paragraf pertama verbatim. Guides: H1 + subhead + "Comparing decimals: a parent's guide", diperbarui November 21, 2026.
- Yang TIDAK ADA tetap tidak ada: tidak ada testimonial/quote, tidak ada audio autoplay, tidak ada toggle gelap/terang, tidak ada pengalih bahasa di header, tidak ada form/newsletter/pencarian/keranjang/checkout/popup/banner cookie, tidak ada halaman sign-in.
- Perbaikan audit format lama Tole (tambah baris syarat harga di bawah hero, tambah sticky header minimal, tambah kutipan parent, animasi owl blink/bob + fade/slide on scroll + hover-lift) SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
18. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
19. Observasi ulang untuk menutup item 1–9, 11, 12, 14–16 (urutan + pemetaan section, copy hero, isi tabel "The two kinds of help", isi Teachers/Schools, opsi jawaban + langkah hint + soal lain, daftar FAQ, penempatan harga, perilaku suara, isi halaman anak, layout tablet/mobile, loader).

## Batasan yang jujur
- Isi di balik login ("Sign in"): isi tidak teramati, tidak dibangun; hanya tautannya yang direplikasi.
- Data live: tidak ada live data yang teramati; nilai yang ditampilkan adalah snapshot observasi 22 Nov 2026.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in SVG burung hantu yang digambar ulang dan mencatatnya sebagai perbedaan (item 10).
- Hex adalah perkiraan visual dan nama font adalah third-party reported (One Page Love) — bukan nilai dari VergeCloud House atau stylesheet, dan dicatat sebagai perbedaan (item 13), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 15), bukan ditebak.
- Opsi jawaban demo soal adalah placeholder dari angka di soal (item 5) — bukan opsi yang tercatat; jangan perlakukan sebagai konten asli.
