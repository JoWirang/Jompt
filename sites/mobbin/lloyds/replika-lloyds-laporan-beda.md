# Laporan Beda — OrbitQuest Nine (iOS Account Summary)

- **URL Mobbin:** https://orbitquestnine.example
- **JENIS:** Layar aplikasi iOS — account summary (satu layar, tinggi)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-10-mobbin (laporan-inspeksi-batch-10.md)

| No. | Halaman | Section | Asli | Replika | Perbaikan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Layar aplikasi | Nama pengguna & nama akun & detail kecil | Diblur di screenshot sumber, tidak terbaca | Blok placeholder abu-abu bertanda "[nama — blur, tidak terbaca]" / "[nama akun — blur, tidak terbaca]" / "[detail — blur, tidak terbaca]" | Tidak bisa diperbaiki dari capture ini | Low |
| 2 | Layar aplikasi | Chip keempat | Terpotong di tepi kanan frame, hanya terbaca "Bor" | Chip "Bor" diperpanjang melewati tepi kanan frame sehingga terpotong oleh frame, seperti di capture | Observasi ulang bila chip penuh terlihat | Low |
| 3 | Layar aplikasi | "Your bespoke benefits, like free" | Terpotong di bawah area ponsel / di atas tab bar | Baris ditampilkan dengan tinggi terpotong sehingga tampak terpotong seperti di capture, tanpa kelanjutan karangan | Observasi ulang bila kalimat penuh terlihat | Low |
| 4 | Layar aplikasi | Ukuran frame & elemen | Tidak diukur di laporan | Frame memakai ukuran perkiraan (lebar 390, rasio 390/1010 karena layar tinggi, sudut membulat) | Ukur dari capture | Low |
| 5 | Layar aplikasi | Durasi transisi | Tidak tercatat | Build memakai nilai placeholder | Verifikasi durasi saat observasi lanjutan | Low |
| 6 | Layar aplikasi | Ikon-ikon & logo | Ikon surat, bantuan, profil, dan logo kuda (gambar) | Glyph teks placeholder berwarna deskriptif (✉, ?, ☺, ♞) | Ganti dengan gambar asli bila tersedia | Low |
| 7 | Layar aplikasi | Layar detail akun / setelah chip diketuk | Tidak dibuka | Tidak dibangun — isinya belum teramati | Observasi layar setelahnya lalu bangun | Medium |

## Yang sudah sama

- Status bar "9:41" dengan ikon sinyal, Wi-Fi, dan baterai.
- Bar atas: ikon surat dengan badge merah kecil "55", sapaan bold "Good afternoon", ikon tanda tanya dalam lingkaran, ikon orang / profil.
- Filter chips "Summary" (hitam terisi, teks putih) / "Everyday" / "Save & Invest" / "Bor…" (chip keempat terpotong).
- Kartu akun pertama dengan saldo besar bold rata kanan "£16,356.79".
- "Credit Card" — "£3.17".
- "Your investment options" dengan panah kanan.
- Dua baris "Club OrbitQuest Nine Advantage Saver" — "£0.00" dan "£46.51".
- Kartu asuransi: "We've got you covered", "Come to us direct for your car, home and life insurance.", "Find out more" dengan ikon panah kanan.
- Heading "Your spaces".
- Kartu "Your spaces": logo kuda lingkaran hijau gelap di kiri, "OrbitQuest Nine Bank 360", chevron kanan.
- Tab bar bawah putih "Home" / "Apply" / "Payments" / "Search" / "Cards" ("Home" tampak terpilih / gelap).
- Home indicator bar gelap pendek di paling bawah tengah.
- Latar abu-abu-hijau sangat pucat dengan kartu-kartu putih sudut membulat.
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja tidak direplika.

## Yang BELUM TERAMATI

- Semua animasi (§8A: 0 terverifikasi, 5 belum teramati) — umpan balik ketuk filter chip, kartu akun / "Your investment options", "Find out more", kartu "OrbitQuest Nine Bank 360", dan item tab bar bawah; semua durasi "tidak tercatat".
- Nama pengguna setelah "Good afternoon" (blur).
- Nama akun pertama (blur).
- Detail kecil di bawah "Credit Card" dan di bawah tiap "Club OrbitQuest Nine Advantage Saver" (blur).
- Kata lengkap chip keempat ("Bor…") — terpotong.
- Kelanjutan kalimat "Your bespoke benefits, like free" — terpotong.
- Tujuan chip, kartu akun, "Find out more", dan kartu "OrbitQuest Nine Bank 360".
- Ukuran persis frame ponsel dan tiap elemen.
