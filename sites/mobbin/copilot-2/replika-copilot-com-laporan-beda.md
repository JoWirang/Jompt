# Laporan Beda — Threadline Collective (gabungan No. 676)

Perbandingan antara situs asli (laporan inspeksi batch 96) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero "Sign into Threadline Collective" | Heading besar, sub-copy sign-in, tombol "Sign in" hitam, link "or create an account", small print persetujuan | Dibangun apa adanya; tombol "Sign in" mati (tidak diklik) | Tidak |
| 2 | Homepage | "One Threadline Collective for every part of your day" | Terlihat terpotong di tepi bawah pada screenshot pertama | Dibangun apa adanya (teks lengkap; penanda terpotong tidak dipakai di build) | Tidak |
| 3 | Homepage | Tab "Work" / "Life" / "School" | Tab di atas kartu-kartu | Dibangun sebagai tab (klik mengganti label aktif; isi kartu sama seperti teramati) | Tidak |
| 4 | Homepage | Kartu "Get started with chat" / "Find what you need" / "Create with AI" | Kartu-kartu di tengah halaman | Dibangun apa adanya | Tidak |
| 5 | Homepage | "Download for desktop and mobile" + QR code | Section unduh dengan QR code | Dibangun apa adanya; QR code sebagai label placeholder [GAMBAR QR code] | Tidak |
| 6 | Homepage | Footer | Kolom "What's new", "Threadline Collective Store", "Education", "Business", "Developer & IT", "Company" + tautan + baris bawah "© Threadline Collective 2026" | Dibangun apa adanya | Tidak |
| 7 | Homepage | Load hero (§8A r1, BELUM) | Tidak ada fade atau gerak yang tertangkap dalam dua keadaan | Tanpa animasi load | Tidak — §8A r1 BELUM |
| 8 | Homepage | Header (§8A r2, BELUM) | Header tetap di atas saat scroll (tampilan sticky) | Header dibangun menempel di atas | Tidak — §8A r2 BELUM |
| 9 | Homepage | Hover "Download" (§8A r3, BELUM) | Tampak bergaris bawah di screenshot, tanpa gerak | Garis bawah saat hover, tanpa gerak | Tidak — §8A r3 BELUM |
| 10 | Homepage | Hover "Features" | Tidak ada dropdown atau perubahan yang terlihat di screenshot | Tanpa perubahan saat hover | Tidak |
| 11 | Pricing (eksternal) | "Plans and Pricing" | Domain Threadline Collective.com/en/Threadline Collective/pricing/business; tiga kartu plan dengan harga USD$32.00 / USD$23.50 / USD$18.00 (coret USD$21.00) + strip "Threadline Collective Notebooks…" | TIDAK dibangun (domain eksternal); didokumentasikan di §12 spec | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Halaman kedua "Plans and Pricing" adalah domain EKSTERNAL (Threadline Collective.com) — bukan halaman threadlinecollective.example — jadi TIDAK dibangun sebagai view; isinya hanya didokumentasikan di §12 spec (termasuk harga USD$32.00 / USD$23.50 / USD$18.00, coret USD$21.00).
- Chat widget "Ask Threadline Collective" di kanan bawah halaman pricing — TIDAK dibangun, §12 saja.
- "One Threadline Collective for every part of your day" terpotong di tepi bawah pada screenshot pertama — teks dibangun lengkap di build (penanda terpotong tidak dipakai di build), JANGAN dilengkapi dengan teks lain.
- Hero "Sign into Threadline Collective" adalah prompt sign-in, BUKAN login wall — homepage dibangun apa adanya; tombol "Sign in" tidak berfungsi di build (tidak diklik di observasi).
- Tidak ada stand-in animasi di build ini (semua baris §8A BELUM).
- Tidak ada cookie banner, pop-up, atau chat widget yang terlihat di homepage situs ini.
