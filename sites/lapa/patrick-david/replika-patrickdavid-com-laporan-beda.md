# Laporan Beda — Dispatch Press West (gabungan No. 418)

Perbandingan antara situs asli (laporan inspeksi batch 44 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Menu pil "HOME,WORK,CONTACT"; "BEHANCE" / "DRIBBBLE" / "LINKEDIN"; "Dispatch Press West®" / "CREATIVE STUDIO" | Sama, verbatim | Tidak |
| 2 | Homepage | Hero | H1 saat ini "design / create / impress"; tagline saat ini "Ideas first, templates never"; "We're a team of designers and developers who help brands tell their story and connect with their audiences."; "CONTACT US" | Sama, verbatim (H1 ditulis huruf besar literal karena tampil huruf besar di layar; tanpa CSS text-transform) | Tidak |
| 3 | Homepage | Paragraf pengantar | "Dispatch Press West IS A CREATIVE STUDIO FOCUSED ON TURNING IDEAS INTO STRIKING VISUALS AND SEAMLESS DIGITAL EXPERIENCES THAT HELP BRANDS STAND OUT." (laporan; tidak dikonfirmasi terminal) | Sama, verbatim; dicatat di §12 spesifikasi bahwa terminal tidak mengonfirmasi/membantahnya | Tidak |
| 4 | Homepage | WE ARE CREATIVE | "WE ARE CREATIVE" dua kali; tagline "Ideas first, templates never" | Sama, verbatim | Tidak |
| 5 | Homepage | Proyek | "Condability" / "WEB DESIGN, DEVELOPMENT" / "EXPLORE"; nama lain "Molino Vigevano", "Concreta Ceramiche" | Sama, verbatim; nama proyek lain sebagai kotak placeholder (tanpa gambar) | Tidak |
| 6 | Homepage | Statistik | Saat ini "Founded 2015 / Clients 100+ / Clients Contries 5 / Awards 90+" | Sama, verbatim ("Clients Contries" [sic] dipertahankan) | Tidak |
| 7 | Homepage | WHAT WE DO | Saat ini 3 layanan: Strategy / Design / Development beserta daftar itemnya | Sama, verbatim | Tidak |
| 8 | Homepage | Footer kontak | "CONTACT US", "EMAIL", "hello@dispatchpresswest.example", "SOCIAL", "BEHANCE", "DRIBBBLE", "LINKEDIN"; "Dispatch Press West Studio | VAT IT 01238090250 | Via Carrera 21, Belluno - Italy" | Sama, verbatim | Tidak |
| 9 | Homepage | Load | Layar merah polos beberapa detik lalu hero muncul | Layar merah polos lalu hero muncul setelah 2000ms (stand-in; nilai asli "beberapa detik", tidak tercatat) | Tidak — lihat "Yang tidak bisa direplika" |
| 10 | Homepage | Scroll horizontal | Judul proyek + "WHAT WE DO" bergerak horizontal, judul raksasa bergeser/terpotong di tepi | Judul proyek bergerak horizontal mengikuti posisi scroll (JS, tanpa durasi waktu); §8A #2 "tidak tercatat" | Tidak |
| 11 | Homepage | Hover BEHANCE | Garis bawah muncul (observasi: instan, tanpa gerakan terukur) | Garis bawah dengan transisi 750ms cubic-bezier(.19,1,.22,1) — nilai CSS terminal yang terukur; §8A #3 tetap BELUM TERAMATI | Tidak — lihat "Yang tidak bisa direplika" |
| 12 | Homepage | Scroll footer | "WE ARE CREATIVE" sempat hanya garis-garis kosong (artefak muat) | Teks tampil penuh; artefak muat tidak direplika | Tidak — artefak, bukan animasi |
| 13 | Work | Carousel + Condability | "CONDABILITY" [terpotong], "Books in order: A website for a remote condominium accounting service, rebuilt around a clearer sitemap and SEO landing pages to turn visitors into clients.", "CSS DESIGN AWARDS" / "AWWWARDS" / "WEB DESIGN, DEVELOPMENT" / "EXPLORE" | Sama, verbatim | Tidak |
| 14 | Work | Tangkapan Condability | Tangkapan situs Condability di dalam halaman Work (teks Italia, termasuk kutipan yang terpotong pada nama pemberi kutipan) | Sama, verbatim, sebagai kotak tampilan (display) di dalam bagian Work — bukan halaman terpisah | Tidak |
| 15 | Semua | Video proyek | Video dilaporkan tidak dapat diputar dalam struktur halaman, tetapi pesan itu tidak terlihat di layar | Tidak dibangun sebagai pesan error | Tidak — tidak terlihat di layar |
| 16 | Semua | Nilai versi lama | Hero "WE DESIGN / YOUR DIGITAL / GROWTH", tagline "Ideas first, pixels second", statistik "7+ / 13 / 05 / 10+", kartu "MOTION DESIGN", email "hello@dispatchpresswest.example", "LET'S TALK" — semua dari laporan (versi lama, footer HTML saat ini "v3") | TIDAK dibangun; hanya §12 spesifikasi | Tidak — versi lama |
| 17 | Semua | Cookie banner / pop-up | Tidak ada yang muncul selama observasi | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Layar intro merah: durasi asli hanya "beberapa detik" dan tidak tercatat (§8A #1). Build memakai 2000ms sebagai stand-in simulasi; nilai asli tetap "tidak tercatat" di §8A #1.
- Hover "BEHANCE": observasi menyebut garis bawah muncul instan tanpa gerakan terukur, sementara CSS situs mengukur transisi underline 750ms cubic-bezier(.19,1,.22,1). Build memakai 750ms terukur; §8A #3 tetap BELUM TERAMATI karena observasi tidak menangkap gerakannya.
- Gerakan horizontal saat scroll (§8A #2): digerakkan JS di situs asli tanpa durasi di CSS; build memakai transform mengikuti posisi scroll, tanpa durasi waktu — §8A #2 tetap "tidak tercatat".
- Grain latar situs (`movie` 5000ms steps(4) infinite) adalah overlay noise, bukan layar intro merah — tidak dimasukkan ke §8A #1.
- Gambar proyek diganti kotak placeholder netral (tidak ada gambar); video proyek tidak dibangun.
- Nilai versi lama dari laporan (hero, tagline, statistik, "MOTION DESIGN", email lama, "LET'S TALK") tidak dibangun — hanya §12 — karena HTML situs saat ini (v3) membuktikan nilai-nilai itu sudah tidak berlaku.
- Nama proyek lain di carousel Work, deskripsi kartu "WHAT WE DO" versi lama 2–4, dan teks hak cipta footer tidak teramati — §12.
