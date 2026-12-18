# Laporan Beda — Fieldnotes Works (gabungan No. 937)

Perbandingan antara situs asli (laporan inspeksi batch 148) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero | Identik di kedua load, tanpa gerak | Dibangun statis, tanpa animasi load | Tidak — §8A r1 BELUM |
| 2 | Homepage | Link navigasi saat scroll | Warna link berubah biru untuk section yang sedang terlihat ("Home", lalu "About"/"Credentials", lalu "Contact") | Link nav adalah anchor ke section di halaman yang sama; warna biru hanya saat hover (instant swap) | Tidak — §8A r2 BELUM (scroll-driven) |
| 3 | Homepage | Hover tombol portfolio / "Home" | Perubahan warna ke biru saja, tanpa gerak (instant swap) | Hover berubah warna ke biru tanpa transisi | Tidak — §8A r3 BELUM |
| 4 | Homepage | Player SoundCloud / YouTube | Tidak diputar, tidak ada perubahan frame yang teramati | Dibangun statis sebagai placeholder berlabel (tidak diputar) | Tidak — §8A r4 BELUM |
| 5 | Homepage | Judul situs | "Fieldnotes Works" (judul situs sendiri); nama daftar "Creative Social Services" berbeda | Dibangun dengan judul situs "Fieldnotes Works" | Tidak — §11 |
| 6 | Homepage | Hero | "CREATIVITY FOR Fieldnotes Works & Fieldnotes Works SERVICES" / "SELF EXPRESSION & ENJOYMENT THROUGH CREATIVITY, WHETHER THAT BE THROUGH WRITING, MUSIC, DESIGN, ADVERTISING OR MARKETING." / foto tiga orang dengan tangan terangkat saat matahari terbenam | Dibangun apa adanya; foto sebagai placeholder berlabel | Tidak |
| 7 | Homepage | Services | "SERVICES OFFERED", "- Guitar & Songwriting", "- Web Design", "- Advertising Skills", "- Marketing Skills", "- Creative Writing", "- Creative Expression" | Dibangun apa adanya | Tidak |
| 8 | Homepage | About | "ABOUT KEN 'DUNCAN' Fieldnotes Works - MAH", "Hi I'm Ken or my friends know me as Duncan (long story). I am a qualified Fieldnotes Works & Social Services Worker.", "I live in Fieldnotes Works now and would love to help your clients and consumers express themselves through creativity.", "EXPLORE THEIR ARTISTIC SIDE" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Credentials | "MY CREDENTIALS", "I HAVE BEEN WORKING IN THE SOCIAL SERVICES SINCE 2003", surat referensi: "St Vincent de Paul Society", "The Rotary Club of Perth", "PASSAGES resource centre", "To Whom It May Concern", "RE: DUNCAN MAH", "Rod Mapstone Manager", "September 2004" | Dibangun apa adanya; surat sebagai kotak berlabel | Tidak |
| 10 | Homepage | Lagu / media | "SONGS I'VE WRITTEN & IN THE MEDIA", "The Scrap Book", "7 Years", "219 plays", "5:58", "Flow Lines", "INTERVIEW IN MAG", "NSW Fieldnotes Works WORK AWARD FOR A CREATIVE TRAINING PROGRAM I CO-FOUNDED", "ARTICLE ABOUT THE PROGRAM", "Angels4Olivia Double", "Duncan Mah", "23 subscribers", "Watch on YouTube" | Dibangun apa adanya; player statis berlabel | Tidak |
| 11 | Homepage | Web design portfolio | "MY WEB DESIGN PORTFOLIO", "I HAVE A MASTERS IN BUSINESS MAJORING IN MARKETING FROM THE UNIVERSITY OF SYDNEY", "I'M ALSO ON THE BOARD OF JUDGES FOR THE INTERNATIONAL SUMMIT CREATIVE AWARDS", "JUDGES PROFILE HERE >" | Dibangun apa adanya | Tidak |
| 12 | Homepage | Penutup / kontak | "CREATIVITY & EXPRESSION FOR ALL", "PAYMENT IS SIMPLY WHAT YOU GENERALLY DO WITH OTHER CREATIVE PROFESSIONALS YOU CONTRACT TO HOLD WORKSHOPS", "CONTACT ME", "hello@fieldnotesworks.example", "Contact Me", "Full Name*", "Email Address*", "Message", "Send" | Dibangun apa adanya; form statis (tidak mengirim) | Tidak |
| 13 | /advertising-marketing-portfolio | Halaman kedua | "Advertising & Marketing Portfolio", "Energizer", "Client: Energizer", "Project: Energizer", "In 1997 I helped launch the Energizer brand into Australia", "View Project", dua area gambar kosong/pending | Dibangun sebagai view kedua di file yang sama; dua area gambar sebagai kotak kosong berlabel | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Teks verifikasi form kontak (hanya di page data, tidak terlihat di screenshot) — tidak dikutip, tidak dibangun (§11, §12).
- Dua area gambar di halaman Portfolio kosong/pending di capture — dibangun sebagai area kosong berlabel, bukan gambar (§11).
- Foto hero dan surat referensi adalah gambar asli situs — build memakai placeholder berlabel.
- Player SoundCloud/YouTube (§8A r4, BELUM) — dibangun statis, tidak diputar.
- Tidak ada cookie banner, pop-up, atau chat widget di situs ini.
- Tidak ada link privacy situs yang terlihat di screenshot homepage; satu-satunya teks privacy yang terlihat adalah "SoundCloud privacy policy" di dalam embed SoundCloud.
