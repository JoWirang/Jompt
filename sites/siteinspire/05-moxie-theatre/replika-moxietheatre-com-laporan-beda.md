# LAPORAN PERBEDAAN — Replika vs Situs Asli: Forma Lab Studio
# URL: https://formalabstudio.example
# JENIS SITUS: Company profile / landing page — perusahaan teater (multi-page)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (2 gerakan terdokumentasi, 7 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 6 (7 Terverifikasi, 5 BELUM TERAMATI, 0 klaim lama tidak terverifikasi).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/siteinspire/05-formalab-theatre/formalabstudio/)
# terhadap dokumen spesifikasi Fase 2 (replika-formalabstudio-spesifikasi.md) dan
# berkas observasi (siteinspire-research-2026-11-22.md §5 dan
# siteinspire-fase-0-batch1-2026-11-22.md §05), termasuk parse HTML dan pengecekan
# string verbatim otomatis. Perbandingan berdampingan LIVE (replika vs situs asli
# dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan
# yang tercatat di bawah (item 14). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage), shows/index.html (Shows & Tickets),
  shows/lumin/index.html (halaman pertunjukan Lumin).
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("AWARD-WINNING Forma Lab Studio. UNAPOLOGETICALLY BOLD for voices that refuse to be
  silenced.", "Forma Lab Studio champions women+ and gender-expansive artists,
  bringing powerful, provocative stories to the Valmarin stage.",
  "Discover Our Mission", "Untitled R*wr*te Th*s Play", "Season 22:
  Ungovernable", kalimat Season 22 lengkap, "When you donate to Forma Lab Studio, you
  support our mission to create more diverse and honest images of women+",
  "Explore Past Shows" + keenam judul, "Forma Lab Studio, 6663 Lantern Row Blvd
  Suite N, Valmarin, VM 00115, (555) 010-7620", "Be the first to hear about
  new seasons, shows, and events from Forma Lab Studio.", "Sign Up!").
- Yang paling merusak kemiripan: keempat poster pertunjukan asli diganti
  stand-in bidang warna + judul (foto berhak cipta tidak bisa disalin mentah),
  dan isi halaman Shows & Tickets / Lumin di luar fakta yang tercatat tidak
  terekam di observasi sehingga halaman-halaman itu hanya berisi fakta
  terverifikasi.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | On Stage at Forma Lab Studio | Empat poster asli: Lumin (cactus/sky-blue), Lamoise (cream), Untitled (merah, lettering pink), This Is Government (pucat, lettering hijau) | Stand-in bidang warna + judul + siluet kaktus SVG sederhana untuk Lumin | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa poster asli — poster berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan gambar pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Shows & Tickets | Seluruh halaman | Isi halaman /shows/ yang sebenarnya (daftar pertunjukan lengkap, filter/tiket bila ada) | Hanya judul "Shows & Tickets" + keempat kartu pertunjukan dari homepage | Observasi ulang halaman /shows/ dan salin tiap section verbatim, lalu bangun ulang halaman ini | High |
| 3 | Show detail (Lumin) | Seluruh halaman | Isi halaman /shows/lumin/ yang sebenarnya (sinopsis, harga tiket, jam pertunjukan, pemeran, venue bila ada) | Hanya poster stand-in + "Lumin" + "14 Feb–14 Mar 2027" + "by Ella Gibbard" | Observasi ulang halaman /shows/lumin/ dan salin isinya verbatim, lalu lengkapi halaman ini | High |
| 4 | Homepage | Events & Calls for Submission | Empat kartu event (isi kartu keempat tidak jelas dari catatan) | Empat kartu: dua kartu Beginner Adult Acting Class (satu per entri tanggal) + Stand Up Comedy Class + Very Beary Nutcracker | Observasi ulang section ini: pastikan apakah Beginner Adult Acting Class adalah dua kartu terpisah atau satu kartu dengan dua tanggal, dan apa isi kartu keempat bila bukan itu | High |
| 5 | Homepage | Mission statement | Tooltip "women+" dengan penjelasan istilahnya | "women+" hanya diberi garis bawah titik-titik (dotted underline); isi tooltip tidak ditampilkan karena tidak tercatat | Observasi ulang: arahkan kursor ke "women+" dan salin isi tooltip verbatim, lalu pasang sebagai tooltip | Medium |
| 6 | Homepage | Support Us | Teks lengkap section (catatan observasi terpotong di "women+…") | Teks persis seperti catatan, berakhir di "women+…" | Observasi ulang section "Support Us" dan salin kelanjutan kalimatnya verbatim | Medium |
| 7 | Homepage | Footer | Href sosial media (Instagram, Facebook, YouTube, X) dan teks persis tautan donasi tax-deductible | Tautan sosial memakai href "#" (placeholder); tautan donasi footer memakai label "Donate" → /donate/ (teks persis tautan tax-deductible tidak tercatat) | Observasi ulang footer: catat href sosial dan teks persis tautan donasi tax-deductible, lalu ganti placeholder | Medium |
| 8 | Semua halaman | Navigasi | Halaman Visiting (/visiting/), About Us (/about-us/), Donate (/donate/) | Tautan mengarah ke path yang benar, tetapi halaman-halaman itu TIDAK DIBANGUN pada pass ini (di luar ruang lingkup tugas: Home + Shows & Tickets + Lumin) | Bangun halaman Visiting, About Us, dan Donate dari observasi masing-masing, atau catat sebagai halaman yang sengaja belum dibangun | Medium |
| 9 | Homepage | On Stage at Forma Lab Studio | Slug halaman pertunjukan Lamoise, Untitled, dan This Is Government | Slug mengikuti pola /shows/<slug> yang terverifikasi (hanya /shows/lumin/ yang terverifikasi langsung); halaman-halaman itu belum dibangun | Verifikasi slug tiap pertunjukan dari tautan kartu di situs asli | Low |
| 10 | Homepage | Explore Past Shows | URL tujuan keenam tautan | Tautan mengikuti pola /shows/<slug> (pola terverifikasi, slug individual belum terverifikasi); halaman tujuan belum dibangun | Verifikasi URL tiap tautan past show dari situs asli | Low |
| 11 | Semua halaman | Tipografi | Display face sangat condensed, heavy, black + grotesque sans bold dan tight; tidak ada nama font yang dipublikasikan | Font sistem (generic condensed sans / generic sansNeue-CondensedBold / Impact + generic sans/generic sans) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 12 | Semua halaman | Warna & layout | Ground dusty-pink, lebar maksimum, padding sisi, jarak antar-section, ukuran font persis | Replika memakai hex perkiraan ~#E8A7B8 untuk pink dan perkiraan layout (max-width 1440px, padding 32px) — nilai persis TIDAK TERCATAT di observasi | Tidak ada perbaikan tanpa data — hex dan ukuran persis memang tidak teramati; jangan klaim sebagai nilai stylesheet | Low |
| 13 | Semua halaman | Responsif | Layout tablet/mobile tidak teramati | Replika punya fallback responsif dasar (media query: grid 4 → 2 → 1 kolom, nav membungkus, mission rata kiri) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: masthead raksasa "Forma Lab Studio" (display condensed heavy, memenuhi lebar penuh, di dalam hero pink) + navigasi rata kanan "Shows & Tickets / Visiting / About Us / Support Us" + tombol "Donate" hitam.
- Mission statement: blok rata kanan, kedua kalimat verbatim lengkap, tautan bergaris bawah "Discover Our Mission".
- On Stage at Forma Lab Studio: keempat kartu dengan judul, tanggal, dan penulis verbatim — termasuk ejaan "Untitled R*wr*te Th*s Play" yang tidak "diperbaiki", dan urutan kartu yang TIDAK diurutkan ulang secara kronologis (This Is Government tetap kartu keempat).
- Events & Calls for Submission: label kategori ("classes" / "puppet show"), judul, tanggal dan jam verbatim.
- Season 22: "Season 22: Ungovernable" + kalimat lengkap verbatim + tautan "Season Packages".
- Support Us: judul + teks verbatim sejauh tercatat + tautan "Donate".
- Explore Past Shows: judul + keenam tautan teks polos verbatim.
- Footer: alamat dan telepon verbatim, Instagram/Facebook/YouTube/X, form newsletter dengan field Email, First Name, Last Name, Postal Code + tombol "Sign Up!" (tanpa pengiriman sungguhan), dilayani a mailing-list service.
- Yang TIDAK ADA tetap tidak ada: tidak ada loader, popup, banner cookie, keranjang, checkout, harga jual, pagination, filter/sort/search, video player, audio, peta, 3D, embed sosial, pengalih bahasa, toggle gelap/terang, komentar, widget chat, atau tombol "back to top".

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section, halaman demi halaman) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7 (isi /shows/, isi /shows/lumin/, jumlah kartu event, isi tooltip "women+", kelanjutan teks Support Us, href sosial + teks tautan donasi tax-deductible), serta item 13 (layout tablet/mobile).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tanggal pertunjukan/tiket adalah snapshot 22 Nov 2026 — di replika dibangun dengan data yang teramati saat observasi, bukan live.
- Foto/poster berhak cipta tidak disalin mentah — replika memakai stand-in bidang warna + judul dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 13), bukan ditebak.
