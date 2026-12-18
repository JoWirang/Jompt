# Spesifikasi Replika 1:1 — Primer Lab Co Space — https://primerlabco.example

Gabungan No. 597 (DPS batch 80, CSSDA; DPS #397). Diobservasi live 28 Nov 2026, browser cloud, desktop, homepage dimuat 2× (termasuk 1× reload), di-scroll penuh atas–bawah, hover 2× pada panel, satu halaman kedua dibuka (Time /spatial-reveries/, tidak pernah tampil). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie-consent modal yang menutupi halaman.

## 1. Identitas

- Nama situs: Primer Lab Co
- URL: https://primerlabco.example
- Jenis: situs satu layar (single-screen) dengan tujuh panel lengkung; halaman kedua Time tidak pernah tampil (PARTIAL).
- Bahasa: Inggris (teks loader halaman kedua memakai aksara Tionghoa).
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Satu layar homepage — scroll atas-bawah tidak menghasilkan gerakan.
- Header/judul, tujuh panel lengkung, area caption di bawah panel, baris footer.
- Urutan halaman: judul — baris atas — tujuh panel — area caption — footer.

## 3. Warna

- Latar biru navy sangat gelap / hitam, teks krem pucat keemasan, garis-garis tipis emas.
- Dial jam samar dengan angka Romawi sebagai dekorasi latar.
- Panel bersinar dengan warnanya sendiri saat di-hover (kuning hangat untuk Time, biru pucat untuk Cause, teal untuk Gravity, ungu untuk Perception).
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Judul memakai huruf serif kapital yang elegan dengan spasi lebar.
- Label memakai huruf sans-serif kapital kecil dengan spasi.
- Caption memakai huruf serif kecil.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu layar penuh; tujuh panel lengkung berjajar dalam satu baris.
- Area caption berada di bawah deret panel.
- Baris footer di bawah halaman.

## 6. Komponen

- Judul: "Primer Lab Co Space".
- Baris atas: "ARCHITECTURE · TIME · IMPOSSIBILITY".
- Tujuh panel lengkung: "I Time 10", "II Cause 20", "III Gravity 11", "IV Perception 12", "V Scale 19", "VI Form 21", "VII Paths 25".
- Dial jam samar dengan angka Romawi (dekorasi statis).
- Area caption di bawah panel (muncul saat hover).
- Footer: "2026 ©DESIGN/CODE BY VINCE".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- H1: "Primer Lab Co Space"
- "ARCHITECTURE · TIME · IMPOSSIBILITY"
- Panel: "I Time 10", "II Cause 20", "III Gravity 11", "IV Perception 12", "V Scale 19", "VI Form 21", "VII Paths 25"
- Caption hover Time: "I · TIME · 10 SPACES", "Shadows arrive before the light; the pendulum swings back toward where it came from."
- Caption hover Cause: "II · CAUSE · 20 SPACES", "A bell is struck close at hand; a distant star answers with light."
- Caption hover Gravity: "III · GRAVITY · 11 SPACES", "Rain falls toward the sky, a street curls overhead; any wall may yet become the floor."
- Caption hover Perception: "IV · PERCEPTION · 12 SPACES", "An unseen bridge holds your weight; a road in plain sight may lead nowhere."
- Footer: "2026 ©DESIGN/CODE BY VINCE"

## 8. Animasi

- Load/reload: seluruh halaman fade in dari hitam, memakan beberapa detik.
- Hover satu panel: panel terang/bersinar dan caption-nya fade in di bawah.
- Hover: caption berganti mengikuti panel yang di-hover.
- Load halaman kedua: loader progress line, tidak pernah selesai.
- Tidak ada durasi animasi yang terukur dari observasi browser — semua durasi "tidak tercatat" kecuali yang diisi dari inspeksi terminal di §8A.

### 8A. Tabel per-animasi

1. Load/reload — seluruh halaman — fade in dari hitam, beberapa detik — Terverifikasi — title-in 1.3 detik cubic-bezier(.33,1,.68,1) delay 1.3 detik; dial fade-in 0.9 detik ease-out; door-rise 0.8 detik — load fade tertangkap dua state.
2. Hover — satu panel — panel terang/bersinar + caption fade in di bawah — Terverifikasi — border-color 0.4 detik, box-shadow 0.5 detik; door-light opacity 0.5 detik; caption rise 0.7 detik cubic-bezier(.2,0,.2,1) — panel bersinar dan caption fade in.
3. Hover — area caption — caption berganti per panel yang di-hover — BELUM — tidak tercatat — swap instan, bukan gerakan terverifikasi.
4. Load — halaman kedua (/spatial-reveries/) — loader progress line, tidak pernah selesai — BELUM — tidak tercatat — loading indicator, konten tidak pernah muncul.

Terverifikasi: 2 animasi. BELUM: 2 animasi.

## 9. Halaman kedua

- Time — https://primerlabco.example — dibuka dengan mengklik panel Time.
- Halaman kedua TIDAK PERNAH tampil (PARTIAL): selama sekitar 14 detik observasi hanya loader yang terlihat — halaman gelap, segitiga emas, "不可思议空间" dan "I · 时间" dengan garis progress tipis. Isi halaman kedua tidak muncul di screenshot mana pun.
- Loader halaman kedua TIDAK dibangun; isi halaman kedua TIDAK dibangun, hanya didokumentasikan di sini dan di §12.
- Tidak ada halaman lain yang dibuka.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Dial jam adalah dekorasi statis, BUKAN jam live — dibangun sebagai dial samar dengan angka Romawi, tanpa tick.
- Caption hover HANYA Time, Cause, Gravity, dan Perception yang teramati — dibangun sebagai hover state (fade-in sesuai §8A baris 2). Caption Scale, Form, dan Paths TIDAK teramati → §12, JANGAN dikarang; hover pada panel V–VII tidak menampilkan caption.
- Warna sinar hover panel V–VII tidak teramati (hanya Time/Cause/Gravity/Perception yang tercatat warnanya) — di build ketiganya memakai sinar emas netral sebagai stand-in, diungkap di sini dan di laporan-beda.
- Pergantian caption antar panel (§8A baris 3, BELUM) dibangun sebagai swap instan tanpa animasi; animasi rise 0.7 detik hanya dipakai untuk kemunculan pertama caption.
- Durasi §8A baris 1 dan 2 adalah nilai TERUKUR dari inspeksi terminal dan dipakai di build (title-in 1.3 detik, dial fade-in 0.9 detik, door-rise 0.8 detik, border-color 0.4 detik, box-shadow 0.5 detik, door-light 0.5 detik, caption rise 0.7 detik). Nilai seal draw 1.01 detik tercatat di section INSPEKSI TERMINAL (bukan di §8A) karena tidak ada elemen seal yang teramati di screenshot, jadi tidak dirender sebagai elemen terpisah di build.
- H1 — KONTRADIKSI: judul yang terlihat di screenshot adalah "Primer Lab Co Space", sedangkan `<h1 id="title">` di HTML berisi "不可思议空间" (dari inspeksi terminal). Keduanya tercatat apa adanya; yang dibangun adalah "Primer Lab Co Space" sesuai observasi screenshot.
- Gambar pohon Natal kecil di tepi kanan panel Paths — tidak ada teks yang terlihat di sampingnya; link-nya tidak teramati → §12, tidak dibangun.
- "Primer Lab Co Space", "ARCHITECTURE", dan caption hover tidak ditemukan di HTML homepage oleh curl (0×) — konten JS-rendered; observasi screenshot berlaku.

## 12. Yang TIDAK direplika / tidak teramati

- Caption hover Scale, Form, dan Paths — tidak teramati, tidak dibangun.
- Teks untuk link gambar pohon Natal — tidak teramati, tidak dibangun.
- Isi halaman kedua Time (/spatial-reveries/) — tidak pernah tampil, tidak dibangun.
- Loader halaman kedua (segitiga emas, "不可思议空间", "I · 时间", garis progress) — loading indicator, tidak dibangun (§8A BELUM).
- Tidak ada cookie modal, pop-up, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
