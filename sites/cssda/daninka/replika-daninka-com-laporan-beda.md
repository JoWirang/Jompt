# Laporan Beda — World (Loom Works Two) (gabungan No. 607)

Perbandingan antara situs asli (laporan inspeksi batch 82) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | World | Entry gate | Pemberitahuan polos di background krem + "ENTER ANYWAY" + footer nama/email/LinkedIn | Gate dibangun sebagai tampilan pertama; klik "ENTER ANYWAY" memulai loading | Tidak |
| 2 | World | Loading | Scene garis biru berganti ("CÉLULA · CELL", "PRIMATE", "Loom Works Two · TODAY") + progress bar terisi; tanpa persentase | Ketiga scene tampil berurutan dengan progress bar (lbar 7,2 detik cubic-bezier(.2,.6,.3,1) — nilai terukur terminal, dipetakan ke §8A baris 5); tanpa persentase | Tidak — §8A baris 1 BELUM, "tidak tercatat" (pergantian scene sendiri tanpa durasi terukur) |
| 3 | World | Figur | Figur ilustrasi arsir biru wanita berambut keriting; berubah pose saat scroll (berjalan, lalu diam); membesar saat mendekati viewer | Figur line-art SVG biru; pose/scale berubah mengikuti scroll (JS scroll-linked, tanpa durasi yang diklaim) | Tidak — §8A baris 2 Terverifikasi; nilai intro terjadwal (cam 7,0 detik, evp 0,8 detik, ln 7,0 detik) bukan durasi scroll |
| 4 | World | Parallax latar | Bukit, pohon, planet, signpost bergerak dengan laju berbeda dari foreground | Latar (planet, bukit, signpost) bergeser mengikuti scroll dengan laju berbeda (JS scroll-linked, tanpa durasi) | Tidak — §8A baris 3 Terverifikasi, "tidak tercatat" (TERPETAKAN tanpa durasi) |
| 5 | World | Tombol stasiun + hint | Tombol stasiun aktif terisi solid; teks hint berubah per stasiun | Tombol aktif terisi solid (JS scroll-spy); hint berubah per stasiun; transisi tombol 0,45 detik cubic-bezier(.2,.9,.2,1) | Tidak — §8A baris 4 Terverifikasi |
| 6 | World | Kartu langkah + progres | Kartu langkah berubah saat scroll melewati delapan langkah; segmen progres terisi lebih jauh (3, lalu 4, lalu 6, lalu 8) | Empat kartu verbatim dengan progress bar 8 segmen, terisi 3 / 4 / 6 / 8 sesuai urutan kartu; entrance kartu 0,5 detik cubic-bezier(.2,.9,.2,1) | Tidak — §8A baris 5 Terverifikasi; jumlah segmen terisi DINYATAKAN di §11 spec, prompt, dan laporan ini |
| 7 | World | Palet CONTACT | Seluruh palet beralih biru → magenta / pink di CONTACT | World beralih ke palet magenta/pink saat stasiun CONTACT masuk view | Tidak — §8A baris 6 Terverifikasi, "tidak tercatat" (KANDIDAT terminal-only: magenta/pink tidak ada di CSS) |
| 8 | World | Hover "LINKS ↗" | Tombol terisi solid magenta dengan teks putih; tidak ada menu yang terbuka hanya dengan hover | Hover state: terisi solid; tanpa menu | Tidak — §8A baris 7 BELUM, hover state |
| 9 | World | Hover "STEP INSIDE →" | Tombol invert dari biru solid teks putih menjadi putih dengan teks biru | Hover state: invert; tanpa durasi | Tidak — §8A baris 8 BELUM, hover state |
| 10 | World | Hover "NEGATIVE" | Kontrol tampak biru solid dengan teks putih saat pointer di atasnya | Hover state: terisi solid; klik mengaktifkan mode negatif (warna dibalik) | Tidak — §8A baris 9 BELUM, hover state |
| 11 | World | Klik stasiun | Smooth-scroll lambat melewati stasiun antara (CASE STUDIES → HOW I WORK → PATH → HI) | Klik tombol stasiun melakukan smooth-scroll ke stasiun itu, melewati stasiun antara | Tidak — §8A baris 10 Terverifikasi, "tidak tercatat" (KANDIDAT terminal-only) |
| 12 | Library | Fade-in | Fade-in dari teks pucat / kontras rendah ke biru penuh saat dibuka | Library fade-in 0,6 detik cubic-bezier(.2,.8,.2,1) saat dibuka | Tidak — §8A baris 11 Terverifikasi |
| 13 | World | Subtitle header | Dua varian: tanpa "· REMOTE ·" (load pertama) dan dengan "· REMOTE ·" (frame kemudian) | Build memakai "CREATIVE & DIGITAL LEAD · REMOTE · SANTIAGO, CL"; kedua varian dicatat di §11 | Tidak — §8A baris 12 BELUM |
| 14 | World | Body PATH | Berakhir mid-word "I co-founded M" | Ditulis persis "I co-founded M", tidak dilengkapi | Tidak |
| 15 | World | Kartu GATHER/RESEARCH/DESIGN/BUILD | Teks kartu tidak tertangkap terbaca di screenshot mana pun | Tidak dibangun; hanya pita delapan nama langkah yang dibangun | Tidak — §12 |
| 16 | Library | Rak spine | 14 spine bernama + satu spine hijau tanpa teks terbaca | 14 spine bernama dibangun + satu spine hijau tanpa teks; warna tiap spine stand-in (hanya "spine vertikal berwarna" yang teramati) | Tidak — §12 |
| 17 | Library | Cover "Stolid" | Foto karakter batu abu-abu hidung/bibir pink, judul "Stolid", "BRAND + PRODUCT", "A brand that never raises its voice", pil BRANDING/INTERFACE/CODE/MOTION | Cover dibangun apa adanya; foto diganti placeholder berlabel | Tidak — foto asli tidak bisa dipakai ulang (§11) |
| 18 | Library | "VIEW FULL CASE ↗" | Tidak diklik saat observasi | Tampil sebagai teks tanpa navigasi | Tidak — §12 |
| 19 | World | Foto monitor CONTACT | Foto Loom Works Two melambai di monitor meja | Placeholder berlabel | Tidak — foto asli tidak bisa dipakai ulang (§11) |
| 20 | World | Tombol "ES" / "SMOOTH" | "ES", "SMOOTH" terlihat sebagai kontrol kanan atas; isi Spanyol tidak teramati | "ES" tanpa efek (isi Spanyol tidak teramati); "SMOOTH" mengali scroll halus vs langsung | Tidak — §11 |

