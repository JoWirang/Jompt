# LAPORAN PERBEDAAN — Replika vs Situs Asli: Clover Mill Prime
# URL: https://clovermillprime.example
# JENIS SITUS: Company profile / landing page — restoran (taco dining room, Ciudad Arcilla, Kolombia)
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (3 gerakan terdokumentasi, 8 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live batch 4 (5 Terverifikasi, 8 BELUM TERAMATI, 1 klaim lama tidak terverifikasi).
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/siteinspire/07-clovermillprime/clovermillprime/) terhadap dokumen
# spesifikasi Fase 2 (replika-clovermillprime-spesifikasi.md) dan berkas sumber
# (siteinspire-research-2026-11-22.md §7 dan siteinspire-fase-0-batch1-2026-11-22.md §07),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan
# LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini
# — itu sisa pekerjaan yang tercatat di bawah (item 14). Semua perbedaan di bawah ini
# adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage), comedor.html, nosotros.html — masing-masing self-contained (inline CSS+JS).
- Parse HTML: ketiga file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  (headline "COMEDOR DE TACOS Y TORTILLAS DE COL & MX", alamat lengkap dengan "#65—66",
  manifesto 9 baris + paragraf terpotong "…AMBAS C…" yang dibiarkan terpotong,
  "CONOCE MÁS", keempat teks kartu + "Conoce más", "@clovermillprime — SÍGUENOS",
  "COMEDOR DE MAÍZ DE COLOMBIA Y DE MÉXICO", "WEBSITE HECHO X TRAZO STUDIO",
  "© 2025 Clover Mill Prime. TODOS LOS DERECHOS RESERVADOS.", "Contacto", "Política de Privacidad",
  "Términos de Servicio", "Reserva restaurante").
- Marquee: ketiga frasa masing-masing muncul tepat 12× di index.html (total 36 span),
  sesuai catatan; band dianimasikan scroll kontinu.
- Yang paling merusak kemiripan: isi halaman Comedor dan Nosotros TIDAK terekam dalam
  observasi, jadi kedua halaman itu hanya kerangka (header + footer + judul + penanda);
  foto hero asli diganti stand-in SVG/gradien; isi dropdown "MENÚS" dan URL kelima
  tautan Instagram tidak terekam.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Comedor (/comedor) | Seluruh halaman | Halaman Comedor lengkap (isi tidak terekam dalam observasi ini) | Hanya kerangka: header + footer + judul "COMEDOR" + penanda "[Contenido de esta página no capturado verbatim…]" | Observasi ulang halaman /comedor dan bangun isi lengkapnya verbatim (menu, foto, teks) | Critical |
