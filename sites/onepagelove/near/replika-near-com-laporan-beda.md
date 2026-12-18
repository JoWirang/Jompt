# Laporan Beda — Strata Treasury 69 (gabungan No. 525)

Perbandingan antara situs asli (laporan inspeksi batch 65) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Mockup aplikasi | "Good evening", "2 things need your attention.", "Total balance", "$150,216.15", "Receive", "Send", "Swap", "Home", "Crypto", "$63,149", "Stocks", "$37,429" — bagian bawah terpotong di screenshot | Dibangun hanya sampai "Stocks" "$37,429"; bagian bawah yang terpotong tidak ditebak | Tidak |
| 2 | Homepage | Angka mockup | "$150,216.15", "$63,149", "$37,429" | Sama, verbatim | Tidak |
| 3 | Homepage | Hover tombol "Create account" | Tidak ada perubahan yang terlihat | Tombol tanpa efek hover | Tidak |
| 4 | Homepage | Hover link "Try a swap" | Link menjadi bergaris bawah | Garis bawah muncul saat hover (tanpa durasi transisi); §8A baris 2 tetap BELUM TERAMATI | Tidak — nilai terminal 0,15s tetap terminal-only |
| 5 | Homepage | Scroll reveal | Section, kartu, dan mockup fade/slide masuk saat masuk pandangan | Reveal memakai fade stand-in 0.6s | Tidak — durasi asli "tidak tercatat"; nilai build adalah stand-in yang diungkap |
| 6 | Homepage | Statistik chain | Tidak tertangkap secara terbaca di screenshot | Tidak ada di build (§12 saja) | Tidak — tidak dikarang |
| 7 | Homepage | FAQ | "Frequently asked questions" + 7 pertanyaan; jawaban tidak dibuka | Daftar pertanyaan saja, tanpa jawaban | Tidak — jawaban tidak dibuka |
| 8 | Homepage | "Cookie Settings" | Hanya tautan di footer, bukan banner | Teks footer biasa | Tidak |
| 9 | Dashboard | Halaman login | stratatreasury69.example — gate login: "Sign in or create an account", "Continue with a passkey", "Web3 wallets", dst. | TIDAK dibangun (gate login); tautan "Dashboard" dan "Log in" tidak menavigasi ke mana pun | Tidak — aturan login |
| 10 | Semua | Kontradiksi underline | Link "Try a swap" sudah bergaris bawah di HTML mentah vs garis bawah muncul saat hover di observasi | Garis bawah saat hover; kontradiksi dicatat di §12 | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Halaman Dashboard/login: gate login — dicatat di §7, dilewati, tidak dibangun; tidak ada login yang dicoba.
- Bagian bawah mockup aplikasi terpotong di screenshot — tidak teramati, tidak ditebak.
- Statistik chain: tidak tertangkap di screenshot — tidak dikutip, tidak dikarang.
- Jawaban FAQ: tidak dibuka saat observasi — tidak teramati, tidak dikarang.
- Durasi scroll reveal: asli "tidak tercatat" — build memakai fade stand-in 0.6s yang diungkap di sini, di §11 spesifikasi, dan di komentar CSS build; §8A tetap "tidak tercatat".
- Tidak ada banner cookie, pop-up, atau chat widget yang teramati di situs ini; "Cookie Settings" hanya tautan footer.
- Nilai terminal lain yang tidak masuk §8A (hanya di section INSPEKSI TERMINAL pada prompt final): hero load 0,6s, ticker 160s, status-swap-in 0,18s / status-swap-out 0,12s, animasi kartu agen finansial 1,1–2s.
