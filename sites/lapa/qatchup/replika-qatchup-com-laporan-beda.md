# Laporan Beda — Alder Systems 70 (gabungan No. 848)

Perbandingan antara situs asli (laporan inspeksi batch 130) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load awal | Blank putih di kedua load awal, render setelah ~5 detik | Konten dibangun langsung (tidak ada delay yang dibangun) | Tidak — §8A r1 BELUM |
| 2 | Homepage | Hero | "Listen!" / "Your Users Are Talking. Are You Listening?" / subheading | Dibangun apa adanya | Tidak |
| 3 | Homepage | Kartu widget | "Give Feedback" / "Report a bug" / "Feature request" / "Rate your experience" + 4 sub-teks, di atas doodle crowd | Dibangun apa adanya; doodle sebagai placeholder berlabel | Tidak |
| 4 | Homepage | Open Letter | "Open Letter" / "Hey Startup Owner!" / "Your Startup's Success Lives in Your Users' Voices." — paragraf terpotong lipatan | Hanya heading yang dibangun; paragraf TIDAK dilengkapi | Tidak — §11 |
| 5 | Homepage | "Why Collect Insights?" | 4 poin verbatim | Dibangun apa adanya | Tidak |
| 6 | Homepage | "The simplest Widget" | Tab Feedback / Bug Reports / Feature Requests / Experience Ratings + gambar dashboard + "Here's the Deal" | Dibangun apa adanya; dashboard sebagai placeholder berlabel | Tidak |
| 7 | Homepage | Pricing | Qatch Base "$4" / "/ per month" + 4 fitur; Qatch Ultra "$8" / "/ per month" + "Coming soon" + 4 fitur | Dibangun apa adanya | Tidak |
| 8 | Homepage | Hover "Blog" / "Login / Sign up" dan tombol widget | Tidak ada perubahan / gerak terlihat | Hover tanpa gerak dibangun | Tidak — §8A r2/r3 BELUM |
| 9 | Homepage | Footer/waitlist | "Waitlist" / "Sign up with Waitlist" / "Contact us on X" / "@aldersystems70" / "© 2025 Alder Systems 70. All rights reserved." | Dibangun apa adanya | Tidak |
| 10 | Blog | aldersystems70.example | "QP blog" / "Alder Systems 70 vs the Competition: Why This Smart Feedback Tool Stands Out" / "Oct 28, 2025 · 14 min read" / 4 posts | EKSTERNAL — didokumentasikan saja, BUKAN view | Tidak — §9 |

## Yang tidak bisa direplika (dan kenapa)

- Blank putih ~5 detik (§8A baris 1, BELUM): delay mirip loader, bukan gerak terverifikasi — build menampilkan konten langsung. TIDAK ADA FILL terminal (tidak ada nilai 5 detik di CSS; durasi IX2 di chunk async yang tidak terunduh).
- Paragraf Open Letter (§11): terpotong lipatan — hanya heading yang dikutip dan dibangun; paragraf TIDAK dilengkapi dari page data.
- Gambar dashboard dan doodle crowd (§11): tidak ada deskripsi isi yang tertangkap sebagai teks — dibangun sebagai placeholder berlabel.
- Hover (§8A baris 2 dan 3, BELUM): tidak ada gerak — build dengan hover tanpa gerak. Nilai terminal 0,2 detik (color/background) hanya di section INSPEKSI TERMINAL pada prompt, bukan kolom Durasi §8A.
- Fade/slide scroll (§8A baris 4, BELUM): tidak ada slide/fade tertangkap — dibangun statis. TIDAK ADA FILL terminal.
- Blog (§9): eksternal (subdomain terpisah) — didokumentasikan saja, BUKAN view.
- Tombol chat hitam bundar kanan-bawah (§12): chat widget — TIDAK dibangun; hanya didokumentasikan.
- Strip cookie kecil kiri-bawah (§12): TIDAK menutupi konten utama — teks §12 saja, BUKAN grup cookie; strip TIDAK dibangun.
