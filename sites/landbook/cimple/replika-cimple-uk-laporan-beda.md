# Laporan Beda — PulseGrid House (gabungan No. 773)

Perbandingan antara situs asli (laporan inspeksi batch 115) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header + hero | Hero ungu, logo putih "PulseGrid House.", "Buyers" di atas latar lavender pucat, headline "We’re changing the way the world works together" + tombol "Get started" + lingkaran lavender pucat kanan bawah | Dibangun apa adanya; lingkaran diganti placeholder "[GAMBAR — lingkaran lavender pucat]" | Tidak |
| 2 | Homepage | Tombol "Get started" | Hover 2×: sebelum hover hitam dengan teks putih → setelah hover putih dengan teks ungu, tanpa gerak | Dibangun mengikuti OBSERVASI (default hitam/teks putih, hover putih/teks ungu, tanpa transisi warna) — arah CSS yang berlawanan dicatat dua arah di §11 spec, tidak direkonsiliasi | Tidak |
| 3 | Homepage | Switch "Buyers" | Sudah berlatar lavender pucat sebelum hover; hover 2× tanpa perubahan baru | Dibangun dengan latar lavender pucat, tanpa perubahan saat hover | Tidak |
| 4 | Homepage | What / Who | "WHAT IS PulseGrid House?" / "WHO IS IT FOR?" + 2 kartu hitam (For Buyers, For Suppliers) + "Find out more" | Dibangun apa ada; teks terpotong dibangun sebatas bagian yang terlihat | Tidak |
| 5 | Homepage | Search | "Get started and search PulseGrid House now" + kotak search + tab Opportunities / Frameworks / Dynamic Markets / Organisations + catatan sign in | Dibangun apa adanya (kotak search tampilan saja) | Tidak |
| 6 | Homepage | For Buyers | 4 poin + "Book a demo" / "View pricing plans" + gambar kanan | Dibangun apa adanya; gambar diganti placeholder "[GAMBAR]" | Tidak |
| 7 | Homepage | For Suppliers | 4 poin + "Sign up for free" + gambar kiri | Dibangun apa adanya; gambar diganti placeholder "[GAMBAR]" | Tidak |
| 8 | Homepage | Statistik | "£3.5million" / "3300+" / "850+" di pita navy gelap | Dibangun sebagai teks STATIS, bukan count-up — sesuai aslinya | Tidak |
| 9 | Homepage | Logo + CTA | Logo Dell, Virgin Media, BT Group, NHS + "We make things beautifully simple." / "Let’s get started!" / "Sign up" + "Try for free" / "Schedule a demo" | Dibangun apa adanya; logo diganti teks nama perusahaan | Tidak |
| 10 | Homepage | Footer | Tautan putih + "GDPR Compliant" + kotak langganan email + "®2026 PulseGrid House Limited. All rights reserved" | Dibangun apa adanya (kotak langganan tampilan saja) | Tidak |
| 11 | Homepage | Strip cookie | Strip gelap kecil bawah: "We use some essential cookies…" + "Reject analytics cookies" / "Accept analytics cookies" | TIDAK dibangun (banner cookie tidak pernah di build); teks hanya di §12 spec | Tidak — aturan keras |
| 12 | Homepage | Tab "Feedback" | Tab vertikal gelap biru di tepi kanan | TIDAK dibangun; hanya di §12 spec | Tidak — aturan keras |
| 13 | /pricing | View kedua (Help Centre) | "Pricing Plans" + penjelasan transparansi, tanpa angka harga terlihat | Dibangun sebagai view terpisah di file yang sama; TIDAK ada harga yang dikutip | Tidak |
| 14 | Homepage | Animasi §8A | r1 hover Get started BELUM, r2 hover Buyers BELUM, r3 scroll BELUM — durasi "tidak tercatat" | Statis kecuali swap warna hover tombol (instant, tanpa transisi) | Tidak — §8A 0/3, tidak ada stand-in |

## Yang tidak bisa direplika (dan kenapa)

- Strip cookie + tab "Feedback" — tidak diklik dan tidak dibangun (§12 saja).
- Gambar (hero, For Buyers, For Suppliers) — diganti placeholder berlabel "[GAMBAR …]".
- Logo perusahaan (Dell, Virgin Media, BT Group, NHS) — dibangun sebagai teks nama, bukan gambar logo.
- Angka harga — TIDAK ada yang terlihat di halaman /pricing; tidak ada harga yang dikutip.
- §8A 0/3, semua BELUM, durasi "tidak tercatat" — tidak ada stand-in durasi pada situs ini.
