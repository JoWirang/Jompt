# Laporan Beda — Kestrel Studio 28 (kestrelstudio28.example)

- Nomor gabungan: 506 (DPS-500 #306), SiteInspire.
- Sumber: laporan inspeksi batch 62 (observasi live 28 Nov 2026) + inspeksi terminal batch 62.
- Build: `index.html` — satu file mandiri (CSS/JS inline, tanpa aset eksternal, tanpa gambar).

## Yang direplika

1. Preloader abu-abu dengan logo "S" putih dan tagline "French design specialist living in the Alps, crafting interfaces." yang memudar, lalu hero muncul (§8A No. 1).
2. Bar atas: "About" (kiri); "Email — TW — IG" dan "© 2023" (kanan).
3. Hero: "Interfaces designer, Creative Director at Metalab (16'—present). Co-founder of Deltaboard, a modular climbing hangboard." dan heading besar "Selected work" dengan "19' — present".
4. Sorare lengkap: dua paragraf deskripsi, daftar tim, "Agency / Metalab", "NFT & Sport", "2022", teks UI ponsel ("LIVE", "Contender", "123TH / 47,128", "456 pts", "All Star", "Rare", "GAME WEEK 578", "RANKING 27th", "POINTS 323 Pts"), dan caption "Branding work by Mack Steven".
5. Section Tenet, Fresco, Pitch, The Athletic, SkyView, Instacart, dan Intel GCP (termasuk seluruh teks grafik pemantau sistem Intel GCP) sebagai placeholder berlabel.
6. Footer: kutipan "You've made it this far...", counter "Distance scrolled" sebagai JavaScript nyata yang menghitung jarak scroll (angka awal 0, bertambah saat scroll), "7 selected projects", "58 images", "14 videos", daftar "More Clients", dan kontak "hello@kestrelstudio28.example".
7. About sebagai tampilan kedua di file yang sama (klik "About"; "Close" kembali ke homepage): "Designer", "89'—Present", "More Photos", intro (terpotong apa adanya), "Currently", "Get in touch", "Socials", "Read CV", "Let's connect", riwayat "Design" dan "Work — More", "Education", "Recognition", "Selected Work", "Work list", serta tumpukan foto potret miring yang bergeser saat scroll.
8. Pill putih "Work list ↑" fixed di kanan bawah; klik menggulir ke "Selected work".
9. Kontradiksi ejaan dipertahankan dua arah: "Deltaboard" di hero dan daftar "Work — More" About; "Deltboard" di baris "Currently" About.
10. Scroll reveal section proyek dan gambar (gambar bergerak beda kecepatan dari teks tidak direplika sebagai parallax terpisah; reveal masuk viewport direplika).

## Yang tidak direplika / berbeda

1. Semua gambar proyek adalah placeholder berlabel, bukan gambar asli.
2. Angka counter footer di build mulai dari 0 dan menghitung jarak scroll nyata pengguna; angka 66708 pixels adalah nilai yang teramati di screenshot observasi, bukan nilai awal build.
3. Durasi fade preloader dan reveal scroll di build adalah durasi placeholder build (0.5s) — bukan nilai terukur; semua sel Durasi/Easing §8A berisi "tidak tercatat" karena durasi tidak terukur dari CSS (animasi digerakkan GSAP/Webflow Interactions di JavaScript).
4. Nilai terminal `.project-bttn` 0.3s dan `.p-list-link` 0.6s TIDAK dipakai di build maupun di §8A — keduanya milik elemen lain, bukan pill "Work list"; nilai itu hanya tercatat di section INSPEKSI TERMINAL prompt.md dan §12 spec.
5. Kalimat intro About berakhir di "I stumbled upon design by" apa adanya (terpotong di observasi); tidak dilengkapi.
6. Kalimat SkyView dimulai dari "known as our circadian cycle" apa adanya (baris pertama terpotong di observasi); tidak dilengkapi.
7. Tenet, Fresco, Pitch, dan The Athletic hanya berisi nama proyek dan placeholder — tidak ada teks body yang teramati di observasi.
8. Reload yang kembali ke posisi scroll sebelumnya tidak direplika — itu perilaku bawaan browser, bukan animasi situs (§8A No. 5 BELUM TERAMATI).
9. Tidak ada banner cookie/consent di build — tidak ada yang terlihat di observasi.
10. Durasi animasi: §8A 3/5 terverifikasi (No. 1–3); No. 4–5 BELUM TERAMATI, semua durasi "tidak tercatat".
11. Hanya ukuran desktop yang diobservasi; tampilan lain tidak terverifikasi.
