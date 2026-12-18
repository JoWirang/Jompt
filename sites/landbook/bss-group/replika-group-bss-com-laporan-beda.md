# Laporan Beda — Meridian Studio West (replika vs situs asli)

- **URL:** https://meridianstudiowest.example
- **JENIS SITUS:** Situs perusahaan jasa survei & inspeksi (Meridian Studio West), berbahasa Ukraina — inspeksi agraris / perdagangan Eropa
- **Tanggal observasi:** 27 Nov 2026, 12:42–13:02 UTC (15:42–16:02 Asia/Riyadh), Env 1
- **Sumber:** laporan inspeksi DPS batch 16 (laporan-inspeksi-batch-16-dps.md) — bagian No. 276 — + replika-group-bss-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view About dalam file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Statistik | Statistik keempat mulai "0+" dan menghitung naik; nilai akhirnya tidak terlihat saat observasi | Statistik keempat ditampilkan "0+" (statis), sesuai yang teramati di page text; tiga statistik pertama count-up JS sungguhan ke 250+ / 15M+ / 1000+ | Lengkapi nilai akhir statistik keempat bila teramati dari situs asli | Low |
| 2 | Homepage | Hero | Foto silo gandum dan ladang gandum (rona biru-abu-abu) sebagai latar hero; foto masih loading saat headline muncul | Panel placeholder berlabel dengan deskripsi foto ("Foto silo gandum dan ladang gandum, rona biru-abu-abu"); bukan foto asli | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 3 | Homepage | Hero | Foto hero muncul setelah loading (perilaku load lambat) | Foto placeholder tampil langsung; tidak ada penundaan load | Tidak perlu diperbaiki — kemunculan karena load lambat bukan animasi | Low |
| 4 | Homepage | "НАША МЕРЕЖА" | Peta Eropa dengan nama-nama pelabuhan (termasuk "ЧОРНОМОРСЬК"; nama lain terpotong dalam tampilan) | Panel placeholder berlabel "Peta Eropa" + nama "ЧОРНОМОРСЬК" + daftar lokasi yang tercatat; nama pelabuhan lain tetap tidak tercatat | Lengkapi nama pelabuhan bila teramati | Low |
| 5 | Homepage | "НАШІ КЛІЄНТИ" | Logo-logo klien (nama "COFCO" terlihat di satu tile) | Tile placeholder berlabel; hanya nama "COFCO" yang tercatat | Ganti placeholder dengan logo asli bila tersedia | Low |
| 6 | Homepage | Section fade/slide | Heading dan kartu section fade/slide masuk saat scroll | Fade/slide masuk via IntersectionObserver (durasi transisi CSS adalah placeholder — durasi asli "tidak tercatat") | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 7 | Homepage | Hero headline | Headline terpecah huruf-per-huruf di page text, fade/slide masuk setelah menunggu ~5 detik pada load pertama | Headline tampil per huruf (setiap huruf dalam span) dan fade/slide masuk via CSS/JS saat load (durasi placeholder — durasi asli "tidak tercatat") | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 8 | Semua | Semua | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (biru gelap pekat, putih, biru-abu-abu pucat, kuning mustard/emas, biru-abu-abu gelap — bukan kode hex terukur); font memakai keluarga generik serif / sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 9 | Semua | Semua gambar | Foto/gambar situs asli (hero, peta, logo klien) | TANPA gambar asli sama sekali — build hanya teks, blok berwarna, dan panel placeholder berlabel | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 10 | Homepage | Form kedua | Area form kedua dengan field berlabel "Name" dan "Email" di page text (label di layar "ПІБ" dan "ВАШ НОМЕР") | Form kedua ditampilkan dengan label yang terlihat di layar ("ПІБ", "ВАШ НОМЕР"); varian "Name"/"Email" dicatat di §12 spesifikasi | Tidak perlu diperbaiki — kedua sisi dicatat apa adanya | Low |
| 11 | Homepage | Footer | Overlay putih kecil sempat menutupi bagian tengah navigasi atas di satu screenshot footer (teks tidak terbaca) | Overlay tidak direplika (teks tidak terbaca, tidak teridentifikasi) | Tidak perlu diperbaiki | Low |
| 12 | Homepage | Reload | Reload: headline dan tombol hero langsung terlihat; statistik terbaca "0+" sebelum count-up | Reload build kembali ke atas dan count-up berjalan dari "0+" saat strip statistik masuk viewport (perilaku browser standar) | Tidak perlu diperbaiki | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Header bar putih: logo "BSSGROUP", menu "Головна", "Про нас", "Послуги", "Кар'єра", "Мережа", "Контакти", ikon WhatsApp / Telegram / Viber, tombol bundar gelap "UA".
- Hero: "СЮРВЕЙЕРСЬКІ ТА ІНСПЕКЦІЙНІ ПОСЛУГИ" — "Незалежні інспекції по всій Європі." — "Ми гарантуємо якість, надійність та відповідність міжнародним стандартам." — tombol "ЗАМОВИТИ ДЗВІНОК" dan "ПРО НАС".
- Statistik: "250+" / "КЛІЄНТІВ", "15M+" / "ТОНН ІНСПЕКТОВАНО", "1000+" / "ІНСПЕКЦІЙ", statistik keempat "0+" / "НАШИХ СПІВРОБІТНИКІВ".
- "ПРО НАС" / "30+ РОКІВ" / "ДОСВІДУ" + teks perusahaan + akreditasi GAFTA dan FOSFA + tombol "БІЛЬШЕ ПРО НАС".
- "ПОСЛУГИ Meridian Studio West": 8 kartu layanan dengan sub-item verbatim + tautan "Всі послуги".
- "ЧОМУ ОБИРАЮТЬ Meridian Studio West": 8 item verbatim + tombol "ЗВ'ЯЗАТИСЯ З НАМИ".
- "НАША МЕРЕЖА": teks + "ЧОРНОМОРСЬК" + daftar lokasi "Ukraine", "Польща", "Румунія", "Латвія", "Туреччина", "Німеччина", "Болгарія".
- "НАШІ КЛІЄНТИ": teks + "COFCO".
- Form "ЗАМОВИТИ ДЗВІНОК": teks + field "ПІБ" dan "ВАШ НОМЕР" + tombol (inert).
- Footer: "BSSGROUP", menu, "КОНТАКТИ" (hello@meridianstudiowest.example, hello@meridianstudiowest.example, +38 (073) 004-04-55, +371 25-446-902), "СОЦ.МЕРЕЖИ", "Умови та положення", "Політика конфіденційності", "Угору", "© 2025, Meridian Studio West", "Веб-сайт створений Worth".
- Halaman kedua About: hero "Про нас", "ПРО КОМПАНІЮ", timeline "ЕТАПИ РОЗВИТКУ Meridian Studio West" (2018–2026), "НАШІ ПАРТНЕРИ", "ПЕРЕВАГИ" (7 item), "АКРЕДИТАЦІЇ" (GAFTA, FOSFA, Ukrainian Grain Association).
- Tidak ada cookie banner, tidak ada login gate, tidak ada age gate — tidak ada yang ditambahkan di build.
- Hover pada nav "Про нас" dan tombol "ЗАМОВИТИ ДЗВІНОК" tidak menimbulkan perubahan — di build keduanya statis.
