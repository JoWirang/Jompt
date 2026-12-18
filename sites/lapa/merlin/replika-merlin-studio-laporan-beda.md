# Laporan Beda — Stillwater Goods Two (gabungan No. 411)

Perbandingan antara situs asli (laporan inspeksi batch 43 + inspeksi terminal) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header / nav | "ABOUT", "WORK", "Stillwater Goods Two", "UPDATES", "CONTACT"; hover 2× tanpa perubahan terlihat | Sama, verbatim; tanpa perubahan hover | Tidak |
| 2 | Homepage | Loading screen | Layar hijau gelap + bar progres oranye tipis di bawah + "IMAGINE. CODE. MAGIC.®" kanan bawah, lalu hero memudar masuk; reload menampilkan layar yang sama dan kembali ke posisi scroll tengah | Layar loading dibangun; bar terisi 1,2 detik sebagai stand-in simulasi (nilai asli tidak tercatat) | Tidak — lihat "Yang tidak bisa direplika" |
| 3 | Homepage | Hero | Adegan hutan layar penuh dengan penyihir; "Stillwater Goods Two", "WE CREATE DIGITAL EXPERIENCES THAT INSPIRE, ENABLE, AND EDUCATE."; tombol "READ ABOUT Stillwater Goods Two" | Sama, verbatim; adegan hutan + penyihir berupa bentuk SVG statis (tanpa foto); tanpa zoom/glow bergerak karena tidak terkonfirmasi | Tidak |
| 4 | Homepage | Pengantar + expertise | Paragraf pengantar dua kolom; "OUR EXPERTISE": STRATEGY, WEBSITES, PRODUCTS, DESIGN, MOTION, AI, E-COMMERCE, 3D & CGI | Sama, verbatim | Tidak |
| 5 | Homepage | Selected Work | Daftar panjang sticky: 11 judul work, preview besar tetap di kanan sementara judul lewat; judul + preview berubah saat scroll | Sama, 11 entri verbatim (termasuk "WE ARE — [terpotong]"); preview panel tetap (sticky) dan labelnya berganti mengikuti judul yang terlihat; preview berupa panel placeholder netral berlabel judul work, bukan foto | Tidak |
| 6 | Homepage | Clients | "CLIENTS", "A few great humans we've made magic with", 16 nama klien | Sama, verbatim | Tidak |
| 7 | Homepage | Awards | Daftar awards verbatim (termasuk pengulangan "Cannes Lions — Silver, Gold, Cannes Lions — Silver, Shortlist"); "VIEW ALL" | Sama, verbatim, tanpa dirapikan | Tidak |
| 8 | Homepage | Marquee | "TALK TO Stillwater Goods Two" berulang, bergerak horizontal | Strip dibangun dan bergerak (loop 20 detik sebagai stand-in simulasi — nilai asli tidak tercatat) — TAPI teks strip tidak ditemukan di HTML statis (0×, lihat bawah) | Tidak — lihat "Yang tidak bisa direplika" |
| 9 | Homepage | Form START A PROJECT | Formulir asli terlihat: NAME, YOUR EMAIL, ABOUT YOUR PROJECT, WEBSITE, SUBMIT | Sama, verbatim; non-fungsional (tidak mengirim ke mana-mana) | Tidak |
| 10 | Homepage | Cookie banner | "This site uses cookies for functionality, analytics, and personalized advertising. Manage preferences or accept all", "Adjust", "DENY", "ACCEPT" — kiri bawah sepanjang observasi | TIDAK dibangun (hanya §12) | Tidak — banner tidak pernah direplika |
| 11 | Homepage | Footer | Talk — hello@stillwatergoodstwo.example — +31 85 0041669; OUR EXPERTISE; Meet — Brouwersgracht 266-1 — 1013HG, Amsterdam — The Netherlands; Join — hello@stillwatergoodstwo.example; SINCE TWENTY-EIGHTEEN IN THE LOWLANDS; TWITTER, LINKEDIN, GITHUB, INSTAGRAM; BY Stillwater Goods Two STUDIO; PRIVACY POLICY; PERSONALIZE YOUR EXPERIENCE; IMAGINE. CODE. MAGIC.® | Sama, verbatim | Tidak |
| 12 | About | Intro + judul | "In twenty-eighteen, Stillwater Goods Two settled in the Lowlands' Amsterdam…", "We are Stillwater Goods Two" | Sama, verbatim | Tidak |
| 13 | About | Tabel | Tabel berkepala "Section", "Details", "Description" | Hanya ketiga kepala kolom dibangun; isi baris tidak dilaporkan, jadi tidak dikarang | Tidak |
| 14 | About | Chapters + ETHOS | CHAPTER I–III verbatim; gambar kartu remi; "We amplify concepts…"; "ETHOS — WE THINK LIKE OWNERS BEFORE WE CRAFT LIKE MAKERS." + OWN/SHAPE/CRAFT | Sama, verbatim; gambar kartu berupa placeholder netral berlabel "Playing card" | Tidak |
| 15 | About | Awards + Join | "AWARDS & RECOGNITIONS — IT'S SO SHINY" + paragraf; "TALK TO Stillwater Goods Two"; "JOIN Stillwater Goods Two — WE ARE NOT A CULT." + paragraf; "JOIN US"; "START A PROJECT", "AGENCY DECK", "BRAND DECK" | Sama, verbatim; formulir yang sama dibangun lagi di About, non-fungsional | Tidak |
| 16 | About | Wipe ganti halaman | Wipe / slide oranye + hijau gelap menutupi layar saat membuka About | Klik "ABOUT" / "READ ABOUT Stillwater Goods Two" memicu tirai oranye + hijau gelap (600ms sebagai stand-in simulasi — durasi wipe tidak ada di CSS) lalu menuju bagian About | Tidak — lihat "Yang tidak bisa direplika" |
| 17 | About | Keamanan | "Verifying you are human" kecil di kanan bawah selama transisi | TIDAK dibangun (hanya §12) | Tidak |
| 18 | Animasi | Scroll reveal | Heading + paragraf fade / naik saat masuk viewport | Reveal memakai 400ms opacity / 600ms transform cubic-bezier(.87,0,.13,1) — nilai terukur dari CSS situs | Tidak |
| 19 | Animasi | Judul work | Judul work berubah saat scroll | Transisi teks judul 1200ms cubic-bezier(.19,1,.22,1) — nilai terukur dari CSS situs (`.text-animate`); durasi pergantian preview sendiri tidak terukur | Tidak |
| 20 | Animasi | Hover nav | Tanpa perubahan terlihat | Tanpa perubahan | Tidak |
| 21 | Animasi | Panah CTA | Panah `point-fade` saat hover (terukur di CSS, 400ms) | Panah tombol "READ ABOUT Stillwater Goods Two" bergeser + memudar saat hover, 400ms ease-out (nilai terukur) | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- **FLAG TERMINAL — marquee "TALK TO Stillwater Goods Two" tidak ditemukan di HTML statis:** teks "TALK TO Stillwater Goods Two" muncul 0× di seluruh homepage HTML yang disajikan ke curl (begitu juga "TALK TO" dan "marquee" — ketiganya 0×). Strip marquee berulang yang dikutip laporan tidak bisa dikonfirmasi dari terminal; kemungkinan di-render client-side oleh JS SvelteKit, atau tidak ada di varian yang disajikan. Strip tetap dibangun seperti yang dilaporkan (browser observasi MELIHAT strip itu bergerak horizontal), dengan caveat ini dicatat di §12 spesifikasi dan di sini.
- **Varian H1:** H1 di HTML statis berbunyi "…inspire, educate and enable…" (urutan kata educate/enable), sedangkan laporan mengutip "…INSPIRE, ENABLE, AND EDUCATE". Build memakai kata-kata laporan sebagai headline yang terlihat; teks tambahan "– turning attention into lasting brand connection" ada di H1 HTML tapi tidak dikutip laporan.
- Teks loading screen "IMAGINE. CODE. MAGIC.®" muncul 0× di HTML statis (kemungkinan di-render JS/gambar); teks tetap dibangun seperti yang terlihat di layar saat loading.
- Wipe ganti halaman: `.curtain` clip-path terkonfirmasi di CSS, tapi durasi gerakan wipe-nya digerakkan JS dan tidak ada di CSS (transisi CSS 250ms yang ada hanya untuk background-color/color, bukan wipe). Build memakai tirai 600ms sebagai stand-in simulasi; §8A #2 tetap "tidak tercatat".
- Bar progres loading: lebar bar digerakkan JS; tidak ada durasi loading di CSS. Build memakai pengisian 1,2 detik sebagai stand-in simulasi; §8A #1 tetap "tidak tercatat" (indikator loading, bukan animasi).
- Marquee: tidak ada animasi marquee di CSS situs. Build memakai loop 20 detik sebagai stand-in simulasi; §8A #6 tetap "tidak tercatat".
- Hero zoom/glow: hero adalah canvas + video; tidak ada durasi zoom/glow di CSS dan gerakannya tidak terkonfirmasi dari still. Build memakai adegan hutan + penyihir statis (SVG); §8A #3 tetap BELUM TERAMATI.
- Durasi 1200ms pada §8A #4 adalah durasi transisi teks judul work (`.text-animate`); durasi pergantian gambar preview itu sendiri tidak terukur — preview di build berganti label bersama judulnya.
- Foto preview work asli tidak bisa dipakai di file mandiri — build memakai panel placeholder netral berlabel judul work; teks persis di dalam sebagian gambar preview asli tidak terbaca, jadi tidak dikarang.
- Item nav tersembunyi "HOME" dan "EXPERTISE" hanya ada di data halaman, tidak terlihat — tidak dibangun (hanya §12).
- Isi baris tabel "Section" / "Details" / "Description" di About tidak dilaporkan — tidak dikarang.
- Banner cookie tidak pernah direplika di build (teks hanya §12).
- Warna di build memakai nama warna CSS deskriptif (bukan kode hex); nama warna adalah pendekatan dari deskripsi kata-kata (hijau sangat gelap, cokelat gelap, oranye, krem pucat).
