# Laporan Beda — Craft Cohort Press (gabungan No. 594)

Perbandingan antara situs asli (laporan inspeksi batch 79) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hover "World Atlas" | Garis gelombang biru tipis muncul di bawah "Places that stay with you." | Hover state: garis biru tipis muncul di bawah "Places that stay with you."; tanpa durasi | Tidak — hover state (§8A BELUM), tanpa durasi |
| 2 | Homepage | Hover "Stories" / "The Pack" | Tidak ada perubahan di kedua pass | Tidak ada efek hover pada kedua entry itu | Tidak — sesuai §8A |
| 3 | Homepage | Scroll — kartu cerita + section arsip | Konten slide/fade in saat masuk view | Section fade-in saat masuk view, opacity 0.4 detik (delay 0.1 detik), transform 0.6 detik | Tidak — sesuai §8A |
| 4 | Homepage | Portal Han | Klip pembuka 8 detik diputar, timer 00:00→00:01/00:08 + "Continue opening" / "Skip animation" | Frame placeholder berlabel "Video placeholder — klip pembuka portal Han, 8 detik" dengan timer JS nyata 0→8 detik (mulai saat portal masuk view) + tombol "Continue opening" / "Skip animation" yang menghentikan timer di 00:08 | Tidak — sesuai §8A (8 detik, timer di layar) |
| 5 | Homepage | Load hero | Tidak ada gerakan di hero still | Hero statis | Tidak — sesuai §8A |
| 6 | Homepage | H1 + tagline | "RAUK–Craft Cohort Press" / "AN ILLUSTRATED DARK FANTASY UNIVERSE" / "Extraordinary lives. Worlds waiting beyond." | Dibangun apa adanya | Tidak |
| 7 | Homepage | Entry hero | "LIVES UNFOLDING / STORIES" [terpotong] / "BEYOND THE THRESHOLD / WORLD ATLAS" / "Places that stay with you." / "A LIFE SHARED / THE PACK" / "Three wills. One bond." | Dibangun apa adanya; "LIVES UNFOLDING / STORIES" dikutip apa adanya dengan penanda [terpotong] | Tidak — teks terpotong tidak dilengkapi (§12) |
| 8 | Homepage | Teks tertutup panel cookie | "THE THREEFOLD [terpotong]", "[terpotong]arry the rite.", "[terpotong]hoose a life together.", "THERE IS MORE TO DISCOVER. [terpotong]", "[terpotong] OPEN THE WAY.", "[terpotong] Meet its people. Cross into their world." | Dibangun HANYA sampai bagian yang terlihat, dengan penanda [terpotong]; bagian tersembunyi tidak dibangun | Tidak — bagian tersembunyi tidak dilengkapi (§12) |
| 9 | Homepage | Kartu cerita | "02" "THE IRON CONCORD" / "03" "THE VEILED ASCENTS" / "04" "THE PACK" | Dibangun apa adanya; gambar kartu diganti placeholder berlabel "[Gambar] …" | Tidak — placeholder berlabel (§11) |
| 10 | Homepage | Panel featured | "THE MOMENT TO LET GO" / "A failing machine. A choice made in the air." / "ILLUSTRATED STORY" / "KAERYN AERVHEN · CAELVAR" / "CRYSTAL VEILS INSTITUTE" / "EXPLORE CAELVAR" / "THE ROAD BEYOND THE PROMISE" / "JOURNEY · KHEMETRA" | Dibangun apa adanya; ilustrasi diganti placeholder berlabel | Tidak |
| 11 | Homepage | Portal Sten / Søren | "STEN / CHARACTERS" "Meet the men behind the bond." "Hover or click the image to open." "Open portal →" "Enter Characters →" / "SØREN / WORLD ATLAS" "Cross into Veyrath." "Open portal" "Enter World Atlas" | Dibangun apa adanya; gambar portal diganti placeholder berlabel | Tidak |
| 12 | Homepage | "Three wills. Three thresholds. Your way in." / "Close all portals ↺" | Teks terlihat | Dibangun apa adanya | Tidak |
| 13 | Homepage | Prolog | "PREFER A PROLOGUE? · EPISODE ZERO" / "THE RAUK REMEMBERS" / "Some fortresses protect those who live within." / "The Rauk remembers them." / "Enter the prologue →" | Dibangun apa adanya | Tidak |
| 14 | Homepage | Footer | "TIME" "The Great Reckoning" / "Explore the archive" / "Pinterest" "DeviantArt" / "Legal" / "Analytics preferences" / "Sound on" / "Back to top" / "© Rauk–Craft Cohort Press · The living archive" | Dibangun apa adanya; "Sound on" hanya teks, tanpa audio | Tidak |
| 15 | Homepage | "Sign in" | Link ada di header, tidak dipakai | Dibangun sebagai teks header saja, tanpa flow login | Tidak |
| 16 | Stories | Halaman kedua | H1 "EVERY MARK HAS A BEGINNING." / eyebrow "IMMERSIVE STORIES" / "Move through full-screen narrative experiences shaped by living magic, ancient mysteries, and bonds that leave marks." / kartu featured "A KAERYN AERVHEN STORY / 11 SCENES" / "THE MOMENT TO LET GO" / "A flight above Dravosk becomes a choice made in the air." / "Read the story →" / header "Stories" bergaris bawah emas | Dibangun sebagai view kedua (klik "Stories" di header, entry "STORIES" di hero, atau "All stories →"); gambar hover-bike diganti placeholder berlabel | Tidak — dibangun sebagai view kedua |
| 17 | Semua | Panel cookie | Panel kecil gelap kiri bawah, teks "Your measurement choices" + tombol "Decline optional" / "Allow both" / "Save selection" / "About these choices" | TIDAK dibangun di build; teks dicatat di §12 saja | Tidak — panel cookie tidak pernah direplika |
| 18 | Semua | Entry hero "Characters" | TIDAK terlihat di screenshot ("THOSE YOU WILL MEET / Characters / Every life has its own gravity.") | TIDAK dibangun sebagai entry hero; "Characters" hanya muncul sebagai teks navigasi header "Characters ∨" yang terlihat | Tidak — entry tidak teramati (§12) |

## Yang tidak bisa direplika (dan kenapa)

- Klip portal Han: video asli 8 detik (`han-portal.mp4`) tidak bisa dipakai tanpa aset eksternal; build memakai frame placeholder berlabel dengan timer JS nyata 0→8 detik + tombol "Continue opening" / "Skip animation" — sesuai §8A baris 4 (8 detik, timer di layar).
- Gambar/ilustrasi (hero, kartu cerita, portal, featured story, hover-bike di atas kota merah): tidak ada aset gambar yang dipakai; build memakai placeholder berlabel "[Gambar] …" yang statis.
- Teks yang tertutup panel cookie: dikutip hanya bagian yang terlihat; bagian tersembunyi tidak dilengkapi dari page data (§12).
- Entry hero "Characters": tidak terlihat di screenshot; tidak dibangun sebagai entry hero (§12).
- Panel cookie: teks dicatat di §12 saja, tidak dibangun.
- "Sound on": hanya teks, tanpa audio dan tanpa elemen `<audio>`.
- "Sign in": hanya teks header, tanpa flow login.
- Tidak ada harga; tidak ada form yang diisi.
