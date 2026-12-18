# Laporan Beda — Kern & Measure Works (gabungan No. 1088)

Perbandingan antara situs asli (laporan inspeksi batch 178) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hover "View pricing" (§8A r1) | Tanpa perubahan tertangkap | Tanpa efek hover + §11 | Tidak — BELUM |
| 2 | Homepage | Hover "Design system" (§8A r2) | Tanpa perubahan tertangkap | Tanpa efek hover + §11 | Tidak — BELUM |
| 3 | Homepage | Sampul buku + avatar reviewer (§8A r3) | Kosong di load 1 (masih pending); muncul setelah loading | Dibangun: placeholder berlabel + §11 | Tidak — BELUM, antar load |
| 4 | Homepage | Section muncul saat scroll (§8A r4) | Muncul setelah scroll; tanpa frame fade/slide tertangkap | Dibangun sebagai konten statis; tanpa animasi reveal + §11 | Tidak — BELUM |
| 5 | Homepage | Avatar author | Kosong di satu screenshot scroll | Dibangun: placeholder berlabel + §11 | Tidak — gambar pending |
| 6 | Homepage | 2 gambar contoh visual | Kosong di satu screenshot scroll | Dibangun: placeholder berlabel + §11 | Tidak — gambar pending |
| 7 | Homepage | Hero | "UI DESIGN BOOK", "UI design is hard just got easier" ("is hard" dicoret), sub-teks, "View pricing", "Free preview", "Loved by thousands" | Dibangun apa adanya; "is hard" dicoret | Tidak |
| 8 | Homepage | Isi | "Gain years of design experience...", "Don't just move stuff around until it looks pretty", "PAGES FROM THE BOOK", "WHAT'S INSIDE", tutorial "Morning Yoga Workout", "AI-ready design guidelines", ulasan "Confession: I used to suck at UI design.", Pricing, "Hi, I'm Adham" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Cookie | Tidak ada banner atau teks cookie | Tidak dibangun — memang tidak ada | Tidak |
| 10 | FAQ | Halaman kedua | "Frequently asked questions", "Answers to common questions about the Kern & Measure Works book, design system and DESIGN.md.", "If you can't find what you're looking for, please contact me and I'll get back to you shortly.", "On this page", "Buying and licenses", "Book", "Design system", "DESIGN.md" | Dibangun sebagai view terpisah di file yang sama | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Sampul buku, avatar reviewer, avatar author, dan 2 gambar contoh visual (§8A r3, BELUM): kosong/masih pending di observasi — dibangun sebagai placeholder berlabel, bukan gambar sungguhan.
- Hover (r1, r2) dan reveal saat scroll (r4): BELUM — tanpa animasi di build.
- Inspeksi terminal DIBLOKIR (HTTP 502 Bad Gateway): tidak ada nilai CSS terukur apa pun untuk situs ini; §8A 0/4 tetap BELUM semua.
- Stand-in berangka di build ini: TIDAK ADA.
