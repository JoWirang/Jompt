# Laporan Beda — UX Margin Journal Co (gabungan No. 582)

Perbandingan antara situs asli (laporan inspeksi batch 77) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load — preloader oranye-merah | Persentase naik ("60%", "99%", "100%", "21%", "59%"), pesan berganti ("Gathering crowd...", "Saving you a seat..."), layar terangkat | TIDAK dibangun sebagai counter live; hanya angka settled yang dicatat di §11 | Tidak — sesuai §8A (BELUM, loading counter) |
| 2 | Homepage | Load — bola hitam hero | Bola hitam muncul/menyebar di sekitar bentuk tengah (ada di sebagian screenshot, tidak ada di lainnya) | Bola-bola hitam dibangun statis di sekitar bentuk tengah empat lobus; tanpa durasi | Tidak — sesuai §8A (Terverifikasi, tidak tercatat) |
| 3 | Homepage | Scroll — section IDEA | Layar fade ke hitam, teks fade in, huruf spiral/berputar mengelilingi foto tengah | Section IDEA hitam dengan teks spiral lengkap verbatim + placeholder "[Gambar] Foto tengah IDEA"; spiral statis, tanpa durasi | Tidak — sesuai §8A (Terverifikasi, tidak tercatat) |
| 4 | Homepage | Scroll — VALUES | Heading blur saat scroll + kartu slide in horizontal | Heading + kartu dibangun; reveal blur/slide tanpa durasi terukur | Tidak — sesuai §8A (Terverifikasi, tidak tercatat) |
| 5 | Homepage | Scroll — ARCHIVE | Judul blur + foto bergerak parallax | Judul + kartu dibangun; parallax tidak dibangun dengan durasi (tidak terpetakan) | Tidak — sesuai §8A (Terverifikasi, tidak tercatat) |
| 6 | Homepage | Scroll — nav pill | Highlight oranye-merah bergeser ke section aktif (Event/Values/Archive) | Scroll-spy JS memindahkan highlight pill; transisi right 0.38 detik / left 0.5 detik (delay 0.09 detik) / opacity 0.25 detik | Tidak — sesuai §8A (TERPETAKAN) |
| 7 | Homepage | Hover link nav "Archive"/"Event" | Tidak ada perubahan visual yang jelas | Link nav tidak diberi perubahan hover yang terlihat | Tidak — sesuai §8A (BELUM) |
| 8 | Homepage | H1 + hero copy | "Where it all meets." ("meets." oranye-merah) + copy hero verbatim | Dibangun apa adanya; "meets." oranye-merah | Tidak |
| 9 | Homepage | Kartu Event/tiket | "TBA", "The next one is in the works.", "Get notified first", "Ticket's available soon" | Dibangun apa adanya; form newsletter statis, tidak diisi | Tidak |
| 10 | Homepage | VALUES | "(PLACE)" dan "(TIME)" lengkap; "(PEOPLE)" hanya "World-class th[inkers]" (terpotong) | "(PLACE)" dan "(TIME)" dibangun lengkap; "(PEOPLE)" dibangun apa adanya "World-class th[inkers]", tidak dilengkapi | Tidak — teks terpotong tidak dilengkapi (§12) |
| 11 | Homepage | ARCHIVE | Kartu "Female Product Lead", "Wed, 23 Sept 2026 · Lloyds Banking Group", "Is AI pushing women and underrepresented groups out of tech?" | Dibangun sebagai kartu expandable in-page (klik untuk expand, tanggal + judul talk yang sama, verbatim) | Tidak — expand in-page (§11) |
| 12 | Homepage | ABOUT / sponsor / CONTACT / footer | "Small rooms."; sponsor LLOYDS, CodeRabbit, monzo, FORMAT-3, Gale & Co.; blok CONTACT verbatim; footer verbatim + "UX Margin Journal Co" | Dibangun apa adanya | Tidak |
| 13 | Privacy Policy | Halaman kedua | Panel layar penuh di URL yang sama; "Last updated: November 2026", isi (01)–(11), "Format-3 Studio Ltd", hello@marginjournalco.example | Dibangun sebagai view kedua (klik "Privacy Policy" di footer); isi (01)–(11) sebagai penanda + section yang dikutip | Tidak — dibangun sebagai view kedua |
| 14 | Semua | Cookie modal / pop-up / chat widget | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Preloader: BELUM (loading counter) — tidak dibangun sebagai counter live; persentase dan pesan hanya dicatat di §11.
- Bola hero: Terverifikasi tapi durasi "tidak tercatat" — kandidat terminal `hero-arrive` 700ms milik kata H1, bukan bola, jadi tidak dipakai; bola dibangun statis.
- Spiral IDEA: Terverifikasi tapi durasi "tidak tercatat" — tidak ada keyframe spiral di CSS; teks spiral dibangun statis.
- Parallax ARCHIVE: Terverifikasi tapi durasi "tidak tercatat" — nilai blur/translate digerakkan JS per scroll, bukan durasi CSS; parallax tidak dibangun dengan durasi.
- Teks terpotong: "Bringing the best thinkers,", "Indu[stry-leading] voic[es]", "World-class th[inkers]", "Big [terpotong]" — tidak dilengkapi; dipakai teks lengkap yang teramati (spiral IDEA) atau dikutip apa adanya.
- Tiket TBA — tidak ada harga di situs ini.
- Tidak ada video yang main; tidak ada live clock; tidak ada form yang diisi; tidak ada halaman detail event terpisah.
