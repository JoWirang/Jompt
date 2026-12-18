# SPESIFIKASI REPLIKA — Vespera 18 (#753, Lapa, batch 151)

## 1. IDENTITAS
- Situs: Vespera 18 — https://vespera18.example
- Nomor: #753 (fase 2 Lapa)
- Folder: `lapa/Vespera 18/`
- Judul tab homepage: "Vespera 18 · Brand & Digital Design Agency · Amsterdam"

## 2. RINGKASAN
Vespera 18 adalah studio desain brand & digital di Amsterdam. Homepage: hero starburst gelap "Emotion is the heart of every decision", H1 kalimat panjang tentang studio, section "Jump to" (4 item), "Our work" (4 case), kartu newsletter biru, footer CTA "Ready when you are". TIDAK ADA harga, TIDAK ADA cookie dialog, TIDAK ADA video. Kelima sub-halaman 404 identik (H1 "404").

## 3. STRUKTUR NAVIGASI
- Header: pill abu-abu tembus pandang membulat, "WORK" kiri, "Vespera 18" tebal huruf kecil di tengah, "ABOUT" kanan. Tidak ada tombol/CTA di header. Sticky TIDAK terkonfirmasi penuh: header jelas di atas viewport saat load dan saat di footer (menumpuk kartu newsletter biru), tapi di beberapa screenshot tengah tidak jelas terlihat.
- Halaman 404: tanpa logo; hanya "WORK" dan "ABOUT" di struktur header.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #000 (39×), #1c1c1c (12×), #ededed (8×), #7a7a7a (7×), #242424, #fff, #09f, #0038ff (aksen biru), #f2efec, #f9f8f6.
- Font (terminal): Graphik Medium (H1: 60px desktop / 40px tablet / 31px mobile, letter-spacing -0.05em/-0.04em, weight 500). Daftar font Framer lain (ABC Favorit, AS Therma, American Typewriter, dsb.) tercatat di CSS tapi bukan font utama halaman.
- Ukuran teks tersering (terminal): 16px (5×), 18px (4×), 14px (4×), 40px (3×), 60px (3×). Radius tersering: 15px, 10px. Breakpoint: 810px / 1200px / 1440px / 1999px.
- prefers-reduced-motion: 0 aturan.

## 5. URUTAN SECTION HOMEPAGE
1. Hero: starburst gelap (navy/hitam, sinar putih-biru memancar dari tengah), headline "Emotion is the heart of every decision", sub-teks, tanpa tombol.
2. Intro: H1 kalimat panjang (lihat §7).
3. "Jump to" — 4 item.
4. "Our work" — 4 case + "See all" / "See all our work".
5. Kartu newsletter biru.
6. Footer CTA "Ready when you are" + tombol "Book call" + logo "Vespera 18".

## 6. HARGA & STATISTIK
- TIDAK ADA harga di mana pun, termasuk sub-halaman. Tidak ada mata uang.
- TIDAK ADA statistik numerik.

