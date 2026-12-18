# Laporan Beda — Note & Type Digital (gabungan No. 439)

Perbandingan antara situs asli (laporan inspeksi batch 48 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Wordmark putih huruf kecil "Note & Type Digital"; nav serif teal muda "Episodes", "Highlights", "Ideas", "Talent" | Sama, verbatim | Tidak |
| 2 | Homepage | Hero | Latar gelombang bawah laut teal gelap; kartu besar gelap membulat dengan masker snorkel di tepi atas: "Note & Type Digital is the" / "best design podcast" (teal muda) / "(and it's not even close)" miring / "Henry Modisett" / "perplexity" / ikon platform YouTube (merah), Spotify (hijau), Apple Music (ungu), X/Twitter (biru) | Sama, verbatim; masker snorkel dan foto berupa placeholder berlabel | Tidak |
| 3 | Homepage | Kartu foto hero | Kartu foto miring wanita pirang, pill "▶ Latest episode", "How Google designs for AI at scale" [terpotong], "with Rhiannon Bell" | Sama, verbatim, [terpotong] tidak dilengkapi; foto berupa placeholder berlabel | Tidak |
| 4 | Homepage | Learn from the best | "Learn from the best", "Each episode unlocks knowledge from designers and leaders at today's top teams", 6 gelembung talent, logo "Linear", "loom", "Figma", "DOORDASH", "Webflow" | Sama, verbatim; foto talent berupa placeholder berlabel | Tidak |
| 5 | Homepage | Newsletter atas | "Join 12,000+ designers" / "Get our weekly breakdowns" / field "hello@notetypedigital.example" + "✓" (tidak diisi) | Sama, verbatim; field non-fungsional (tidak mengirim ke mana pun) | Tidak |
| 6 | Homepage | Recent episodes | 10 baris episode verbatim + tombol "All episodes"; testimoni "Note & Type Digital is the single most important factor in my growth" / "@notetypedigital" | Sama, verbatim | Tidak |
| 7 | Homepage | Recent ideas | 6 entri bertanggal verbatim + tombol "All ideas" | Sama, verbatim; thumbnail berupa placeholder berlabel | Tidak |
| 8 | Homepage | Host | "Hey, I'm Ridd 👋", dua paragraf, field email kedua "hello@notetypedigital.example" + "✓" dan "Join 10,000+ designers", kartu miring Figma Academy ("Want to learn advanced design tactics?" / "I'm also the creator of Figma Academy where 5,000+ designers and the top teams train" / "Learn more →") | Sama, verbatim; field non-fungsional; angka 10,000+ dipertahankan apa adanya (berbeda dari 12,000+ di atas) | Tidak |
| 9 | Homepage | Testimoni penutup | "I've been binging Note & Type Digital lately and the quality is nuts" ("quality is nuts" hijau), "Literally the only show about design I watch", "Eugene Fedorenko" | Sama, verbatim | Tidak |
| 10 | Homepage | Footer | "hello@notetypedigital.example" / "© Note & Type Digital 2026", ikon sosial YouTube, Spotify, Apple, Twitter | Sama, verbatim | Tidak |
| 11 | Homepage | Animasi §8A | 0/4 terverifikasi — hover row glow satu frame, scroll, hover tidak dites, reload; semua BELUM, durasi tidak tercatat | Tanpa animasi; tidak ada gerakan yang ditambahkan | Tidak |
| 12 | Homepage | Cookie banner | Tidak ada banner cookie yang terlihat | TIDAK dibangun | Tidak |
| 13 | Episodes | Layout | Sama seperti homepage; tidak ada heading Episodes yang berbeda yang terbaca; hanya nav "Episodes" putih/tebal sebagai aktif | View kedua dalam file yang sama, layout sama, nav "Episodes" aktif | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Dua angka subscriber berbeda, dicatat dua arah tanpa direkonsiliasi: "Join 12,000+ designers" (atas) vs "Join 10,000+ designers" (host). Keduanya dibangun di posisinya masing-masing, apa adanya.
- Tagline "Where designers never stop learning" tidak terbaca di screenshot mana pun — HANYA §12, tidak dibangun.
- Foto potret, foto talent, dan thumbnail kartu ide berupa placeholder netral berlabel — thumbnail kartu ide gelap/blur dan sebagian besar tidak terbaca di screenshot.
- Teks [terpotong] ("How Google designs for AI at scale", "Fons Mans / Branding", "Designing 6 months into the future at OpenAI / Ed Bayes / Design Lead for Codex/ChatGPT Work") tidak dilengkapi.
- Tidak ada durasi CSS sama sekali di situs ini (Framer/JS-driven) — hover glow, scroll, hover nav, reload: semua "tidak tercatat".
- Judul halaman (title tag) tidak dikutip verbatim dalam laporan — tidak dikarang.
- Tidak ada banner cookie yang terlihat di situs ini — tidak ada yang dibangun.
