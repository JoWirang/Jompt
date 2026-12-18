# Laporan Beda — Meridian Studio 23 (gabungan No. 756)

Perbandingan antara situs asli (laporan inspeksi batch 112) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Bar pengumuman | "SMUT FRIDAY: 50% OFF FOREVER" di bar sempit atas (pengumuman situs, bukan cookie) | Dibangun sebagai bar statis | Tidak |
| 2 | Homepage | Header | Wordmark besar di tengah, link kecil di kiri/kanan, tombol pill oranye-merah "BROWSE" di kanan atas; header tetap di atas saat scroll | Dibangun apa adanya; header sticky | Tidak |
| 3 | Homepage | Hero | "Your fantasy, uncensored." + paragraf + "START LISTENING" + "DISCOVER NOW", teks krem pucat besar di kiri, foto besar di kanan | Dibangun apa adanya; foto diganti placeholder berlabel "[GAMBAR — foto hero]" | Tidak |
| 4 | Homepage | Grid story-cover | "New Releases" / "SEE ALL" / "The Ticket 1: Greece" / "Avalon Academy 4: Forbidden" / "Popular on Meridian Studio 23" / "Lecture Me 1: Extra Credit" / "874,102 plays" / "Top stories" / "The Highlander" / "22 Chapters" | Dibangun apa adanya; sampul diganti placeholder berlabel "[GAMBAR — sampul …]" | Tidak |
| 5 | Homepage | Section daftar email | "STAY IN TOUCH" / "Never miss a moment" / "New stories drop weekly in the Meridian Studio 23 app! Sign up to make sure you don't miss out." / "Email" / "NOTIFY ME" | Dibangun apa adanya; input statis tanpa fungsi kirim | Tidak |
| 6 | Homepage | Section tag | "SOMETHING FOR EVERYONE" | Dibangun apa adanya | Tidak |
| 7 | Homepage | Section unduh aplikasi | "LISTEN IN THE APP" / "START LISTENING" / "DOWNLOAD ON THE APP STORE" / "GET IT ON GOOGLE PLAY" / "Or listen to Meridian Studio 23 on any browser." + gambar ponsel | Dibangun apa adanya; gambar ponsel diganti placeholder berlabel "[GAMBAR — ponsel dengan aplikasi Meridian Studio 23]" | Tidak |
| 8 | Homepage | Footer | Empat kolom link + "START LISTENING" + "Tiktok" / "Instagram" / "Twitter" + "Privacy Policy" / "Terms & Conditions" + "©2026 Meridian Studio 23 Inc. All Rights Reserved" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Hover BROWSE / ABOUT US | Tidak ada perubahan terlihat (dua kali hover); CSS terminal berkata hover BROWSE opacity 0.8 | Tanpa perubahan saat hover (mengikuti observasi browser); kontradiksi dicatat dua arah di §11 spec | Tidak — kontradiksi, bukan kesalahan build |
| 10 | Homepage | Animasi (§8A) | 0/4 Terverifikasi; semua BELUM, durasi "tidak tercatat" | Statis, tanpa durasi animasi; nilai terminal (nav 1s/0.8s, hero fade 1s, reveal 0.5s) tidak dipakai di build | Tidak — §8A BELUM |
| 11 | About | View /about | "Stories made by women—for everyone." / "We're building an inclusive universe of erotic audio stories, where the female gaze is always front and center. Curious? Keep reading." / "WHAT WE DO" / "WHO WE ARE" | Dibangun sebagai view terpisah di file yang sama (tombol "ABOUT US" membuka view About) | Tidak |
| 12 | About | Isi di bawah "WHAT WE DO" / "WHO WE ARE" | Tidak tertangkap di screenshot | Tidak dibangun | Tidak — tidak teramati |

## Yang tidak bisa direplika (dan kenapa)

- Tidak ada banner cookie / dialog cookie / pop-up yang terlihat di situs ini — tidak ada yang perlu dicatat.
- Judul lengkap "Avalon Academy 4: Forbidden" — terpotong di satu tampilan screenshot; dibangun apa adanya sesuai teks yang tertangkap.
- Isi di bawah heading "WHAT WE DO" dan "WHO WE ARE" di halaman About — tidak tertangkap di screenshot; tidak dibangun.
- §8A 0/4, BELUM, durasi "tidak tercatat" — tidak ada stand-in durasi pada situs ini; nilai terminal tetap terminal-only.
