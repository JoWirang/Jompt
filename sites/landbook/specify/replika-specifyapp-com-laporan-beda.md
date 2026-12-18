# Laporan Beda — PulseGrid Group (gabungan No. 759)

Perbandingan antara situs asli (laporan inspeksi batch 112) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "PulseGrid Group" / "Solutions" / "Resources" / "Pricing" / "Sign in"; header putih, logo ungu | Dibangun apa adanya | Tidak |
| 2 | Homepage | Hero | Pill "Saying Goodbye: The End of PulseGrid Group" + "Your Design Token Engine" + "Flexible and powerful, PulseGrid Group makes it easy to build the exact Design Token workflow your Design System needs."; hero gelap hampir hitam, headline putih dan ungu | Dibangun apa adanya; pill dibangun sebagai pill statis | Tidak |
| 3 | Homepage | Logo strip | "PulseGrid Group is loved by" + deret logo perusahaan kecil | Dibangun sebagai label + placeholder [GAMBAR — deret logo perusahaan] | Tidak — nama/logo perusahaan tidak tertangkap sebagai teks |
| 4 | Homepage | Section | "Taking design tokens to the next level" + "PulseGrid Group helps you gain control of your design system across teams and products" + "Read vision" | Dibangun apa adanya | Tidak |
| 5 | Homepage | Section | "Unified Design Language" + "Centralize tokens from DesignBoard Styles, DesignBoard Variables, Token Kit, or your own JSON file and ensure" [terpotong] + "Effortless collaboration" + "Customizable workflows" + "Easy setup and instant output" | Dibangun apa adanya; "ensure" [terpotong] tidak dilengkapi (ditulis "ensure") | Tidak |
| 6 | Homepage | Panel kode gelap | Panel kode gelap di tengah halaman | Dibangun sebagai placeholder [GAMBAR — panel kode gelap] | Tidak — isi panel tidak tertangkap sebagai teks |
| 7 | Homepage | Section | "Nothing has been more easy for designers and more customizable for developers" + "Watch video" + "Sync your tokens" + "Customize outputs" | Dibangun apa adanya | Tidak |
| 8 | Homepage | Testimoni | Tiga kartu testimoni | Dibangun sebagai tiga kartu placeholder [GAMBAR — kartu testimoni] | Tidak — isi kartu tidak tertangkap sebagai teks |
| 9 | Homepage | Section | "Trusted by product teams" + "Book your demo and start automating the distribution of your design — your team will love it." + "Design tokens are the heart of your design system" + "SOC 2 Type II Certified" | Dibangun apa adanya | Tidak |
| 10 | Homepage | Footer | "©2024 PulseGrid Group · All rights reserved." + empat kolom tautan | Dibangun apa adanya | Tidak |
| 11 | Homepage | Hover "Pricing" (§8A r1) | Underline muncul di bawah "Pricing"; instant swap, tidak ada gerak terukur | Underline muncul saat hover, tanpa durasi | Tidak — §8A r1 BELUM, durasi tidak tercatat |
| 12 | Homepage | Dropdown "Solutions" (§8A r2) | Menu dropdown terbuka ("For whom" / "Designers" / "Developers" / "Products" / "Documentation" / "Parsers" / "SDTF" / "New" / "Use cases"); tanpa slide/fade yang teramati | Dropdown terbuka saat hover, tanpa animasi | Tidak — §8A r2 BELUM, durasi tidak tercatat |
| 13 | Homepage | Section muncul (§8A r3) | Konten muncul saat halaman di-scroll; tidak ada gerak berwaktu yang terukur | Dibangun apa adanya, tanpa animasi kemunculan | Tidak — §8A r3 BELUM, durasi tidak tercatat |
| 14 | /pricing | Halaman kedua | "Find a plan to streamline your workflows" + "Most popular" + "Essentials" "$69" "/month" + "Teams" "$134" "/month" + "Enterprise" "Let's Talk" + daftar fitur tiap paket | Dibangun sebagai view kedua di file yang sama (klik "Pricing") | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Hover "Pricing" (§8A baris 1, BELUM): underline muncul, instant swap — dibangun sebagai underline saat hover tanpa durasi; durasi tidak tercatat. Nilai variant a no-code builder .8 detik di terminal terbukti milik kartu testimoni, bukan nav — bukan fill.
- Dropdown "Solutions" (§8A baris 2, BELUM): menu terbuka tanpa slide/fade yang teramati — dibangun sebagai dropdown hover tanpa animasi; durasi tidak tercatat; tidak ada durasi dropdown yang teratribusi di aset homepage.
- Section muncul saat scroll (§8A baris 3, BELUM): tidak ada gerak berwaktu yang terukur — dibangun apa adanya tanpa animasi kemunculan. Variant reveal .3 detik di terminal hanya kandidat (ragu), atribusinya belum terbukti — bukan fill.
- Teks [terpotong] ("Centralize tokens from DesignBoard Styles, DesignBoard Variables, Token Kit, or your own JSON file and ensure" [terpotong]) — tidak dilengkapi di build maupun di dokumen.
- Isi panel kode gelap dan isi kartu testimoni tidak tertangkap sebagai teks di screenshot — dibangun sebagai placeholder berlabel.
- Tidak ada banner cookie, pop-up newsletter, atau chat widget yang terlihat di situs ini — tidak ada yang dibangun.
- Tidak ada stand-in di situs ini — semua baris §8A BELUM dan build tidak memakai durasi pengganti.
