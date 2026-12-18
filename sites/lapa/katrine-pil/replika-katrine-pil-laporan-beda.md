# LAPORAN PERBEDAAN — Replika vs Situs Asli: Arjun Mehta Craft (arjunmehtacraft.example)
# URL: https://arjunmehtacraft.example
# JENIS SITUS: Lainnya — parked / placeholder page, BUKAN portfolio
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:26 WIB (dikonfirmasi lewat reload) | Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet. Tidak ada hex
# atau nama font yang dipublikasikan oleh galeri maupun situs live.
# Spesifikasi: replika-katrine-pil-spesifikasi.md. Replika hasil build:
# katrine-pil/index.html (satu halaman placeholder).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (katrine-pil/index.html) terhadap dokumen spesifikasi Fase 2
# (replika-katrine-pil-spesifikasi.md) dan kedua berkas sumber (prompt.md Tole +
# lapa-fase-0-batch2-2026-11-22.md §7), termasuk parse HTML dan pengecekan string
# verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE (replika vs situs
# asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa pekerjaan
# yang tercatat di bawah (item 10). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (0 gerakan terdokumentasi, 6 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live Fase 2 batch 11 (situs tidak bisa dimuat — lihat laporan)

## KEGAGALAN OBSERVASI LIVE — 23 Nov 2026 (Fase 2 batch 11)
**Situs TIDAK BISA DIMUAT sama sekali.** Dalam 3 percobaan — https://arjunmehtacraft.example dua kali (percobaan kedua navigasi baru di tab yang sama) dan https://arjunmehtacraft.example sekali di tab baru — alamat langsung berubah jadi halaman putih kosong di cf.handy-alley.site/api/v1/px2?ct=<token panjang>&minfo=<token ter-encode panjang>, dengan token baru di tiap percobaan. Halaman itu tidak punya teks, gambar, maupun elemen interaktif, dan screenshot-nya sepenuhnya putih. Tidak ada satu pun dari arjunmehtacraft.example yang ter-render, jadi TIDAK ADA animasi yang terlihat dan TIDAK ADA yang diklaim ada atau tidak ada (§8A: 0 gerakan terdokumentasi, 6 BELUM TERAMATI). Apakah redirect ini dari sisi situs, hosting, atau spesifik ke browser/network ini TIDAK BISA ditentukan dari halaman yang ditampilkan. **Situs ini PERLU observasi ulang dari browser/network lain** sebelum ada klaim apa pun tentang konten maupun animasinya; sampai retry itu berhasil, seluruh isi situs (termasuk placeholder "hello." dari Fase 0, 22 Nov 2026) tidak bisa dikonfirmasi masih berlaku. Laporan observasi: ~/workspace/replika-website/inspeksi-animasi-fase2-batch11-2026-11-23.md §5.

## Ringkasan
- File replika: katrine-pil/index.html (satu halaman placeholder, 2,3 KB)
- Parse HTML: bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di
  index.html — "hello.", "Search for information", "Enter your search query…"
  (elipsis tunggal U+2026), tombol "Search", "© 2026 hello.. All rights reserved."
  (dengan DUA titik setelah "hello").
- Cek negatif lolos: kata "portfolio", "project", "designer" muncul 0× di teks
  render replika — tidak ada konten portfolio karangan yang ditambahkan.
