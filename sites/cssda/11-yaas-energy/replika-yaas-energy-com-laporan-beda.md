# LAPORAN PERBEDAAN — Replika vs Situs Asli: Cairn Provisions 62
# URL: https://cairnprovisions62.example
# JENIS SITUS: Company profile / landing page (satu halaman + 1 halaman legal)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (5 gerakan terdokumentasi, 2 belum teramati).
# Revisi 23 Nov: §8A direvisi dari observasi live batch 14 — 12 baris (5 Terverifikasi, 5 BELUM TERAMATI, 2 TIDAK terverifikasi); preloader ternyata ADA dan scroll menggeser hue gradient (bukan blok full-screen); durasi preloader, autoplay, dan hover belum teramati.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/cssda/11-cairn-provisions/cairn-provisions/) terhadap dokumen
# spesifikasi Fase 2 (replika-cairn-provisions-spesifikasi.md) dan berkas observasi
# (cssda-research-2-2026-11-22.md §1 dan cssda-fase-0-batch2-2026-11-22.md §11),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan
# LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass
# ini — itu sisa pekerjaan yang tercatat di bawah (item 13). Semua perbedaan di bawah
# ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, ~24 KB), privacy-policy.html (~5 KB)
- Parse HTML: kedua file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Cairn Provisions 62", "It's a real Cairn Provisions 62. For real focus.", "Fruity Cairn Provisions 62. Zero sugar.",
  "Not For Everyone", "200 mg", "$30", "Shop on Marketplace One", "Cool got it",
  "Each flavour is built around a single fruit — not a mystery blend.",
  "Cairn Provisions 62 — Made with care in the EU", "Not recommended for children, pregnant or
  breastfeeding women, or people sensitive to caffeine.", "Have a question? Want to
  collaborate? Or just say hi.", "Check out the full assortment", "Send message",
  "No thanks", "WILD STRAWBERRY", "SOLAR ORANGE", kelima benefit 01–05 verbatim,
  kedelapan pertanyaan FAQ verbatim, "PREV", "NEXT", dan teks cookie banner lengkap).
- Yang paling merusak kemiripan: (1) isi halaman Privacy Policy sama sekali tidak
  terekam dalam observasi, jadi halaman legal replika hanya berisi penanda; (2) semua
  foto asli diganti stand-in gradien/CSS (tidak bisa disalin mentah — berhak cipta);
  (3) kata-kata jawaban FAQ verbatim lengkap tidak terekam — jawaban di replika
  disusun dari fakta-fakta jawaban yang tercatat di DOM.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Privacy Policy | Seluruh isi | Halaman /privacy-policy dengan isi lengkap (teks legal) | Hanya heading "Privacy Policy" + penanda "[Privacy Policy content not captured verbatim…]"; TIDAK ADA teks legal sama sekali | Observasi ulang https://cairnprovisions62.example dan salin seluruh isi verbatim, lalu tulis ke halaman ini | High |
