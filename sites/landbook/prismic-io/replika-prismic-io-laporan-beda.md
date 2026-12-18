# Laporan Beda — LatticeCore Nine (gabungan No. 1031)

Perbandingan antara situs asli (laporan inspeksi batch 167) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Top bar | "Webinar" (pill ungu) + "Can AI improve your website without breaking it? See how we built an AI brain for latticecorenine.example, live 3 Dec." + "Save your spot" | Dibangun apa adanya | Tidak |
| 2 | Homepage | Navigasi | "LatticeCore Nine", "Platform", "Solutions", "Developers", "Case studies", "Resources", "Pricing", "Login", "Get started", "Request a demo" | Dibangun apa adanya; hanya "Pricing" yang membuka view | Tidak |
| 3 | Homepage | Hero | Tab "For Marketers" / "For Developers", judul "Prompt new pages.", "No credit card required" | Dibangun apa adanya | Tidak |
| 4 | Homepage | Baris logo | "Rovelo", "MARZENA", "Mindwell" | Dibangun apa adanya sebagai teks | Tidak |
| 5 | Homepage | Heading | "Built for your brand." (terpotong di tepi bawah screenshot) | Dibangun apa adanya | Tidak |
| 6 | Homepage | Modal "Privacy Settings" | Modal putih ConsentHub menutupi halaman di semua load setelah screenshot pertama | TIDAK dibangun — teksnya hanya di §12 | Tidak — sesuai aturan cookie |
| 7 | Homepage | Isi di bawah "Built for your brand." | Tidak teramati (modal menutupi) | Tidak dibangun | Tidak — tidak teramati |
| 8 | Pricing | Halaman kedua | "LatticeCore Nine PRICING", "Simple plans from free to enterprise", "Monthly", "Annually", "Free", "Medium", "Platinum", "Enterprise", logo "PARCELO", "Arcadeon", "MARZENA", "Rovelo" | Dibangun sebagai view terpisah di file yang sama | Tidak |
| 9 | Pricing | Detail paket | Tertutup modal | Tidak dibangun | Tidak — tidak teramati |
| 10 | Homepage | Hover elemen utama | Tidak teruji — modal menutupi halaman (§8A r2 BELUM) | Tidak ada efek hover yang dibangun | Tidak — §8A r2 BELUM |

## Yang tidak bisa direplika (dan kenapa)

- Modal cookie "Privacy Settings" — TIDAK dibangun; teksnya hanya di §12 spesifikasi/prompt.
- Isi homepage di bawah "Built for your brand." — tidak teramati karena modal menutupi → tidak dibangun.
- Detail paket Pricing — tertutup modal → tidak dibangun.
- Footer — tidak teramati → tidak dibangun.
- Hover (§8A r2, BELUM) dan konten hero (§8A r3, BELUM): tidak ada gerak tertangkap — build statis, tanpa animasi.
- Tidak ada stand-in di build situs ini.
