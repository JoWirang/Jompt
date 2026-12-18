# Laporan Beda — Northstack 46 (gabungan No. 862)

Perbandingan antara situs asli (laporan inspeksi batch 133) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Countdown | "59d 05h 32' 44"" berdetak tiap detik (44″ → 27″ → 09″, menit 32 → 31) menuju pembukaan 27.01.2027 | Dibangun sebagai countdown JS asli ke 27.01.2027, tick 1 detik | Tidak — §8A r1 Terverifikasi, fill 1 detik per tick |
| 2 | Homepage | Panel kanan | Awalnya abu pucat dengan teks sangat pudar, lalu oranye-merah dengan teks cokelat-merah gelap; pemicu perubahan tak terpisah (scroll/hover/waktu) | STAND-IN: dibangun dalam state oranye-merah (teks "FOCUS : SPAIN" terbaca); state awal abu pucat tidak dibangun | Tidak — §8A r2 BELUM, stand-in dinyatakan §11 (nilai: state oranye-merah) |
| 3 | Homepage | Hover "Subscribe", "Info", "Email" | Tanpa perubahan terlihat (2× hover) | Tanpa efek hover | Tidak — §8A r3 BELUM |
| 4 | Homepage | Blank saat reload | Layar putih kosong sesaat dengan strip hitam kiri, lalu konten muncul | TIDAK dibangun (loader) | Tidak — §8A r4 BELUM |
| 5 | Homepage | Panel kiri | Hitam, teks putih: logo "U10'A", dua paragraf pengantar, countdown, "Email", "Subscribe", "Instagram" | Dibangun apa adanya | Tidak |
| 6 | Homepage | Waktu event | "15:30 — 19:45h" | Dibangun apa adanya sebagai "15:30 — 19:45h" | Tidak — §11 kontradiksi (lihat No. 7) |
| 7 | /events/videoclip-espanol | Waktu event | "Time: 15:45–19:45", "Doors open: 15:30" — BERBEDA dengan homepage | Dibangun apa adanya sebagai "15:45–19:45" + "Doors open: 15:30" | Tidak — §11: kedua versi dicatat, tidak diselaraskan |
| 8 | /events/videoclip-espanol | Form | Label saja: "Nombre completo", "Ej: Juan Pérez", "Correo electrónico", "Ej: hello@northstack46.example", "Apúntame también a la newsletter", "Lista cerrada" | Dibangun sebagai view kedua dengan label saja, "Lista cerrada", TIDAK diisi | Tidak |
| 9 | /events/videoclip-espanol | Foto Centre Pompidou Málaga | Foto kubus kaca warna-warni | Dibangun sebagai placeholder berlabel [GAMBAR] | Tidak — foto asli tidak tersedia |
| 10 | /events/videoclip-espanol | Artikel + sutradara | Teks artikel Spanyol + "NYSU", "Jesús Hernández, conocido como NYSU (Málaga, 1982) es un director" (terpotong di bawah), "2009", "Guadalupe Plata", "Pollo podrío", "Link" | Dibangun apa adanya, termasuk bagian yang terpotong | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Panel kanan (§8A baris 2, BELUM): pemicu perubahan state tak terpisah — STAND-IN state oranye-merah (teks "FOCUS : SPAIN" terbaca). Nilai stand-in dinyatakan di §11 spec + prompt + laporan-beda ini. §8A baris 2 tetap "tidak tercatat". Nilai terminal transisi panel 0,6 detik hanya di section INSPEKSI TERMINAL pada prompt.
- Blank reload (§8A baris 4, BELUM): loader — TIDAK dibangun (preseden loader); tidak ada durasi loader terukur di terminal.
- Foto Centre Pompidou Málaga (§9): foto asli tidak tersedia — dibangun sebagai placeholder berlabel [GAMBAR].
- Kontradiksi waktu (§11): homepage "15:30 — 19:45h" vs halaman event "15:45–19:45, Doors open: 15:30" — DUA-DUANYA ditampilkan apa adanya, tidak diselaraskan.
- Hover link (§8A baris 3, BELUM): tanpa perubahan terlihat — build tanpa efek hover. Nilai terminal opacity 0,2 detik (delay 0,2 detik) hanya di section INSPEKSI TERMINAL pada prompt.
- Logo H1 berupa logo SVG — dibangun sebagai teks "U10'A".
- Tidak ada form yang diisi; tidak ada sign-in yang dicoba.
