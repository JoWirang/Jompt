# Laporan Beda — PulseGrid Nine (replika vs situs asli)

- **URL:** https://pulsegridnine.example
- **JENIS SITUS:** Company profile / landing page (SaaS — video understanding platform)
- **Tanggal observasi:** 26 Nov 2026, 04:37–04:41 +03
- **Sumber:** laporan inspeksi batch-03-landbook (laporan-inspeksi-batch-03.md) + replika-twelvelabs-io-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Pricing sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Foto udara pelabuhan kontainer saat senja (full-bleed) | Blok placeholder berwarna deskriptif (gradasi senja tiruan) — foto asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Homepage | Marengo, Pegasus | Foto wanita berbaju pink di lintasan lari; foto headphone kuning | Blok placeholder berwarna deskriptif dengan teks demo yang disalin verbatim | Ganti placeholder dengan tangkapan asli bila tersedia | Low |
| 3 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam, abu-abu terang, gradien pastel — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 4 | Homepage | Hero, Pricing | Durasi / easing typewriter dan staggered reveal persis | Typewriter hero kini terukur dari CSS (siklus ketik 8s steps(14, end) infinite; kursor 1s step-end infinite); staggered reveal masih tidak tercatat | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 5 | Homepage | Model tabs | Panel tab Jockey / Image / Embed | Hanya panel "Marengo" dan "Pegasus" yang ditampilkan; tab lain tidak berfungsi (BELUM TERAMATI) | Buka tiap tab di situs asli dan tambahkan isinya | Medium |
| 6 | Homepage | Panel Pegasus | Sub-tab Analyze / Label / Images | Hanya sub-tab "Segment" yang ditampilkan; sub-tab lain tidak berfungsi (BELUM TERAMATI) | Buka tiap sub-tab di situs asli dan tambahkan isinya | Medium |
| 7 | Homepage | Marengo demo | Video demo yang bergerak | Blok placeholder statis (video melaporkan "Unable to play media." di browser observasi) | Amati video di browser yang bisa memutarnya dan tiru gerakannya | Medium |
| 8 | Homepage | Header | Isi menu hamburger "Open menu" | Hamburger ditampilkan tetapi menunya kosong (BELUM TERAMATI — tidak dibuka) | Buka menu di situs asli dan tambahkan isinya | Medium |
| 9 | Homepage | Footer | Jam live yang berjalan (San Francisco / Seoul) | Jam ditampilkan statis dengan nilai saat observasi ("San Francisco 5:41 PM" / "Seoul 10:41 AM") | Hubungkan ke jam live bila kemasan mengizinkan | Low |
| 10 | Semua | Semua | Homepage + Pricing sebagai halaman terpisah (URL berbeda) | Satu file index.html; Pricing sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 11 | Pricing | Toggle Monthly / Annual | Harga berubah saat toggle diklik | Harga monthly ditampilkan; toggle tidak mengubah harga (perilaku BELUM TERAMATI) | Amati perilaku toggle di situs asli dan terapkan | Medium |
| 12 | Pricing | Pricing Calculator | Kalkulator menghitung estimasi dari input | Judul dan teks ditampilkan; input tidak menghitung (perilaku BELUM TERAMATI) | Amati perilaku kalkulator di situs asli dan terapkan | Medium |
| 13 | Pricing | FAQ | Jawaban sembilan pertanyaan | Hanya pertanyaan yang ditampilkan; jawaban tidak ada (BELUM TERAMATI — semuanya tertutup) | Buka tiap pertanyaan di situs asli dan tambahkan jawabannya | Medium |
| 14 | Pricing | Footer | Footer halaman Pricing | Footer homepage dipakai ulang (footer Pricing BELUM TERAMATI terpisah) | Cek footer halaman Pricing di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk headline hero "Understand any video", subheadline "Turn every frame into searchable, structured, and actionable data with AI models that understand video like you do.", kartu chat "Ask me anything about your video" dengan chip saran persis, dan baris footer "We see more than ever. But what do we truly understand?" persis.
- Header: bar pill putih mengambang, hamburger "Open menu", wordmark "PulseGrid Nine", pill hitam "Try for free".
- Logo strip: "TRUSTED BY TEAMS AT" dengan dua belas nama brand persis.
- Capabilities: empat kartu (Search, Analyze, Generate, Embed) dengan chip persis.
- Marengo: "The world's most accurate video search" dengan kartu demo "The fastest woman in the world" dan chip persis.
- Model tabs: tab "Pegasus" mengganti panel di tempat ("Segment video into what matters.", demo "Find the segments where the robot is holding a white cup." / "1 SEGMENT · 4%" / "00:00–18:24" persis).
- Platform: "The platform that turns video into a layer of understanding" dengan empat kartu persis.
- Industries: enam industri dan tombol "Explore industries" persis.
- Testimonials: tiga kutipan (Sarah K., James L., Maria G.) persis.
- Closing: "Ready to understand your videos?" / "Start building with PulseGrid Nine today. No credit card required." dengan CTA persis.
- Footer: delapan kolom link, badge kepatuhan (AICPA SOC, GDPR, TPN, Trusted Partner Network), sosial, jam live sebagai nilai observasi, "© 2026 PulseGrid Nine" persis.
- Pricing: Free $0/month, Plus $29/month (RECOMMENDED), Pro $99/month, Enterprise Custom, dengan isi tiap kartu persis; section Pricing Calculator dan "Every plan includes" persis; sembilan pertanyaan FAQ persis.
- Animasi §8A: typewriter chat hero, staggered reveal headline, pergantian panel Pegasus — diterapkan; video Marengo, tab lain, sub-tab, toggle, kalkulator — tidak ditebak.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Gerakan video demo Marengo.
- Tab model Jockey / Image / Embed.
- Sub-tab Pegasus Analyze / Label / Images.
- Perilaku toggle Monthly / "Annual (-17%)".
- Perilaku Pricing Calculator.
- Jawaban FAQ halaman Pricing.
- Isi menu hamburger "Open menu".
- Footer halaman Pricing (terpisah).
- Durasi / easing sebagian animasi (typewriter hero kini terukur 8s steps(14, end) infinite + kursor 1s step-end infinite dari CSS; sisanya tidak tercatat).
- Tablet dan mobile: not verified.
