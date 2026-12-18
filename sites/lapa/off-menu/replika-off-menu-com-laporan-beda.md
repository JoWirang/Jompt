# Laporan Beda — Rule & Space House (gabungan No. 427)

Perbandingan antara situs asli (laporan inspeksi batch 46 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hero | Latar biru royal solid; "Be opinionated" putih sangat besar; "We help companies find their edge and say it loud."; "Rule & Space House is a brand strategy and design studio for people who think different. We’re not for everyone. We’re for the ones who mean it."; tombol pil putih "GET IN TOUCH" dan pil outline "VIEW CASE STUDIES"; bentuk dekoratif di tepi | Sama, verbatim; bentuk dekoratif dibuat dari bentuk CSS statis | Tidak |
| 2 | Homepage | Navigasi atas | Wordmark kecil "Rule & Space House"; "CASE STUDIES", "ABOUT", "BLOG", "GET IN TOUCH" (pil putih) | Sama, verbatim | Tidak |
| 3 | Homepage | Strip logo | "TRUSTED BY FOUNDERS AT" + logo "ens", "Wischoff Ventures", "Rho", "Paradigm"; logo lain masih loading/kosong | Sama; 4 logo tampil sebagai teks dan fade-in progresif saat masuk viewport; logo lain yang tidak bernama tidak dikarang | Tidak |
| 4 | Homepage | Statement scroll | "We help you say the thing your customer is already thinking, just out loud. — Elan Miller, Founder" (portrait lingkaran kecil); kata berubah dari abu-abu redup ke putih terang kata demi kata saat scroll, berbalik saat scroll ke atas | Sama, verbatim; dibangun dengan JS nyata: huruf mulai opacity 0.2, mencerah mengikuti posisi scroll (stagger 0.02s/huruf, scrub 1.2, ease "none" — terukur dari inline GSAP) | Tidak |
| 5 | Homepage | What we do | 8 layanan bernomor 01–08 dengan tagline masing-masing ("Brand Strategy" — "Name it before anyone else does." dst.); daftar bernomor dengan gambar sticky di kanan | Sama, verbatim; gambar sticky diganti blok placeholder berlabel "[GAMBAR] Services image" | Tidak |
| 6 | Homepage | Case study | Ubin "Nayms", "Rho", "Paradigm", "Afore", "Lendflow", "Wischoff Ventures"; tombol "READ THE CASE STUDY" dan "READ ALL CASE STUDIES"; ubin lain putih/kosong (gambar masih pending) | Sama, verbatim; gambar ubin diganti blok placeholder berlabel; ubin lain yang tidak dikutip tidak dikarang | Tidak |
| 7 | Homepage | Testimonial | "Elan has a unique ability to capture the spirit of a company and turn it into a brand that moves people." — "Sara, CEO at Nayms" | Sama, verbatim | Tidak |
| 8 | Homepage | Process | "01. Discover", "02. Strategize", "03. Build", "04. Launch", dengan label "Brand Strategy", "Messaging", "Website", "Identity", "Launch" | Sama; langkah dan label ditampilkan sebagai dua daftar terpisah karena pemasangan label ke langkah tidak terekam di laporan | Tidak |
| 9 | Homepage | FAQ | Kartu "FAQ’s" dengan pertanyaan "What’s the difference between strategy and design?", "What does a brand strategy include?", "How long does a project take?", "How much does a project cost?" (jawaban tidak terlihat) | Sama; kartu hanya menampilkan pertanyaan, tanpa jawaban karangan | Tidak |
| 10 | Homepage | CTA akhir + footer | "Be opinionated."; "Rule & Space House is a brand strategy and design studio for people who think different."; "Let’s build a brand people can’t ignore."; tombol "GET IN TOUCH" dan "BOOK A CALL"; footer "Email", "LinkedIn", "X", "Substack", "RSS"; tanpa alamat/copyright terlihat | Sama, verbatim | Tidak |
| 11 | About | Halaman About | Latar hitam, logo kecil di tengah; "The best story wins"; "Our mission is to turn great companies into brands people love. The kind that grow through word of mouth."; tombol "GET IN TOUCH"; label "OUR SUPERPOWERS" | Sama, sebagai tampilan kedua di file yang sama (klik "ABOUT" menampilkannya) | Tidak |
| 12 | Semua | Bentuk dekoratif hero | Bentuk putih/krem kanan atas, bentuk gelap kiri bawah, bentuk biru kecil di kanan; tidak ada gerakan kontinu teramati | Bentuk CSS statis, tanpa gerakan | Tidak — status BELUM |
| 13 | Semua | Hover | Tidak dites dua kali secara terukur; tidak ada durasi hover yang diklaim | Tanpa efek hover khusus | Tidak — status BELUM |
| 14 | Semua | Cookie banner | Tidak ada yang teramati pada tampilan mana pun | Tidak ada di build | Tidak |
| 15 | Semua | Harga | Tidak ada harga yang terlihat | Tidak ada harga di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Gambar ubin case study, gambar sticky services, dan portrait lingkaran statement: build memakai blok placeholder berlabel — tidak ada gambar yang dipakai di build; beberapa gambar asli masih loading/kosong di screenshot observasi.
- Logo lain di strip "TRUSTED BY FOUNDERS AT" tidak bernama di laporan — tidak dikarang.
- Jawaban FAQ tidak terlihat di screenshot — tidak dikarang; kartu hanya menampilkan pertanyaan.
- Pemasangan label process ke tiap langkah tidak terekam — ditampilkan sebagai dua daftar terpisah.
- Durasi stagger logo strip: tidak tercatat di CSS maupun HTML (class `.staggered-card-grid` ada tanpa durasi/stagger pasangan) — build memakai fade-in progresif polos tanpa mengklaim durasi.
