# Laporan Beda — Chronicle Nine Digital (gabungan No. 779)

Perbandingan antara situs asli (laporan inspeksi batch 116) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "Chronicle Nine Digital", timer "2972:10:57:33" naik per detik, "Work", "Feed", "Studio", "Contact", lingkaran hitam berisi empat titik putih | Dibangun apa adanya; timer sebagai jam JS asli dari nilai awal 2972:10:57:33 | Tidak |
| 2 | Homepage | Timer (§8A r1) | Timer naik per detik, format HARI:JAM:MENIT:DETIK | Jam JS asli, setInterval 1000 ms, 1 detik per tick (fill terminal) | Tidak — fill diterapkan |
| 3 | Homepage | Hero video | Area video full-width nyaris hitam; video tidak main, frame hitam dengan gugusan kecil lampu putih | Placeholder berlabel [VIDEO hero — frame hitam, video tidak main] | Tidak |
| 4 | Homepage | Wordmark + fakta | Wordmark raksasa "Chronicle Nine Digital"; "Established" 2018.08.05, "Location" Stavanger, Norway, "Employees" 11, "Clients" 66 | Dibangun apa adanya | Tidak |
| 5 | Homepage | Intro + Services | Paragraf studio, "Creating forms that last.", "Echo the heart of businesses.", Services termasuk "Digitial experiences" (typo asli) | Dibangun verbatim, typo "Digitial" dipertahankan | Tidak |
| 6 | Homepage | Feed | 8 kartu update (Jidu, PhysicsX, Hive, Oscarhof, Visuelt jury, Norsmaterials, Starflow, Ways Into Practice) beserta tanggal dan deskripsi | Dibangun apa adanya; teks terpotong ("…co-founded by Baidu and automa…", teks Hive) tidak dilengkapi; video kartu sebagai placeholder berlabel | Tidak |
| 7 | Homepage | Work (§8A r2) | Item Work ("amina", "Ouch", "XYZ book", "AutoStore") tampil pucat lalu penuh saat masuk view | Item mulai opacity 0,2 lalu penuh (0,3 detik) via IntersectionObserver (fill terminal) | Tidak — fill diterapkan |
| 8 | Homepage | Work — isi | 6 proyek: amina, Strutt, Ouch, XYZ book, AutoStore, Hamran, beserta tagline dan daftar layanan | Dibangun apa adanya | Tidak |
| 9 | Homepage | Hover nav (§8A r3) | Link yang di-hover bergaris bawah ("Studio" dan "Work" terlihat bergaris bawah) | Underline hover dibangun; durasi tidak diklaim (§8A r3 BELUM) | Tidak — §8A r3 BELUM |
| 10 | Homepage | Video (§8A r4) | Video hero/feed tidak main (frame hitam) | Placeholder berlabel, bukan video yang berpura-pura main | Tidak — §8A r4 BELUM |
| 11 | Homepage | Footer | "Reach out", "hello@chronicleninedigital.example", "+47 952 57 465", "Online", "Facebook", "Instagram", "LinkedIn", "© Chronicle Nine Digital", "2018 - 2026", wordmark raksasa terpotong | Dibangun apa adanya | Tidak |
| 12 | /work/ | Halaman kedua | "Browse all work below.", "Creating forms that last.", "Echo the heart of businesses.", "NORS materials" dan "Ouch" terlihat sebagian di tepi, gambar Strutt di tengah | Dibangun sebagai view terpisah di file yang sama | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Isi video hero dan video feed — video tidak main di browser observasi, tidak ada frame isi yang terlihat; build hanya placeholder berlabel.
- Teks feed yang terpotong di screenshot ("A comprehensive brand evolution video for Jidu, an automotive company co-founded by Baidu and automa…" dan teks Hive yang berakhir di tengah kalimat) — kelanjutannya tidak terlihat, tidak dilengkapi.
- Hover underline nav (§8A r3, BELUM) dan video (§8A r4, BELUM): durasi tidak tercatat — build menampilkan efek hover-nya (underline muncul) tanpa mengklaim durasi; nilai terminal (underline tanpa transisi; fade video 350 ms adalah fade pemuatan) hanya ada di section INSPEKSI TERMINAL prompt.
- Tidak ada cookie banner / pop-up / modal yang terlihat di situs ini — tidak ada yang tidak dibangun karena itu.
- Tampilan selain desktop — not verified, tidak dibangun.
- FILL yang diterapkan: §8A r1 — timer 1 detik per tick (setInterval 1000 ms, format HARI:JAM:MENIT:DETIK); §8A r2 — item Work pucat (opacity 0,2) → penuh, 0,3 detik.
