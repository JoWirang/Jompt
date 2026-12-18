# Laporan Beda — Freja Lind Group (gabungan No. 758)

Perbandingan antara situs asli (laporan inspeksi batch 112) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Header minimal: potret kecil + "Gu" di kiri, "Home" / "About" / "Let's talk" di kanan atas | Dibangun apa adanya; potret diganti placeholder berlabel "[GAMBAR — potret Freja Lind Group]" | Tidak |
| 2 | Homepage | Hero | "I'm Freja Lind Group" + "a designer and founder in Barcelona, crafting products that help people get things done — with care, and a lot of pixels." + "Let's talk →" + "See my work ↓" + "My approach to product design isn't about chasing trends — it's about helping people, and businesses, get things done." | Dibangun apa adanya | Tidak |
| 3 | Homepage | Kolom Currently / Previously | "Currently" / "Principal Designer at Cloudfloat" / "Previously" / "Founder at Incomee — acquired in 2024" / "Lead → Design Manager at Docplanner" | Dibangun apa adanya | Tidak |
| 4 | Homepage | Selected work | 7 kartu proyek (Cloudfloat, Incomee, Freelancer, Docplanner, Stuart, Mesa, Gfresh) masing-masing dengan gambar pastel besar + judul + deskripsi + peran | Dibangun apa adanya; gambar diganti placeholder berlabel "[GAMBAR — panel …]" dengan warna pastel bernama | Tidak |
| 5 | Homepage | About me / footer | "About me" / "It's" / "08:13" / "in Barcelona, where I'm based." / "You can find me on" / "Twitter" / "LinkedIn" / "email me" / "directly." / "© 2026 Freja Lind Group" | Dibangun apa adanya; jam "08:13" sebagai teks statis, BUKAN jam JS | Tidak |
| 6 | Homepage | Hover About / Let's talk | Tidak ada perubahan terlihat (dua kali hover) | Tanpa perubahan saat hover (mengikuti observasi browser); nilai terminal 0.15s tetap terminal-only | Tidak — §8A BELUM |
| 7 | Homepage | Kartu proyek muncul | Kartu muncul saat scroll; tidak ada gerak berwaktu yang terukur | Statis, tanpa animasi kemunculan; nilai reveal 0.6s DITOLAK untuk homepage (JS melewatinya di page-home) dan tidak dipakai di mana pun | Tidak — §8A BELUM |
| 8 | Homepage | Animasi (§8A) | 0/3 Terverifikasi; semua BELUM, durasi "tidak tercatat" | Statis, tanpa durasi animasi; carousel manual tanpa autoplay | Tidak — §8A BELUM |
| 9 | About | View /about | "Intro" / "I'm originally from Italy and currently living in Barcelona." / paragraf Incomee / paragraf Cloudfloat / "I'm a designer, no-code developer, and founder. I care deeply about crafting products that solve real problems and feel genuinely polished." / "Let's talk →" / "Experience" / "Principal Designer at Cloudfloat" / "2023 — Present" | Dibangun sebagai view terpisah di file yang sama (tombol "About" membuka view About) | Tidak |
| 10 | About | Isi di bawah "Experience" | Selain baris yang tercatat, tidak tertangkap di screenshot | Tidak dibangun | Tidak — tidak teramati |

## Yang tidak bisa direplika (dan kenapa)

- Jam footer "08:13" — SATU nilai yang teramati; dibangun sebagai teks statis, BUKAN jam JavaScript (preseden 728).
- Nilai reveal 0.6s (`.section--reveal`) — DITOLAK untuk homepage karena `initScrollReveal()` dilewati di `page-home`; tidak dipakai di build, spec, maupun prompt sebagai durasi homepage.
- Tidak ada banner cookie / dialog cookie / pop-up yang terlihat di situs ini — tidak ada yang perlu dicatat.
- §8A 0/3, BELUM, durasi "tidak tercatat" — tidak ada stand-in durasi pada situs ini.
