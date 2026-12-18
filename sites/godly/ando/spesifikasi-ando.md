# SPESIFIKASI REPLIKA — Draftline House

- URL: https://draftlinehouse.example
- JENIS SITUS: Situs studio satu blok — satu layar, konten disembunyikan
- Tanggal observasi: 27 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Draftline House (Draftline House Studio)
- URL: https://draftlinehouse.example (tidak ada redirect)
- Judul tab homepage: "Draftline House studio"
- Bahasa: Inggris.
- Jenis: satu blok terpusat di latar abu-abu pucat polos; tanpa header, nav, tombol, atau footer.

## §2. PETA SITUS

- /pricing → not-found response. Halaman putih polos hanya menampilkan teks {"error":"Not found"} di kiri atas. TIDAK ADA H1, copy ringkasan, tombol, header, atau footer. Label "Pretty-print" dan checkbox di atasnya adalah chrome browser (JSON viewer), bukan konten situs.
- /about → identik dengan /pricing: hanya {"error":"Not found"}.
- /blog → identik dengan /pricing: hanya {"error":"Not found"}.
- /contact → identik dengan /pricing: hanya {"error":"Not found"}.
- /careers → identik dengan /pricing: hanya {"error":"Not found"}.
- Judul tab-strip ("draftlinehouse.example" dst.) BUKAN judul halaman — tidak dibangun sebagai judul. Kode status HTTP numerik TIDAK terverifikasi — sub-page dideskripsikan sebagai not-found response, bukan status numerik terverifikasi.

## §3. PALET WARNA

- Latar abu-abu pucat polos; teks gelap; mark logo garis biru.
- Hex adalah perkiraan visual.

## §4. HEADER

- TIDAK ADA header yang terlihat. Tidak ada menu navigasi, tautan nav, atau tombol header.

## §5. URUTAN SECTION HOMEPAGE

1. Satu blok terpusat — mark logo garis biru kecil di atas H1 "Draftline House STUDIO" + copy "EVERYTHING IS HIDDEN RIGHT NOW. FOR A GOOD REASON."
2. Tidak ada section lain — scroll ~0,7 layar dua kali tidak menghasilkan gerakan atau konten baru; halaman tampak tidak bisa di-scroll.

## §6. DETAIL HOMEPAGE

- H1 persis: "Draftline House STUDIO".
- Copy hero persis: "EVERYTHING IS HIDDEN RIGHT NOW. FOR A GOOD REASON."
- Logo: mark garis biru kecil di tengah di atas H1, menyerupai topi / piring terbang dengan pinggiran, dengan dua bintang kecil di bawahnya. Tidak ada wordmark yang legible selain H1 itu sendiri. Apakah logo adalah gambar HTML, grafik inline, atau aset CSS/SVG tidak dapat ditentukan dari observasi visual saja — mark dibangun dengan CSS.
- Tidak ada tombol, harga, atau copy lain.
- Tidak ada perubahan yang terlihat antar screenshot — sebelum scroll, setelah scroll, maupun setelah reload.

## §7. HARGA & STATISTIK

