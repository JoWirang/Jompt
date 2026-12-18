# Laporan Beda — Margin Journal (replika vs situs asli)

- **URL asli:** https://marginjournal.example
- **Halaman kedua:** Overlay CONTACT (URL yang sama, tanpa navigasi)
- **Tanggal observasi:** 27 Nov 2026, Env 1

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

- Loader dipercepat: persentase "0 %" → "100 %" naik dalam sekitar 4 detik di replika (asli: total sekitar 52 detik, checkpoint terukur 3–5% ~12 dtk, 47% ~32 dtk, 100% ~52 dtk). Karakter scramble dan checkpoint yang sama dipertahankan; hanya kecepatannya dipercepat.
- Bentuk character-art gerbang (bentuk tribal/tanduk dari karakter-karakter kecil) disederhanakan menjadi pola karakter segitiga; bentuk aslinya tidak dapat direplika persis tanpa aset.
- Bentuk tribal tiga dimensi perak/krom tengah memakai placeholder bentuk berduri CSS (clip-path) — bukan model 3D asli. Terrain titik-titik merah memakai pola titik CSS; saat hover terrain berubah menjadi bentuk perak (sesuai observasi).
- Gambar 120 × 120 piksel di kiri bawah gerbang tidak dimuat di replika (gagal dimuat saat observasi — tidak teramati).
- Tampilan visual section bawah (strip "{QUICK}", band kolaborasi, testimoni, tim, layanan, klien) hanya memakai teks dari laporan — screenshot section bawah gagal dilampirkan saat observasi, jadi layout visualnya tidak diketahui dan tidak dikarang; section ditampilkan sebagai daftar teks sederhana.
- Efek scramble label diimplementasikan sebagai scramble acak berkala (setiap ~2,6 detik satu label dipilih acak lalu scramble dan resolve). Frekuensi persis di situs asli tidak terukur — hanya pola "berulang kali scramble lalu resolve" yang teramati.
- TANPA AUDIO: kontrol "{SOUND} / ON / OFF" tampil non-fungsional di replika (suara tidak pernah dinyalakan saat observasi; tidak ada tag audio).
- Headline hero memakai versi entry kedua ("{EVERY SOLUTION IS CRAFTED WITH PURPOSE, ENSURING EXCEPTIONAL QUALITY AND RESULT}"). Versi entry pertama ("{MAY YOUR PIXELS BE AS SHARP AS OUR DESIGN AND THE JOURNEY AS SMOOTH AS OUR DEVELOPMENT. MAY YOUR PROJECTS BE AS BOLD AS OUR IDEAS AND YOUR VISION AS CLEAR AS OUR CODE.}") dicatat di spesifikasi §12 dan di sini, tidak dirender di build.

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim dalam kurung kurawal: "{PREMIUM DESIGN AND / DEVELOPMENT PARTNER. / DELIVERING EXCELLENCE}", "{VERESK/} {NORVAL}", "{SOUND}", "ON", "OFF", "CONTACT", "{EVERY SOLUTION IS CRAFTED WITH PURPOSE, ENSURING EXCEPTIONAL QUALITY AND RESULT}", "{Margin Journal}", "CLICK TO BREAK", "44.1200°N, 17.8800°E", "TAP TO OPEN", "001", "{QUICK}" (diulang 10× identik), "{FIGMA}", "{HTML/CSS}", "{FIGJAM}", "{REACT}", "{JAVASCRIPT}", "{TYPESCRIPT}", "{JITTER}", "WHAT IF THIS IS THE SIGN TO COLLABORATE", "{SOCIALS}", "LKDN", "YT", "IG", "{STRAIGHT FROM THE CLIENT}", nama-nama tim, teks pendiri, "{THE WORK WE DO}" + 11 layanan, "CREATE WHAT OTHERS WON'T DARE TO", "{THOSE WHO CHOSE US}" + 16 klien termasuk "{&WEAVE}our product :)", "{MARIN VISUAL SOLUTIONS KFT}", "{VERESK, NORVAL}", "LUMA of the Day", "CLICK TO ENTER", "{HEADPHONES RECOMMENDED}", "LUMA / OF THE DAY", "S. / Site of the Day".
- Overlay CONTACT: langkah terpotong "01 LET'S PA…", "02 TELL US…", "03 PLEASE S…" + "CLOSE".
- Kontradiksi dipertahankan: headline hero beda antar entry; "{QUICK}" 10×; "{&WEAVE}our product :)"; "ON" di-highlight sementara gerbang merekomendasikan headphones; "CON3W#Q" / "CJ6t 8 ! #76S3" hanya contoh scramble tengah jalan (bukan teks permanen).
- §8A: 5 Terverifikasi (loader TV scramble + %, klik "CLICK TO ENTER", scramble/resolve label, hover terrain, hover "CLICK TO BREAK"), 2 BELUM TERAMATI (kemunculan character-art + "CLICK TO ENTER", visual section bawah).

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Gerakan pada kemunculan bentuk character-art + "CLICK TO ENTER" setelah loader (kemunculan saja, tanpa gerakan teramati).
- Tampilan visual section bawah (hanya teks yang tertangkap).
- Teks kutipan testimoni (tidak ada di teks halaman).
- Langkah overlay CONTACT lengkap (terpotong).
- Baris huruf kapital berjarak ("S WXY YXWV R RSTUVW …") — artefak scramble, tidak terbaca penuh, tidak masuk build.
- Gambar 120 × 120 piksel kiri bawah gerbang.
- Durasi / easing semua animasi kecuali checkpoint loader: tidak tercatat.
