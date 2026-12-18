# Laporan Beda — PulsePlay Co (Mobbin screen page, gabungan No. 972)

Perbandingan antara situs asli (laporan inspeksi batch 155) dan build replika di `index.html`.

| No. | PulsePlay Co | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Screen | Header sticky (§8A r1) | Tetap di atas saat scroll, tanpa gerak terverifikasi | Dibangun sticky (tetap di atas saat scroll), tanpa transisi/animasi + §11 | Tidak — §8A r1 BELUM |
| 2 | Screen | Hover "Save" / "Copy" (§8A r2) | Tidak ada perubahan warna atau bentuk terlihat setelah hover (kursor di atas "Copy", tampilan tidak berubah) | Dibangun tanpa perubahan hover + §11 | Tidak — §8A r2 BELUM |
| 3 | Screen | "See similar ↓" (§8A r3) | Tidak dipakai saat observasi, tidak ada efek teramati | Dibangun statis; klik melompat ke grid similar-screens (tanpa animasi) + §11 | Tidak — §8A r3 BELUM |
| 4 | Screen | Judul + deskripsi | "PulsePlay Co iOS PulsePlay Co Signature" / "'PulsePlay Co of Honor' screen with text and a signature input area." / "Save" / "Copy" | Dibangun apa adanya | Tidak |
| 5 | Screen | Logo app di samping judul | Tampil sebagai kotak abu pucat kosong di kedua load | Dibangun sebagai kotak abu dengan label bracket "[logo app]" + §11 | Tidak |
| 6 | Screen | Phone screen | "09:41", "PulsePlay Co", "PulsePlay Co of Honor", "Please remember that unclaimed money is intended for donation to Transfernation.", "I promise to claim only what I truly deserve.", "SIGN HERE (USE YOUR FINGER)" | Dibangun sebagai teks di dalam bingkai phone hitam-putih dengan kotak tanda tangan bergaris putus-putus + §11 | Tidak |
| 7 | Screen | 1 gambar tidak tersedia di area phone | Dilaporkan tidak tersedia di kedua load, meskipun phone screenshot sendiri terlihat | §11; build menampilkan isi phone sebagai teks, jadi tidak ada gambar yang hilang di build | Tidak |
| 8 | Screen | Grid "Explore similar screens" baris 1 | "QUITTR" — "Sign your commitment to not relapse" / "Public" — "Use your finger to sign below." / "Plata Card" — "Acknowledgment" / "Acorns" — "Make Your Card Your Own" / "Speechify" — "I hereby certify that for all samples I upload:" / "Life Reset" — "Read the Vow" | Dibangun apa adanya; screenshot aplikasi kecil dibangun sebagai placeholder berlabel "[GAMBAR]" | Tidak |
| 9 | Screen | Grid baris 2 | "Superpower", "Docusign", "Headway", "Sumeria", "Fresha", "Coursera" + fragmen "Let's make a contract", "What's your name?", "Legal agreement", "Fraud Disclaimer", "Direct Deposit form", "Sign here", "Before We Begin" | Dibangun apa adanya; fragmen dibangun sebagai daftar terpisah, TIDAK dipetakan per kartu + §11 | Tidak |
| 10 | Screen | Footer | "Products", "Pricing", "Finance+ New", "MCP New" / "Resources", "Blog", "Changelog", "Explore", "Colors", "Glossary", "Merch" / "Company", "Contact us", "Careers", "Help center" / "© Mobbin 2018–2026." / "Privacy", "Terms", "Copyright" | Dibangun apa adanya | Tidak |
| 11 | Screen | URL | Alamat /screens/ dibuka sebagai /explore/screens/… saat load | §11; build memakai URL /explore/screens/… | Tidak |
| 12 | Explore | PulsePlay Co kedua Explore | "Explore mobile app designs" / "Discover mobile app UI & UX design ideas & examples from the world's best apps on Mobbin" / "Mobile", "Web", "Sites" / "Browse by category", "Categories", "Screens", "UI Elements", "Flows" / "Popular Collections" | Dibangun sebagai view kedua di file yang sama (top view) | Tidak |
| 13 | Explore | 9 preview phone di tepi bawah | Dilaporkan tidak tersedia di tampilan pertama maupun reload akhir, meskipun bagian atas kartu sebagian terlihat | Dibangun sebagai 9 kartu placeholder berlabel "[GAMBAR — tidak tersedia]" + §11 | Tidak |
| 14 | Screen + Explore | Cookie | TIDAK ada banner cookie di screenshot PulsePlay Co screen PulsePlay Co maupun PulsePlay Co Explore; hanya tautan footer "Privacy" | Tidak ada banner yang dibangun; §12 mencatat tidak ada banner, hanya tautan "Privacy" | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Header sticky (§8A r1, BELUM): nilai terminal kandidat (tinggi nav 92px → 68px, transisi .3s) TIDAK dipetakan — perubahan tinggi tidak terlihat di screenshot mana pun; build header sticky statis tanpa transisi + §11; §8A tetap BELUM, durasi tetap "tidak tercatat".
- Hover Save/Copy (§8A r2, BELUM): nilai terminal kandidat (transition-colors ease-out, durasi default .15s) TIDAK dipetakan — screenshot hover menunjukkan TIDAK ada perubahan tampak; build tanpa perubahan hover + §11; §8A tetap BELUM, durasi tetap "tidak tercatat".
- "See similar ↓" (§8A r3, BELUM): tombol tidak dipakai saat observasi; tidak ada nilai terminal untuk elemen ini; build statis + §11.
- Logo app (§11): kotak abu pucat kosong — dibangun sebagai kotak abu berlabel "[logo app]", bukan logo PulsePlay Co yang ditebak.
- 1 gambar tidak tersedia di area phone (§11): phone screenshot sendiri terlihat; build menampilkan isi phone sebagai teks.
- 9 preview phone Explore (§11): tidak tersedia — dibangun sebagai placeholder berlabel "[GAMBAR — tidak tersedia]".
- Fragmen baris kedua grid (§11): terlihat tanpa pemetaan per kartu — dibangun sebagai daftar terpisah, JANGAN dipetakan ke kartu tertentu.
- Tidak ada stand-in di build: tidak ada animasi, interval, atau durasi simulasi yang dipakai.
- Tidak ada cookie banner di PulsePlay Co screen PulsePlay Co maupun PulsePlay Co Explore.
