# Laporan Beda — Alba Botanicals Press (gabungan No. 770)

Perbandingan antara situs asli (laporan inspeksi batch 114) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Gambar produk saat load | Gambar kosong pada load pertama, lalu termuat setelah reload; tidak ada animasi loading tertangkap | Gambar diganti label placeholder [GAMBAR — ...], tanpa animasi loading | Tidak — §8A r1 BELUM; tidak ada kode loader di JS |
| 2 | Homepage | Hover "Free Email" | Tidak ada perubahan terlihat (2×) | Tanpa perubahan saat hover | Tidak — §8A r2 BELUM (kontradiksi §11: nilai hover 0.2s ada di CSS, tapi observasi tidak melihat perubahan) |
| 3 | Homepage | Hover kartu "Clover" | Tidak ada perubahan terlihat (2×) | Tanpa perubahan saat hover | Tidak — §8A r3 BELUM (kontradiksi §11: nilai hover 0.2s + opacity 0.95 ada di CSS, tapi observasi tidak melihat perubahan) |
| 4 | Homepage | Hero | "Alba Botanicals Press design your email quickly & easily." di atas latar hitam | Dibangun apa adanya | Tidak |
| 5 | Homepage | Kartu produk | "Clover - Business" + "Promote your brand with beautifully designed email template." + "Premium" / "Business" / "Email" — "Feshto - eCommerce" + "Feshto fashion email bundle is the all-in-one solution for ecommerce." + "Fashion" / "100+ Emails" — "Corona - Medical" + "Free emails to send to your near and dear ones on how to stay safe and healthy." + "Free" / "Medical" / "12+ Email" — "Gency - Agency" + "An amazing collection of email templates lets you present your business in the best light with no effo[terpotong]" | Dibangun apa adanya; gambar diganti label placeholder; teks Gency tidak dilengkapi ("with no effo" — tanpa [terpotong]) | Tidak |
| 6 | Homepage | Subscribe | "Get your Free, Email Template!" + "Enter Your Email" + "Subscribe" + "No spam, notifications only about new products, updates and freebies. You can always unsubscribe." | Dibangun apa adanya; kolom email + tombol statis (tidak mengirim) | Tidak |
| 7 | Homepage | Footer | "© Alba Botanicals Press 2020" + "Powerd by Liramail" (typo asli) | Dibangun apa adanya, typo "Powerd" dipertahankan verbatim | Tidak |
| 8 | — | Halaman kedua | Tidak ada: "Support" hanya ke # (homepage sama); kartu "Clover" membuka tab EKSTERNAL editor Liramail, bukan halaman Alba Botanicals Press | TIDAK ada view kedua — build satu view saja | Tidak — §9/§11 |
| 9 | Homepage | Cookie / pop-up / chat | Tidak ada yang terlihat | Tidak ada yang dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Gambar produk loading (§8A baris 1, BELUM): tidak ada animasi loading yang tertangkap — gambar dibangun sebagai placeholder, tanpa animasi. Tidak ada kode loader gambar di JS maupun CSS → tidak ada nilai terukur.
- Hover "Free Email" dan kartu "Clover" (§8A baris 2–3, BELUM): tidak ada perubahan terlihat di observasi — dibangun tanpa perubahan hover, mengikuti observasi. KONTRADIKSI dicatat dua arah di §11: nilai hover 0.2s ADA di CSS (menu-link `#AAAAAA` → `#FFFFFF`; product img `opacity:0.95`; product h4 `#DDDDDD` → `#FFFFFF`), tapi observasi "tidak ada perubahan terlihat" — baris tetap BELUM, nilai tetap terminal-only.
- Halaman kedua (§9): tidak ada — "Support" hanya ke # dan "Clover" membuka tab eksternal editor Liramail. Build satu view saja; tab eksternal tidak direplika.
- Typo footer "Powerd by Liramail" dipertahankan verbatim di build.
- Teks [terpotong] ("An amazing collection of email templates lets you present your business in the best light with no effo[terpotong]") — tidak dilengkapi di build maupun di dokumen.