- Tidak ada harga di situs ini.
- Tidak ada statistik angka.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Halaman tidak bergeser saat di-scroll | Scroll | Dua kali scroll ~0,7 layar tidak menghasilkan gerakan atau konten baru; halaman tampak tidak bisa di-scroll dan layar yang sama tampil di setiap screenshot | 0 transition, 0 animation, 0 @draftlinehouse di CSS; halaman statis | Terverifikasi |
| 2 | Reload: konten dan layout tidak berubah | Load | Setelah satu reload, halaman menampilkan konten yang sama dalam layout yang sama di atas halaman: logo, "Draftline House STUDIO", dan "EVERYTHING IS HIDDEN RIGHT NOW. FOR A GOOD REASON." | 0 transition, 0 animation, 0 @draftlinehouse di CSS | Terverifikasi |
| 3 | Tidak ada animasi, fade, gerakan, atau perubahan loading antar screenshot | Load | Logo, H1, dan copy tetap di tempat yang sama dengan tampilan yang sama sebelum scroll, setelah scroll, dan setelah reload | 0 transition, 0 animation, 0 @draftlinehouse di CSS | Terverifikasi |
| 4 | Sub-page tampil sebagai halaman JSON viewer polos | Load | Kelima sub-page menampilkan halaman putih polos dengan hanya teks {"error":"Not found"} di kiri atas, plus label "Pretty-print" dan checkbox (chrome browser, bukan konten situs) | Tidak ditiming | Terverifikasi |
| 5 | Kode status HTTP numerik | Load | Browser tidak menampilkan kode status numerik untuk halaman mana pun; sub-page dideskripsikan sebagai not-found response berdasarkan teks yang terlihat, bukan status numerik terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 6 | Jenis aset logo (gambar HTML / grafik inline / CSS-SVG) | Load | Browser melaporkan 0 gambar HTML decoded, 0 pending, 0 unavailable; apakah logo biru kecil adalah gambar HTML, grafik inline, atau aset CSS/SVG tidak dapat ditentukan dari observasi visual saja | logo adalah SVG inline di HTML mentah (bukan <img>); 0 <img> di HTML mentah | BELUM terverifikasi |
| 7 | Konten di bawah bagian atas sub-page | Load | Hanya bagian atas tiap sub-page yang dilihat (instruksi top-only); tiap sub-page hanya menunjukkan satu baris error dan halaman putih kosong di bawahnya di viewport | Tidak ditiming | BELUM terverifikasi |
| 8 | Alasan konten disembunyikan | Load | Homepage tidak memberi penjelasan selain "FOR A GOOD REASON." — tidak ada alasan, tanggal, kontak, atau tautan yang terlihat, jadi tidak ada yang dinyatakan | Tidak ditiming | BELUM terverifikasi |
| 9 | Tautan / tombol apa pun di homepage atau sub-page | Klik | Tidak ada tautan, tombol, menu, atau elemen klik yang terlihat di homepage atau sub-page; tidak ada yang diklik sehingga tujuan, hover state, atau hasil interaksi tidak terverifikasi | 0 elemen <a>/tombol di HTML mentah | BELUM terverifikasi |
| 10 | Loader / spinner | Load | Tidak ada loader, spinner, atau teks loader yang terlihat | 0 'loader' di HTML mentah | TIDAK ada |
| 11 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog atau pop-up yang terlihat | 0 'cookie' di HTML mentah | TIDAK ada |
| 12 | Header / nav / footer | Load | Tidak ada header, menu navigasi, tautan nav, tombol header, atau footer yang terlihat di homepage | 0 <header>/<footer> di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 5 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §8. KOMPONEN & INTERAKSI

- Halaman tidak bergeser saat di-scroll.
- Reload tidak mengubah apa pun.
- Tidak ada animasi, fade, gerakan, atau perubahan loading yang terlihat.
- TIDAK ada loader, cookie dialog, atau pop-up.
- Tidak ada elemen yang dapat diklik di homepage maupun sub-page.

## §9. ALUR

- Tidak ada alur yang terverifikasi (tidak ada elemen klik yang terlihat).

## §10. RESPONSIF

- Hanya desktop yang diobservasi. Tablet/mobile BELUM terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada header, nav, tombol, atau footer di homepage.
- Tidak ada H1 di kelima sub-page.
- Tidak ada loader, cookie dialog, atau pop-up.
- Tidak ada alasan, tanggal, kontak, atau tautan tentang konten yang disembunyikan — homepage hanya memberi "FOR A GOOD REASON."

## §12. YANG BELUM PASTI

- Alt gambar logo "Draftline House studio" hanya page-text-only (metadata di page data, bukan teks legible di screenshot) — dicatat sebagai metadata, bukan copy terverifikasi.
- Judul tab-strip sub-page ("draftlinehouse.example" dst.) tampil di tab strip browser sementara kolom judul tampilan halaman kosong — dilaporkan apa adanya, bukan sebagai judul halaman.
- Kode status HTTP numerik TIDAK terverifikasi untuk halaman mana pun.
- Konten di bawah bagian atas sub-page tidak diverifikasi (top-only); tiap sub-page hanya menunjukkan satu baris error dan halaman putih kosong di bawahnya di viewport.