- Yang paling merusak kemiripan: (1) portfolio yang diharapkan dari entri Lapa Ninja
  TIDAK ADA di alamat ini — replika hanya bisa meniru halaman placeholder yang ada;
  (2) KONFLIK SUMBER: catatan Tole melaporkan placeholder "Coming Soon" yang berbeda
  isi dengan yang diamati Fase 0 — build mengikuti Fase 0, tetapi isi placeholder
  parkir bisa berubah sewaktu-waktu; (3) posisi/ukuran/warna persis elemen tidak
  tercatat di kedua sumber, sehingga tata letak replika adalah pendekatan netral.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Seluruh halaman | Portfolio documentary filmmaker yang diharapkan dari entri Lapa Ninja (2025-02-19): film dokumenter, brand content, naturalness photography, pendekatan "Emotional storyteller, freedom lover and brave observant filmmaker" | TIDAK ADA — replika hanya halaman placeholder (H1 "hello.", kotak pencarian, footer) | CRITICAL — bukan bug build: portfolio itu TIDAK ADA di alamat ini saat observasi (22 Nov 2026, dikonfirmasi lewat reload). Perbaikan: cari sumber/URL lain untuk situs ini (arsip situs lama, domain baru, atau portofolio di platform lain) dan observasi ulang dari sana; jangan karang portfolio | Critical |
