# Spesifikasi Replika 1:1 — Stackline (No. 238)

- **Nomor gabungan:** 238 (DPS-500 #38, Awwwards)
- **Situs asli:** https://stackline.example
- **Observasi:** browser Env 1, 27 Nov 2026, 08:28–09:03 Makkah; homepage dimuat 2×, di-scroll penuh, hover/keyboard dicoba, halaman kedua Cardrail dibuka
- **Laporan inspeksi:** `../laporan-inspeksi-batch-08-dps.md` (bagian No. 238)
- **Status:** replika loader + gerbang entry + homepage adegan laut + section MANIFESTO dan INVESTORS; teks Cardrail dan heading "//02 INVESTORS" hanya data markup (lihat §12); TANPA audio

## §1. Identitas situs

- Nama situs: Stackline
- URL homepage: https://stackline.example
- Halaman kedua yang dibuka: https://stackline.example (Cardrail) — teksnya hanya ada di markup, tidak terlihat di screenshot (lihat §12).
- Tidak ada cookie banner yang teramati. Tidak ada login.
- Suara TIDAK PERNAH dinyalakan saat observasi; masuk lewat "ENTER WITHOUT AUDIO". Build TANPA audio apa pun.

## §2. Loader dan gerbang entry

- Loader hitam: bentuk outline tipis besar yang diputar (rounded shape) di belakang teks tengah; kata "Stackline" putih, kapital polos, spasi lebar, sebagian huruf tampil sebagai glyph scramble/tercoret (huruf H dan X berkedip antara bentuk normal dan glitch); kata "LOADING" kapital putih kecil di atas garis progres horizontal tipis; di bawah, kapital abu kecil: "THIS EXPERIENCE INCLUDES SOUND." / "FOR THE INTENDED ATMOSPHERE, ENABLE AUDIO."
- Setelah loading selesai, dua tombol entry muncul di tengah: "ENTER WITH AUDIO" dan "ENTER WITHOUT AUDIO".
- Pada load pertama, klik "ENTER WITHOUT AUDIO" saat "LOADING" masih tampil tidak menghasilkan apa-apa; setelah menunggu sekitar 15 detik barulah entry berfungsi. Waktu tunggu ini BUKAN durasi animasi (lihat §8A).
- Pada load kedua, loader dan gerbang entry yang sama muncul kembali.

## §3. Homepage — adegan laut 3D (scroll-driven, layar penuh)

- Hampir semua konten visual adalah kanvas; teks di markup halaman sangat sedikit.
- Kiri atas: markah geometris putih dengan kata "Stackline" kapital putih kecil.
- Kanan atas: kontrol suara yang di screenshot terbaca "SOUND OFF" (lihat §11).
- Hero, kiri bawah, kapital putih besar: "THE NEXT WAVE OF VENTURE CAPITAL".
- Kanan bawah: "SCROLL DOWN TO DISCOVER MORE".
- Adegan: laut biru gelap di bawah langit biru gelap, batu/monolit gelap retak yang bersinar di tengah, retakannya menyala biru-putih terang.

### Scroll ke bawah

- Kamera menyelam lewat air ke gua bercahaya biru dengan shard gelap melayang dan kolom cahaya serta partikel yang naik; garis progres vertikal tipis muncul di tepi kanan.
- Transisi partikel gelap, lalu section "//01" / "MANIFESTO" (kiri bawah), heading "Capital with conviction" kapital putih besar — di screenshot huruf-huruf "CAPITAL WITH" sebagian tampil scramble/glitch, sementara teks markup-nya bersih.
- Paragraf Manifesto (verbatim): "We back companies building the next layer of the internet - where AI makes decisions and the distributed ledger keeps them honest. We are not tourists in this space. Stackline is built by people who have spent a decade inside the Ledgerline ecosystem - the developers, operators, and founders who turned Stackline from theory into the rails for real-world applications. We invest early, operate as partners, and leverage our network to create unfair advantages for the companies we back. We believe the convergence of AI and distributed ledger technology is not a trend; it's a structural shift. Our focus is on founders building infrastructure for AI agents, tokenized economies, and systems where trust is built into the code."
- Scroll lebih lanjut melewati transisi partikel gelap dan mencapai "//02" / "INVESTORS", dengan tautan "EXPLORE OUR PORTFOLIO". Heading markup "//02 INVESTORS" adalah "Early access permanent advantage" — heading ini TIDAK terlihat di screenshot pada posisi scroll tersebut (lihat §12).

## §4. Warna (kata-kata saja, tanpa kode warna)

- Loader hitam; laut dan langit biru gelap; cahaya biru-putih terang pada retakan batu dan cahaya gua; huruf putih polos kapital spasi lebar; garis progres abu tipis.

## §5. Tipografi (kata-kata saja, tanpa nama font)

- Kapital putih polos, spasi lebar, di seluruh situs; kapital kecil untuk label dan kontrol.

## §6. Kontrol tepi layar

- Tombol "Go to next company page" / "Go to previous company page" ada di markup di tepi layar; klik pada kontrol next ditolak karena tertutup kanvas; tombol panah kanan tidak menghasilkan perubahan terlihat (lihat §8A baris 6).

## §7. Halaman kedua — Cardrail (https://stackline.example)

- Judul halaman: "Cardrail | Stablecoin Card Infrastructure | Stackline".
- Teks markup: "CARDRAIL.EXAMPLE", tautan "VISIT WEBSITE", "STABLECOIN CARD INFRASTRUCTURE", "CARDRAIL", "CARDRAIL is building the infrastructure for the next generation of debit card accounts, unlocking stabl" [terpotong di rendering — sisanya tidak teramati], kontrol "PREVIOUS COMPANY" dan "NEXT COMPANY".
- Secara visual, halaman Cardrail di browser observasi masih menampilkan adegan partikel/shard gelap yang sama tanpa teks Cardrail terlihat di screenshot — teks perusahaan ada di markup tetapi tidak teramati secara visual, sehingga tata letak di layarnya tidak tercatat. Seluruh teks Cardrail masuk §12 saja dan TIDAK tampil sebagai konten visual di build.

## §8. Animasi dan interaksi

### 8A. Tabel per-animasi

| No. | Gerakan / Animasi | Pemicu — Elemen | Status | Durasi |
| --- | --- | --- | --- | --- |
| 1 | Huruf loader "Stackline" berkedip/scramble antara huruf normal dan glyph tercoret, dengan bentuk outline tipis di belakangnya | Load — huruf loader | Terverifikasi | tidak tercatat |
| 2 | Garis progres tipis di bawah "LOADING" terisi saat adegan dimuat | Load — garis progres loader | Terverifikasi | tidak tercatat |
| 3 | Transisi entry: klik "ENTER WITHOUT AUDIO" (setelah loading selesai) cut/fade dari loader hitam ke adegan laut | Klik — tombol entry | Terverifikasi | tidak tercatat |
| 4 | Kamera terbang saat scroll: kamera menyelam dari permukaan laut ke gua bercahaya, shard melayang, kolom cahaya dan partikel naik, heading hero fade out | Scroll vertikal — adegan 3D layar penuh | Terverifikasi | tidak tercatat |
| 5 | Heading "Capital with conviction" tampil dengan sebagian huruf diganti glyph scramble/acak saat scroll masuk ke section Manifesto | Scroll — heading Manifesto | Terverifikasi | tidak tercatat |
| 6 | Tombol "Go to next company page" / "Go to previous company page" di tepi layar — klik ditolak karena tertutup kanvas, tombol panah kanan tidak menghasilkan perubahan terlihat | Klik / keyboard — kontrol perusahaan | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 5 gerakan. Belum teramati: 1 gerakan/elemen.

## §9. Interaksi klik "SCROLL DOWN TO DISCOVER MORE"

- Klik membuat heading hero menghilang dan batu bergerak naik dalam bingkai, sebagai langkah pertama penerbangan kamera (§8A baris 4).

## §10. Footer

- Tidak ada footer yang teramati di laporan untuk situs ini.

## §11. Kontradiksi (dipertahankan, tidak didamaikan)

- Kontrol suara terbaca "SOUND ON" di markup halaman tetapi "SOUND OFF" di screenshot (label versus state tidak terjawab dari observasi). Di build, kontrol tampil "SOUND OFF" sesuai screenshot dan non-fungsional.
- Heading markup berbunyi "The next waveof venture capital" tanpa spasi antara "wave" dan "of", sementara screenshot menampilkan spasi normal ("THE NEXT WAVE OF VENTURE CAPITAL"). Di build tampil versi screenshot yang berspasi normal; versi markup dicatat di sini sebagai kontradiksi.
- Heading "//02 INVESTORS" "Early access permanent advantage" ada di markup tetapi tidak terlihat di screenshot pada posisi scroll tersebut.
- Masuk lewat "WITHOUT AUDIO" tetap meninggalkan kontrol suara di layar.

## §12. Tidak teramati / hanya data halaman (TIDAK masuk build sebagai konten visual)

- Heading "//02 INVESTORS" — "Early access permanent advantage": hanya di markup, tidak terlihat di screenshot. Tercatat di spesifikasi saja.
- Seluruh teks halaman Cardrail (§7): hanya di markup, tidak terlihat di screenshot. Tercatat di spesifikasi saja; build TIDAK menampilkan teks Cardrail sebagai konten visual.
- Kontrol next/previous company: ada di markup di tepi layar tetapi tanpa efek yang teramati; di build tampil sebagai tombol tepi non-fungsional berlabel sama (lihat laporan-beda).
- Beberapa screenshot tidak tertangkap untuk tab ini (sebagian view tidak menghasilkan screenshot), sehingga sebagian state dicatat dari markup dan dari screenshot yang tertangkap.
- Suara: tidak pernah dinyalakan; build TANPA audio.
