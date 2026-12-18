# Laporan Beda — Threadline One (gabungan No. 772)

Perbandingan antara situs asli (laporan inspeksi batch 115) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Logo teal-hijau "Threadline One", navigasi gelap, "Log in" outline + "Sign up" solid teal | Dibangun apa adanya | Tidak |
| 2 | Homepage | Hero | "NEW" + "AI in user research: Your 2025 benchmark report is here." + "Test what users think, before you ship" + tombol "Sign up for free" / "Book a demo" + "No credit card required" + "4.5/5 rating" | Dibangun apa adanya; panel gambar diganti placeholder "[GAMBAR — layar survei dan test]" | Tidak |
| 3 | Homepage | Panel + logo | "Trusted by 320,000+ designers, marketers, researchers, and product leaders…" + panel 690,000+ partisipan + "Test your prototype" / "Start testing" | Dibangun apa adanya; baris logo diganti placeholder "[GAMBAR — baris logo perusahaan]" | Tidak |
| 4 | Homepage | How it works | 3 langkah bernomor + "Explore the platform" | Dibangun apa adanya | Tidak |
| 5 | Homepage | User insight | "User insight, at every stage" + 8 item tombol | Dibangun apa adanya; teks terpotong dibangun sebatas bagian yang terlihat | Tidak |
| 6 | Homepage | Testimonial | "Trusted by leading teams" + 4 kartu (RSPCA, Klarna, FORM, Nuna) | Dibangun apa adanya; kutipan terpotong dibangun sebatas bagian yang terlihat; foto diganti placeholder "[GAMBAR]" | Tidak |
| 7 | Homepage | Solutions (hijau pucat) | Heading "Solutions tailored for designers" + bullet + "Learn more" | Dibangun sebagai DROPDOWN klik (koreksi terminal), bukan rotasi — opsi: designers / marketers / product managers / researchers, default "designers"; bullet yang tampil adalah bullet designers yang teramati | Tidak — mengikuti koreksi terminal |
| 8 | Homepage | Template | "Skip starting from scratch" + kartu template + "See all templates" | Dibangun apa adanya; 5 judul template yang dikutip dibangun sebagai kartu (lihat §11 spec soal jumlah kartu) | Tidak |
| 9 | Homepage | Security | "Security & compliance your CTO will love" + 6 item | Dibangun apa adanya | Tidak |
| 10 | Homepage | CTA + footer | "Wondering what your users will say? Just ask" + footer teal + "© 2026 Threadline One." | Dibangun apa adanya; gambar award diganti placeholder "[GAMBAR — award]" | Tidak |
| 11 | Homepage | Tombol chat | Tombol chat bundar kecil kanan bawah | TIDAK dibangun; hanya di §12 spec | Tidak — aturan keras |
| 12 | Homepage | Cookie | Tidak ada banner cookie; tautan footer "Cookie settings" tidak diklik | Tidak ada banner yang dibangun | Tidak |
| 13 | /pricing | View kedua | "Plans and pricing" — Free $0 USD/month, Growth $166 USD/month, Enterprise "Talk to sales" | Dibangun sebagai view terpisah di file yang sama | Tidak |
| 14 | Homepage | Animasi §8A | r1 baris logo BELUM, r2 hover nav BELUM, r3 kartu testimonial BELUM — durasi "tidak tercatat" | Statis; dropdown hanya berganti saat diklik (bukan rotasi otomatis) | Tidak — §8A 0/3, tidak ada stand-in |

## Yang tidak bisa direplika (dan kenapa)

- Tombol chat kanan bawah — widget chat tidak dibangun (§12 saja).
- Foto/gambar (panel hero, logo perusahaan, gambar section, foto testimonial, gambar award) — diganti placeholder berlabel "[GAMBAR …]".
- Bullet section solutions untuk peran marketers / product managers / researchers — tidak teramati di screenshot; hanya bullet designers yang dibangun.
- Marquee baris logo 111.32s (terminal) — baris §8A BELUM, nilai tetap terminal-only, tidak dibangun sebagai gerak.
- §8A 0/3, semua BELUM, durasi "tidak tercatat" — tidak ada stand-in durasi pada situs ini.
