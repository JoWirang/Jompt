# Laporan Beda — Note & Type House (gabungan No. 420)

Perbandingan antara situs asli (laporan observasi ulang batch 44 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "hello@notetypehouse.example" kiri atas; logo "Note & Type House" kanan atas; menu pil putih melayang "Home" "Work" "Pricing" "Contact" + tombol hitam "Book a call" | Sama, verbatim; menu pil menempel di atas (sticky) | Tidak |
| 2 | Homepage | Hero | Lencana "Accepting projects for Q4" (titik hijau); H1 "Design that wins sales in a sea of lazy AI slop" ("wins sales" miring); sub-headline "Website design and development for startups and founders, live in 2 weeks"; tombol "Book a call"; tumpukan kartu contoh work | Sama, verbatim; "wins sales" miring; kartu hero diganti kotak placeholder netral dengan teks kartu verbatim ("regent block" / "STRIDE X NORTHFIELD - WHERE IT ALL KICKS OFF" / "Remix Lab" [terpotong] / "View my work") | Tidak |
| 3 | Homepage | Why Note & Type House | Empat kartu: "Taste first" / "No middlemen" / "Built to sell" / "Easy to manage" + deskripsi verbatim | Sama, verbatim | Tidak |
| 4 | Homepage | Behind the scenes | Judul "Behind the scenes"; foto-foto polaroid; paragraf di bawah judul [tidak terlihat di screenshot] | Judul sama; foto diganti kotak placeholder netral; paragraf tidak dibangun | Tidak |
| 5 | Homepage | How I work | Empat langkah "01 A call" / "02 Plan & design" / "03 Build & test" / "04 Launch & support" + deskripsi verbatim | Sama, verbatim | Tidak |
| 6 | Homepage | Pricing | "Pricing" — "Simple, upfront and no surprises"; "Landing page" (label "Popular") "Starting at" "$3,000"; "Full website" "Starting at" "$6,000"; "One week trial" "$1,000" + fitur verbatim | Sama, verbatim; label "Popular" menempel pada kartu "Landing page" | Tidak |
| 7 | Homepage | Get a free audit | "Get a free audit" — "send me your site and I'll record a 2 min Clipnote on exactly what I'd change to convert more visitors" | Sama, verbatim | Tidak |
| 8 | Homepage | Let's chat + formulir | "Let's chat" — "Tell me about your project, or book a call in one click." — "Book a call" — label "Your name" / "Email" / "Tell me about your project" / "Send" (formulir tidak diisi) | Sama, verbatim; formulir data-dead (tidak mengirim) | Tidak |
| 9 | Homepage | FAQ | "FAQ"; 8 pertanyaan verbatim + "Do you use [terpotong]"; jawaban tidak dibuka | Pertanyaan sama, verbatim, sebagai daftar statis; jawaban tidak dibangun | Tidak |
| 10 | Homepage | Penutup | "Blending in is expensive. Let's make you stand out!" — "Book a call" — "Send an email" / "Follow me on Chirp" | Sama, verbatim | Tidak |
| 11 | Homepage | Footer | "© Note & Type House Studio 2026" | Sama, verbatim | Tidak |
| 12 | Work | Halaman Work | "Go back" — "Visit site"; sebagian besar tangkapan layar situs lain (Coldest Picks, Regent Block); judul "Featured work" hanya di data halaman | Bagian di file yang sama: "Go back" / "Visit site" verbatim; tangkapan layar diganti kotak placeholder berlabel situs lain; "Featured work" tidak dibangun (§12) | Tidak |
| 13 | Homepage | Load | Konten hero dan gambar termuat langsung, tanpa layar loading/spinner | Tidak ada layar loading di build | Tidak |
| 14 | Homepage | Scroll gradien | Latar berubah gradien mengikuti posisi scroll (biru → ungu/merah muda → oranye) — tanpa durasi terukur | Lapisan gradien saling memudar mengikuti posisi scroll (nama warna CSS, tanpa durasi yang diklaim) — SIMULASI; §8A #1 tetap "tidak tercatat" | Tidak — lihat "Yang tidak bisa direplika" |
| 15 | Homepage | Hover "Book a call" | Tidak ada perubahan terlihat | Tanpa efek hover | Tidak |
| 16 | Homepage | Hover "Pricing" | Garis bawah muncul (instan, bukan animasi) | Garis bawah muncul instan tanpa transisi | Tidak |
| 17 | Homepage | Kartu hero | Tidak ada gerakan/rotasi tertangkap antar screenshot | Tumpukan kartu statis, tanpa gerakan | Tidak |
| 18 | Semua | Cookie banner / pop-up | Tidak ada yang terlihat selama observasi | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Gradien latar berubah saat scroll (§8A #1): perubahan terkait scroll yang TERVERIFIKASI, tetapi tidak ada durasi yang terukur di CSS maupun observasi (animasi digerakkan JS Canvasly). Build memakai lapisan gradien yang saling memudar mengikuti posisi scroll sebagai SIMULASI, tanpa durasi yang diklaim; §8A #1 tetap "tidak tercatat".
- Hover "Pricing": observasi menyebut garis bawah muncul instan; tidak ada durasi underline tautan yang terukur di CSS/inline style situs. Build mengikuti observasi (instan, tanpa transisi); §8A #3 tetap "tidak tercatat".
- Hover "Book a call": tidak ada perubahan terlihat di observasi dan tidak ada durasi hover tombol di CSS — build tanpa efek hover; §8A #2 tetap "tidak tercatat".
- Kartu hero: tidak ada gerakan/rotasi yang tertangkap di observasi dan tidak ada durasi gerakan kartu di CSS — build statis; §8A #4 tetap "tidak tercatat".
- Foto-foto polaroid "Behind the scenes" dan gambar di kartu hero diganti kotak placeholder netral (tidak ada gambar).
- Halaman Work: tangkapan layar situs lain (Coldest Picks, Regent Block) diganti kotak placeholder berlabel — teks di dalam tangkapan layar situs lain TIDAK dibangun sebagai teks Note & Type House; judul "Featured work" hanya ada di data halaman, tidak dibangun.
- Jawaban FAQ tidak dibangun (tidak ada yang dibuka saat observasi); isi paragraf "Behind the scenes" tidak dibangun ([tidak terlihat di screenshot]); isi formulir "Let's chat" tidak dibangun (sengaja tidak diisi) — semua §12.
- Bintang hero yang berkelip (`scrollSkyTwinkle`, 1.879–4.513s per bintang, 64 bintang, ease-in-out, infinite) terukur dari inline style situs tetapi TIDAK dibangun — tidak terverifikasi di observasi ulang; hanya tercatat di section INSPEKSI TERMINAL pada prompt final.
- Transisi fokus input formulir 150ms (`cubic-bezier(.44,0,.56,1)`) terukur dari CSS situs tetapi di luar §8A — hanya tercatat di section INSPEKSI TERMINAL.
- Posisi scroll yang dipertahankan browser setelah reload/navigasi adalah perilaku browser, bukan animasi — build tidak meniru perilaku ini.
- Pada satu kali navigasi ulang, kartu hero bawah tampak kosong (kotak putih bergrid tanpa gambar) — dicatat dua arah; build menampilkan kartu hero terisi placeholder.
- Varian H1 mobile ("Design that wins / in a sea of AI slop") berbeda dari H1 desktop — dicatat dua arah; build memakai H1 desktop karena hanya desktop yang diobservasi.
- HTML situs memuat 27 pasang Question/Answer FAQ — hanya 8 pertanyaan (+ 1 terpotong) yang terlihat di screenshot; sisanya hanya ada di data halaman, §12.
- Nama paket "Starter" / "Growth" / "Scale", harga "$5,000" / "$8,000", frasa "Simple pricing", dan headline "Websites for startups that mean business" dari laporan observasi pertama SALAH (0× di HTML asli) — tidak dibangun di mana pun.
