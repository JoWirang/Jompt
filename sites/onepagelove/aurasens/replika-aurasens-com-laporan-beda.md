# Laporan Beda — Vespera 760 (gabungan No. 569, DPS #369) — PARSIAL

Perbandingan antara situs asli (laporan inspeksi batch 74) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Loader / hero | Cincin dotted bentuk "A"/lingkaran berubah bentuk 10+ detik; hero TIDAK PERNAH tampil di screenshot (termasuk setelah reload + tunggu 10 detik) | Loader dan hero headline TIDAK dibangun | Tidak — §8A baris 1 BELUM TERAMATI; headline tidak boleh dikarang (§12) |
| 2 | Homepage | Scroll fade-in | Panel teks section mulai hampir kosong/redup lalu fade ke penuh setelah scroll berhenti (Experiences + Creators) | Panel teks mulai redup lalu penuh via IntersectionObserver (1s ease-in-out) | Tidak — durasi terukur §8A baris 2 |
| 3 | Homepage | Side-nav dot aktif | Dot aktif bergerak turun sepanjang garis vertikal (EXPERIENCES → CREATORS → COMPOSITION → PARTNERS) | Dot aktif + cincin berpindah mengikuti section (0.5s ease link, 0.6s ease-in-out dot/cincin) | Tidak — durasi terukur §8A baris 3 |
| 4 | Homepage | Hover — "Collaborate →" | Di-hover 2×; tidak ada perubahan terlihat | Hover tidak mengubah apa pun; tautan tampil sebagai teks tanpa navigasi | Tidak — gerakan tidak teramati (§8A BELUM TERAMATI); klik tidak menghasilkan navigasi di observasi |
| 5 | Homepage | Experiences | "Vespera 760 is unlike anything you've ever experienced." + 2 paragraf | Dibangun apa adanya | Tidak |
| 6 | Homepage | Creators | 5 paragraf + "Collaborate →" | Dibangun apa adanya | Tidak |
| 7 | Homepage | Composition | 3 paragraf (Vibro-Haptic Composition) | Dibangun apa adanya | Tidak |
| 8 | Homepage | Partners | 4 paragraf + "Collaborate →" + 8 logo partner | Dibangun apa adanya; logo sebagai teks | Tidak |
| 9 | Homepage | Navigasi samping | "ABOUT", "OUR STORY", "EXPERIENCES", "EXPERTISE", "CREATORS", "COMPOSITION", "FOUNDER", "PARTNERS" | Label tampil di navigasi samping; "ABOUT"/"OUR STORY"/"EXPERTISE"/"FOUNDER" tanpa section tujuan (isi tidak tercapture, tidak dikarang) | Tidak — §11/§12 |
| 10 | #contact | Contact (second view) | "Sign up for news & updates", "Email", "General enquiries", "hello@vespera760.example", "Partnerships", "hello@vespera760.example", "Join our team", "hello@vespera760.example" | Dibangun sebagai second view (klik "Subscribe & Contact"; klik "Vespera 760" kembali) | Tidak |
| 11 | Semua | Cookie modal / pop-up / chat widget | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Headline hero: TIDAK PERNAH tampil di screenshot; H1 mentah "Go beyond music. / Immerse your senses through vibration." hanya ada di page data — tidak dibangun, hanya dicatat di §12.
- Copy About / Our Story / Expertise / Founder: sectionnya tidak tercapture di screenshot — tidak dibangun, tidak dikarang.
- Hero (kemungkinan canvas/video): tidak tampil dan tidak teramati — tidak dibangun.
- Foto-foto section (sepia): aset gambar; build memakai placeholder berlabel.
- Loader: status BELUM TERAMATI — keadaan loading tidak direplika.
- `.loadbar` `flicker 5s infinite` merujuk keyframes `flicker` yang TIDAK ADA; keyframes `animation`/`show` tidak dipakai deklarasi mana pun — tidak ada durasi loader yang dipakai di build.