| 2 | Homepage | Seluruh halaman | Isi placeholder menurut catatan Fase 1 Tole (text/DOM fetch 22 Nov 2026; crawl 15 Nov 2026): title "arjunmehtacraft.example - Coming Soon", body "🚀 This domain is coming soon." | Isi placeholder menurut Fase 0 (browser live 22 Nov 2026 21:20–21:26 WIB, reload): H1 "hello.", "Search for information" + kotak pencarian, footer "© 2026 hello.. All rights reserved." | KONFLIK SUMBER: observasi ulang live dan tentukan isi placeholder yang berlaku saat ini; bila berubah lagi, perbarui spesifikasi dan build mengikuti observasi terbaru. Build pada pass ini mengikuti Fase 0 (observasi browser live langsung, paling baru) | Critical |
| 3 | Homepage | Blok pencarian | Kotak pencarian live: field + tombol "Search"; perilaku submit TIDAK terverifikasi (form tidak dikirim saat observasi) | Form statis — submit dicegah (onsubmit="return false;"), tidak mengirim ke mana pun | Amati perilaku submit di live site (apakah menampilkan hasil, mengarah ke mesin pencari, atau tidak berfungsi); bila terverifikasi, bangun perilakunya. Jangan karang halaman hasil pencarian | High |
| 4 | Homepage | Title tag | Title tag tidak tercatat di Fase 0; nilai Tole ("arjunmehtacraft.example - Coming Soon") berasal dari observasi yang konflik (item 2) | Title netral "arjunmehtacraft.example" (nama domain) sebagai penanda | Observasi ulang live dan salin title tag verbatim; ganti penanda | Medium |
| 5 | Homepage | H1, blok pencarian, footer | Posisi persis elemen (alignment H1, posisi blok pencarian, posisi footer), ukuran font, berat font, jarak antar-elemen, lebar kotak pencarian, lebar maksimum container, padding sisi — TIDAK tercatat di kedua sumber | Tata letak pendekatan netral: konten terpusat vertikal/horizontal, footer di bawah halaman; H1 2.5rem/600, container max-width 28rem | Observasi ulang dengan screenshot dan catat posisi/ukuran persis tiap elemen; samakan tata letak bila berbeda | Medium |
| 6 | Homepage | Seluruh halaman | Warna live: tema terang (putih, teks gelap) — tanpa hex yang dipublikasikan | Hex perkiraan visual: latar #ffffff, teks #222222, sekunder #555555/#777777, garis #cccccc, latar tombol #f0f0f0; warna tombol "Search" tidak tercatat (pendekatan: abu muda) | Tidak ada perbaikan tanpa sumber tepercaya — hex memang batasnya perkiraan visual; jangan klaim sebagai nilai stylesheet. Bila warna teridentifikasi dari observasi visual yang lebih rinci, ganti | Medium |
| 7 | Homepage | Seluruh halaman | Nama font live: tidak dipublikasikan | Font stack sistem generik (system-ui, -apple-system, "Segoe UI", Arial) — bukan nama font yang dikarang sebagai font situs | Tidak ada perbaikan tanpa sumber tepercaya; bila nama font teridentifikasi, ganti | Low |
| 8 | Homepage | Blok pencarian | Perilaku hover/focus/aktif kotak pencarian dan tombol — TIDAK tercatat | Focus state sederhana (border #888888); hover state tombol tidak dibedakan | Amati state hover/focus/aktif di live site; samakan bila terverifikasi | Low |
| 9 | Semua halaman | Responsif | Layout tablet/mobile live | Replika punya fallback responsif dasar (media query ≤480px: form menumpuk vertikal) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 10 | Semua halaman | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- H1 verbatim: "hello." (satu baris, dengan titik).
- Blok pencarian verbatim: "Search for information", placeholder "Enter your search query…" (elipsis tunggal U+2026, bukan tiga titik), tombol "Search".
- Footer verbatim: "© 2026 hello.. All rights reserved." (dua titik setelah "hello", tahun 2026).
- Arsitektur: SATU halaman, tanpa navigasi, tanpa section, tanpa halaman anak — sama dengan aslinya.
- Tema terang; Inggris saja; tanpa toggle gelap/terang; tanpa pengalih bahasa.
- Yang TIDAK ADA tetap tidak ada: tidak ada galeri/bio/proyek/film/still/showreel/konten desainer (karangan portfolio dari generation prompt format lama Tole SENGAJA tidak diterapkan — aturan Moy: tiru situs apa adanya, jangan tambah); tidak ada hero subhead, kolom footer, quote, logo, form lain, video/audio/peta/3D/embed, popup/modal/banner cookie/newsletter, loader, atau catatan footer tentang rebuild.
- Form pencarian statis dan tidak mengirim ke mana pun — sesuai tidak adanya tujuan pengiriman yang terobservasi.
- Nama "Arjun Mehta Craft" tidak tampil sebagai konten halaman — sama dengan aslinya (nama hanya ada di domain dan entri galeri, bukan di isi halaman live).

## Sisa pekerjaan verifikasi
11. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll dari atas sampai bawah) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
12. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 9 (isi placeholder yang berlaku saat ini, perilaku submit pencarian, title tag, posisi/ukuran persis, warna, font, layout tablet/mobile).
13. CRITICAL — cari sumber/URL lain untuk portfolio Arjun Mehta Craft yang diharapkan (item 1): arsip situs lama, domain baru, atau portofolio di platform lain. Tanpa sumber itu, tidak ada portfolio yang bisa direplikasi secara jujur.
14. CRITICAL — observasi ulang dari browser/network lain (Fase 2 batch 11, 23 Nov 2026: situs tidak bisa dimuat — redirect ke blank page cf.handy-alley.site). Sampai retry itu berhasil, tidak ada klaim konten maupun animasi yang bisa dikonfirmasi; §8A tetap 0 gerakan terdokumentasi / 6 BELUM TERAMATI.

## Batasan yang jujur
- Portfolio yang diharapkan tidak ada di alamat ini — replika pada pass ini hanya halaman placeholder apa adanya, dan itu batasnya, bukan kekurangan build.
- Isi placeholder parkir bisa berubah sewaktu-waktu tanpa pemberitahuan — terbukti oleh konflik Tole-vs-Fase 0 (item 2); nilai yang ditampilkan adalah snapshot observasi Fase 0, 22 Nov 2026, 21:20–21:26 WIB.
- Data live: tidak ada live data yang teramati.
- Foto/gambar berhak cipta: tidak ada foto di halaman ini — tidak relevan.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 9), bukan ditebak.
- Hex dan nama font adalah perkiraan visual / stack generik — bukan nilai dari stylesheet, dan dicatat sebagai perbedaan (item 6, 7), bukan diklaim terverifikasi.
- Lead "Arjun Mehta Craft Philp" (sutradara dokumenter Denmark, ejaan berbeda) TIDAK terkonfirmasi sebagai orang yang sama dan TIDAK dipakai di spesifikasi maupun build.
