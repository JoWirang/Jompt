# Laporan Beda — RelayFlow Lab (gabungan No. 851)

Perbandingan antara situs asli (laporan inspeksi batch 131) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header pill | "RelayFlow Lab", "How it works", "Pricing", "Sign up", sticky, putih | Dibangun apa adanya; "Pricing" menaut ke anchor #pricing | Tidak |
| 2 | Homepage | Hero | "Designs don't have to start from scratch" — slot kata pertama berputar (Designs / Designers / Teams); "Get visuals true to your brand identity."; "Sign up"; lima lingkaran pastel | Dibangun apa adanya; slot kata berputar dengan JS (transisi 0,4 detik, tiap kata tampil 2 detik, repeatDelay 2 detik, ikon 0,6 detik — nilai terukur terminal, §8A r1 Terverifikasi) | Tidak |
| 3 | Homepage | "Start with style. Not a blank canvas." | "You can Create with one click"; nama style-library + heading "RelayFlow Lab learns your brand…" TIDAK terbaca | Dibangun hanya dengan teks yang tertangkap + lingkaran pastel; nama library dan heading tidak dibangun | Tidak — §11 |
| 4 | Homepage | "There's more" | "Everything you need to bring your visuals full-circle." + tiga kartu ("Create collections on the fly", "Website Assets" / "32 images", "Collaborate with team members" / "+4" / "Invited" / "Share" / "Bukola", "Enhance prompts for even better results" / "Enhancing text" / "A coin floating around bank notes") | Dibangun apa adanya sebagai tiga kartu teks | Tidak |
| 5 | Homepage | Pricing (#pricing) | "One plan perfect for everyone", "$15", "per month / dreamer", "Plan Includes", "200 RelayFlow Lab credits", "Style-aware prompts", "Collections you can share", "Real, friendly human support", "Sign up" | Dibangun sebagai section satu halaman dengan id pricing | Tidak — §11 (anchor, bukan halaman terpisah) |
| 6 | Homepage | Testimoni | "Made for designers, loved by dreamers", "See how others are turning imagination into reality", 8 kutipan + Abdulazeez Abdulazeez tanpa kutipan | Dibangun apa adanya; Abdulazeez dibangun nama + peran saja | Tidak — §11 |
| 7 | Homepage | FAQ | "FAQs" + 4 pertanyaan; jawaban tertutup | Dibangun sebagai accordion tertutup, tanpa jawaban | Tidak — §11 |
| 8 | Homepage | Hover Pricing / Sign up | Tidak ada perubahan terlihat | Hover tanpa gerak dibangun | Tidak — §8A r2 BELUM |
| 9 | Homepage | Scroll-reveal section/testimoni | Muncul saat scroll, tanpa fade/slide tertangkap | Dibangun statis | Tidak — §8A r3 BELUM |
| 10 | Homepage | CTA penutup + footer | "Let's Create Magic", "Bring the idea. We'll bring the sparkles", "Sign up"; "Create like magic", "© RelayFlow Lab 2026", "Privacy", "Terms", "Data Deletion" | Dibangun apa adanya | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Nama style-library dan heading "RelayFlow Lab learns your brand…" (§11): tidak terbaca di screenshot mana pun — tidak dibangun, JANGAN dikarang.
- Jawaban FAQ (§11): tertutup di observasi — accordion dibangun tertutup, tanpa jawaban yang dikarang.
- Kutipan Abdulazeez Abdulazeez (§11): nama dan peran tertangkap tanpa kutipan — dibangun nama + peran saja.
- Rotasi kata hero (§8A r1, Terverifikasi): dibangun dengan nilai terukur terminal — transisi 0,4 detik, tiap kata tampil 2 detik, repeatDelay 2 detik, ikon 0,6 detik. BUKAN stand-in.
- Hover (§8A r2, BELUM): tidak ada perubahan terlihat — build dengan hover tanpa gerak. Nilai terminal `.3s` pada tombol hanya di section INSPEKSI TERMINAL pada prompt, bukan kolom Durasi §8A.
- Scroll-reveal (§8A r3, BELUM): tidak ada fade/slide tertangkap — dibangun statis. Marquee testimoni 50 detik, `typing` 1,5 detik, dan `spin` 1,8 detik dari terminal adalah elemen lain (terminal-only).
- Final reload mengembalikan scroll ke "There's more" (§11): anomali browser, dicatat saja, bukan perilaku yang direplika.
- Tidak ada modal cookie di situs ini.