| 2 | Nosotros (/nosotros) | Seluruh halaman | Halaman Nosotros lengkap (isi tidak terekam dalam observasi ini) | Hanya kerangka: header + footer + judul "NOSOTROS" + penanda "[Contenido de esta página no capturado verbatim…]" | Observasi ulang halaman /nosotros dan bangun isi lengkapnya verbatim | Critical |
| 3 | Homepage | Hero | Foto asli: orang di bawah pergola kayu, dalam frame pill/lengkung ber-outline pink | Stand-in SVG: gradien kuning-oranye + siluet pergola kayu + siluet orang | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 4 | Homepage | Header — dropdown MENÚS | Tombol "MENÚS" membuka dropdown berisi item menu (isinya tidak teramati) | Tombol membuka/menutup panel dropdown KOSONG (tidak ada item, karena isinya tidak terekam) | Observasi ulang dropdown MENÚS, catat tiap item verbatim + targetnya, lalu isi panel | High |
| 5 | Homepage | Social | Lima tautan Instagram (URL dan label masing-masing tidak teramati) | Lima ubin grid bertuliskan "Instagram" dengan href "#" (placeholder) | Observasi ulang section Social, catat URL + label kelima tautan dan isi grid, lalu ganti placeholder | High |
| 6 | Homepage | Header — tautan home | Tautan home ada (teks/logo persisnya tidak terekam) | Tautan home bertuliskan "Clover Mill Prime" (asumsi dari nama situs) | Observasi ulang header, catat teks/logo tautan home persis, lalu samakan | Medium |
| 7 | Homepage | Hero — badge "Reserva restaurante" | Badge bundar pink di kanan bawah hero; targetnya langkah eksternal/booking (tidak teramati) | Badge bundar pink di kanan bawah hero, href "#" (placeholder) | Observasi ulang target badge (URL booking eksternal?) dan samakan; posisi fixed vs absolut di hero juga perlu diverifikasi | Medium |
| 8 | Homepage | Footer | Alamat tampil lagi di footer (varian persisnya tidak teramati terpisah) | Alamat hero dipakai ulang di footer (asumsi — varian footer tidak terekam) | Observasi ulang footer, catat alamat persis seperti tampil di footer | Medium |
| 9 | Homepage | Footer — tautan legal | "Contacto", "Política de Privacidad", "Términos de Servicio" (target tidak teramati) | Ketiga tautan memakai href "#" (placeholder) | Observasi ulang target ketiga tautan dan samakan | Medium |
| 10 | Homepage | Kartu + Manifesto — target tautan | Target "Conoce más" per kartu dan "CONOCE MÁS" di manifesto tidak terverifikasi satu per satu | "Conoce más" kartu Comedor → comedor.html, kartu Barra de Tacos → /taqueria, "CONOCE MÁS" → nosotros.html (mengikuti peta situs) | Verifikasi target tiap tautan dari struktur halaman asli dan samakan | Medium |
| 11 | Homepage | Responsif | Layout tablet/mobile detail belum terverifikasi (hanya hero mobile terlihat lewat SiteInspire capture) | Replika punya fallback responsif dasar (media query ≤820px: header wrap, kartu 1 kolom, grid IG 2 kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 12 | Semua halaman | Warna & tipografi | Gradien dark teal → green → bright yellow → cream/white; sans condensed bold; tidak ada hex/nama font yang dipublikasikan | Replika memakai hex perkiraan (~#0E4F4A, ~#2E7D32, ~#FFD400, ~#FFF8E7, pink ~#FF5C8A) dan stack font sistem condensed | Tidak ada perbaikan tanpa nilai stylesheet — hex perkiraan memang batasnya; jangan klaim sebagai nilai asli. Warna teks di atas bagian gradien terang (kuning/cream) adalah asumsi replika (teks gelap) dan perlu diverifikasi | Low |
| 13 | Homepage | Header — perilaku scroll; foto kartu | Perilaku header saat scroll dan foto di dalam keempat kartu tidak teramati dari catatan | Header statis (tidak fixed); kartu tanpa foto, hanya teks + border | Observasi ulang: apakah header fixed/menyusut saat scroll; foto apa di tiap kartu; lalu samakan | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: menu "NOSOTROS / BARRA DE TACOS / COMEDOR / SOCIAL" (kapital semua) + tombol dropdown "MENÚS" + tautan home, sesuai urutan catatan.
- Hero: headline verbatim "COMEDOR DE TACOS Y TORTILLAS DE COL & MX", alamat lengkap verbatim dengan "#65—66" (em dash), foto pill/lengkung ber-outline pink, badge bundar pink "Reserva restaurante" di kanan bawah.
- Two floors: dua kartu dengan teks verbatim lengkap ("SEGUNDO PISO — BARRA DE TACOS: Un destino obligado para tacos fuera de serie. Conoce más" dan "TERCER PISO — COMEDOR: Un espacio donde usted y el maíz son protagonistas. Conoce más").
- Manifesto: sembilan baris satu kata per baris verbatim ("EN Clover Mill Prime / LA TRADICIÓN / MEXICANA / SE / ENCUENTRA / CON / LAS / COSTUMBRES / COLOMBIANAS.") + paragraf TERPOTONG yang dibiarkan terpotong ("…AMBAS C…", tidak dilengkapi) + tautan "CONOCE MÁS".
- Marquee: tiga frasa verbatim, masing-masing tepat 12×, dalam band scrolling kontinu (bukan carousel klik).
- Barra/Comedor (lagi): dua kartu dengan teks verbatim lengkap, TANPA label lantai — tidak disamakan dengan kartu dua lantai.
- Social: "@clovermillprime — SÍGUENOS" + lima tautan Instagram (grid).
- Footer: heading besar verbatim, navigasi Title Case ("Nosotros", "Barra de Tacos", "Comedor", "Social" — TIDAK diseragamkan ke kapital semua), alamat, "WEBSITE HECHO X TRAZO STUDIO", "© 2025 Clover Mill Prime. TODOS LOS DERECHOS RESERVADOS.", "Contacto", "Política de Privacidad", "Términos de Servicio".
- Bahasa: seluruh teks Spanyol dipertahankan — tidak ada yang diterjemahkan ke Inggris/Indonesia.
- Yang TIDAK ADA tetap tidak ada: tidak ada form, popup, banner cookie, newsletter, login, keranjang, video player, pengalih bahasa, toggle gelap/terang, pagination, loader, atau tombol "back to top".

## Sisa pekerjaan verifikasi
14. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
15. Observasi ulang untuk menutup item 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 13 (isi Comedor/Nosotros, isi dropdown MENÚS, URL Instagram, teks tautan home, target badge reservasi, varian alamat footer, target tautan legal, target "Conoce más", layout tablet/mobile, perilaku header saat scroll, foto kartu).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada elemen dinamis (harga live, stok, feed) yang teramati di situs ini — tidak berlaku.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 3).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 11), bukan ditebak.
- Halaman Barra de Tacos (/taqueria) dan Social (/social) TIDAK dibangun di pass ini (di luar ruang lingkup Fase 0: Home + Comedor + Nosotros); tautan ke keduanya memakai URL asli yang tercatat (/taqueria, /social).
