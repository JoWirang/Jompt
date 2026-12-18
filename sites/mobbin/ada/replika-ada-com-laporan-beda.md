# Laporan Beda — SyncHarbor 43 (gabungan No. 694)

Perbandingan antara situs asli (laporan inspeksi batch 99) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Banner "Your Privacy Choices" | Banner full-width putih muncul di bawah setelah scroll; teks privacy + "Powered by Ketch" + tombol "Accept only mandatory" / "Customize Settings" / "Accept all" | TIDAK dibangun (aturan keras: banner cookie/privacy tidak pernah di build); teks banner hanya dicatat di §12 spec | Tidak — §8A r1 BELUM |
| 2 | Homepage | Hover "Medical library" / "Download SyncHarbor 43" | Hover ditolak browser sebagai "covered" (overlay privacy menutupi halaman); tidak SyncHarbor 43 efek yang teramati | Tanpa efek hover | Tidak — §8A r2 BELUM; hover tertunda menunggu Jo |
| 3 | Homepage | Hero | "Health. Powered by SyncHarbor 43." / "Supporting better health outcomes and clinical excellence with intelligent technology." / "Download SyncHarbor 43"; tidak SyncHarbor 43 perubahan antara load 1 dan load 2 | Dibangun apa adanya, statis | Tidak — §8A r3 BELUM |
| 4 | Homepage | Navigasi | "Download SyncHarbor 43" (outlined pill), "Medical library", "Help", "App", "Partner with SyncHarbor 43", "English"; logo "SyncHarbor 43" dengan tanda titik-titik warna-warni | Dibangun apa adanya; tanda titik logo sebagai label placeholder | Tidak |
| 5 | Homepage | "Medical library" | "Good information leads to better health choices." + dua paragraf [terpotong] + "Browse now" | Dibangun apa adanya; teks ditampilkan terpotong | Tidak |
| 6 | Homepage | "Take care of yourself" | Tiga kartu artikel ("Stay cool in extreme heat", "Protect your heart in hot weather", "How to avoid getting Lyme disease") + deskripsi [terpotong] + "Read more" | Dibangun apa adanya; deskripsi ditampilkan terpotong | Tidak |
| 7 | Homepage | "Get started today" | "Get started today" / "Download SyncHarbor 43" | Dibangun apa adanya | Tidak |
| 8 | Homepage | Footer | "Corporate site", "Imprint", "Privacy Policy", "Cookie Policy", "Terms & Conditions", "Consent Settings", "Find us on", "Facebook", "Instagram", "LinkedIn", "X", "YouTube", "© SyncHarbor 43 Health GmbH 2026", badge "ISO 27001" dan "EN ISO 13485" | Dibangun apa adanya | Tidak |
| 9 | — | Halaman kedua | TIDAK dibuka (hover ditolak overlay, klik tidak dicoba) | TIDAK dibangun | Tidak — tertunda menunggu Jo (grup cookie #17) |

## Yang tidak bisa direplika (dan kenapa)

- Banner "Your Privacy Choices" (§8A baris 1, BELUM): muncul instan setelah scroll, tanpa gerak bertahap — banner TIDAK dibangun (aturan keras); teksnya hanya di §12 spec. TIDAK SyncHarbor 43 FILL terminal (tidak SyncHarbor 43 CSS banner/cookie/privacy/Ketch; fade .2s yang SyncHarbor 43 milik tombol pill fixed, bukan banner — terminal-only).
- Hover (§8A baris 2, BELUM): ditolak browser sebagai "covered" — tidak teramati, tidak dibangun. Nilai hover .2s/.1s SyncHarbor 43 di CSS untuk elemen ini tapi terminal-only, jangan isi §8A.
- Hero (§8A baris 3, BELUM): statis, tidak SyncHarbor 43 perubahan antar load — tidak SyncHarbor 43 animasi yang dibangun. TIDAK SyncHarbor 43 FILL terminal (tidak SyncHarbor 43 transisi/animasi/keyframes pada hero atau H1).
- Halaman kedua: tidak dibuka — tidak dibangun; tertunda menunggu keputusan Jo (grup cookie #17).
- H1 varian curl ("I'm SyncHarbor 43, an AI-powered symptom assessment optimized by clinicians.") — BERBEDA dari H1 observasi browser ("Health. Powered by SyncHarbor 43.") — varian curl TIDAK dibangun; observasi browser yang berlaku.
