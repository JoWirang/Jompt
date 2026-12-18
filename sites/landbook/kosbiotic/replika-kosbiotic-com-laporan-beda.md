# Laporan Beda — Bramble Labs 17 (replika vs situs asli)

- **URL:** https://bramblelabs17.example
- **JENIS SITUS:** Situs merek probiotik (bahasa Prancis, Prancis / EUR)
- **Tanggal observasi:** 27 Nov 2026, 15:42–15:56 +03 (Asia/Riyadh), Env 1
- **Sumber:** laporan inspeksi DPS batch 20 (laporan-inspeksi-batch-20-dps.md) — bagian No. 300 — + replika-kosbiotic-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view Philosophie sebagai halaman kedua di file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Semua | Semua | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam, oranye, pink, abu-abu pucat — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero + Science | Video microbial pink/oranye yang berputar (hero) dan video di seksi Science, dengan kontrol "Lire/Pause" | Panel placeholder berlabel "[Video hero: gambar microbial pink/oranye yang bergerak]" dan "[Video: Science]" — video asli TIDAK direplika sebagai video; kontrol "Lire/Pause" tampil tetapi inert | Ganti placeholder dengan video asli bila tersedia | Medium |
| 3 | Homepage | Heading besar | Kata-kata heading tampil tersambung tanpa spasi di hasil ekstraksi ("Votresilhouettecommencedansvotremicrobiote.") — screenshot menampilkan spasi normal | Build memakai versi spasi normal seperti di layar ("Votre silhouette commence dans votre microbiote."); varian ekstraksi dicatat di spesifikasi §7 dan §12 | Tidak perlu diperbaiki — sesuai tampilan layar | Low |
| 4 | Homepage | Cookie banner + dialog lokasi | Banner cookie ("Ce site web utilise des cookies…", Preferences / Accepter / ✕) dan dialog lokasi ("Souhaitez-vous changer de localisation ?", RESTER ICI / METTRE À JOUR) menutupi bagian bawah | TIDAK ADA keduanya di build — teks lengkap keduanya hanya di spesifikasi §12 (konvensi: banner cookie/persetujuan dan dialog lokasi tidak pernah direplika) | Tidak perlu diperbaiki — sudah sesuai konvensi | Low |
| 5 | Homepage | Mega-menu "Univers" | Hover "Univers" membuka mega-menu dengan 4 kartu gambar besar (Ingrédients, Philosophie, Engagements, Journal) | Menu terbuka saat hover dengan 4 kartu berlabel placeholder (gambar diganti panel berlabel; teks kartu verbatim); kartu "Philosophie" membuka view halaman kedua; kartu lain inert | Ganti placeholder kartu dengan gambar asli bila tersedia | Medium |
| 6 | Homepage | Menu "Les formules" | Hover "Les formules" 2× tidak menghasilkan menu yang terlihat di screenshot | Tombol "Ouvrir le menu Les formules" tampil tetapi inert (tidak membuka apa pun) | Tidak perlu diperbaiki — sesuai observasi | Low |
| 7 | Homepage | Heading besar | Diduga ada reveal kata-per-kata saat load/scroll (kata tersambung di ekstraksi), tetapi TIDAK ada pergerakan kata yang teramati langsung dan terukur | Heading tampil utuh sekaligus — TIDAK dibuat sebagai animasi reveal | Amati reveal kata di situs asli bila memungkinkan | Low |
| 8 | Homepage | Semua teks | Beberapa paragraf Philosophie terpotong di hasil ekstraksi | Teks yang terpotong tetap terpotong di titik yang sama — tidak dilengkapi | Catat lanjutan teks dari situs asli bila tersedia | Low |
| 9 | Philosophie | Semua | Halaman Philosophie lengkap (paragraf visi, "Bramble Labs 17®", newsletter, footer) | View kedua di file yang sama hanya berisi teks kunci yang tercatat di spesifikasi §7.9 | Tidak perlu diperbaiki — hanya teks kunci yang tercatat di laporan | Low |
| 10 | Semua | Semua | Durasi / easing animasi persis (termasuk durasi loop/klip video hero) | Durasi tidak tercatat di mana pun (semua "tidak tercatat") | Tidak perlu diperbaiki — tidak ada durasi terukur untuk direplika | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Navigasi: "Ouvrir le menu Les formules" / "Ouvrir le menu Univers" / "Aller à Études cliniques" | "Bramble Labs 17" | "FAQ" / "Compte" / "Panier (0)".
- Hero: "Votre silhouette commence dans votre microbiote." + "DÉCOUVRIR SLIM MY BODY" (spasi normal seperti di layar).
- Philosophy: "Bramble Labs 17 est né d'une vision simple : Fabriquer des formules naturelles, aux bienfaits scientifiquement prouvés." + "DÉCOUVRIR NOTRE PHILOSOPHIE" / "Découvrir notre philosophie".
- Science: "Chaque formule Bramble Labs 17 repose sur des souches probiotiques brevetées, testées cliniquement in vivo." + "LA SCIENCE CHEZ Bramble Labs 17" / "La science chez Bramble Labs 17".
- Ingredients: "Seuls les meilleurs ingrédients intègrent nos formules." + "DÉCOUVRIR NOS INGRÉDIENTS" / "Découvrir nos ingrédients".
- Wordmark raksasa "Bramble Labs 17" + newsletter "Provided by nature, backed by science." + footer lengkap ("Nos formules" / "La marque" / "Support & Aide" / "Suivez-nous" + "FR · EUR €" + "Légal" / "Confidentialité" + "©Bramble Labs 17 2026" tanpa spasi).
- Tombol newsletter "S'inscrire" tampil disabled sampai checkbox "J'accepte la politique de confidentialité" dicentang (sesuai yang teramati).
- Animasi §8A: hanya video hero yang Terverifikasi (diganti placeholder berlabel); 7 item BELUM TERAMATI tetap statis, termasuk reveal heading kata-per-kata.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Reveal heading besar kata-per-kata saat load/scroll.
- Menu "Les formules" terbuka (tidak ada perubahan terlihat saat hover).
- Marquee, counter, loading screen.
- Perilaku klik "Lire/Pause" (pause tidak diuji), "Aller à Études cliniques", "FAQ", "Compte", "Panier (0)", dan pengiriman form newsletter.
- Isi lengkap halaman Philosophie di luar teks kunci yang tercatat.
- Tablet dan mobile: not verified.
- Lebar maksimum, padding sisi, dan radius sudut (tidak diukur).
