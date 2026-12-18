# Spesifikasi Replika 1:1 — Nori Pantry Craft — https://noripantrycraft.example

Gabungan No. 605 (DPS batch 81, CSSDA; DPS #405). Diobservasi live 28 Nov 2026, browser cloud Environment 2 (observasi penuh 07:07–07:25), desktop, homepage dimuat 2×, di-scroll penuh, hover 2×, satu halaman kedua dibuka (/releases). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login, audio TIDAK diputar. Catatan: di Environment 1 situs ini TIDAK PERNAH lepas dari layar hitam "LOADING" (dua load + reload, tunggu total >30 detik); di Environment 2 situs tampil penuh setelah ~30 detik di kedua load.

## 1. Identitas

- Nama situs: Nori Pantry Craft
- URL: https://noripantrycraft.example
- Jenis: situs label/musik elektronik + toko merch, satu hero layar penuh + halaman kedua Releases (internal).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie banner.

## 2. Struktur

- Loader: layar hitam "LOADING" polos.
- Hero hitam layar penuh: cakram batu ukir di tengah, bar atas, H1 kiri bawah, "LEGALS" kiri bawah, player kanan bawah, kartu fitur berotasi di kanan.
- Tidak ada section kedua — scroll ke bawah hanya memperbesar zoom cakram; tidak ada footer atau section lebih lanjut yang tercapai.
- Halaman kedua Releases: split screen — panel krem/beige kiri (sekitar dua pertiga) dan panel hitam kanan (sekitar sepertiga) dengan cakram batu besar berlanjut ke strip hitam; daftar 15 rilisan; tombol "LIST VIEW" / "CIRCULAR VIEW"; player kanan bawah.
- Urutan halaman: loader — hero (satu-satunya section) — halaman Releases.

## 3. Warna

- Latar hitam, teks putih/off-white, cakram batu abu-abu gelap/hitam.
- Halaman Releases: panel kiri krem/beige pucat dengan teks hitam; panel kanan hitam dengan teks putih.
- Aksen emas gelap pada token warna (hanya dari inspeksi terminal, lihat prompt final).
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Semua teks memakai huruf kapital sans-serif polos dan tebal.
- Label kecil memakai huruf small-caps.
- H1 memakai huruf kapital tebal besar dua baris.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Hero satu layar penuh (100vh), cakram batu mengisi bagian tengah.
- Bar atas tetap: kiri logo + kotak menu, tengah nama situs, kanan akun + keranjang.
- H1 kiri bawah; "LEGALS" kiri bawah; player kanan bawah; kartu fitur di sisi kanan sekitar setengah tinggi.
- Halaman Releases: split screen krem kiri / hitam kanan; daftar rilisan di panel krem; artwork besar di kiri berubah dengan baris fokus.

## 6. Komponen

- Bar atas: mark logo kecil, kotak outline putus-putus berisi "RELEASES", "MERCH", "EVENTS", "ABOUT"; tengah "Nori Pantry Craft"; kanan "ACCOUNT" dan "CART [0]" dalam oval putus-putus.
- Hero: cakram batu ukir abu-abu gelap/hitam dengan figur manusia di tengahnya.
- H1 kiri bawah, kapital putih tebal besar dua baris: "WHEN PRIMITIVISM MEETS INNOVATION."
- Kiri bawah: "LEGALS".
- Kanan bawah: bar pemutar audio hitam dengan border putih putus-putus tipis, ikon previous/play/next putih dan waktu "0:00 / 4:55".
- Sisi kanan, sekitar setengah tinggi: kartu fitur berotasi dengan gambar gelap, label small-caps di atas, judul di bawah, titik pagination dan "VIEW MORE" di kanan bawah.
- Kartu berotasi, terlihat bergantian antar screenshot: label "EVENT", judul "VS X PI | BERLIN 32HR WKNDR"; label "MERCH", judul "Nori Pantry Craft LTD TEE"; label "NEW RELEASE", judul "GLASKIN - UNDULATION". Tiap kartu juga menampilkan "VIEW MORE".
- Teks marquee: "A1. SUGARCOAT • GLASKIN • A1. SUGARCOAT • GLASKIN • A1. SUGARCO." — terpotong apa adanya, tidak dilengkapi.
- Halaman Releases: atas "RELEASES" (bergaris bawah sebagai halaman saat ini), "MERCH", "EVENTS", "ABOUT", "Nori Pantry Craft", "ACCOUNT", "CART [0]"; heading kolom "/NAME", "/ARTIST", "/ID"; tombol kiri bawah "LIST VIEW" (pil hitam terisi, terpilih) dan "CIRCULAR VIEW" (pil outline); player kanan bawah "VIEW RELATED RELEASE", marquee "A1. SUGARCOAT • GLASKIN • A1. SUGARCOAT • GLASKIN • A1. SUGARCO." dan "0:00 / 4:55".
- Daftar rilisan (15, terbaru dulu): "UNDULATION • GLASKIN" "/PI15"; "EVERYTHING UNDER CONTROL • CHLÄR" "/PI14"; "WHEN WE FROZE • IGNEZ" "/PI13"; "BITE THE HAND THAT FEEDS YOU • HADONE" "/PI12"; "AND THE PATTERN REPEATS • TEMUDO" "/PI11"; "BREAKTHROUGH • CHLÄR" "/PI10"; "SOFT POWER • FUNK ASSAULT" "/PI09"; "A CALL FOR RESPONSE • NEO" "/PI08"; "NATIVE CALL • MAŌH" "/PI07"; "SONORA • ALARICO" "/PI06"; "THE ARCHITECT OF SHADOWS • CHLÄR" "/PI05"; "PACES OF PLACES • FUNK ASSAULT" "/PI04"; "CARNAL FEVER • ALARICO" "/PI03"; "MODERN SURVIVAL • CHLÄR" "/PI02"; "MINIMUM ONE POST A WEEK • FUNK ASSAULT" "/PI01".
- Baris terpilih invert (background hitam, teks putih): "UNDULATION • GLASKIN" "/PI15" di atas, dan kemudian "MINIMUM ONE POST A WEEK • FUNK ASSAULT" "/PI01" setelah scroll.
- Artwork besar di kiri berubah dengan baris yang jadi fokus — foto udara tabrakan mobil di zebra cross untuk baris atas, dan kotak hitam dengan monogram abstrak putih besar untuk baris bawah.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Loader: "LOADING"
- Navigasi dan header: "RELEASES" / "MERCH" / "EVENTS" / "ABOUT" / "Nori Pantry Craft" / "ACCOUNT" / "CART [0]"
- H1: "WHEN PRIMITIVISM MEETS INNOVATION."
- Area footer/player: "LEGALS" / "VIEW MORE" / "VIEW RELATED RELEASE" / "A1. SUGARCOAT • GLASKIN • A1. SUGARCOAT • GLASKIN • A1. SUGARCO." / "0:00 / 4:55"
- Kartu fitur: "EVENT" / "VS X PI | BERLIN 32HR WKNDR" / "MERCH" / "Nori Pantry Craft LTD TEE" / "NEW RELEASE" / "GLASKIN - UNDULATION" / "VIEW MORE"
- Halaman Releases: "RELEASES" / "MERCH" / "EVENTS" / "ABOUT" / "Nori Pantry Craft" / "ACCOUNT" / "CART [0]" / "/NAME" / "/ARTIST" / "/ID" / "LIST VIEW" / "CIRCULAR VIEW" / "VIEW RELATED RELEASE" / "A1. SUGARCOAT • GLASKIN • A1. SUGARCOAT • GLASKIN • A1. SUGARCO." / "0:00 / 4:55"
- Daftar rilisan: "UNDULATION • GLASKIN" / "/PI15" / "EVERYTHING UNDER CONTROL • CHLÄR" / "/PI14" / "WHEN WE FROZE • IGNEZ" / "/PI13" / "BITE THE HAND THAT FEEDS YOU • HADONE" / "/PI12" / "AND THE PATTERN REPEATS • TEMUDO" / "/PI11" / "BREAKTHROUGH • CHLÄR" / "/PI10" / "SOFT POWER • FUNK ASSAULT" / "/PI09" / "A CALL FOR RESPONSE • NEO" / "/PI08" / "NATIVE CALL • MAŌH" / "/PI07" / "SONORA • ALARICO" / "/PI06" / "THE ARCHITECT OF SHADOWS • CHLÄR" / "/PI05" / "PACES OF PLACES • FUNK ASSAULT" / "/PI04" / "CARNAL FEVER • ALARICO" / "/PI03" / "MODERN SURVIVAL • CHLÄR" / "/PI02" / "MINIMUM ONE POST A WEEK • FUNK ASSAULT" / "/PI01"

## 8. Animasi

- Load: layar hitam "LOADING" diganti hero yang ter-render; durasi tidak tercatat.
- Scroll ke bawah: cakram batu zoom membesar progresif, mengisi viewport, figur ikut membesar; H1, "LEGALS" dan player tetap terlihat di bawah.
- Scroll balik ke atas dan tekan Home TIDAK mengembalikan framing cakram kecil awal.
- Waktu berlalu: kartu fitur berotasi antara EVENT, MERCH dan NEW RELEASE; interval tidak tercatat.
- Hover "RELEASES" di navigasi: tidak ada perubahan terlihat.
- Hover tombol play di pemutar audio: tidak ada perubahan terlihat; waktu tetap "0:00 / 4:55" dan tidak ada audio yang diputar.
- Halaman /releases: baris terpilih invert + artwork berganti; swap tanpa gerak teramati.
- Tidak ada durasi animasi yang terukur dari observasi browser — durasi terisi hanya dari inspeksi terminal untuk baris yang terpetakan di §8A.

### 8A. Daftar per-animasi

1. Load — homepage — layar hitam "LOADING" diganti hero yang ter-render — BELUM — tidak tercatat — Di Env 1 tidak pernah lepas; di Env 2 render setelah ~30 detik; durasi loading persis tidak diukur
2. Scroll — cakram batu — zoom membesar saat scroll ke bawah — Terverifikasi — tidak tercatat — KANDIDAT terminal-only: kata disc/stone/zoom/sticky 0 kemunculan di CSS/HTML; zoom digerakkan JS/Lenis; infinite-rotate 120s linear infinite adalah rotasi karakter loader, bukan cakram
3. Waktu — kartu fitur — berotasi otomatis EVENT/MERCH/NEW RELEASE — Terverifikasi — tidak tercatat — KANDIDAT terminal-only: kartu terkonfirmasi di HTML; autoplay/setInterval/interval 0 kemunculan; interval rotasi otomatis tidak tercatat di CSS; nilai terukur yang ada hanya hover gambar kartu scale(1.025), 1s
4. Hover — "RELEASES" — tanpa perubahan — BELUM — tidak tercatat — Hover state tanpa perubahan
5. Hover — tombol play — tanpa perubahan; audio tidak diputar — BELUM — tidak tercatat — Hover state tanpa perubahan; player statis
6. Fokus baris — halaman /releases — baris terpilih invert + artwork berganti — BELUM — tidak tercatat — Swap tanpa gerak teramati

Terverifikasi: 2 animasi. BELUM: 4 animasi.

## 9. Halaman kedua

- Releases — internal: https://noripantrycraft.example
- Layout split screen — krem/beige pucat di kiri (sekitar dua pertiga) dan hitam di kanan (sekitar sepertiga) dengan cakram batu besar berlanjut ke strip hitam. Teks kapital sans-serif hitam di panel beige; teks putih di panel hitam.
- Heading halaman TIDAK terlihat di screenshot desktop (bagian atas panel beige kosong).
- Daftar 15 rilisan (teks di §7), terbaru dulu; baris terpilih invert; artwork berganti dengan baris fokus (foto udara tabrakan mobil di zebra cross untuk baris atas, kotak hitam + monogram putih abstrak untuk baris bawah).
- Halaman kedua ini dibangun di build sebagai view kedua (klik "RELEASES" di navigasi; "Nori Pantry Craft" kembali ke homepage).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Loader: di Environment 1 situs TIDAK PERNAH lepas dari "LOADING" (2 load + reload, >30 detik); di Environment 2 render setelah ~30 detik di kedua load — catat dua-duanya; build menampilkan hero dalam keadaan sudah dimuat (tanpa loader yang menggantung).
- Scroll cakram: scroll ke bawah memperbesar zoom cakram; scroll balik ke atas dan tekan Home TIDAK mengembalikan framing cakram kecil awal — catat dua-duanya; build memakai zoom yang hanya membesar mengikuti scroll maksimum (tidak pernah mengecil kembali).
- Kartu fitur berotasi (§8A baris 3, Terverifikasi, interval "tidak tercatat"): STAND-IN — build memakai rotasi otomatis dengan interval 5 detik. Nilai 5 detik ini adalah stand-in yang DINYATAKAN di sini (§11 spec), di prompt final, dan di laporan-beda; §8A tetap "tidak tercatat" karena interval asli tidak terukur.
- Player "0:00 / 4:55" statis — audio TIDAK diputar; build sebagai player statis tanpa audio.
- Marquee "A1. SUGARCOAT • GLASKIN • A1. SUGARCOAT • GLASKIN • A1. SUGARCO." terpotong apa adanya — JANGAN dilengkapi.
- Kartu EVENT: judul di screenshot "VS X PI | BERLIN 32HR WKNDR", sedangkan HTML homepage (inspeksi terminal) memuat "KOMPASS KLUB SHOWCASE" — build memakai judul yang terlihat di screenshot.
- Hover "RELEASES" dan hover tombol play (§8A baris 4–5, BELUM): tanpa perubahan — build tidak memberi efek hover pada keduanya.
- Baris terpilih invert + artwork berganti (§8A baris 6, BELUM): di build, klik baris rilisan meng-invert baris itu dan mengganti artwork (tanpa gerak).
- Tidak ada stand-in/simulasi lain di build ini.

## 12. Yang TIDAK direplika / tidak teramati

- Heading halaman Releases — TIDAK terlihat di screenshot desktop — tidak dibangun.
- Caption kecil di dalam foto artwork Releases — tidak terbaca di screenshot desktop — tidak dibangun.
- Teks kecil di dalam gambar poster event kartu fitur — tidak terbaca di screenshot desktop — tidak dikutip dan tidak dibangun.
- "CIRCULAR VIEW" — tidak dibuka saat observasi — tidak dibangun sebagai view; tombol tampil sebagai pil outline (tidak aktif).
- Halaman Merch, Events, About, Account, Cart — hanya disebut di navigasi, tidak dibuka — tidak dibangun.
- Section kedua di bawah hero — tidak ada yang tercapai saat scroll — tidak dibangun.
- Banner cookie/privacy — tidak ada di situs ini — tidak dibangun.
- Audio — tidak diputar saat observasi — tidak dibangun (tanpa elemen audio).
