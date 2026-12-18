# Laporan Beda — Solstice Works 27 (gabungan No. 645)

Perbandingan antara situs asli (laporan inspeksi batch 89) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Latar + logo | Satu halaman hitam; logo "Solstice Works 27" hijau terang dengan "By Northgate Bank" di bawahnya (logo kedua yang sama sebelum Legal) | Dibangun apa adanya; logo sebagai teks hijau terang | Tidak |
| 2 | Homepage | H1 | "Solstice Works 27 is closed." | Dibangun apa adanya | Tidak |
| 3 | Homepage | "How to contact Solstice Works 27" | "Our team is still here to help you. Below are some examples of how we can help, but if you need anything else, please email us at hello@solsticeworks27.example"; "Our opening hours are 09:00 – 17:00 UK time Monday to Friday excluding bank holidays. We may change our opening hours from time to time, so please check back here for updates." | Dibangun apa adanya; "hello@solsticeworks27.example" sebagai tautan mailto non-fungsional | Tidak |
| 4 | Homepage | "If you still have money in your closed account" | Judul + "To get your money back, please send an email to hello@solsticeworks27.example from the email address you had registered with Solstice Works 27, including:" + 4 bullet + "We will return your money in GBP." + "We will hold your money for six years after we close. If you do not contact us during that time to get your money back, we will keep it."; judul terpotong di tepi bawah screenshot | Dibangun apa adanya; judul ditampilkan terpotong (bagian bawah huruf terpotong) | Tidak |
| 5 | Homepage | "If you want to raise a dispute on a transaction made with your Solstice Works 27 card" | "You can raise a dispute about a transaction made with your Solstice Works 27 card within 120 calendar days of the transaction." | Dibangun apa adanya | Tidak |
| 6 | Homepage | "If you believe you're a victim of an APP scam." | "An APP scam is when a scammer tricks you into making a payment and either:" + 2 bullet + "Industry-wide rules apply to APP scams when the scammer has pretended to be someone else, or has tricked you about the reason for the payment." + "For more information on APP scams check out our Terms and Conditions or contact our team at hello@solsticeworks27.example." | Dibangun apa adanya; "Terms and Conditions" sebagai teks tautan tanpa navigasi; "hello@solsticeworks27.example" sebagai tautan mailto non-fungsional | Tidak |
| 7 | Homepage | "If you'd like to file a complaint" | Hanya judul tercatat, tidak ada teks isi | Judul saja | Tidak — teks isi tidak tercatat (§12) |
| 8 | Homepage | Legal | "Legal"; "Terms and conditions" / "Privacy notice" / "Cookie notice"; paragraf legal Ashfield Payments Ltd (FCA Firm Reference 900001); judul "Legal" terpotong di tepi bawah screenshot | Dibangun apa adanya; "Legal" ditampilkan terpotong; tautan legal sebagai teks tanpa navigasi | Tidak |
| 9 | Homepage | Hover "hello@solsticeworks27.example" | Tanpa perubahan terlihat | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 10 | Homepage | Hover "Terms and Conditions" | Tanpa perubahan terlihat | Tanpa perubahan saat hover | Tidak — §8A BELUM |
| 11 | Homepage | Scroll | Tidak ada efek; halaman statis, tanpa header tetap | Scroll normal, tanpa efek | Tidak — §8A BELUM |
| 12 | Homepage | Halaman kedua | Link "Terms and Conditions" diklik 1× — TIDAK navigasi (URL tetap https://solsticeworks27.example) | Tidak ada view kedua | Tidak — link tidak navigasi (§11) |
| 13 | Homepage | Cookie notice / navigasi / sign-in | TIDAK ada | Tidak dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Halaman kedua (§11): link "Terms and Conditions" diklik tapi tidak navigasi — tidak ada view kedua yang bisa dibangun.
- Hover email dan "Terms and Conditions" (§8A baris 1–2, BELUM, "tidak tercatat"): tanpa perubahan terlihat — build tanpa perubahan hover.
- Scroll (§8A baris 3, BELUM, "tidak tercatat"): tidak ada efek — build tanpa efek scroll.
- Heading "If you still have money in your closed account" dan "Legal" terpotong di tepi bawah screenshot — build menampilkan keduanya terpotong (bagian bawah huruf terpotong di tepi wadahnya), sesuai observasi.
- Teks isi section "If you'd like to file a complaint" tidak tercatat — tidak dibangun.
- Tautan email hello@solsticeworks27.example dibangun sebagai tautan mailto non-fungsional di build (§11) — klik tidak membuka apa pun.
- TIDAK ada fill §8A dari inspeksi terminal di batch ini — semua Durasi "tidak tercatat"; satu-satunya durasi di CSS berasal dari library Toastify/skeleton yang TIDAK dipakai halaman ini (0 pemakaian di HTML), jadi tetap terminal-only.
- Tidak ada cookie notice, menu navigasi, search, atau sign-in di situs ini — tidak ada yang dibangun untuk itu.
