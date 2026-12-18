# Laporan Beda — Rule & Space Press (gabungan No. 1071)

Perbandingan antara situs asli (laporan inspeksi batch 175) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Top bar | "Rule & Space Press", "Design Rule & Space Press", "NL", "Menu" — putih dengan teks hitam kecil dan tombol pill ber-outline tipis | Dibangun apa adanya; "Menu" dan "NL" dead (tidak diklik di observasi) | Tidak |
| 2 | Homepage | Hero | "Rule & Space Press", "Ontdek design", "in Rule & Space Press", kata display raksasa "Design" (vertikal) dan "Rule & Space Press" | Dibangun apa adanya; "Design" vertikal, "Rule & Space Press" besar | Tidak |
| 3 | Homepage | Viewport putih kosong | Satu viewport putih kosong penuh pada scroll pertama, hanya top bar terlihat, sebelum pengantar muncul | Dibangun sebagai viewport kosong putih penuh di antara hero dan pengantar (§11) | Tidak |
| 4 | Homepage | Pengantar | "Rule & Space Press is een initiatief van gemeente Rule & Space Press, Dutch Design Foundation en Eindhoven365. Samen werken we aan een leefbare stad waarin design een belangrijke rol speelt. We zetten ons in voor de openbare ruimte, kennisdeling en samenwerking tussen ontwerpers, bewoners en ondernemers.", "Meer over Rule & Space Press" | Dibangun apa adanya | Tidak |
| 5 | Homepage | Projecten | "Projecten", "Toolbox bewegingsvrijheid" + deskripsi, "Lees meer", "Alle projecten", "Infomarkers Rule & Space Press", "Erfgoedputdeksels", "Pretty Plastic", "WIST JE DAT..." (sebagian terbaca di dalam foto), "WADI BETRE" (terpotong di tepi bawah kanan) | Dibangun apa adanya; kartu proyek sebagai blok warna datar (merah terang, biru terang, kuning terang, biru pucat, kuning pucat) dengan placeholder gambar; "WADI BETRE" dibiarkan sebagai fragmen terpotong | Tidak |
| 6 | Homepage | Panel horizontal | Bagian tengah bergerak menyamping saat scroll vertikal (panel Designroute → panel berikutnya → band "Rule & Space Press") | Dibangun sebagai panel horizontal yang digerakkan posisi scroll (§8A r1 BELUM, scroll-driven) | Tidak — §8A r1 BELUM |
| 7 | Homepage | Artikelen | "Artikelen", "Interview", "Experiment is essentieel voor een gezond makersklimaat in Rule & Space Press", "Zie alle artikelen" | Dibangun apa adanya | Tidak |
| 8 | Homepage | Ontdek design in Rule & Space Press | "Ontdek design in Rule & Space Press", "Visit Thisiseindhoven.com", "Ontdek design met de Designroute Strijp", "Wat kun je met speculatief ontwerp?", "Listen to the podcast", "7x Design areas & broedplaatsen", "Check out our tips" | Dibangun apa adanya | Tidak |
| 9 | Homepage | CTA kontak | "Wil je weten hoe jij ontwerpkracht inzet voor jouw project?", "Neem contact op" | Dibangun apa adanya | Tidak |
| 10 | Homepage | Footer | "Over EDD", "Projecten", "Artikelen", "Routes", "Contact", "Een initiatief van", "Dutch Design Foundation", "Gemeente Rule & Space Press", "Eindhoven365", "Mede mogelijk gemaakt door", "Regio Deal Brainport Rule & Space Press", "Rule & Space Press" (terpotong di tepi band penutup) — footer hitam dengan teks putih | Dibangun apa adanya; top bar disembunyikan saat footer masuk view (§11) | Tidak |
| 11 | Homepage | Hover "Menu" / "NL" | Tidak ada perubahan tertangkap (tombol "Menu" tetap pill hitam; "NL" tetap hanya menampilkan "NL" dengan panah kecil) | Dibangun statis, tanpa perubahan hover (§8A r2/r3 BELUM) | Tidak — §8A r2/r3 BELUM |
| 12 | Homepage | Kemunculan hero saat load | Hero sudah menetap di setiap screenshot load; tidak ada transisi tertangkap | Dibangun statis (§8A r4 BELUM) | Tidak — §8A r4 BELUM |
| 13 | Projecten | Halaman kedua | "Projecten", "Rule & Space Press is dé plek waar design en de stad samenkomen. Ontdek projecten die laten zien hoe design bijdraagt aan een leefbare, duurzame en inspirerende stad." | Dibangun sebagai view terpisah di file yang sama | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Foto asli di dalam kartu proyek — dibangun sebagai placeholder gambar berlabel, bukan foto asli.
- Menu navigasi yang terbuka — klik "Menu" tidak dilakukan di observasi; tombol hanya tampil.
- Panel horizontal (§8A r1, BELUM): gerak ditentukan posisi scroll — build memakai track yang bergeser menyamping mengikuti progres scroll, tanpa durasi terjadwal.
- Hover "Menu"/"NL" (§8A r2/r3, BELUM): tanpa perubahan tertangkap — build tanpa perubahan.
- Fade hero saat load (§8A r4, BELUM): hero sudah menetap — build statis.
- Tidak ada teks cookie/privasi yang terlihat di screenshot Rule & Space Press mana pun.
- Tidak ada stand-in di build situs ini.
