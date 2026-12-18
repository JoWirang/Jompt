# Laporan Beda — Sightline (replika vs situs asli)

- **URL:** https://sightline.example
- **JENIS SITUS:** Agensi kreatif film & TV (key art, social campaigns, unit, EPK, editorial, international)
- **Tanggal observasi:** 27 Nov 2026, 07:45–08:47 +03
- **Sumber:** laporan inspeksi DPS batch-02-dps-awwwards (laporan-inspeksi-batch-02-dps.md) + replika-lxlcreative-co-uk-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Sightline sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Foto asli (wanita berjaket kulit hitam dengan dua pria di belakangnya; setelah drag adegan perjamuan era abad ke-17) | Dua panel placeholder deskriptif dari CSS (bukan foto asli) | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 2 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, cream, oranye-merah — bukan kode hex terukur); font memakai keluarga generik sans-serif/serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Animasi | Durasi / easing persis tiap animasi | Tidak ada nilai durasi — semua "tidak tercatat" di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | Homepage | Foto film-set full-bleed | Foto/video asli film-set dengan spinner loading melingkar dan "Unable to play media." | Blok placeholder deskriptif + spinner CSS + teks "Unable to play media." + waktu "00:00 / 00:47" dan "00:00 / 01:05" | Gunakan aset asli bila tersedia | Medium |
| 5 | Semua | Semua | Homepage + Sightline sebagai halaman terpisah (URL berbeda) | Satu file index.html; Sightline sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 6 | Homepage | Why Sightline | Klik "WE'RE COLLABORATIVE" membuka accordion dan halaman melompat sekitar 2.706 piksel ke bawah (konsekuensi pergeseran layout) | Klik membuka accordion (konten mengembang, halaman bergeser secara alami); lompat 2.706 piksel tidak dipaksakan sebagai nilai | — (lompat adalah konsekuensi layout, bukan animasi yang dirancang) | Low |
| 7 | Homepage | Hero drag | Drag pertama tidak menghasilkan perubahan terlihat; drag kedua mengubah foto | Setiap drag yang melewati ambang menggeser foto (perilaku drag pertama yang tidak merespons dicatat sebagai kontradiksi di spesifikasi, bukan direplika sebagai kegagalan) | — (sengaja: drag berfungsi di replika) | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Bar atas: logo "Sightline" ("sight" script oranye, "line" gelap); navigasi "Work" "Services" "Sightline Studios" "About" "Contact".
- Hero: label "DRAG" di atas gambar; "sight" script oranye + "line" kapital cream menumpuk di bawah gambar; drag menggeser foto dari wanita berjaket kulit ke adegan perjamuan era.
- "REAL CRAFT." / "Real people." / "REAL RESULTS." + intro agensi + "FIND OUT MORE".
- "Featured Work" + "We make posters, key art, and campaigns for the biggest films and TV shows." + "Check out Sightline".
- Services: "KEY ART" / "SOCIAL CAMPAIGNS" / "UNIT" / "EPK" / "EDITORIAL" / "INTERNATIONAL" + intro terpotong + "VIEW OUR SERVICES".
- About: "THE SIGHTLINE WAY" + paragraf terpotong + "FIND OUT MORE".
- Featured Work: "HEIST" / "Key Art, Unit, EPK, Social Campaigns", "THE GUEST IN BERTH 12" / "Key Art, Unit, Social Campaigns", "THE RECRUIT" / "Key Art", "EMBERBOY: THE BENT MAN" / "Key Art, Unit" + "View Work" / "Featured" / "Work" / "VIEW ALL WORK".
- Why Sightline: "WHY SIGHTLINE?" + "WE'RE COLLABORATIVE" (dengan paragraf terpotong) / "WE CARE" / "WE'RE CREATIVE" / "WE'RE RELIABLE".
- Testimonials: "WHAT OUR CLIENTS SAY" + kutipan + "Toni Draper" + "BEST OF 2025" / "THE GUEST IN BERTH 12" / "Best of 2025".
- Studios: "SIGHTLINE STUDIOS" + paragraf terpotong + "FIND OUT MORE".
- CTA penutup: "GOT A PRODUCTION COMING UP?" / "LET'S DO SOMETHING" / "great" / "TOGETHER." / "Get in touch" / "Get in touch →".
- Footer: "©2026. All rights reserved" / "Privacy" / "Photogram" / "Network" / "Sound" (teks statis).
- Sightline: "Sightline" + filter "Filter projects by category" / "All" / "Key Art" / "Social Campaigns" / "Unit" / "EPK" / "Editorial" / "International"; klik "Key Art" menjadikannya pill gelap terpilih dan "All" tidak terpilih; proyek "HEIST" / "Key Art, Unit, EPK, Social Campaigns".
- Kontradiksi dipertahankan apa adanya: footer "©2025. All rights reserved" (tampilan teks halaman pertama) vs "©2026. All rights reserved" (screenshot footer berikutnya — dipakai di build); drag pertama tanpa perubahan vs drag kedua mengubah gambar.
- Animasi §8A: drag hero menggeser foto (Terverifikasi); video full-bleed "Unable to play media.", lompat accordion, filter "Key Art", kemunculan section saat scroll, dan efek hover (BELUM TERAMATI) — diterapkan sesuai status.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Video full-bleed "Unable to play media." + spinner loading (gerakan section tidak terlihat di browser observasi).
- Accordion "WE'RE COLLABORATIVE": terbuka lalu halaman melompat ~2.706 piksel — lompat halaman, bukan animasi.
- Filter "Key Art" menjadi pill terpilih seketika.
- Section muncul saat scroll tanpa gerakan teramati.
- Efek hover pada elemen.
- Paragraf accordion "WE CARE", "WE'RE CREATIVE", "WE'RE RELIABLE" (tidak dikutip di laporan).
- Gambar proyek lain di bawah "HEIST" pada halaman Work (terlihat sebagian, nama tidak tercatat).
- Tujuan tautan "Services", "Sightline Studios", "About", "Contact" dan tombol "FIND OUT MORE", "VIEW OUR SERVICES", "Check out Sightline", "View Work", "VIEW ALL WORK", "Get in touch".
- Perilaku kontrol "Sound" di footer.
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