## 7. DETAIL HOMEPAGE
- H1 (persis): "Vespera 18 is a brand and digital design studio in Amsterdam, building identity systems and digital experiences for design-led product brands. Recent work includes Vitra, Nike, Tony's Chocolonely, and Leica."
- H2 (urutan visual): WORK; ABOUT; "Emotion is the heart"; "of every decision"; "Jump to"; "Website of the Year"; "Our latest case for Vitra has won Framer Website of the Year"; "Join our bookclub"; "5th of November we're back with GRIMM Gallery"; "Our team"; "Contact"; "Our work"; "Book call". WORK dan ABOUT adalah item header, tampil sebagai H2 di struktur halaman.
- Hero: starburst full-screen navy/hitam. Headline putih: "Emotion is the heart of every decision". Sub-teks: "Whether it’s a product or a service, people choose with their hearts, not just their heads. We create the world your product lives in." Tidak ada tombol hero.
- "Jump to" (4 item): "Website of the Year" — "Our latest case for Vitra has won Framer Website of the Year", "See announcement"; "Join our bookclub" — "5th of November we're back with GRIMM Gallery", "RSVP"; "Our team" — "Small team, big results.", "Meet team"; "Contact" — "By mail, phone or book a call.", "Learn more".
- "Our work": "See all" / "See all our work". Case (urut): "Vitra" — "A chair icon re-imagined"; "Atomic" — "The best day of winter"; "ILGM" — "The cannabis connoisseurs"; "Ask Phill" — "A new online home". Setiap case berupa tile gambar besar dengan nama + subtitle, label "SEE CASE" di pill mengambang saat scroll.
- Kartu newsletter (biru, tengah): "Industry insights, agency updates & Store discounts", field email menampilkan "hello@vespera18.example" dan tombol "Submit". Email itu sudah tampil di field pada screenshot; tidak ada yang dimasukkan.
- Footer: "Ready when you are" dan tombol "Book call", logo "Vespera 18". Tidak ada copyright, alamat, email, nomor telepon, atau daftar link footer di screenshot footer.
- Loader: tidak ada teks/spinner loader. Screenshot pertama saat load pertama seluruhnya hitam sebelum hero muncul di view berikutnya. Saat reload, kotak biru/transisi sempat terlihat di view pertama setelah reload, lalu halaman stabil; reload mengembalikan posisi scroll sebelumnya di footer.
- Video: TIDAK ADA video (bermain/gagal/pesan). Hero adalah gambar starburst diam. Di satu view tengah-scroll, pemeriksaan browser melaporkan 3 gambar tidak tersedia; view berikutnya 0 tidak tersedia dan gambar terlihat — transient, bukan kegagalan video.
- Cookie dialog: TIDAK ADA.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat di CSS (Framer JS-driven) | tidak tercatat | BELUM terverifikasi |
| 2 | Header (pill) | sticky tidak terkonfirmasi penuh (terverifikasi observasi) | tidak tercatat | BELUM terverifikasi |
| 3 | Loader | layar pertama hitam sebelum hero muncul; kotak biru/transisi singkat saat reload (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Video | 7 <video> di HTML mentah (loop, muted, playsinline); tidak terlihat di browser | tidak tercatat | tidak terverifikasi |
| 5 | Tombol/hover | tidak tercatat di CSS (Framer JS-driven) | tidak tercatat | BELUM terverifikasi |
| 6 | Work tiles ("SEE CASE") | tidak tercatat di CSS (Framer JS-driven) | tidak tercatat | BELUM terverifikasi |
| 7 | Kartu newsletter | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 8 | Gambar pending (transient) | 3 gambar tidak tersedia di satu view, lalu terlihat (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Footer | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 10 | Halaman 404 | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Header pill tidak dibuat sticky (sticky tidak terkonfirmasi penuh).
- Newsletter: field email menampilkan hello@vespera18.example sesuai observasi; tombol Submit tidak di-klik saat observasi.
- Label "SEE CASE" di pill mengambang pada tiap case.
- Video: TIDAK dibangun sebagai video (hanya panel berlabel).

## 9. SUBPAGE
- /pricing, /about, /blog, /contact, /careers — SEMUANYA 404, tanpa redirect (URL tetap seperti diminta). Title: "Page Not Found | Vespera 18". H1: "404". Teks: "BACK TO HOME" dengan "HOME" dalam pill. Tidak ada logo di view 404; hanya "WORK" dan "ABOUT" di struktur header.

## 10. FOOTER
- Lihat §7: "Ready when you are", tombol "Book call", logo "Vespera 18".

## 11. ALUR PENGGUNA
- Hero → Intro → Jump to → Our work → Newsletter → Footer.
- Semua sub-halaman → 404 yang sama ("HOME" kembali ke homepage).

## 12. YANG BELUM PASTI
- Di HTML mentah ada 2 tag <h1>: sub-teks hero ("Whether it’s a product or a service…") dan kalimat intro (huruf terpisah per span). Observasi browser hanya mencatat SATU H1 (kalimat intro) dan headline hero sebagai H2 — build mengikuti observasi browser.
- 7 <video> di HTML mentah (loop, muted, playsinline, aset Framer) TIDAK terlihat di browser; TIDAK dibangun sebagai video, hanya panel berlabel.
- Tidak ada durasi/easing di CSS inline Framer (animasi JS-driven); semua sel durasi yang tidak terukur ditulis "tidak tercatat di CSS (Framer JS-driven)" atau "tidak tercatat".
- Field email newsletter menampilkan hello@vespera18.example di screenshot — dibangun apa adanya dengan alamat itu di field, dicatat di sini.
- Apakah header benar-benar sticky — tidak terkonfirmasi penuh; tidak dibangun sticky.
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (2V/7B/1X); sel Durasi/Easing terisi: 6.
