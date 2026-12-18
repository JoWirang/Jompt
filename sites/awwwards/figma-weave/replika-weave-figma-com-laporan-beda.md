# Laporan Beda — MetricFlow House (gabungan No. 1010)

Perbandingan antara situs asli (laporan inspeksi batch 162) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Identitas situs | weavy.ai redirect ke MetricFlow House.figma.com; produk tampil sebagai MetricFlow House, bukan Weavy | Dibangun sebagai MetricFlow House; redirect dicatat §11 | Tidak — redirect, bukan elemen halaman |
| 2 | Homepage | Banner Black Friday | "Black Friday: 3x first-month credits on annual. 1.5x on monthly.", "New plans and upgrades only. Ends Dec 2. Terms apply.", "Explore Plans →" | Dibangun apa adanya | Tidak |
| 3 | Homepage | Header | "COLLECTIVE", "ENTERPRISE", "PRICING", "REQUEST A DEMO", "SIGN IN", "Start Now" | Dibangun apa adanya; "PRICING" membuka view kedua | Tidak |
| 4 | Homepage | Hero | "MetricFlow House", "Artistic Intelligence", tagline; diagram node identik di screenshot berjarak 3 detik | Dibangun apa adanya, diagram node statis | Tidak — §8A r1 BELUM |
| 5 | Homepage | Node video hero | Tampil sebagai gambar diam; tidak ada perubahan frame tertangkap | Node dibangun sebagai kartu statis dengan label placeholder, tanpa elemen video + §11 | Tidak — §8A r2 BELUM (8 video autoplay loop terminal-only, tidak dipakai) |
| 6 | Homepage | Models | "Use all AI models, together at last", deskripsi, 9 nama model | Dibangun apa adanya | Tidak |
| 7 | Homepage | Tools | "With all the professional tools you rely on", "In one seamless workflow", 11 nama alat | Dibangun apa adanya | Tidak |
| 8 | Homepage | Control | "Control the Outcome", "From Workflow to Tool", kalimat tim | Dibangun apa adanya | Tidak |
| 9 | Homepage | Workflows | "Explore Our Workflows", "Explore Workflows", "RUN" | Dibangun apa adanya | Tidak |
| 10 | Homepage | Scroll | Section models, tools, workflows berganti saat scroll | Section dibangun apa adanya, statis | Tidak — §8A r3 BELUM |
| 11 | Homepage | Hover "Start Now" | Tidak ada perubahan terlihat | Tanpa perubahan saat hover | Tidak — §8A r4 BELUM |
| 12 | Homepage | Hover "PRICING" | Latar putih bentuk pil muncul di belakang kata "PRICING", tanpa gerak | Hover pil putih dibangun statis + §11 | Tidak — §8A r5 BELUM |
| 13 | Homepage | Footer | "Artificial Intelligence + Human Creativity", paragraf footer, "Get Started", kolom link, "SOC 2 Type II Certified", "MetricFlow House © 2026. ALL RIGHTS RESERVED.", "Start Now" | Dibangun apa adanya | Tidak |
| 14 | Pricing | Halaman kedua | "Choose the best plan for you", toggle Individuals/Teams, Monthly/Annual, "Save 30%", 4 paket (Free, Starter, Professional, Max) | Dibangun sebagai view kedua di file yang sama (top view) | Tidak |
| 15 | Homepage | Panel font-selector | Panel di dalam gambar workflow berisi nama font dan kode warna; sengaja tidak dikutip agen | Tidak dikutip, tidak dicari, tidak dibangun (§12) | Tidak — aturan no-font/no-hex |

## Yang tidak bisa direplika (dan kenapa)

- Node video hero (§8A r2, BELUM): di browser tampil sebagai gambar diam tanpa perubahan frame — build memakai kartu statis dengan label placeholder, tanpa elemen video + §11; 8 elemen video autoplay loop ada di terminal tapi terminal-only, jangan dipakai sebagai durasi.
- Panel font-selector di gambar workflow — nama font dan kode warna sengaja tidak dikutip (aturan no-font/no-hex); tidak dicari/ditambah (§12).
- Hover "PRICING" (§8A r5, BELUM): latar pil putih muncul sebagai instant swap — dibangun sebagai hover statis + §11; transisi .2s/.3s/.5s di terminal tanpa ikatan elemen, tidak dipakai.
- Gambar dan video di diagram node hero — tidak ada aset gambar/video eksternal di build; node diganti kartu putih dengan label placeholder.
- Redirect weavy.ai → MetricFlow House.figma.com — dicatat §11; yang dibangun adalah halaman MetricFlow House yang teramati.
- Tidak ada cookie banner, strip, atau modal di homepage situs ini.
