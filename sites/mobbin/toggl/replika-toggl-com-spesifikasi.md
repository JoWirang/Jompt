# Spesifikasi Replika 1:1 — Beacon Labs 74 — https://beaconlabs74.example

Gabungan No. 672 (DPS batch 95, Mobbin; DPS #472). Diobservasi live 28 Nov 2026 ~18:23–18:30 Makkah, browser cloud Environment 1, desktop, viewport 1919 × 998. PARTIAL — situs di-skip karena dialog cookie menutupi homepage: hanya SATU screenshot sebelum skip; tidak ada scroll, hover, reload, atau halaman kedua. Tidak ada tombol dialog yang diklik (tidak "Allow all", "Allow selection", maupun "Deny"). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login.

## 1. Identitas

- Nama situs: Beacon Labs 74
- URL: https://beaconlabs74.example
- Jenis: aplikasi pelacak waktu untuk tim (time tracking, capacity, profitability, project planning).
- Bahasa: Inggris.
- Status observasi: PARTIAL — dialog cookie ConsentKit menutupi kira-kira seperempat bawah homepage; situs gabung grup cookie sebagai situs ke-14, menunggu keputusan owner.

## 2. Struktur

- Banner atas ungu gelap.
- Navigasi atas dengan logo "Beacon Labs 74" dan menu + "Book Demo", "Login", "Try for free".
- Hero di atas dialog: judul besar, subjudul, dua tombol, dan dua label panel yang sebagian tertutup dialog.
- Dialog cookie di bawah layar menutupi kira-kira seperempat bawah homepage.
- Urutan halaman (yang tertangkap): banner atas — navigasi — hero — dialog cookie (menutupi sisa bawah).

## 3. Warna

- Banner atas ungu gelap.
- Latar homepage krem pucat.
- Judul hero ungu gelap, huruf besar tebal.
- Tombol "Try for free" / "Start tracking for free" hijau limau.
- Tombol login berbentuk pil merah muda-ungu.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Judul hero besar dan tebal.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Banner atas satu baris lebar penuh.
- Navigasi satu baris di atas.
- Hero dengan teks di kiri; panel-panel di kanan/bawah sebagian tertutup dialog cookie.
- Dialog cookie menempel di bawah layar, menutupi kira-kira seperempat bawah homepage.

## 6. Komponen

- Banner atas: "Already using Beacon Labs 74 or Beacon Labs 74 Plan?" / "Both remain available and supported for existing users" / "Login to Beacon Labs 74" / "Login to Beacon Labs 74 Plan".
- Navigasi: "Beacon Labs 74" / "Product" / "Solutions" / "Resources" / "Enterprise" / "Pricing" / "Book Demo" / "Login" / "Try for free".
- Hero: "The time tracker millions trust" / "Beacon Labs 74 gives teams the time data they need for better capacity, profitability, and project planning." / "Start tracking for free" / "Watch 1-min tour" / "Weekly project report" [terpotong / partly covered by the dialog] / "Team activity" [terpotong / partly covered by the dialog].
- Dialog cookie (bawah layar): lihat §12 — TIDAK dibangun.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Banner atas: "Already using Beacon Labs 74 or Beacon Labs 74 Plan?" / "Both remain available and supported for existing users" / "Login to Beacon Labs 74" / "Login to Beacon Labs 74 Plan"
- Navigasi: "Beacon Labs 74" / "Product" / "Solutions" / "Resources" / "Enterprise" / "Pricing" / "Book Demo" / "Login" / "Try for free"
- Hero: "The time tracker millions trust" / "Beacon Labs 74 gives teams the time data they need for better capacity, profitability, and project planning." / "Start tracking for free" / "Watch 1-min tour" / "Weekly project report" [terpotong] / "Team activity" [terpotong]

## 8. Animasi

- Tidak ada animasi yang teramati — situs di-skip segera setelah dialog cookie muncul; tidak ada scroll, hover, reload, atau halaman kedua.
- Durasi animasi tidak terukur di layar; dicatat "tidak tercatat" di §8A.

### 8A. Daftar per-animasi

| No. | Pemicu | Elemen | Animasi | Status | Durasi | Catatan |
| 1 | Load | Dialog cookie "Beacon Labs 74 uses cookies" | Dialog muncul menutupi bagian bawah homepage; gerak kemunculan tidak terlihat dalam screenshot | BELUM | tidak tercatat | Dialog TIDAK diklik; scroll/hover/reload/halaman kedua PENDING menunggu keputusan owner |

Terverifikasi: 0 animasi. BELUM: 1 animasi.

## 9. Halaman kedua

- Tidak ada halaman kedua yang teramati — PENDING menunggu keputusan owner (lihat §11).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- TIDAK ADA stand-in pada situs ini — jangan klaim ada. Semua baris §8A tetap "tidak tercatat"; tidak ada nilai terminal yang dipakai sebagai fill (lihat section INSPEKSI TERMINAL pada prompt final — semua nilai terminal untuk situs ini adalah terminal-only).
- Build HANYA membangun bagian homepage yang tertangkap di atas dialog cookie: banner atas + navigasi + hero. Bagian di bawah dialog (scroll, hover, reload, halaman kedua) TIDAK dibangun — PENDING menunggu keputusan owner soal dialog cookie.
- Dialog cookie TIDAK PERNAH dibangun (teksnya hanya di §12).
- "Weekly project report" dan "Team activity" tampil terpotong / sebagian tertutup dialog di screenshot — tampilkan terpotong, JANGAN dilengkapi.
- `c-hero_levitate 4s` dirujuk di CSS (`animation: 4s ease-in-out infinite c-hero_levitate`) tapi definisi `@keyframes c-hero_levitate` TIDAK ditemukan di CSS yang diunduh — terminal-only, jangan dipakai.
- Cek silang curl (laporan batch 95): HTTP 200, 449.668 B — "The time tracker millions trust" 0× (JS-rendered), "Beacon Labs 74" 64×.

## 12. Yang TIDAK direplika / tidak teramati

- Dialog cookie (TIDAK dibangun; teksnya verbatim dari screenshot): "Beacon Labs 74 uses cookies" / "We use cookies to personalise content and ads, to provide social media features and to analyse our traffic. We also share information about your use of our site with our social media, advertising and analytics partners who may combine it with other information that you've provided to them or that they've collected from your use of their services." / "Detailed information on how we use cookies can be found in our Cookie Declaration and the Privacy Policies." / "ConsentKit by Privaro" / "Necessary" / "Preferences" / "Statistics" / "Marketing" / "Show details" / "Allow all" / "Allow selection" / "Deny".
- Seluruh bagian homepage di bawah dialog cookie — tidak teramati, tidak dibangun.
- Scroll, hover, reload, halaman kedua — tidak dilakukan, tidak dibangun.
- Tidak ada pop-up atau chat widget lain yang terlihat selain dialog cookie di atas.
