# Laporan Beda — Beacon Labs Prime (replika vs situs asli)

- **URL:** https://beaconlabsprime.example
- **JENIS SITUS:** Presentasi / specimen typeface (situs promosi font)
- **Tanggal observasi:** 29 Nov 2026 ~21:14 Makkah
- **Sumber:** laporan inspeksi DPS batch-177-dps-lapa (laporan-inspeksi-batch-177-dps.md) + replika-gt-pantheon-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage saja — halaman kedua adalah halaman eksternal Beacon Labs Prime dan tidak dibangun)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, krem, emas, ungu, cokelat muda — bukan kode hex terukur); font memakai keluarga generik serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Act I | Motif geometrik + bar digerakkan Lottie yang posisinya ditentukan panjang scroll | Ilustrasi geometrik statis + bar yang posisinya mengikuti scroll lewat JS sederhana | Samakan mekanisme Lottie bila tersedia | Medium |
| 3 | Homepage | Semua animasi | Durasi / easing persis (tidak teramati) | Nilai interval/transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | Homepage | Scroll | Custom scrolling: tombol Home/End tidak mengembalikan halaman ke atas; atas dicapai dengan reload | Scroll biasa (Home/End berfungsi normal) | Terapkan custom scrolling seperti aslinya bila diperlukan | Low |
| 5 | Homepage | Wordmark | Wordmark kiri-atas terpotong di tepi kiri ("GT P…" / "GT Pan…") | Wordmark penuh "Beacon Labs Prime" di dalam wadah terpotong sehingga yang terlihat "GT P…" | Sesuaikan lebar potongan dengan aslinya | Low |
| 6 | Semua | Halaman kedua | Halaman eksternal Beacon Labs Prime (https://beaconlabsprime.example) | Tidak dibangun (halaman eksternal, dicatat saja) | Tidak ada — halaman eksternal di luar cakupan replika | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Pembuka verbatim: "· MMXXIV · Beacon Labs Prime PRESENTS ·", "A Typeface Story", "in Three Acts", "Beacon Labs Prime", "· I · Flow and Chisel", "· II · Micro to Display", "· III · The Epilogue", "A Saga of Modern", "ANTIQUITY", "BUY ↗", "TRY ↓".
- Intro verbatim: "Beacon Labs Prime is an interpretation of historic shapes in a contemporary manner…" sampai "Within this" (terpotong di tepi bawah) dan "spectrum, the family moves between elegance, sharpness, warmth, and robustness, matching expression with functionality."
- Weights verbatim: "The design is manifested in a typographic system of five weights…", "Beacon Labs Prime MICRO", "Beacon Labs Prime TEXT", "Beacon Labs Prime DISPLAY", "Light Light", "Regular Regular", "Medium Medium", "Bold Bold", "Black".
- Act I verbatim: "· ACT I ·", "Flow & CHISEL", "DESIGN", "· SCENE ONE ·", "Sculpted Elegance", "Chiseled Shapes", "Crisp Appearance", "MOLIOR", "Expressive Italics" beserta paragrafnya, dan "Spacing", "Intra", "Italic Angle".
- Act II / Epilogue verbatim: "Contrast" beserta paragrafnya, "· THE EPILOGUE ·", "{RITUS} quantus", "OCULUS SINISTER (O.S.)", "② clerico intra SACROS ORDINES Constituto Non Eligendo Officium", "NON BENE PRO Alis Grave Nil ❺ Venditur Auro!", "· M · AGRIPPA · L · F · · COS · TERTIUM · FECIT ·", "† Id est: Marcus Agrippa, Lucii filius, consul tertium fecit…", "FIG. 3. OPTICAL & WEIGHT AXES OF Beacon Labs Prime OPTICAL SIZE: • WEIGHT:", "DOWNLOAD FREE TRIAL FONTS", "PURCHASE Beacon Labs Prime LICENSING".
- Footer verbatim: "GT Zirkon", "GT Ultra", "GT Eesti", "GT Cinetype", "GT Flexa", "GT Walsheim", "GT Haptik", "GT Sectra", "Exeunt omnes.", "FINIS."
- Hover "BUY ↗" / "TRY ↓": teks berubah jadi emas, tanpa gerakan, tanpa panel.
- Motif geometrik Act I: ilustrasi statis + bar yang posisinya mengikuti scroll (scroll-driven, §8A BELUM).
- Tidak ada banner/panel cookie di build (tidak ada di situs asli).
- Animasi §8A: 0/3 Terverifikasi — semua BELUM, semua durasi "tidak tercatat".

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Seksi character-set, bahasa, dan angka (tidak tertangkap sebagai teks legibel — tidak dikutip).
- Tujuan tautan "TRY ↓".
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
