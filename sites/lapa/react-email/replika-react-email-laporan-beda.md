# Laporan Beda — Solstice Works 13 (replika vs situs asli)

- **URL:** https://solsticeworks13.example
- **JENIS SITUS:** Pustaka komponen email Solstice Works 13/TypeScript
- **Tanggal observasi:** 29 Nov 2026 ~12:52 Makkah
- **Sumber:** laporan inspeksi batch-129-dps-lapa (laporan-inspeksi-batch-129-dps.md) + replika-react-email-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + view Components; ribbon hero berputar kontinu)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (hitam, putih, abu-abu, biru/teal terang, hijau, ungu muda, kuning — bukan kode hex terukur); font memakai keluarga generik sans-serif/monospace | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 2 | Homepage | Hero | Ribbon template berputar kontinu (durasi putaran tidak berhasil dipulihkan dari terminal; keyframe spin 1 detik TIDAK terikat ke ribbon — DITOLAK sebagai fill §8A) | Ribbon berputar kontinu dengan stand-in 12 detik/putaran (did disclose §11) | Tidak ada — stand-in didisclose; ganti bila durasi terukur ditemukan | Low |
| 3 | Homepage | Hero | Ribbon berisi template email miniatur (hanya teks-teks di §7.2 yang terlihat) | Pita miring berisi kartu-kartu template dengan teks yang terlihat ("Elegant Style", "Avery Lane", "You left something in your cart", dan lainnya) | Tidak ada — isi template lain di pita tidak tercatat | — |
| 4 | Homepage | Style with any tools | Kode "email-template.tsx" + preview "Welcome to Lumora, Priya!" (isi kode lengkap tidak tercatat) | Blok kode berlabel "email-template.tsx" dengan cuplikan kode generik + preview "Welcome to Lumora, Priya!" | Tidak ada — isi kode lengkap tidak tercatat di laporan | Low |
| 5 | Homepage | Akhir halaman | Tidak ada footer navigasi konvensional | Tidak ada footer navigasi yang ditambahkan — halaman berakhir di "Brought to you by" / "Postwave" | Tidak ada | — |
| 6 | Homepage | Components | Hover kartu: outline titik-titik muncul di sekitar kartu (transisi generik terminal .15s hanya di INSPEKSI TERMINAL) | Outline titik-titik muncul saat hover (tanpa gerak) | Tidak ada | — |
| 7 | Homepage | Semua section | Judul section diduga fade-in saat scroll (tidak ada mekanisme fade-on-scroll di terminal) | Judul tampil statis; tidak ada animasi kemunculan yang dibangun (§8A r4 BELUM) | Tidak ada — tidak ada mekanisme di kode situs | — |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Semua teks verbatim, termasuk header ("Solstice Works 13", "Components", "Templates", "Editor", "Docs", "20.0K"), hero ("The next generation of writing emails", "Build beautiful emails with Solstice Works 13 and TypeScript", "npx create-email@solsticeworks13"), "Style with any tools", "Build with any AI" ("$ npx skills add postwave/solstice-email"), Linter ("You have 1 error", "<Button>", "Buttons should only contain text, not other components."), "Ready-to-use Components" (Headers 3, Footers 2, Container 1), "Battle-tested Primitives" ("Mailbox One", "Orchard Mail", "Lookout Mail", "Yoohoo!", "HOLA", "Supermail"), dan "Built with an Editor" / "Integrate with any service" / "Brought to you by Postwave".
- Halaman Components sebagai view dengan 25 kartu + jumlah komponen verbatim (Headers 3, Footers 2, Container 1, Section 2, Grid 2, Divider 2, Heading 2, Text 2, Link 2, Buttons 3, Image 3, Avatars 4, Gallery 4, List 2, Code Inline 2, Code Block 4, Markdown 3, Articles 6, Features 5, Stats 2, Testimonials 2, Feedback 3, Pricing 2, Ecommerce 5, Marketing 1).
- Animasi §8A r1 (ribbon berputar) dibangun dengan stand-in yang didisclose (§11); r2–r4 tidak dibangun — semuanya BELUM, durasi "tidak tercatat", sesuai keputusan parent.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Isi lengkap tiap template di ribbon hero (hanya teks-teks di §7.2 yang terlihat).
- Perilaku klik "Templates", "Editor", "Docs".
- Perilaku klik tombol salin di "npx create-email@solsticeworks13" dan tombol "Check now" / "Get Started" / "Get started".
- Durasi / easing baris §8A r1–r4 (tidak tercatat; stand-in §11 adalah simulasi yang didisclose, bukan nilai terukur).
- Tablet dan mobile: not verified.
