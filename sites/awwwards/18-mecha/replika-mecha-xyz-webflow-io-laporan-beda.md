# LAPORAN PERBEDAAN — Replika vs Situs Asli: SyncHarbor Two
# URL: https://syncharbortwo.example
# JENIS SITUS: Company profile / landing page (perusahaan investasi: robotika & AI di industri legacy) — satu halaman panjang + halaman Blog
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Catatan: hex adalah perkiraan visual.
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (2 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov: §8A diperbarui dari observasi live 23 Nov 2026 — 16 baris (7 Terverifikasi, 1 TIDAK terverifikasi, 8 BELUM TERAMATI): preloader "SyncHarbor Two" + counter 65→100, daftar investasi pinned saat scroll, ganti panel investasi saat klik, hover "M" (kursor kotak hitam, tanpa rotasi), nav INVESTMENTS state aktif, dan gambar KNEADWELL tidak autoplay terverifikasi; klaim Fase 0 "M" berputar TIDAK terverifikasi (logo diam 5 detik); panel KNEADWELL mengulang stat "automated sortation 76%" milik NEXTCYCLE RECOVERY; klik tombol play video, klik nav TEAM/CONTACT/BLOG, dan submit form kontak BELUM TERAMATI.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/awwwards/18-mecha/mecha-xyz-webflow-io/) terhadap dokumen
# spesifikasi Fase 2 (replika-mecha-xyz-webflow-io-spesifikasi.md) dan kedua berkas sumber
# (awwwards-research-3-2026-11-22.md §8 dan awwards-fase-0-batch3-2026-11-22.md §8),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan berdampingan
# LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini
# — itu sisa pekerjaan yang tercatat di bawah (item 13). Semua perbedaan di bawah ini
# adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: index.html (homepage, ~19,8 KB), blog.html (indeks Blog, ~3,1 KB)
- Parse HTML: kedua file bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  (headline manifesto robotics, "PE DISCIPLINE", "VC UPSIDE", "JOIN THE REVOLUTION",
  ketiga investasi beserta kategori dan copy lengkap, semua stat — "25%", "52%", "76%",
  "25,000+", "$16K", "92%", "478M", "POSITIVE" — keenam pilar, kalimat pembuka tim,
  keenam anggota tim beserta bio dan tag, kalimat ajakan kontak, field form, "PRIVACY
  POLICY", "hello@syncharbortwo.example", angka "100").
  "AUTOMATED SORTATION" muncul tepat 1 kali — benar, hanya milik NEXTCYCLE RECOVERY,
  tidak diulang di bawah KNEADWELL (duplikasi tampilan teks di research file tidak ditiru).
- Yang paling merusak kemiripan: halaman Blog tidak terobservasi sama sekali (blog.html
  hanya kerangka bertanda belum terverifikasi, tanpa satu pun post), dan grafis "M"
  wireframe asli diganti line-art "M" yang digambar ulang (tidak bisa disalin mentah —
  berhak cipta).

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Blog | Seluruh halaman | Indeks Blog /blog dengan daftar post + halaman child post blog | Hanya kerangka: heading "BLOG" + catatan "Not verified — no content invented", tanpa satu pun post | Observasi ulang halaman /blog: buka, catat judul post, tanggal, author, ringkasan verbatim, lalu bangun indeks + halaman post. Jangan mengarang post | High |
| 2 | Homepage | Hero | Grafis "M" wireframe/line-art 3D asli (GSAP/Three.js), berputar | Line-art "M" SVG yang digambar ulang (garis + titik, animasi rotateY bolak-balik CSS) sebagai stand-in | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa aset asli — grafis berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: bangun ulang wireframe "M" dengan Three.js dari deskripsi, dan catat tetap sebagai perbedaan | High |
| 3 | Homepage | Hero | Baris jam/tanggal live (menurut Fase 0) — format, posisi, dan zona waktu TIDAK tercatat di research file Fase 1 | Baris jam live generik "HH:MM:SS + tanggal" di atas kolom kanan hero (jam lokal browser, format en-GB) | Observasi ulang hero: catat format, posisi, dan zona waktu jam/tanggal yang sebenarnya, lalu samakan | Medium |
| 4 | Homepage | Header / Hero | Angka kecil "100" muncul di atas teks halaman — posisi dan fungsinya tidak dicatat di research file | "100" diletakkan kecil di kiri atas kolom kiri hero | Observasi ulang: catat posisi dan fungsi "100" yang sebenarnya (apakah bagian dari header, hero, atau elemen lain), lalu pindahkan bila salah | Medium |
| 5 | Homepage | Hero | Headline di thumbnail Awwwards terbaca "The non-fiction revolution."; di situs live headline manifesto adalah kalimat robotics | Headline mengikuti situs live ("Robotics will knock over the global economy. SyncHarbor Two deploys physical automation into legacy industries") | Tidak ada perbaikan — spesifikasi mengikuti situs live; konflik dicatat di spesifikasi §12. Bila thumbnail ternyata menampilkan varian headline yang berbeda (mis. state animasi), verifikasi ulang | Low |
| 6 | Homepage | Hero / Investments | Tujuan tautan pil "PE DISCIPLINE" / "VC UPSIDE" dan tautan/blok "Join the revolution" tidak tercatat di research file | Pil dan blok "Join the revolution" menaut ke "#" (pil) dan "#contact" (blok + header) — tujuan "#contact" adalah ASUMSI, bukan hasil observasi | Observasi ulang: catat tujuan tautan sebenarnya tiap pil dan "Join the revolution", lalu samakan | Medium |
| 7 | Homepage | Team | Foto anggota tim (ada/tidaknya tidak dideskripsikan di research file) | Siluet generik SVG (lingkaran + bahu) di atas gradien abu-biru sebagai placeholder foto | Observasi ulang: catat apakah tiap anggota memakai foto, dan seperti apa; ganti siluet dengan pengganti yang sesuai | Medium |
| 8 | Homepage | Team | URL profil LinkedIn tiap anggota (hanya teks "(LinkedIn)" yang tercatat) | Tautan "(LinkedIn)" menaut ke "#" (placeholder) | Observasi ulang: catat URL LinkedIn tiap anggota, lalu isi href-nya | Low |
| 9 | Homepage | Contact | Placeholder tiap field form (NAME* / EMAIL* / MESSAGE) tidak tercatat; perilaku submit tidak terverifikasi | Field tanpa placeholder; submit dicegah (tidak ada pesan sukses/error yang dikarang) | Observasi ulang: catat placeholder tiap field dan perilaku setelah submit, lalu samakan | Low |
| 10 | Homepage | Footer | Tautan "PRIVACY POLICY" — URL halaman legal tidak tercatat; baris copyright/alamat/telepon/sosial (bila ada) tidak tercatat | "PRIVACY POLICY" menaut ke "#"; tidak ada baris copyright/alamat/telepon/sosial | Observasi ulang footer: catat URL legal dan baris-baris footer yang ada, lalu tambahkan yang terverifikasi | Low |
| 11 | Semua halaman | Tipografi | Serif besar elegan (manifesto) + sans geometris mirip stencil (wordmark/"M") + sans kecil uppercase; tidak ada nama font yang dipublikasikan | Font sistem (Georgia serif + Arial Narrow/Helvetica sans) sebagai pendekatan | Bila nama font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 12 | Semua halaman | Responsif | Layout tablet/mobile tidak teramati (Awwwards menyorot "Mobile", tapi tidak ada observasi viewport mobile di sesi ini) | Replika punya fallback responsif dasar (media query ≤900px: hero satu kolom, grid tim satu kolom) — layout ini ASUMSI, bukan hasil observasi | Amati situs asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: wordmark "SyncHarbor Two" kiri; nav "INVESTMENTS / TEAM / CONTACT / BLOG" kanan (tombol berkotak); tautan "Join the revolution" juga di atas.
- Hero split: kolom kiri "M" wireframe + indeks investasi "INVESTMENTS / 01 NEXTCYCLE RECOVERY / 02 KNEADWELL / 03 THE NON-FICTION REVOLUTION"; kolom kanan label "MANIFESTO" (dengan ikon chip) + headline robotics verbatim + dua pil "PE DISCIPLINE" / "VC UPSIDE" + blok magenta "Join the revolution" kanan bawah.
- Investments 01: "NEXTCYCLE RECOVERY", "NEXTCYCLE.EXAMPLE", "WASTE MANAGEMENT / ROBOTICS & AI", copy lengkap verbatim, stat "25%" / "52%" / "76%".
- Investments 02: "KNEADWELL", "KNEADWELL.EXAMPLE", "HEALTHCARE / DEEPTECH", copy lengkap verbatim, stat "25,000+" / "$16K" / "92%" / "478M" / "POSITIVE" — tanpa "AUTOMATED SORTATION 76%" (duplikasi tampilan teks tidak ditiru).
- Investments 03: "THE NON-FICTION REVOLUTION", "VENTURE CAPITAL / ROBOTICS / SyncHarbor Two", copy lengkap verbatim, keenam pilar "PHYSICAL AUTOMATION / INDUSTRIAL SCALE / OPERATIONAL BUSINESSES / GROWTH / ASSET LONGEVITY / PROVEN".
- Team: kalimat "The edge isn't the thesis. It's the people executing it." + keenam anggota (nama, peran, "(LinkedIn)", bio, dan semua tag) verbatim.
- Contact: kalimat "Invest with us, share an opportunity, or make an inquiry." + form "NAME* / EMAIL* / MESSAGE / Send message" (tidak dikirim) + "PRIVACY POLICY" + "hello@syncharbortwo.example".
- Yang TIDAK ADA tetap tidak ada: tidak ada jumlah investasi/ukuran dana/harga, popup, banner cookie, newsletter, login, keranjang, video player, pengalih bahasa, toggle gelap/terang, pagination, atau tombol "back to top".
- Warna: latar putih + abu-biru pucat #E9EDEF, teks hitam, blok magenta/burgundy (hex perkiraan visual).

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
14. Observasi ulang untuk menutup item 1, 3, 4, 6, 7, 8, 9, 10 (isi Blog, format/posisi jam-tanggal live, posisi "100", tujuan tautan pil dan "Join the revolution", foto tim, URL LinkedIn, placeholder/perilaku form, footer lengkap).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: baris jam/tanggal live (Fase 0) — format/posisinya tidak terverifikasi dari Fase 1; di replika dibangun sebagai jam live generik dan dicatat sebagai perbedaan (item 3), bukan snapshot statis.
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 2, 7).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
- Judul halaman (title tag): tidak tercatat di research file — replika memakai "SyncHarbor Two — SyncHarbor Two Capital" sebagai placeholder netral dari nama situs; verifikasi ulang judul sebenarnya.
