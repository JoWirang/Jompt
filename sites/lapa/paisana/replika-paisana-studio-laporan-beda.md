# Laporan Beda — Arjun Mehta West (gabungan No. 432)

Perbandingan antara situs asli (laporan inspeksi batch 47 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "Arjun Mehta West®" kiri, tengah "Works, About, News, Discover", kanan "Contact"; tombol bundar kecil ber-chevron di ujung kiri atas | Sama, verbatim | Tidak |
| 2 | Homepage | Hero | Layar penuh hitam, wordmark "Arjun Mehta West®" sangat besar; pernyataan "The studio to go for those who want their brand to make an impact" ("an impact" serif miring); foto close-up kulit/wajah cokelat-oranye hangat di bawah | Sama, verbatim; foto berupa blok placeholder netral berlabel "[GAMBAR]" | Tidak |
| 3 | Homepage | Hero bawah | Kiri: "A studio dedicated to designing beautiful things."; kanan: "Scroll" dan "Made with love in Valcresta & Portamar" | Sama, verbatim | Tidak |
| 4 | Homepage | Selected works | "Selected works"; filter "All" (terpilih, digarisbawahi), "All projects" / "All", "2025" [sebagian terbaca]; 8 kartu termasuk "The Ardel Museum / AN IMMERSIVE DIGITAL EXPERIENCE" 2× | Sama, verbatim; 8 kartu, Ardel Museum dibangun dua-duanya; gambar berupa blok placeholder netral berlabel | Tidak |
| 5 | Homepage | Our values | "01 Authenticity" dan "02 Soul" dengan kalimat yang SAMA persis ("We believe that every brand has a soul waiting to be revealed. We bring that soul to life."); "03 Craft", "04 Humanity" | Sama, verbatim apa adanya — kalimat ganda tidak "diperbaiki" | Tidak |
| 6 | Homepage | Our clients | "Our clients"; 12 nama: Sorrel Hotels, Corvanti, Mazzora, Celine Morrow, The Ardel Museum, Tastalune, Kuprex, Orsenal, Urbenna Hotels, Arvel Grands, VCMA, Portalis 2031 | Sama, verbatim | Tidak |
| 7 | Homepage | Footer | "Let's talk", "Click to copy", "hello@arjunmehtawest.example"; "Follow us"; "LinkedIn", "Instagram", "X (Twitter)"; "Arjun Mehta West©2026"; "Legal", "Cookies"; "Valcresta & Portamar based"; strip "Arjun Mehta West(House) Creative Membership. Read more" dan "Arjun Mehta West.Living Elevate your hoteling. Read more"; nav besar "Works, About, News, Discover, Contact" | Sama, verbatim; tombol email menyalin alamat saat diklik | Tidak |
| 8 | Homepage | Gerakan hero saat scroll | Foto hero bergerak naik/keluar saat "Selected works" masuk; durasi tidak tercatat | JS scroll nyata: foto hero bergeser naik dan memudar keluar seiring scroll; durasi tidak tercatat (gerakan digerakkan scroll) | Tidak |
| 9 | Homepage | Motion lain | Tidak ada fade, slide, perubahan warna hover, atau loader bergerak yang terukur | Tidak ada animasi lain di build (BELUM) | Tidak |
| 10 | Homepage | Cookie box | Kotak gelap kanan bawah: "We use analytics cookies to understand how the site is used. Nothing is loaded until you choose."; "Read our cookie policy"; "DECLINE", "ACCEPT" | TIDAK dibangun (hanya §12) | Tidak |
| 11 | About | Halaman kedua | "We are a studio that focuses on the creation, support, and consulting for brands and digital products at all stages." + "1 Methodology" (A.L.M.A®), "2 Founders", "3 Services", "4 Latest clients", "5 Our products" | Tidak dibangun (hanya §6/§10 spesifikasi); build hanya homepage | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Durasi gerakan hero saat scroll tidak tercatat di observasi maupun di CSS (gerakan digerakkan JS library animasi ScrollTrigger + Lenis). Build memakai JS scroll nyata (foto bergeser naik/memudar seiring scroll); §8A #1 tetap "tidak tercatat".
- Foto hero dan foto kartu proyek asli tidak bisa dipakai di file mandiri — build memakai blok placeholder netral berlabel "[GAMBAR]".
- Kalimat "01 Authenticity" dan "02 Soul" yang identik persis dipertahankan verbatim — bukan kesalahan build, melainkan copy asli situs.
- Kartu "The Ardel Museum / AN IMMERSIVE DIGITAL EXPERIENCE" muncul 2× di situs asli dan dibangun dua-duanya apa adanya.
- Label filter ("All projects" / "All", "2025") hanya sebagian terbaca di screenshot — dikutip apa adanya, tidak dilengkapi.
- Halaman About (§6) tidak dibangun — build hanya homepage; teksnya ada di spesifikasi.
- Kotak cookie TIDAK direplika di build — teksnya hanya §12.
