# Laporan Beda — Folio System Systems (gabungan No. 735)

Perbandingan antara situs asli (laporan inspeksi batch 107) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Indikator carousel (§8A r1) | Carousel berganti slide — "[1/3]" lalu "[2/3]" lalu "[3/3]", Project 01→02→03 | Slide berganti otomatis tiap 8 detik (stand-in §11), indikator "[n/3]" ikut berubah; mekanisme ScrollTrigger scrub terpetakan di terminal, durasi tidak tercatat | Tidak — §8A r1 Terverifikasi, durasi tetap "tidak tercatat"; 8 detik/slide adalah stand-in, bukan fill |
| 2 | Homepage | Background hero (§8A r2) | Background berbeda dengan headline sama — tower dengan figur di atap, lalu pemandangan festival | Video placeholder dengan 2 frame (tower / festival) berganti tiap 12 detik (stand-in §11); hero asli adalah video .webm autoplay loop, BUKAN slideshow gambar | Tidak — §8A r2 Terverifikasi, durasi tetap "tidak tercatat"; siklus 12 detik adalah stand-in, bukan fill |
| 3 | /projects | Transisi load halaman (§8A r3) | Layar hitam, lalu "Selected Projects" dan grid proyek tampil penuh | 6 kolom hitam naik selama 0,9 detik (delay 0,6 detik, ease cubic-bezier(0.65, 0.01, 0.05, 0.99)) saat pindah ke view Projects — terukur terminal, FILL §8A | Tidak — §8A r3 Terverifikasi; nilai 0,9 detik MENGGANTIKAN stand-in 0,6 detik |
| 4 | Homepage | Hover "Menu" / panah "Next" (§8A r4) | Tidak ada perubahan yang terlihat | Tanpa perubahan saat hover | Tidak — §8A r4 BELUM |
| 5 | Homepage | Hero | "UNIQUE PUBLIC INTERVENTIONS // IMMERSIVE ACTIVATIONS" / "Production, design, and the art of the possible." / "Folio System Systems" / "SALTHAVEN, UNITED KINGDOM" / "Menu" | Dibangun apa adanya; video diganti video placeholder 2 frame | Tidak |
| 6 | Homepage | What We Do + statistik | Dua paragraf "We are artists…" dan "We go beyond…" / "100+" / "2.5m" / "20+" beserta keterangannya | Dibangun apa adanya | Tidak |
| 7 | Homepage | Carousel proyek | "PROJECT 01 Aurora Masterpiece" + deskripsi + tag / "PROJECT 02 Impossible to ignore" + deskripsi / "PROJECT 03 Silent Fall" + deskripsi + tag / "VIEW PROJECT" / "VIEW ALL PROJECTS" / "GET STARTED" | Dibangun apa adanya; foto diganti label placeholder [GAMBAR — …] | Tidak |
| 8 | Homepage | Our Clients | Heading "Our Clients" (nama/logo klien tidak terbaca) | Heading + label placeholder [GAMBAR — client logos] (§11) | Tidak |
| 9 | Homepage | Latest News | "LATEST NEWS" / 3 kartu berita beserta teksnya | Dibangun apa adanya; foto diganti label placeholder | Tidak |
| 10 | Homepage | Testimoni | Hanya nama yang terbaca: "Priya Lockwood / Ash&Pine", "Owen Tillman / Harlow" (kutipan tidak terbaca) | Kartu testimoni berisi nama saja, tanpa kutipan (§12) | Tidak |
| 11 | Homepage | Get In Touch + formulir | "GET IN TOUCH" / "Speak to us." / "If you want to start a project, share an idea or simply say hi, [terpotong]" / "First name" / "Last name" / "Email Address" / "Phone number" / "Project details" / "Send Enquiry" | Dibangun apa adanya; field formulir KOSONG (§11 — nilai autofill "Test Visitor" / "hello@foliosystemsystems.example" / "+44" bukan copy situs); hanya bagian kalimat yang terlihat yang dibangun, lanjutannya tidak | Tidak |
| 12 | Homepage | Footer | "Founded by Rowan Ellery and Max Fairlie…" / "12 Harbour Row, Salthaven SH1 0AA" / "hello@foliosystemsystems.example" / "HOME" / "PROJECTS" / "WHAT WE DO" / "LATEST NEWS" / "Ready to kick start a discovery session?" / "Share your ideas with us, and we'll begin turning your vision into reality today." / "Folio System Systems ART LTD 2025 ©" / "WEBSITE BY PLUMB" | Dibangun apa adanya; "PROJECTS" membuka view Projects, wordmark kembali ke homepage | Tidak |
| 13 | /projects | Halaman kedua (view) | "GET STARTED" / "Selected Projects" / "Real-world installations…" / "Grid" / "List" / PROJECT 01–08 | Dibangun apa adanya sebagai view di file yang sama dengan transisi kolom hitam (§8A r3); "Grid"/"List" label saja, grid yang dibangun | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Video hero asli (file .webm showreel, terminal) — video asli tidak bisa di-embed — dibangun sebagai video placeholder 2 frame dengan siklus stand-in 12 detik (§11); durasi §8A r2 tetap "tidak tercatat".
- Kutipan testimoni — teks kutipan tidak terbaca di screenshot, hanya nama — tidak dibangun, hanya dicatat di §12 spec.
- Lanjutan kalimat "If you want to start a project, share an idea or simply say hi, [terpotong]" — tidak terlihat dan tidak dibangun.
- Nilai form "Test Visitor" / "hello@foliosystemsystems.example" / "+44" — autofill browser, bukan copy situs — field dibangun kosong (§11).
- Isi overlay menu — tidak teramati (hanya hover pill "Menu") — pill dibangun sebagai label saja (§11).
- Tampilan "List" di /projects — tidak teramati — hanya label (§11).
- Tidak ada cookie banner, pop-up, atau modal di situs ini.
