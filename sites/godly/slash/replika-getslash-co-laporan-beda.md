# Laporan Beda — ChronoBox Collective (gabungan No. 398)

Perbandingan antara situs asli (laporan inspeksi batch 40 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "ChronoBox Collective" / "Pricing" / "Support" / "Try it now"; logo gambar dilaporkan gagal dimuat dalam beberapa pengecekan | Sama, verbatim; logo dibangun sebagai teks "ChronoBox Collective" | Tidak |
| 2 | Homepage | Hero | "Get the most important stuff done, first.", subteks, tautan merah "Watch how it works →" | Sama, verbatim; tautan data-dead, tanpa video | Tidak — tautan tidak diklik saat observasi |
| 3 | Homepage | Panel demo | Panel hitam dengan "S", "ChronoBox Collective", "Today 24 Sep 2025", kolom "This Week"/"Today", tugas-tugas, "Start Boxing" | Sama, verbatim | Tidak |
| 4 | Homepage | Empat langkah | Teks langkah memudar pucat→gelap satu per satu saat scroll; tugas berpindah kolom; panel membesar di langkah 4 ("3/6 done 50%", "Next: Answer emails for Sarah", "Keep Boxing", gambar perayaan "#WINNING") | Sama, verbatim; gerakan task memakai 750ms terukur terminal (xAxis/yAxis, ease-in-out; taskIn 300ms); gambar perayaan berupa kotak placeholder netral bertuliskan "#WINNING"; fade-in teks langkah memakai transisi 750ms sebagai stand-in simulasi (nilai asli tidak tercatat) | Tidak — lihat "Yang tidak bisa direplika" |
| 5 | Homepage | Timer pill | Pill hitam "Learn about ChronoBox Collective" dengan timer menghitung naik real-time ~1 detik/detik (0:00 → 0:01 → 0:10/0:11 → 0:18 → 0:25), tanpa gambar video; pill menghilang saat panel membesar | Sama; timer JS menghitung naik 1 detik per detik, tanpa video; pill disembunyikan saat langkah 4 tercapai | Tidak |
| 6 | Homepage | Testimoni | "…and it works.", empat kartu testimoni, carousel horizontal dengan scrollbar, kartu terpotong di tepi, tanpa rotasi otomatis | Sama, verbatim; carousel horizontal tanpa rotasi otomatis | Tidak |
| 7 | Homepage | Fitur | Judul "+30 features you’ll love.", daftar berisi 31 item | Sama, verbatim; judul "+30" dan 31 item keduanya dipertahankan, tidak diselaraskan | Tidak |
| 8 | Homepage | Why + CTA | "Why?", dua jawaban, "Ready to ChronoBox Collective some tasks?", "Try it now", "for macOS + Windows" | Sama, verbatim | Tidak |
| 9 | Homepage | Hover nav | Hover Support: underline muncul instan; hover Pricing/Try it now: tanpa perubahan | Tidak ada efek hover gerak di build (underline Support tidak direplika sebagai animasi) | Tidak — perubahan instan tanpa gerakan |
| 10 | Homepage | Load | Hero tampil sekaligus, ter-render penuh, tanpa loader/spinner; reload: timer kembali "0:00" | Tampil sekaligus; timer mulai "0:00" | Tidak |
| 11 | Pricing | Judul + paket | "50 tasks for free." / "50 more for each invite." / "$5/mo for unlimited" (bacaan tangkapan layar; teks halaman menempel tanpa spasi), Free $0, Unlimited $5/mo, "$5/month ($60/year) billed annually", "$7.95/month if billed monthly" | Sama, verbatim (bacaan tangkapan layar); teks halaman yang menempel dicatat di §12 spesifikasi | Tidak |
| 12 | Semua | Cookie banner / pop-up | Tidak ada yang muncul selama observasi | Tidak ada di build | Tidak |
| 13 | Semua | Signup email | "What’s your email?" ada di isi halaman tetapi TIDAK terlihat di tangkapan layar | TIDAK dibangun (hanya §12) | Tidak — tidak terlihat di layar |

## Yang tidak bisa direplika (dan kenapa)

- Gambar perayaan di panel demo langkah 4: build memakai kotak placeholder netral bertuliskan "#WINNING", tanpa gambar.
- Fade-in teks langkah (pucat→gelap): tidak ada durasi sendiri di CSS situs — aturan `.animate` 500ms ternyata mati (class `animate` 0× di HTML homepage). Build memakai transisi 750ms sebagai stand-in simulasi; nilai asli tetap "tidak tercatat" di §8A #2.
- Underline step 350ms (delay 500ms) dan underline nav 300ms hanya tercatat di section INSPEKSI TERMINAL; 300ms nav tidak dimasukkan ke §8A #3 karena observasi menyebut underline muncul instan.
- Anomali CSS `animation: bar 1.25s` merujuk `@chronoboxcollective bar` yang TIDAK ADA di CSS situs (no-op) — dicatat di terminal section, bukan diperbaiki.
- Timer pill adalah JS (tidak ada durasi 1 detik di CSS) — build memakai timer JS yang menghitung 1 detik per detik, sesuai pengamatan.
- Signup email ("What’s your email?") hanya ada di isi halaman, tidak terlihat di layar — tidak dibangun sebagai form terlihat.
- "Watch how it works →" tidak diklik saat observasi — video tidak dibangun.