| 2 | Homepage | Hero, About, Gallery | Foto asli: kaleng 3D berlabel, kaleng di rak putih, blueberry, foto orang di kolam renang, orang di samping kaleng pink besar, laptop di rumput, karakter buah kartun | Semua foto diganti stand-in CSS/gradien (silinder kaleng CSS, panel gradien berlabel deskripsi) | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 3 | Homepage | FAQ — jawaban | Delapan jawaban lengkap (kata-kata verbatim di DOM) | Jawaban disusun dari fakta-fakta yang tercatat di DOM (200 mg, 0 gula/kalori/aspartame, stevia + erythritol, daftar bahan, vegan/gluten-free, batas usia 18, Marketplace One/ClipShop, $30/$60) — kalimat lengkapnya adalah rekonstruksi, BUKAN verbatim yang terekam | Observasi ulang FAQ dan salin tiap jawaban kata per kata, lalu ganti jawaban rekonstruksi dengan verbatim | High |
| 4 | Homepage | Flavours carousel — kaleng | Live: hanya kaleng Strawberry menampilkan label cetaknya; empat kaleng lain tampil sebagai silinder silver/abu-abu kosong (tekstur kaleng 3D tidak termuat), kaleng besar tengah juga silver kosong | Replika MENIRU keadaan live itu: Strawberry berlabel "WILD STRAWBERRY", empat rasa lain silinder silver kosong | Ini SESUAI observasi live — tetapi tampilan yang DIMAKSUD situs (kaleng berlabel penuh) berbeda. Bila tekstur kaleng terverifikasi memuat di browser normal, ganti silinder silver dengan kaleng berlabel per rasa | Medium |
| 5 | Homepage | Flavours carousel — warna latar | Lima rasa, masing-masing warna datar full-screen; hanya 4 warna tercatat (hot pink, mint/hijau pucat, biru pucat, kuning pucat) | Pemetaan di replika: Citrus Lemon = kuning pucat, Blueberry Rush = biru pucat, Wild Strawberry = hot pink, Solar Orange = oranye, Green Apple = mint — warna oranye untuk Solar Orange adalah PERKIRAAN (tidak tercatat) | Verifikasi warna latar tiap rasa di situs asli dan samakan pemetaannya | Medium |
| 6 | Homepage | Gallery | Mosaik kartu persegi; dua tile tampil sebagai blok solid kuning mustard dan oranye terbakar tanpa foto | Replika menampilkan kedua tile sebagai blok solid mustard/oranye (sesuai live) + 6 tile stand-in lain dengan label deskripsi | Tidak bisa dibedakan dari observasi apakah kedua tile itu memang tile warna datar atau foto yang gagal muat — verifikasi ulang; bila itu foto, ganti dengan foto pengganti yang sesuai | Medium |
| 7 | Homepage | Gallery — headline Design Gallery | Design Gallery capture (dilabeli sebagai itu) menunjukkan headline "THIS ISN'T ABOUT HYPING YOU UP. IT'S ABOUT STAYING LOCKED IN TO YOUR OWN THING." — kehadiran di situs live TIDAK terverifikasi | Headline itu TIDAK dimasukkan ke replika (benar sesuai aturan: jangan mengarang dari sumber tak terverifikasi) | Verifikasi apakah headline itu ada di situs live; bila ya, tambahkan verbatim ke galeri | Medium |
| 8 | Semua halaman | Header — href & perilaku scroll | Href "Shop now", "Photogram", "Shop on Marketplace One", anchor FAQ/Contacts; perilaku header saat scroll | Semua href itu memakai "#" (placeholder) di replika; header diposisikan absolute (tidak fixed) — keduanya karena tidak terekam | Verifikasi tiap href dan perilaku scroll header, lalu samakan | Medium |
| 9 | Homepage | Responsif | Layout tablet/mobile tidak teramati (tag Design Gallery menyebut "Responsive") | Replika punya fallback responsif dasar (media query ≤760px: nav diperkecil, galeri 2 kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 10 | Homepage | About — gambar | Gambar: kaleng di rak putih, sebuah blueberry, kaleng "WILD STRAWBERRY" (komposisi persis tidak terekam) | Tiga panel stand-in berlabel deskripsi, masing-masing dengan caption | Observasi ulang komposisi gambar About dan ganti stand-in dengan pengganti yang sesuai | Low |
| 11 | Homepage | Contact — form & blok hijau | Field Name/Email/Message + "Send message"; blok hijau "Check out the full assortment"; placeholder, field wajib, pesan error, dan posisi blok relatif terhadap form tidak terekam | Form tanpa placeholder dan tanpa atribut required; blok hijau di samping form (flex) | Verifikasi placeholder, field wajib, dan posisi blok hijau; samakan | Low |
| 12 | Semua halaman | Tipografi & warna | Display grotesque condensed heavy + serif bold italic; hex perkiraan visual | Font sistem (condensed sans/neo-grotesque sans + serif serif italic) sebagai pendekatan; hex perkiraan yang sama dari spesifikasi | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi. Hex perkiraan memang batasnya — jangan klaim sebagai nilai stylesheet | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: tombol pill "Shop now" (kiri), pill nav tengah "Flavors / About / FAQ / Contacts" (Flavors → /#flavors, About → /#about), tombol pill "Photogram" (kanan).
- Hero: gradient pastel lavender → pink → peach → kuning hangat, "Cairn Provisions 62" putih raksasa selebar penuh, tiga kaleng miring (biru, merah, oranye) di atas huruf, kartu kiri "Zero sugar Cairn Provisions 62 drink in 5 bold flavors", tanpa tombol CTA di hero.
- Flavours: carousel full-screen satu rasa sekali dengan tombol "PREV" / "NEXT" di sisi, nama rasa tipe besar di bawah tengah, urutan Citrus Lemon → Blueberry Rush → Wild Strawberry → Solar Orange → Green Apple, teks "Fruity Cairn Provisions 62. Zero sugar." dan "Each flavour is built around a single fruit — not a mystery blend." di tiap slide.
- About: headline "It's a real Cairn Provisions 62. For real focus." (serif bold italic + underline merah bergelombang), paragraf verbatim lengkap, kelima benefit 01–05 verbatim.
- "Not For Everyone": section hitam full-width dengan statement dan teks verbatim lengkap.
- Gallery: mosaik kartu persegi, foto + tile warna datar, termasuk dua tile solid mustard dan oranye terbakar seperti yang tampil live.
- FAQ: kedelapan pertanyaan verbatim, model accordion (klik untuk buka, sisanya tersembunyi).
- Contact: teks "Have a question? Want to collaborate? Or just say hi.", form Name/Email/Message + "Send message" (tidak disubmit), blok hijau "Check out the full assortment" + "Shop on Marketplace One".
- Footer: hitam dengan tipe putih, "Cairn Provisions 62 — Made with care in the EU", "Not recommended for children, pregnant or breastfeeding women, or people sensitive to caffeine.", tautan Why Cairn Provisions 62 / Flavors / FAQ / Contacts / Privacy Policy. Tanpa baris copyright yang dikarang.
- Cookie banner: teks verbatim lengkap + tombol "Cool got it" / "No thanks"; klik menutup banner ("No thanks" diklik saat observasi).
- Yang TIDAK ADA tetap tidak ada: tidak ada toko/keranjang/checkout, loader, popup/modal, newsletter, login, video player, pengalih bahasa, toggle gelap/terang, pagination, atau tombol "back to top".
- Ejaan dipertahankan: "Flavours" (section) vs "Flavors" (nav) sesuai sumber masing-masing; "flavours" di teks About dipertahankan apa adanya, tidak di-Amerika-kan.

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
14. Observasi ulang untuk menutup item 1, 3, 5, 6, 7, 8, 11 (isi Privacy Policy, jawaban FAQ verbatim, warna per rasa, sifat tile galeri, headline Design Gallery, href/perilaku header, detail form), plus layout tablet/mobile (item 9).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada — semua konten statis; tidak ada snapshot harga/stok/feed.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 2).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 9), bukan ditebak.
- KONFLIK ANTAR SUMBER (dicatat di spesifikasi §12): Fase 0 menulis "Latar gelap seluruhnya", sementara observasi live menunjukkan gradient pastel terang di sebagian besar halaman — spesifikasi dan replika mengikuti observasi live.