## Yang tidak bisa direplika (dan kenapa)

- Loading gate (§8A baris 1, BELUM, "tidak tercatat"): pergantian scene tidak tercatat; progress bar memakai nilai lbar terukur 7,2 detik cubic-bezier(.2,.6,.3,1) dari inspeksi terminal (dipetakan ke §8A baris 5).
- Figur berjalan + membesar (§8A baris 2, Terverifikasi): nilai terpetakan adalah animasi intro terjadwal (cam 7,0 detik ease-in-out; evp 0,8 detik cubic-bezier(.2,1.4,.4,1); ln 7,0 detik cubic-bezier(.3,.5,.3,1) delay 0,1 detik), BUKAN durasi scroll — build memakai JS scroll-linked tanpa durasi yang diklaim.
- Parallax latar (§8A baris 3, Terverifikasi, "tidak tercatat"): nilai translate latar terukur di CSS, digerakkan JS tanpa durasi/transisi CSS.
- Palet CONTACT (§8A baris 6, Terverifikasi, "tidak tercatat"): KANDIDAT terminal-only — biru terkonfirmasi, magenta/pink tidak ada di CSS (di-set JS via var(--accent) yang tidak terdefinisi di CSS).
- Klik stasiun smooth-scroll (§8A baris 10, Terverifikasi, "tidak tercatat"): KANDIDAT terminal-only — scroll-behavior di CSS hanya none; smooth-scroll digerakkan JS tanpa durasi CSS.
- Kartu langkah GATHER/RESEARCH/DESIGN/BUILD tidak tertangkap terbaca — tidak dibangun.
- "VIEW FULL CASE ↗" tidak diklik — hanya didokumentasikan.
- Foto asli (monitor CONTACT, cover "Stolid") diganti placeholder berlabel.
- Teks terpotong tidak dilengkapi ("I co-founded M", "ILLUSTR…", "RESEAR…", "SEE CASE ST…", "…SE STUDIES", dan seterusnya).
- Tombol "15 fps" dari hint tidak teramati sebagai kontrol — tidak dibangun.
- Tidak ada cookie banner di situs asli — tidak dibangun.
