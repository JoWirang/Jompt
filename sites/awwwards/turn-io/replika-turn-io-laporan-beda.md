# Laporan Beda — kinetixopsworks.example (gabungan No. 1003)

Perbandingan antara situs asli (laporan inspeksi batch 161) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Announcement bar | "NEW", "Booking is now available. Fill your schedule and reduce no-shows on WhatsApp.", "Learn more →" | Dibangun apa adanya | Tidak |
| 2 | Homepage | Header | "kinetixopsworks.example", "Product", "Solutions", "Community", "Resources", "Pricing", "EN", "Log in", "Book a Call" | Dibangun apa adanya; sticky dengan pergantian latar instan saat scroll (§8A r2 BELUM) | Tidak — §8A r2 BELUM |
| 3 | Homepage | Hero | "KinetixOps Works WhatsApp into your Health App", subjudul, "Book a Call", "Take a tour" | Dibangun apa adanya | Tidak |
| 4 | Homepage | Loop chat hero | State 1: "Hi Amina! ☺️", "Amina Prescription.pdf", "Great seeing you today! Your prescription from Dr. Randall is attached above." State 2: "Please pick a time below to see Dr. Randall.", "Wednesday, Sep 1st @ 9:00 am", "Thank you for scheduling, your appointment is confirmed." Loop restart di state 1 | Dibangun dengan nilai terukur r1: restart loop 15 detik; bubble masuk 0,3 detik ease-out / keluar 0,3 detik ease-in; jeda ketik panjang_teks×15 ms + 300 ms; opsi tiap 150 ms; bubble dibangun apa adanya meski sebagian tertutup foto di beberapa state | Tidak |
| 5 | Homepage | Partner | "In partnership with", "Meta", "World Health Organization", "OpenAI", "ARMMAN", "GOVERNO FEDERAL BRASIL", "momconnect" | Dibangun apa adanya | Tidak |
| 6 | Homepage | Section fitur | "Every patient touchpoint in one conversation", "Cut no-shows by 40%", "Save hours daily on admin tasks", "Answer queries instantly with AI", "Double your consultation capacity", "Deliver results securely", "Improve medication adherence by 20%" + subteks masing-masing | Dibangun apa adanya | Tidak |
| 7 | Homepage | Mockup telepon | "MS Diagnostics", "Hi Maria!", "Your consultation is tomorrow at 10AM. Need to reschedule?", "Confirm", "Reschedule", "Appointments", "+100%", "New appointment received", "Today 10:36 AM", "BH Clinics", "Dr. Thandi N.", "01:15" | Dibangun apa adanya sebagai kartu mockup | Tidak |
| 8 | Homepage | Testimoni + statistik | "from 10 min to 9 sec and boosted patient retention by 30% with kinetixopsworks.example”", "— Dr. Rob Korom", "Chief Medical Officer at Penda Health", "600k", "Annual patients", "567%", "Improvement in patient engagement", "65%", "Patient base using WhatsApp", "PENDA HEALTH", "wecancer" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Journey + penutup | "Complete patient journey automation", "Awareness and Campaigns", "Appointments & Care", "Diagnosis & Treatment", "Ongoing Monitoring", "Your entire digital patient journey toolkit", "Mental health", "Telemedicine", "Pandemic support", "Clinic network", "Maternal Health", "50+ million", "people reached", "with kinetixopsworks.example", "Make every conversation count", "Book a Call" | Dibangun apa adanya | Tidak |
| 10 | Homepage | Footer | "kinetixopsworks.example is an official WhatsApp business solution provider", kolom Product / Resources / Legal / Community / Company, "kinetixopsworks.example", "© 2026 kinetixopsworks.example PBC, Public Benefit Corporation (kinetixopsworks.example)" | Dibangun apa adanya | Tidak |
| 11 | Pricing | Halaman kedua | "Priced per inbound user. Scales as you grow.", "One platform, one price, one partner. No hidden costs, no per-message markups, no surprises.", "Get a Quote", "kinetixopsworks.example PLATFORM", "Per inbound user, with volume tiers.", "NO PER-MESSAGE MARKUPS", "Meta and AI provided at cost", "kinetixopsworks.example Platform", "Included in your quote", "The numbers behind 5 million patients", "5M+ patients running", "30–40% Fewer no-shows across", "25–30% Higher patient retention for..." (terpotong di tepi bawah) | Dibangun sebagai view terpisah di file yang sama | Tidak |
| 12 | Homepage | Hover "Book a Call" / hover "Product" | "Book a Call" berubah putih → kuning tanpa gerak; hover "Product" tidak membuka dropdown | "Book a Call" dibangun dengan pergantian warna instan saat hover; dropdown "Product" tidak dibangun | Tidak — §8A r3–r4 BELUM |

## Yang tidak bisa direplika (dan kenapa)

- Foto hero dan foto orang di belakang chat — dibangun sebagai placeholder berlabel [GAMBAR ...]; beberapa bubble chat tertutup sebagian oleh foto di beberapa state — dibangun apa adanya.
- Antrean chat hero di skrip situs lebih panjang dari dua state yang tertangkap di screenshot (pesan keempat + tiga pilihan waktu, per inspeksi terminal) — tidak dibangun karena tidak terlihat di screenshot.
- Header sticky (§8A r2, BELUM): perubahan latar hijau gelap → putih dibangun sebagai pergantian instan saat scroll, tanpa durasi.
- Hover "Book a Call" (§8A r3, BELUM): pergantian warna tanpa gerak — build memakai pergantian instan, tanpa transisi berdurasi.
- Dropdown "Product" (§8A r4, BELUM): tidak terbuka di screenshot — tidak dibangun.
- Link "Log in", "Learn more →", "Take a tour" dan link footer lainnya — tidak dibuka saat observasi, tidak dibangun sebagai halaman.
- Tidak ada teks cookie yang terlihat di screenshot kinetixopsworks.example mana pun.
- Tidak ada stand-in di build situs ini.
