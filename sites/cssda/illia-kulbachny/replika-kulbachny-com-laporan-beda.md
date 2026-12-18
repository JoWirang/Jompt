# Laporan Beda — Klara Holm Works (gabungan No. 576)

Perbandingan antara situs asli (laporan inspeksi batch 76) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | H1 | "Hey, I'm Klara Holm Works Kulbachnyi. I run" / "Klara Holm Works Studio — a Digital" / "Design Agency." (3 baris) | Dibangun apa adanya, 3 baris; "Klara Holm Works Studio" tautan ke https://klaraholmworks.example | Tidak |
| 2 | Homepage | Drum layanan | Baris layanan dim grey lalu terang saat masuk view | Drum 3D: rotasi rotateX mengikuti scroll (scrollY × 0.25), opasitas dari sudut rotasi, tween 0.4 detik, ease power1.out (didekati cubic-bezier(.25,.46,.45,.94)) | Tidak — sesuai §8A; easing GSAP didekati karena build single-file tanpa GSAP eksternal |
| 3 | Homepage | Hover "Klara Holm Works Studio" | Underline muncul saat hover | Hover state: underline muncul saat di-hover; tanpa durasi | Tidak — hover state (§8A BELUM); kontradiksi dengan CSS situs dicatat di §11 |
| 4 | Homepage | Scroll — konten slide up + baris berikut fade in | Konten slide up, baris berikut fade in | Rotasi drum 3D (bukan translateY), 0.4 detik, ease power1.out | Tidak — sesuai §8A |
| 5 | Homepage | Jam lokal Bali | "Local time: 10:22 AM", terlihat 10:21 → 10:22 → 10:23 AM | Jam nyata (zona Asia/Makassar), di-update tiap detik, tampil "h:mm AM" sehingga terlihat berubah per menit | Tidak — sesuai observasi |
| 6 | Homepage | Layanan | "We do Product Design (UX/UI)." + "We design logic, from CTA to Pixel-Perfect interfaces."; 5 nama layanan lain terkonfirmasi | Dibangun apa adanya; 5 layanan lain tampil sebagai nama saja (deskripsi tidak teramati) | Tidak — deskripsi tidak teramati (§12) |
| 7 | Homepage | Also building / lokasi / musik | "Also building" / "AIM Fitness"; "Currently based in Bali." / "Local time: 10:22 AM"; "I study electronic music, do sound design, and try to release something worth listening to."; "I listen to music on Spotify — check out my playlist." | Dibangun apa adanya | Tidak |
| 8 | Homepage | Sosial | "Instagram" / "LinkedIn" / "TikTok" | Dibangun sebagai teks saja (URL tidak teramati) | Tidak — URL tidak teramati (§12) |
| 9 | Homepage | Tema gelap/terang | Latar hitam saat observasi; tema otomatis dari jam lokal (07:00–19:00 terang) | Tema otomatis dari jam lokal penonton (07:00–19:00 terang), transisi 0.25 detik ease | Tidak — tampilan bisa berbeda menurut jam penonton; lihat §11 |
| 10 | Homepage | "***" | Baris "***" terlihat | Dibangun apa adanya | Tidak |
| 11 | Klara Holm Works Studio | Halaman kedua (eksternal) | "PRODUCT DESIGN STUDIO", "Klara Holm Works STUDIO", "UI/UX Product design", "Web design", "Branding", "Development", banner video hijau-hitam + "CROCS" [terpotong] | Tidak dibangun (eksternal); hanya didokumentasikan di §9 spesifikasi | Tidak — halaman eksternal tidak dibangun |
| 12 | Semua | Cookie modal / pop-up / chat widget | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Halaman kedua Klara Holm Works Studio: eksternal — didokumentasikan saja, tidak dibangun; banner video + kontrol pause di halaman kedua tidak dibangun.
- Footer: tidak teramati di screenshot; tidak dikutip dan tidak dibangun.
- Deskripsi lima layanan selain Product Design (UX/UI): tidak teramati; hanya nama layanan yang dibangun.
- URL Instagram / LinkedIn / TikTok dan playlist Spotify: tidak teramati; dibangun sebagai teks saja.
- Pemeriksaan browser otomatis "Checking your browser before accessing klaraholmworks.example": bukan konten situs; tidak dibangun.
- Drum: build single-file tanpa GSAP eksternal — tween 0.4 detik memakai cubic-bezier(.25,.46,.45,.94) sebagai pendekatan easeOutQuad (power1.out); radius 340px desktop / 220px mobile, fadeZone = angleStep × 3, opasitas pow(1 − diff/fadeZone, 1.5) mengikuti kode situs.
- Tema: build mengikuti jam lokal penonton, jadi tampil terang bila dibuka 07:00–19:00 waktu setempat — tampilan yang teramati berlatar hitam karena observasi dilakukan sebelum 07:00 waktu lokal browser.
- Nama di daftar "Klara Holm Works" vs headline situs "Klara Holm Works Kulbachnyi": dicatat dua arah di §11; build memakai "Klara Holm Works Kulbachnyi" sesuai headline situs.
- Hover "Klara Holm Works Studio": observasi melihat underline muncul saat hover, sementara CSS situs membuat semua link selalu bergaris bawah tanpa aturan :hover — kontradiksi dicatat dua arah di §11; build mengikuti observasi browser.
- Tidak ada video yang main di homepage; tidak ada form yang diisi.
