# Laporan Beda — Nolan Reyes Works (gabungan No. 1109)

Perbandingan antara situs asli (laporan inspeksi batch 182) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Reveal hero blur→tajam (§8A r1) | "Nolan Reyes Works" blur + tagline smudge blur + foto belum terlukis (i56) → teks tajam + foto sunset terlukis (i57), dalam satu load | Reveal blur→tajam dibangun dengan durasi 0,8 detik — STAND-IN + §11 | Tidak — §8A r1 Terverifikasi, durasi tetap "tidak tercatat"; 0,8 detik adalah stand-in yang dinyatakan di spec, prompt, dan laporan ini |
| 2 | Homepage | Layar hitam → hero terlukis (§8A r2) | Layar hitam (i41) → hero terlukis (i42) dalam load 2; loading gambar | Hero langsung tampil settle, tanpa layar hitam + §11 | Tidak — §8A r2 BELUM (loading) |
| 3 | Homepage | Teks di bawah lipatan blur→tajam (§8A r3) | Baris index 11–13 blur di tepi bawah, tagline footer blur; tajam saat masuk viewport | Teks index ditampilkan tajam sebagai state akhir, tanpa efek blur saat scroll + §11 | Tidak — §8A r3 BELUM (scroll-linked) |
| 4 | Homepage | Thumbnail hover baris index (§8A r4) | Thumbnail sunset kecil muncul di atas baris 01–05 saat hover baris 01; hilang saat pointer pergi | Thumbnail muncul saat hover sebagai instant swap, tanpa fade + §11 | Tidak — §8A r4 BELUM (instant swap) |
| 5 | Homepage | Hover "INFO" (§8A r5) | Tidak ada perubahan | "INFO" tanpa perubahan saat hover + §11 | Tidak — §8A r5 BELUM (no change) |
| 6 | Homepage | "INFO" sticky (§8A r6) | Menempel di kanan atas saat scroll | "INFO" sticky kanan atas + §11 | Tidak — §8A r6 BELUM (sticky) |
| 7 | Homepage | Area video di atas biografi (§8A r7) | Area hitam kosong; tanpa gerak, tanpa kontrol video di screenshot mana pun | Area hitam kosong berlabel sebagai area video, bukan video yang memutar + §11 | Tidak — §8A r7 BELUM (no change) |
| 8 | Homepage | Klik baris IMAGE INDEX | Tidak navigasi — halaman scroll kembali ke atas (i54) | Klik baris index scroll ke atas + §11 | Tidak — perilaku asli |
| 9 | Homepage | Klik "INFO" | Tidak membuka halaman baru — scroll ke seksi bio di URL yang sama (i55) | Klik "INFO" scroll ke seksi bio + §11 | Tidak — perilaku asli |
| 10 | Homepage | Tagline footer | Blur/tak terbaca — tidak dikutip | Footer hanya "Nolan Reyes Works" tebal, tanpa tagline + §11 | Tidak — teks tidak teramati |
| 11 | Homepage | Foto hero sunset | Foto sunset oranye-ungu terlukis | Placeholder foto sunset (gradien) berlabel, tanpa aset eksternal | Tidak — tanpa aset eksternal |
| 12 | Homepage | Cookie | Tidak ada cookie banner, strip, atau modal yang terlihat di screenshot mana pun | Tidak ada banner cookie yang dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Reveal hero blur→tajam (§8A r1, Terverifikasi): durasi aslinya "tidak tercatat" — terminal diblokir (HTTP 000), tidak ada nilai CSS terukur. Build memakai STAND-IN 0,8 detik yang dinyatakan di spec §11, prompt §11, dan laporan ini; §8A tetap "tidak tercatat".
- Layar hitam sebelum hero terlukis (§8A r2, BELUM): loading gambar — dibangun hero settle tanpa layar hitam + §11.
- Efek blur teks di bawah lipatan (§8A r3, BELUM): scroll-linked reveal — dibangun teks tajam sebagai state akhir + §11.
- Animasi muncul thumbnail hover (§8A r4, BELUM): tampil utuh tanpa frame gerak — dibangun thumbnail yang muncul saat hover sebagai instant swap + §11.
- "INFO" sticky (§8A r6, BELUM): elemen sticky tanpa gerak — dibangun sticky apa adanya + §11.
- Area video (§8A r7, BELUM): hitam kosong, tanpa gerak/kontrol — dibangun area hitam kosong berlabel, bukan video yang memutar + §11.
- Tagline footer: blur/tak terbaca — tidak dikutip dan tidak dibangun + §11.
- Tidak ada banner cookie di situs ini.
