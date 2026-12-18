# Laporan Beda — KinetixOps 94 (gabungan No. 431)

Perbandingan antara situs asli (laporan inspeksi batch 47 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Pill putih melayang, logo "KinetixOps 94" (dua baris, huruf kecil, tebal), "Vision", "Expertise ⌄", "Team", "Portfolio", "Investor ⌄", "News", "EN ⌄", "LP", "KinetixOps 94" | Sama, verbatim; pill fixed di atas | Tidak |
| 2 | Homepage | Hero | "Backing the entrepreneurs building tomorrow's technology leaders" — sangat besar, tebal, hitam, rata kiri, tiga baris, latar krem/beige pucat | Sama, verbatim | Tidak |
| 3 | Homepage | Carousel awal | Kartu Pulse Health, Lumière, The Orbital Freight Company, Dataforge [terpotong] "Dataforge Inves… $350M in Singa… AI Adoption Acc…" | Sama, verbatim; kartu keempat menampilkan teks terpotong apa adanya | Tidak |
| 4 | Homepage | Carousel setelah Next | Dataforge "Dataforge invests $250M in Singapore to accelerate AI Adoption Acc…", Sirocco AI, Maritel | Sama, verbatim; tombol Previous/Next berfungsi, menggeser set kartu | Tidak |
| 5 | Homepage | Intro | "AI KinetixOps 94 turning problems into global opportunities"; "Early-stage investors", "Growth stage", "Value creation" | Sama, verbatim | Tidak |
| 6 | Homepage | Grid founder | 16 nama + peran verbatim (Marc Delorme s.d. Guillaume); nama depan saja untuk Rémi/Aurélien/Lucas/dll; satu baris atas [terpotong] | Sama, 16 entri verbatim; foto berupa blok placeholder netral berlabel; baris [terpotong] tidak dibangun (nama tidak lengkap) | Tidak — jangan dilengkapi |
| 7 | Homepage | Differentiation | "Our differentiation": "01 Deep operational expertise", "02 Strategic network", "03 Long-term partnerships" (body kecil tidak terbaca) | Sama, hanya nomor + judul; body tidak dikarang | Tidak |
| 8 | Homepage | Transatlantic | "A transatlantic investment platform"; "with teams in Paris and San Francisco, investing across Europe and North America."; strip logo umo s.d. Applied Machine Insight | Sama, verbatim | Tidak |
| 9 | Homepage | CTA | "Partnering alongside KinetixOps 94 to create global businesses from day one."; "Submit Deck", "Learn more about us" (latar teal gelap) | Sama, verbatim | Tidak |
| 10 | Homepage | Footer | Logo besar "KinetixOps 94"; "KinetixOps 94 Capital Partners is a portfolio management company approved by the FMA under the number GP-20990021."; "Paris - San Francisco"; "Certified B"; 16 tautan footer | Sama, verbatim | Tidak |
| 11 | Homepage | Carousel slide | Klik Next: kartu geser kiri, kartu baru masuk kanan; durasi tidak tercatat | Dua set kartu dengan tombol Previous/Next; pergeseran transform sebagai stand-in fungsional, durasi tidak tercatat | Tidak — lihat "Yang tidak bisa direplika" |
| 12 | Homepage | Scroll reveal | Bagian di bawah hero muncul saat masuk viewport; durasi tidak terukur | Tidak dibangun sebagai animasi (BELUM) | Tidak |
| 13 | Homepage | Fixed nav | Pill putih tetap di atas saat scroll (posisi fixed, bukan animasi) | Pill fixed di atas (CSS position fixed) | Tidak |
| 14 | Homepage | Loader | Tidak ada spinner/loader bergerak yang terlihat | Tidak ada loader di build | Tidak |
| 15 | Homepage | Cookie banner | Bar putih: "By continuing to browse, you accept the use of cookies to improve the performance and functionality of this site."; "See options", "Accept" | TIDAK dibangun (hanya §12) | Tidak |
| 16 | Vision | Halaman kedua | "Today's entrepreneurs shape tomorrow's society." + 3 paragraf body + heading/tab/tautan perspektif | Tidak dibangun (hanya §6/§10 spesifikasi); build hanya homepage | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Durasi slide carousel klik Next tidak tercatat di observasi maupun di CSS (kecepatan slide diatur di JS carousel, bukan CSS). Build memakai pergeseran transform dengan transisi sebagai stand-in fungsional; §8A #1 tetap "tidak tercatat".
- Foto kartu portofolio dan foto grid founder asli tidak bisa dipakai di file mandiri — build memakai blok placeholder netral berlabel "[GAMBAR]".
- Kontradiksi kartu Dataforge dicatat dua arah, tidak direkonsiliasi: tampilan awal "[terpotong] $350M in Singa…" vs setelah Next "$250M in Singapore". Kedua versi dibangun apa adanya di set carousel masing-masing.
- Baris grid founder yang [terpotong] ("[terpotong] Partner") tidak dibangun — namanya tidak lengkap, jangan dilengkapi.
- Teks body kecil di bawah "01/02/03 Our differentiation" tidak terbaca di screenshot — tidak dikarang, hanya §12.
- Kata "Atlantic" [terpotong] di bagian transatlantic hanya dicatat di §12, tidak dibangun sebagai elemen terpisah.
- Halaman Vision (§6) tidak dibangun — build hanya homepage; teksnya ada di spesifikasi.
- Banner cookie TIDAK direplika di build — teksnya hanya §12.
- Copy Inggris dipakai dari laporan browser; homepage curl (tanpa /en) mengembalikan versi Prancis — dicatat apa adanya di §12 dan di section INSPEKSI TERMINAL pada prompt final, tidak direkonsiliasi.
