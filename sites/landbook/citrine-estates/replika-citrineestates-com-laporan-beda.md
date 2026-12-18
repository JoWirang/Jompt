# Laporan Beda — Vespera 38 (gabungan No. 769)

Perbandingan antara situs asli (laporan inspeksi batch 114) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Logo splash saat load | Hanya logo emas "Vespera 38" di atas putih pada kedua load; homepage muncul setelah tunggu 30 detik | TIDAK dibangun — homepage langsung tampil | Tidak — §8A r1 BELUM; splash tidak dibangun |
| 2 | Homepage | Judul section saat scroll | Judul (mis. "Eco Smart Homes", "Get to know us") tertangkap mid-fade saat masuk view, huruf akhir samar | Judul dibangun apa adanya, tanpa animasi fade | Tidak — §8A r2 BELUM (hanya satu keadaan mid-fade teramati) |
| 3 | Homepage | Header + strip "ENQUIRE" | Header dan strip tetap di tempat saat scroll, tanpa gerak | Header sticky, strip "ENQUIRE" fixed di tepi kiri, tanpa gerak | Tidak — §8A r3 BELUM |
| 4 | Homepage | Hover "ENQUIRE" / logo | Tidak ada perubahan terlihat (2×) | Tanpa perubahan saat hover | Tidak — §8 BELUM |
| 5 | Homepage | Hero | Foto villa dan kolam renang full-screen + "AN EXCLUSIVE MEGA PROJECT" + "Invest in Luxury. Live in Nature." | Dibangun apa adanya; foto diganti label placeholder [GAMBAR — foto villa dan kolam renang] | Tidak |
| 6 | Homepage | Kategori properti | "VILLAS" / "RESIDENCES" / "APARTMENTS" / "APARTMENT BLOCKS" + deskripsi Tremithousa + "Invest in Opulence" / "VIEW VILLAS" + "Live in Serenity" / "VIEW RESIDENCES" + "Modern Living" / "VIEW APARTMENTS" + "EXPAND TEASER >" / "FULL VIDEO >" | Dibangun apa adanya | Tidak |
| 7 | Homepage | Eco Smart Homes | "Eco Smart Homes" + "The Vespera 38 project is committed to reducing environmental impact through a comprehensive approach to sustainability. Each residence is designed with high standards of energy efficiency[terpotong]" | Dibangun apa adanya; "energy efficiency[terpotong]" tidak dilengkapi (ditulis "energy efficiency") | Tidak |
| 8 | Homepage | City of Dreams | "City of Dreams" / "A City of Dreams" + teks panjang + "Where Luxury Meets Nature" + "READ MORE" / "EXPAND THE CITY OF DREAMS >" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Behind the Vision / berita / peluang | "Get to know us" / "Behind the Vision" / "EXPLORE MORE >" + "Company News & Blog" / "Latest News" / "VIEW ALL >" + "An opportunity to be part of something special" / "EXPLORE THE OPPORTUNITY >" | Dibangun apa adanya | Tidak |
| 10 | Homepage | Sales center + newsletter + footer | "Sales Center open daily" + "+357 25 558 100" + "Monday to Friday: 08:00 – 17:00" + "CONTACT OUR SALES CENTER >" / "REQUEST A CALLBACK >" + "SUBSCRIBE TO OUR NEWSLETTER" + "Name" / "Email" / "SUBSCRIBE" + "FIND US" / alamat Limassol / "CALL" / "CONNECT" / "©2026 Vespera 38 |" / "Privacy Policy" / "Terms of Use" / "Web Design & Marketing by Web Theoria™" | Dibangun apa adanya; kolom newsletter statis (tidak mengirim) | Tidak |
| 11 | /properties-limassol/#villas | Halaman kedua | "Villas" / "4 Bedroom Villa" / "ENQUIRE"; pertama muncul sebagai halaman krem pucat kosong, lalu setelah tunggu 10 detik menampilkan foto besar kolam dan villa | Dibangun sebagai view kedua di file yang sama (klik "VIEW VILLAS"); foto langsung tampil sebagai placeholder | Tidak |
| 12 | Homepage | Strip cookie tengah bawah | Strip kecil "WE ARE USING COOKIES TO GIVE YOU THE BEST EXPERIENCE. YOU CAN FIND OUT MORE ABOUT WHICH COOKIES WE ARE USING OR SWITCH THEM OFF IN SETTINGS." + "CLOSE"; tidak menutupi konten utama | TIDAK dibangun — teksnya hanya di §12 | Tidak — banner cookie tidak pernah dibangun |

## Yang tidak bisa direplika (dan kenapa)

- Logo splash 30 detik (§8A baris 1, BELUM): splash TIDAK dibangun; homepage langsung tampil. Nilai terminal (loader JS 200 ms → 2500 ms) TIDAK SAMA dengan 30 detik teramati — tetap terminal-only, bukan fill.
- Heading mid-fade (§8A baris 2, BELUM): hanya satu keadaan mid-fade teramati — tidak dibangun sebagai animasi. Nilai terminal (`.highlight` opacity .8s + translateY 50px; fade-in 1s; stagger +0.05s/huruf) tetap terminal-only.
- Header + strip ENQUIRE (§8A baris 3, BELUM): tetap di tempat tanpa gerak — dibangun sticky/fixed statis. Nilai terminal (pin + class `sticky` ScrollMagic; `.enquery-form-area` all .5s ease-in-out) tetap terminal-only.
- Hover "ENQUIRE" dan logo (§8): tidak ada perubahan terlihat — dibangun tanpa perubahan hover.
- Strip cookie (§12): tidak dibangun, sesuai aturan — teksnya hanya dicatat di spesifikasi §12.
- Teks [terpotong] ("Each residence is designed with high standards of energy efficiency[terpotong]") — tidak dilengkapi di build maupun di dokumen.
