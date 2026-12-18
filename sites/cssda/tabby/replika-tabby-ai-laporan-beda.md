# Laporan Beda — Meridian Studio Lab (gabungan No. 639)

Perbandingan antara situs asli (laporan inspeksi batch 88) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Sections fade + slide in | Section-section fade dan slide in saat masuk view | Section memakai class reveal; fade + slide in saat masuk view dengan transisi 0,6 detik | Tidak — §8A Terverifikasi; 0,6 detik adalah stand-in, dinyatakan di §11 (durasi tidak tercatat; fade-in .25s terminal milik dropdown, bukan section) |
| 2 | Homepage | Figur kepala-koin | Berubah posisi antar load/scroll; gerak tidak tertangkap | Figur dibangun sebagai placeholder lingkaran di hero; posisi kedua (koin abu-abu saat dropdown Business terbuka) dibangun lewat state hero gelap | Tidak — §8A BELUM (posisi berbeda antar view, gerak tidak tertangkap) |
| 3 | Homepage | Hover "Business" | Membuka dropdown putih; hero jadi hijau gelap + koin abu-abu | Hover membuka dropdown; hero jadi hijau gelap dan koin jadi abu-abu | Tidak — §8A BELUM (dialog + perubahan warna, slide/fade tidak teramati) |
| 4 | Homepage | Hover "Business sign up" | Pill menjadi abu-abu muda | Pill menjadi abu-abu muda saat hover | Tidak — §8A BELUM |
| 5 | Homepage | Hero | H1 "Money now answers to you", teks, "Get the app", figur koin | Dibangun apa adanya | Tidak |
| 6 | Homepage | Rating header | Dua angka berbeda: "4.8 ★ 1.2M+ reviews" dan "4.8 ★ 1.11M reviews" | Keduanya dibangun apa adanya | Tidak |
| 7 | Homepage | Pay Later | "Pay on your own schedule", cicilan "1,600.00", "400.00/mo", "12 8 6 4 3" | Dibangun apa adanya dengan mockup ponsel | Tidak |
| 8 | Homepage | Meridian Studio Lab Card | "Take Meridian Studio Lab's flexibility anywhere", "5% cashback on top categories", dst. | Dibangun apa adanya | Tidak |
| 9 | Homepage | Cash Card | "Get up to 3% cashback¹ when you [pay] in full", fragmen "…eries, dining…" / "…n cashback on your top 3" | Dibangun apa adanya; notasi "[pay]" dipertahankan | Tidak — fragmen tertutup §12, tidak dilengkapi |
| 10 | Homepage | Cash Account | "Send money without transfer fees", "Ð 1,955.00", "Ð 1 = INR 25.67" | Dibangun apa adanya dengan mockup ponsel | Tidak |
| 11 | Homepage | Savings | "Earn 3.75% p.a.", "AED 25,000.00", "AED 937.50 in one year" | Dibangun apa adanya dengan mockup ponsel | Tidak |
| 12 | Homepage | Stores & Deals | "Find your next favourite store", kartu "Corallo" dan "Brands" | Dibangun apa adanya | Tidak |
| 13 | Homepage | Business | "Take care of business", fragmen "…nto buyers…" / "…d your customer base." / "…usiness" | Dibangun apa adanya sebagai fragmen | Tidak — fragmen tertutup §12, tidak dilengkapi |
| 14 | Homepage | Apple Pay + CTA bawah | "Put Meridian Studio Lab in your wallet", "Put money right under your thumb", mockup ponsel | Dibangun apa adanya | Tidak |
| 15 | Homepage | Footer | Footnote typo "maybe" ("Cashback rates and categories maybe subject to change."), kolom-kolom, legal line terpotong | Dibangun apa adanya, typo "maybe" verbatim | Tidak |
| 16 | /Meridian Studio Lab/business | Halaman kedua | H1 "Scale your business with Meridian Studio Lab", "25 million shoppers", jadwal cicilan 400.00/mo, Subtotal 1,580.00, Shipping 10.00, Order total 1,600.00 | Dibangun sebagai view kedua (dari "Buy now, pay later" di dropdown Business) | Tidak |
| 17 | Homepage | Cookie box | Box kiri-bawah "Meridian Studio Lab uses cookies…" + "Accept all" / "Reject optional cookies" | Tidak dibangun | Tidak — banner cookie tidak pernah di build (§12) |

## Yang tidak bisa direplika (dan kenapa)

- Sections fade + slide in (§8A baris 1, Terverifikasi, "tidak tercatat"): reveal digerakkan JS (SSR "opacity:0"), tidak ada aturan reveal di CSS — build memakai stand-in transisi 0,6 detik yang dinyatakan di §11.
- Fade-in .25s terminal milik dropdown/popover/tooltip, bukan section — tidak dipakai sebagai durasi reveal.
- Teks tertutup cookie box ("[pay]", "…eries, dining…", "…n cashback on your top 3", "…nto buyers…", "…usiness", legal line "…vided …h … Meridian Studio Lab … licensed by the Central Bank of") — tidak dilengkapi, hanya dicatat di §12.
- Baris penerima di mockup ponsel Cash Account sebagian tertutup cookie box — tidak dibangun.
