# Laporan Beda — Bridgeport Pay

- **URL:** https://bridgeportpay.example (redirect ke https://bridgeportpay.example)
- **JENIS SITUS:** Hotel desain / resort investasi (company profile + blog, bahasa Ukraina)
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-18-cssda + replika-sondaven-com-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## Tabel perbedaan

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Preloader | Kedua load dimulai layar kosong abu-abu gelap / preloader, lalu "Bridgeport Pay" emas pixel besar + domba pixel-art | Preloader abu-abu gelap dengan "Bridgeport Pay" emas + emoji domba sebagai placeholder, menghilang setelah 1,4 detik | Domba pixel-art asli tidak disalin mentah | Low |
| 2 | Homepage | Hero | Foto/render lebar hotel saat sunset di pegunungan (langit oranye-pink hangat, siluet gunung gelap, hotel menyala); badge + headline serif kapital besar; "Bridgeport Pay" pixel raksasa elemen dominan | Blok hero berwarna dengan badge, kata "Bridgeport Pay" monospace emas, dan headline | Foto asli tidak bisa disalin mentah; font pixel asli diganti monospace generik | Medium |
| 3 | Homepage | Intro | 5 baris teks Ukraina + tombol "ДІЗНАТИСЯ БІЛЬШЕ" | 5 baris disalin persis | Tidak ada | — |
| 4 | Homepage | Statistik | "8-10%", "25%", "30%", "2029" | Angka disalin; catatan kontradiksi 25% vs 30% ditampilkan | Tidak ada — kontradiksi dicatat kedua sisi | — |
| 5 | Homepage | ЧОМУ Bridgeport Pay | 4 item + teks lengkap | 4 item + teks disalin | Tidak ada | — |
| 6 | Homepage | АПАРТАМЕНТИ | Angka "304", "37-106 М²", "2", "5", "6", "1 КВ 2029" + tombol | Angka + tombol disalin | Tidak ada | — |
| 7 | Homepage | ЛОКАЦІЯ | Teks + waktu jalan 6 / 5 / 7 / 15 menit | Teks + waktu jalan disalin | Tidak ada | — |
| 8 | Homepage | ІНФРАСТРУКТУРА | 10 item | 10 item disalin | Tidak ada | — |
| 9 | Homepage | Kutipan | Kutipan FORBES UKRAINE | Kutipan disalin | Tidak ada | — |
| 10 | Homepage | ПЕРЕВАГИ | 3 item + 3 teks (dicantumkan berurutan di laporan) | 3 item + teks dipasangkan mengikuti urutan laporan | Pasangan item-teks mengikuti urutan laporan; laporan tidak memetakan eksplisit | Low |
| 11 | Homepage | ПАРТНЕРИ | 6 nama/logo (BLAGO, AEROTOUR, "ARCHIK", "LOTTA", "KARPAT", "SANDERS") | 6 nama sebagai teks | Logo asli tidak disalin mentah | Low |
| 12 | Homepage | ІСТОРІЇ | 3 artikel + "ЧИТАТИ ДАЛІ" + "ДИВИТИСЯ ВСІ" | 3 kartu; artikel pertama membuka view artikel; dua lainnya tidak melakukan apa-apa | Artikel ke-2 dan ke-3 tidak dibuka saat observasi | — |
| 13 | Homepage | Form | Form "ЗАЛИШИТИ ЗАЯВКУ" (ІМ'Я, ТЕЛЕФОН, E-MAIL) + "ПОЛІТИКА КОНФІДЕНЦІЙНОСТІ" | Form tampil; submit tidak mengirim apa-apa | Tidak ada — form tidak diisi saat observasi | — |
| 14 | Homepage | Footer | Alamat, 3 departemen penjualan, telepon "+380 63 510 1101" (dua kali), email tersamarkan "[EMAIL PROTECTED]", "© 2026 Bridgeport Pay. ВСІ ПРАВА ЗАХИЩЕНІ" | Semua disalin; email ditulis "[EMAIL PROTECTED]" + catatan tidak terbaca | Tidak ada — alamat email jangan dikarang | — |
| 15 | Artikel blog | Isi | Headline serif hitam raksasa + sub-headline + 4 seksi lengkap (termasuk "…" di tengah paragraf) + jarak jalan + akhir artikel + "НАСТУПНА СТАТТЯ" | Semua teks disalin; jarak jalan di akhir ditulis memakai string verbatim homepage + catatan | Tidak ada | — |
| 16 | Artikel blog | Load | Klik kartu blog pertama mengubah URL tapi halaman awalnya masih menampilkan konten homepage dengan screenshot kosong tan solid — artikel tampil sesaat kemudian | View artikel langsung tampil saat diklik | Tidak ada — jeda load adalah kondisi, bukan desain | Low |
| 17 | Semua halaman | Animasi | Gambar hero perlahan terungkap/membesar saat scroll; "Bridgeport Pay" pixel raksasa scroll-driven | Seksi memakai reveal fade/scale saat masuk viewport | Durasi di build adalah placeholder (tidak tercatat) | Low |
| 18 | Semua halaman | Warna & font | Latar tan/beige hangat, teks hitam, display pixel emas, serif hitam besar, label pixel kecil | Nama warna CSS deskriptif + keluarga generik (serif/sans-serif/monospace) | Tidak ada — hex dan nama font tidak dipublikasikan | — |

## Batasan yang jujur

- Foto hero (hotel sunset pegunungan) dan domba pixel-art diganti blok placeholder / emoji — aset berhak cipta tidak disalin mentah; replika ini untuk belajar.
- Font pixel asli diganti monospace generik — bentuk pixel persis tidak direplikasi.
- Email footer tersamarkan "[EMAIL PROTECTED]" — alamatnya tidak terbaca; build tidak mengarangnya.
- Headline hero terpecah di ekstraksi oleh font pixel — build memakai teks headline seperti diekstrak.
- Menu "МЕНЮ", toggle bahasa "EN", tombol "ДІЗНАТИСЯ БІЛЬШЕ" / "ОБРАТИ АПАРТАМЕНТ", form "ЗАЛИШИТИ ЗАЯВКУ", artikel blog ke-2 dan ke-3: BELUM TERAMATI (tidak diklik/dibuka) — build tidak menebaknya.
- Kontradiksi potensi kapitalisasi (homepage 25% vs artikel sampai 30%) dicatat kedua sisi, tidak diselesaikan.
- Durasi/easing semua animasi: tidak tercatat; durasi di build adalah placeholder.
- Perilaku mobile / tablet: not verified.
