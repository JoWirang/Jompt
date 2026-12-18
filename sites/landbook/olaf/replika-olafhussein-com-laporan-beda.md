# Laporan Beda — Hearth & Mill Craft (replika vs situs asli)

- **URL:** https://hearthmillcraft.example
- **JENIS SITUS:** Toko e-commerce fashion (label Amsterdam — koleksi Hearth & Mill Craft/Hearth & Mill Craft 26 Hearth & Mill Craft) — Hearth & Mill Craft
- **Tanggal observasi:** 27 Nov 2026, ~12:42–13:02 UTC (15:42–16:02 Asia/Riyadh), Env 1
- **Sumber:** laporan inspeksi DPS batch 19 (laporan-inspeksi-batch-19-dps.md) — bagian No. 292 — + replika-olafhussein-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view About dalam file yang sama)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Foto layar penuh (pria berkardigan cokelat di meja dengan kartu remi) dengan "Hearth & Mill Craft" putih raksasa di tengah | Panel placeholder berlabel dengan deskripsi foto + teks "Hearth & Mill Craft" putih raksasa; bukan foto asli | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Homepage | Dropdown MEN | Hover "MEN" membuka panel dropdown (isi tidak tercatat rinci di laporan) | Hover "MEN" hanya memberi underline; tidak ada panel yang dibangun | Catat isi panel MEN dari situs asli bila tersedia | Low |
| 3 | Homepage | Dropdown WOMEN | Panel dropdown putih terbuka saat hover ("Highlighted" + "Womens Clothing") | Panel yang sama terbuka saat hover (muncul seketika, tanpa gerakan) dengan isi yang sama | Tidak perlu diperbaiki — gerakan buka tidak teramati | Low |
| 4 | Homepage | Heading musim liburan | "This Hearth & Mill Craft season, familiar traditions take on a new meaning as we explore the world of 'Tangled T…" (terpotong) | Heading yang sama sampai titik potong ("'Tangled T…") | Lengkapi kalimat bila teks lengkap tersedia | Low |
| 5 | Homepage | Tangled Traditions | "Tangled Traditions. Our Hearth & Mill Craft/Hearth & Mill Craft 2026 Hearth & Mill Craft collection celebrates coming home, blending old tra…" (terpotong) | Teks yang sama sampai titik potong | Lengkapi kalimat bila teks lengkap tersedia | Low |
| 6 | Homepage | OUR LIFE AS FRIENDS | Enam profil teman dengan biografi (terpotong di tampilan browser) | Enam kartu dengan nama dan biografi yang sama sampai titik potong | Lengkapi biografi bila teks lengkap tersedia | Low |
| 7 | Homepage | STAY IN THE LOOP | Blok newsletter (teks terpotong) + pengulangan dengan pengantar berbeda | Dua blok newsletter dengan teks yang sama sampai titik potong; kolom "Email address" + tombol "Subscribe" + "We will never share your email with anyone else." | Lengkapi teks bila teks lengkap tersedia | Low |
| 8 | Semua | Semua | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 9 | Semua | Semua gambar | Foto/gambar situs asli (hero, produk, teman, About) | TANPA gambar asli sama sekali — build hanya teks, blok berwarna, dan panel placeholder berlabel | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 10 | Homepage | Hero (load awal) | Pada load awal beberapa gambar hero dilaporkan unavailable/pending dalam pengecekan browser, lalu ter-decode pada reload | Semua panel tampil normal di build (tidak direproduksi kegagalannya) | Tidak perlu diperbaiki — kegagalan itu kemungkinan lingkungan observasi | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Bar promo hitam bawah: "For a limited time only you will receive a free pair of running socks with every Running item purchase." (fixed di bawah).
- Header putih: wordmark "O L A F", "MEN", "WOMEN", "ACCESSORIES", "FRIENDS", "LOYALTY", "SEARCH", "ACCOUNT", "WISHLIST[0]", "CART [0]".
- Hero: "Hearth & Mill Craft" raksasa + strip tiga panel "MENSWEAR", "WOMENSWEAR", "ACCESSORIES".
- "Hearth & Mill Craft / Hearth & Mill Craft 26 Hearth & Mill Craft NEW ARRIVAL" — keempat produk dengan harga SR: 1,007.00 / 546.00 / 672.00 / 1,259.00 SR.
- "Tangled Traditions" + "SHOP COLLECTION"; "COLLECTION", "Hearth & Mill Craft X KINFORMS", "CONCEPT".
- "OUR LIFE AS FRIENDS" / "OURLIFEASFRIENDS" (tanpa spasi, persis) + enam profil teman + "READ MORE".
- Newsletter "STAY IN THE LOOP" dua kali, sesuai pengulangan di situs asli.
- Footer lengkap: BRAND / INFO / POLICIES / SOCIALS / HI FRIEND, "Saudi Arabia [English]", "© 2026", "Hearth & Mill Craft".
- Halaman About: "ABOUT US", "Our Life As Friends", heading "Founded in 2015…" (terpotong), kartu FW26 Hearth & Mill Craft / RUNNING CAPSULE / FRIENDS PLATFORM.
- Animasi §8A: 0 terverifikasi / 7 BELUM TERAMATI — situs jujur statis; dropdown hanya muncul seketika tanpa gerakan, scroll polos, tidak ada loading screen.
- Tidak ada audio di build (tidak ada tag audio, tidak ada autoplay).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Gerakan buka panel dropdown WOMEN/MEN (slide/fade) — panel hanya tampil.
- Underline nav saat hover — tanpa gerakan.
- Gerakan gambar hero / carousel — foto statis.
- Marquee / strip looping — tidak ada.
- Scroll reveal / fade — scroll polos.
- Loading screen — tidak ada.
- Isi panel dropdown MEN — tidak tercatat; panel tidak dibangun.
