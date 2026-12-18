# Laporan Beda — Northstack 97 (gabungan No. 555)

Perbandingan antara situs asli (laporan inspeksi batch 71) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Scroll | Seksi masuk ke pandangan di tempat, tanpa gerakan tertangkap | Seksi tampil statis di tempat | Tidak — gerakan tidak teramati |
| 2 | Homepage | Klik "Pricing" | Halaman melompat (anchor jump) ke seksi pricing | Tautan "Pricing" melompat ke seksi #pricing (anchor jump native) | Tidak — lompatan halaman, bukan animasi |
| 3 | Homepage | Hover "Try it for Free" | Di-hover 2×; tidak ada perubahan terlihat yang tertangkap | Hover tidak mengubah apa pun | Tidak — gerakan tidak teramati |
| 4 | Homepage | Northstack 97 teaser | Teks terlihat load 1, hanya ikon setelah reload, teks lagi setelah scroll; beda state antar load, bukan gerakan | Tidak dibangun (Northstack 97 widget, §12 saja) | Tidak — Northstack 97 widget tidak pernah dibangun |
| 5 | Homepage | Hero | Badge "Now with Gemini 3, GPT-5.1 and Grok 4.1", "AI Live Northstack 97 With a Brain.", paragraf sub-headline, "Try it for Free" | Dibangun apa adanya | Tidak |
| 6 | Homepage | Panel demo Northstack 97 | "Ask anything", "Create an agent like this for your business!", saran "What is Northstack 97?", "What unique features does Northstack 97 have?", kotak teks "Type your message..." | Dibangun sebagai panel statis; kotak teks tidak mengirim apa pun | Tidak — balasan demo Northstack 97 tidak dites |
| 7 | Homepage | Seksi [01]–[05] | "[01]HOW IT WORKS" + 4 langkah, "[02]PLATFORM" + 9 fitur, "[03]INSIGHTS", "[04]USE CASES", "[05]INTEGRATION" | Dibangun apa adanya | Tidak |
| 8 | Pricing (#pricing) | Empat tier | Hobby $40/mo., Business $100/mo., Growth $250/mo., Enterprise "Ask our agent", masing-masing dengan daftar fitur verbatim | Dibangun apa adanya sebagai seksi #pricing | Tidak |
| 9 | Pricing | FAQ | "Frequently Asked Questions" — "How do message credits work?", "How does insight analysis work?" (jawaban tidak dibuka) | Pertanyaan dibangun tanpa jawaban | Tidak — jawaban tidak dibuka |
| 10 | [07] Start | Seksi Start | "[07]START", "Try Northstack 97 for free.", "Start testing an agent on your site in minutes.", "Start a 7-day free trial" | Dibangun apa adanya | Tidak |
| 11 | Semua | Cookie modal / pop-up | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Teaser Northstack 97 kanan-bawah: Northstack 97 widget, tidak pernah dibangun (§12 saja).
- Jawaban FAQ: tidak dibuka saat observasi; pertanyaan dibangun tanpa jawaban.
- Balasan demo Northstack 97: tidak ada yang diketik atau dikirim; panel demo bersifat statis.
- Alur Login / sign-up: tautan tidak diklik; tidak dibangun.
- Teks "24/7" disebut di laporan sebagai teks statis tanpa kutipan penempatan; tidak dibangun.
- Nilai `fade-in-up` 0.3s ease-out (animasi masuk hero) dan default Tailwind 0.15s (generik) dari inspeksi terminal bukan durasi §8A — hanya tercatat di section INSPEKSI TERMINAL pada prompt final; semua sel Durasi §8A = "tidak tercatat".
