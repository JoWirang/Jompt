# Laporan Beda — Cinder Press Plus (replika vs situs asli)

- **URL:** https://cinderpressplus.example
- **JENIS SITUS:** Situs personal founder & investor (portofolio / profil)
- **Tanggal observasi:** 29 Nov 2026 (live browser, load 2×)
- **Status observasi:** Teramati penuh (homepage + anchor on-page "About me")
- **Sumber:** laporan inspeksi DPS batch 170 Landbook (laporan-inspeksi-batch-170-dps.md) — bagian No. 1046 — + replika-nickvelten-nl-spesifikasi.md + terminal-inspeksi-batch-170.md (bagian 1046)
- **Build yang dibandingkan:** index.html (satu file; homepage saja)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Foto potret asli (pria berjaket hijau-pucat keabu-abuan, latar olive-grey / sage) dengan huruf "Cinder Press Plus" di atasnya | Blok placeholder deskriptif "[GAMBAR] foto potret pria berjaket hijau-pucat keabu-abuan, latar olive-grey / sage" — foto asli tidak disalin | Ganti placeholder dengan foto asli bila tersedia | Medium |
| 2 | Semua | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (krem, hitam, putih, biru — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Hero | Timeline load-in GSAP di kode situs (loading screen 1,75 dtk, header image 1,75 dtk, chars 1,5 dtk) — gerak tidak tertangkap visual | Hero dibangun dalam keadaan ter-render penuh, tanpa animasi load-in | Konfirmasi gerak load-in secara visual; bila terkonfirmasi, animasikan dan isi §8A | Low |
| 4 | Homepage | Header, footer | Tautan nav ("Track record", "Expertise", "Testimonials", "Contact"), "English / Nederlands", tombol "Mail me" / "Let's talk", dan "Socials" menuju halaman/tujuan tertentu | Tautan/tombol tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik, kecuali "About me" sebagai anchor on-page ke section intro) | Cek tujuan tautan/tombol di situs asli | Low |
| 5 | Homepage | Hero (reload terakhir) | Pada reload terakhir hero ter-render terpotong (crop): hanya "Cinder Press Plus", navigasi, dan potret yang terlihat | Hero dibangun lengkap (semua teks hero terlihat) — keadaan crop pada satu reload tidak direplika | Tidak perlu diperbaiki — crop adalah keadaan sesaat satu reload, bukan desain situs | Low |
| 6 | Homepage | Intro, Track record, Expertise, Testimoni, Footer | Beberapa kalimat terpotong di tepi screenshot (mis. "as advisor, interim or", "taking bo", "Founding", "online and off", "get to know eac", "Know a brand,", awal testimoni) | Fragmen terpotong ditulis persis seperti dikutip di laporan — dibiarkan terpotong, tidak dilengkapi | Tidak perlu diperbaiki — sesuai aturan verbatim | Low |
| 7 | Homepage | Semua | Homepage + halaman-halaman lain sebagai halaman terpisah (URL berbeda) | Satu file index.html; homepage saja, "About me" sebagai anchor on-page | Observasi halaman lain bila ada; pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim yang tertangkap: nav "About me" / "Track record" / "Expertise" / "Testimonials" / "English / Nederlands" / "Contact", hero "Cinder Press Plus" / "Builder & Investor" / "Looking to acquire or buy into an e-commerce brand ↓", "build & Grow", "West" / "East", garis waktu, keempat kartu Track record, "youR Growth x 10?", daftar peran dan kata kunci, "testimoniAls" beserta keempat testimoni, footer "ACQUIRE OR BUY IN" / "Mail me" / "Let's talk" / "hello@cinderpressplus.example" / "Socials" / "LinkedIn" / "Instagram" / "Cinder Press Plus" / "©2026" / "Code by Dennis".
- Heading mixed-case ("testimoniAls", "INVEStoR", "youR Growth") ditulis persis sebagai gaya disengaja situs.
- "About me" adalah anchor on-page ke section intro — bukan halaman terpisah.
- Tidak ada teks cookie di situs; tidak ada yang dibangun terkait cookie.
- Animasi §8A: 0/5 Terverifikasi, semua BELUM — tidak ada animasi yang diklaim di build; tidak ada stand-in.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Tujuan tautan nav (kecuali anchor "About me"), "English / Nederlands", tombol "Mail me" / "Let's talk", dan "Socials".
- Gerak load-in hero (nilai GSAP terminal-only, bukan gerak terkonfirmasi visual).
- Efek hover pada nav dan tombol.
- Gerak daftar testimoni (kemungkinan carousel — tidak ada keyframe/carousel terikat di CSS/JS).
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
