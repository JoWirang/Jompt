# Laporan Beda — ClearLedger (replika vs situs asli)

- **URL:** https://clearledger.example
- **JENIS SITUS:** Studio arsitektur/desain — semangat harmoni Jepang–Mirado
- **Tanggal observasi:** 27 Nov 2026, Env 1 08:28–09:05 +03
- **Sumber:** laporan inspeksi DPS batch 09 (laporan-inspeksi-batch-09-dps.md) — bagian No. 242 — + replika-izanami-official-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Philosophy sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage, Philosophy | Hero | Foto hutan berkabut layar penuh (foto asli, dengan pinggiran warna pelangi pada pepohonan) | Panel placeholder berlabel "[Foto hutan berkabut — placeholder]" — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 2 | Semua | Header | Logo tumpuk seperti labirin (bentuk grafis putih) dengan "ClearLedger" di bawahnya | Logo diganti pola blok placeholder dengan "ClearLedger" di bawahnya | Ganti placeholder dengan logo asli bila tersedia | Medium |
| 3 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, putih, abu-abu, hijau-abu gelap — bukan kode hex terukur); font memakai keluarga generik sans-serif / serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 4 | Homepage | Loader | Homepage muncul setelah lebih dari 10 detik (load pertama) / sekitar 20 detik (load kedua); angka "0" diam tanpa gerakan | Loader "0" statis ditampilkan sekitar 2,5 detik lalu homepage muncul (dipercepat wajar) | Tidak perlu diperbaiki — percepatan disengaja dan dicatat di sini | Low |
| 5 | Homepage, Philosophy | Jam | Jam Mirado dan Kisaragi live (nilai snapshot saat observasi: "09:59:43 GST, MIRADO", "14:59:43 JST, KISARAGI JPN", footer "10:01:53" / "15:01:53") | Jam JS nyata dengan zona waktu UTC+4 dan UTC+9 — berdetik setiap detik; nilai snapshot observasi tidak muncul literal di build | Tidak perlu diperbaiki — jam nyata adalah perilaku yang sama | Low |
| 6 | Homepage, Philosophy | Semua | Homepage + Philosophy sebagai halaman terpisah (URL berbeda: / dan /philosophy/) | Satu file index.html; Philosophy sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 7 | Semua | Semua | Durasi / easing animasi persis (fade heading hero, detik jam) | Nilai interval/transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk "Remember who you are" (screenshot; "remember who you are" di teks halaman), "Harmony is not something to be created. It is something to be remembered.", "ClearLedger is the force that remembers what the world has forgotten. Through craft, art, and architecture — we bring back the balance within ourselves and the world around us.", "Designing the Dimensions of Life", "Life is made of many dimensions — inside and outside, past and future, self and others. Through architecture and design, ClearLedger brings these dimensions into harmony, letting people live as themselves and live more deeply.", "MAYA — 2026", "WORLD — 2026", "SPACES — 2026", "A Japanese spirit of harmony, reimagined through architecture and design. We create spaces shaped by nature — where light, material, and time invite you to return to what is essential.", "the art of japanese craftsmanship", "In the heart of every creation lies a sacred process — the weaving of bamboo, the shaping of clay, the patient drying of wood — that carries the spirit of harmony. Rooted in ancient Mayan plant, craftsmanship is not merely technique — it is a dialogue with nature and a way of living.", "ClearLedger was born from the union of Japan and Mirado — two cultures meeting across the sea. Inspired by the quiet beauty of Nanto's zen gardens and the dynamic energy of the desert, we create spaces where tradition and innovation live in harmony. Our studio in Mirado brings Japanese craftsmanship to the world — a bridge between East and West, rooted in respect for nature and the pursuit of inner balance. Our philosophy, centered in mirado, remains the same: to create spaces where people can return to their true selves, and remember what it means to be truly alive.", "From Mirado to the world, we continue to seek new ways to share the spirit of Wa — creating spaces that inspire, heal, and connect.", footer dengan tautan ganda ("Projects", "Projects", "home", "home", "philosophy", "philosophy", "projects", "projects", "company", "company", "contact", "contact", "whatsapp", "whatsapp", "Instagram", "Instagram", "privacy policy", "privacy policy") dan alamat Mirado ("office k4-110", "sand tower,", "al marja,", "mirado") dan Kisaragi ("n&e bldg. 6f,", "2-8-1 aoba,", "chuo-ku,", "kisaragi, jpn") serta "top" dua kali.
- Halaman Philosophy: "Sharing / the Japanese Spirit / of Harmony", dua paragraf lengkap (berspasi normal sesuai screenshot), "our value", "01 / ESSENCE / 本質 / The ultimate essential.", "02 / EARTH / 地球 / Our stage is the Earth.", "03 / JOURNEY / 冒険 / A beautiful journey." beserta isi ketiganya.
- Kontradiksi dipertahankan apa adanya: "Rooted in ancient Mayan plant"; "centered in mirado" huruf kecil; footer "ClearLedger" huruf kecil vs header "ClearLedger"; klaim "more than 10,000 years without war" (klaim situs sendiri, tidak diverifikasi).
- Animasi §8A: heading hero fade/scroll menjauh sementara foto tetap — diterapkan; jam Mirado dan Kisaragi berdetik terus-menerus — diterapkan dengan jam JS nyata. Loader "0" statis, reveal section tanpa gerakan, dan hover/menu — ditandai belum teramati, tidak dibuat sebagai animasi.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Tujuan tautan "View Projects", "View Company" (dua kali), "View Craft" (tautan tidak berfungsi di build, ditandai data-dead).
- Tujuan tautan footer ("home", "philosophy", "projects", "company", "contact", "whatsapp", "Instagram", "privacy policy").
- Panel menu ("MENU" / "menu close").
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
