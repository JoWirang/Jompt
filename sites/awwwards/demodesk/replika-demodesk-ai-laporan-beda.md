# Laporan Beda — KinetixOps (gabungan No. 739)

Perbandingan antara situs asli (laporan inspeksi batch 108) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Banner atas | "KinetixOps Recorder · Record in-person meetings from your pocket. AI notes and CRM updates before you reach the car." + "Get the app →" | Dibangun apa adanya | Tidak |
| 2 | Homepage | Navigasi | "Platform", "Industries", "Resources", "KinetixOps", "Pricing", "Log in", tombol "Book a Demo" | Dibangun apa adanya; hover Platform/Pricing = pill abu-abu muda instant (§8A r1/r2 BELUM) | Tidak |
| 3 | Homepage | Hero | "AI Sales Agents", "You Didn't Get Into Sales to Do Admin", subjudul, "Try for Free" / "Book a Demo" / "Watch Demo Video", "ReviewHub 4.8/5 stars." | Dibangun apa adanya; gambar produk sebagai placeholder berlabel [GAMBAR ...] | Tidak |
| 4 | Homepage | Trust strip | "Trusted by teams that treat every conversation as the record." + wordmark Orbit Media, Solenne, Clarion, Trimwell, Veritas Rate, Fortis, HOLIDEW, Pipeline Co, Workmotive, "Case study" | Dibangun apa adanya | Tidak |
| 5 | Homepage | Trust badges | "Made in Hollin", "EU-only data (regional cloud)", "ISO 27001", "GDPR-native", "Never trains on your data" | Dibangun apa adanya | Tidak |
| 6 | Homepage | Section 1 Capture | "1. Capture every conversation" + 4 kartu (Online meetings, At your desk, On the go, Phone calls) + "Get the mobile app →" / "Meet the Recorder →" | Dibangun apa adanya | Tidak |
| 7 | Homepage | Section 2 Automate | "2. Automate every task" + kartu Summary & Transcription, Sales Coaching on Auto-pilot, Auto-Updates your CRM, Tracks action items and deal progress, Your own AI Crew + panel Summary/Transcript/AI Summary | Dibangun apa adanya | Tidak |
| 8 | Homepage | Section 3 Orchestrate | "3. Orchestrate your business operations." + "Ask anything. Get the report." + "Ask KinetixOps to..." + 4 saran | Dibangun apa adanya | Tidak |
| 9 | Homepage | Testimoni (§8A r3) | 5 kartu testimoni; kartu bawah tampak faded di satu screenshot (tidak terverifikasi 2 state) | Dibangun statis tanpa fade; testimoni ke-5 dikutip verbatim sampai titik terpotongnya di screenshot ("Now, advisors are able to") | Tidak — §8A r3 BELUM |
| 10 | Homepage | EU trust | "EU trust, by design" + 4 blok + "GDPR COMPLIANT" / "ISO 27001 CERTIFIED" | Dibangun apa adanya; blok "Anonymization for AI" dikutip verbatim sampai titik terpotongnya ("Automatically strip names, companies and personal") | Tidak — §12 |
| 11 | Homepage | Download | "Download KinetixOps on every device" + "Download recorders" / "All downloads >" + frasa latar samar | Dibangun apa adanya; frasa latar sebagai teks kecil samar | Tidak |
| 12 | Homepage | FAQ | "KinetixOps questions, answered." + 8 pertanyaan (jawaban collapsed) | Pertanyaan dibangun apa adanya; jawaban tidak dibangun | Tidak — §12 |
| 13 | Homepage | CTA + footer | Paragraf CTA + "Start free trial" / "Book a demo" + 6 kolom footer + "© 2026 KinetixOps GmbH" | Dibangun apa adanya; heading CTA tidak dibangun (terpotong di screenshot) | Tidak — §12 |
| 14 | Homepage | Nav sticky (§8A r4) | Navigasi tetap di atas saat scroll | Nav dibangun fixed di atas (tanpa animasi) | Tidak — §8A r4 BELUM |
| 15 | Pricing (view) | Ringkasan + 3 kartu | "Transparent KinetixOps pricing. Start with recording. Automate when you're ready." + "Capture from EUR 25/user/month, Coaching & AI from EUR 49/user/month, custom Enterprise..." + kartu Capture / Coaching & AI "EUR 49 /user/mo" / Enterprise "Custom" | Dibangun sebagai view; kartu Capture TANPA angka harga (harga kartu terpotong di screenshot) | Tidak — §12 |

## Yang tidak bisa direplika (dan kenapa)

- Kotak cookie kecil kiri bawah ("By clicking "Accept", you agree to the storing of cookies on your device to enhance site navigation, analyze site usage, and assist in our marketing efforts. View our Privacy Policy for more information." / "Preferences" / "Reject" / "Accept") — TIDAK dibangun; banner cookie/privacy tidak pernah direplika di build; teksnya di §12 spec.
- Harga kartu Capture di halaman Pricing — terpotong di bawah screenshot, TIDAK dikutip sebagai harga kartu; hanya kalimat ringkasan "Capture from EUR 25/user/month" yang dikutip (§9 spec).
- Jawaban FAQ — collapsed, tidak terlihat, tidak dibangun.
- Heading CTA di atas paragraf "Record every customer conversation..." — terpotong di atas screenshot, tidak dikutip, tidak dibangun.
- Teks kecil product-interface yang tidak terbaca di screenshot — tidak dikutip, tidak dibangun.
- "Log in" — tidak diklik; halaman login tidak dibuka, tidak dibangun.
- §8A 0/4, semua BELUM: tidak ada animasi terverifikasi, tidak ada fill dari terminal, tidak ada stand-in di build situs ini.
