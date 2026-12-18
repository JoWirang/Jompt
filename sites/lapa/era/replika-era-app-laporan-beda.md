# Laporan Beda — KinetixOps Two (gabungan No. 849)

Perbandingan antara situs asli (laporan inspeksi batch 130) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero | "Make your agent manage your money" / "KinetixOps Two gives you the complete picture…" / "Get started free" / "No credit card required" / "ChatGPT" / "Claude" / "Gemini" / "Copilot" / "Connect 12,000+ banks, brokerages, and cards…" / "No credit card required." | Dibangun apa adanya ("No credit card required." dua kali, seperti aslinya) | Tidak |
| 2 | Homepage | Panel chat hero | "How much did I spend on dining last month?" / "Your total dining spend for November was $1,245.36 across 32 transactions." / "That's 12% less than last month." — statis di semua screenshot | Dibangun sebagai teks STATIS, bukan typing live | Tidak — §8A r3 BELUM |
| 3 | Homepage | "Connect your assistant to your money." | Empat langkah bernomor verbatim | Dibangun apa adanya | Tidak |
| 4 | Homepage | "Keep documents with your money." | Daftar jenis dokumen verbatim | Dibangun apa adanya | Tidak |
| 5 | Homepage | "Trust by design." | Guardrails verbatim + "Automate what you used to forget." | Dibangun apa adanya | Tidak |
| 6 | Homepage | FAQ | Hanya pertanyaan pertama yang jawabannya tertangkap ("Can I try a paid plan before paying full price?" + jawaban "Yes. …") | Accordion dengan jawaban hanya pada pertanyaan pertama | Tidak — §11 |
| 7 | Homepage | Final + referral | "Ready to connect your AI to your money?" / "Earn $100 for every friend you refer" / "Share your link and earn $100 when a friend subscribes to a paid plan. If they choose yearly billing, you’ll get $100 in KinetixOps Two credit instead of cash." | Dibangun apa adanya | Tidak |
| 8 | Homepage | Footer legal | "KinetixOps Two Financial Advisors LLC is an SEC-registered investment adviser (CRD #334404). Registration does not imply a certain level of skill or expertise." / "© 2026 Tinwell Labs Inc. DBA KinetixOps Two" | Dibangun verbatim | Tidak |
| 9 | Homepage | Hover navigasi / "Get started free" | Tidak ada perubahan terlihat | Hover tanpa gerak dibangun | Tidak — §8A r2 BELUM |
| 10 | /pricing | Halaman kedua | "Personal finance that pays for itself." / Basic Free / Organize $9.99/$6.99 / Automate $24.99/$17.49 / Operate $99.99/$69.99 / "Billed $209.88 yearly" / ADD-ONS +$3.49/+$6.99/+$6.99/+$2.79 | Dibangun sebagai view kedua | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Panel chat hero (§8A baris 3, BELUM): angka dan teks statis di semua screenshot — dibangun sebagai teks STATIS, bukan typing/counting live. Kandidat terminal (beat 0,22 detik → preview 0,99–2,2 detik) DITOLAK sebagai fill: kelasnya tidak ada di HTML statis homepage; hanya di section INSPEKSI TERMINAL pada prompt.
- Fade/slide scroll (§8A baris 1, BELUM): tidak ada slide/fade tertangkap — dibangun statis. TIDAK ADA FILL terminal (keyframe fade generik, durasi var-per-pemakaian, tidak terikat section homepage).
- Hover (§8A baris 2, BELUM): tidak ada perubahan terlihat — build dengan hover tanpa gerak. Kandidat terminal (lemah) 0,15 detik DITOLAK sebagai fill.
- Jawaban FAQ selain pertanyaan pertama (§11): tidak tertangkap — accordion dibangun tanpa jawaban untuk pertanyaan lain, tanpa jawaban yang dikarang.
- Panel stat kecil berwarna di hero (§12): tidak ada angka/teks stat yang tertangkap — tidak dibangun.
- Tidak ada modal cookie di situs ini.
