# Laporan Beda — VantageGrid (replika vs situs asli)

- **URL:** https://vantagegrid.example
- **JENIS SITUS:** Laporan / Editorial
- **Tanggal observasi:** 27 Nov 2026, 07:44–07:57 +03
- **Sumber:** laporan inspeksi DPS batch-01-dps-awwwards (laporan-inspeksi-batch-01-dps.md) + replika-stateofaidesign-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Tools sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Foto kolase potret asli | Blok placeholder berwarna deskriptif — foto asli tidak disalin | Ganti placeholder dengan tangkapan asli bila tersedia | Medium |
| 2 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (putih, hitam, abu-abu, hijau pucat, lilac pucat, hijau sage pucat, oranye — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage, Tools | Count-up, reveal | Durasi / easing count-up dan reveal persis | Nilai interval/transisi placeholder di build — durasi persis tidak tercatat di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | Tools | Toolstack | Isi filter "Design-Specific", "Coding and Dev", "Research" | Penanda jujur (BELUM TERAMATI) saat filter lain diklik | Buka filter lain di situs asli dan tambahkan isinya | Medium |
| 5 | Tools | Section 3–5, "Where do we go from here?" | Isi rinci section | Hanya judul section (isi rinci tidak tercatat di laporan) | Baca isi rinci di situs asli dan tambahkan | Medium |
| 6 | Semua | Semua | Homepage + bab Tools sebagai halaman terpisah (URL berbeda) | Satu file index.html; Tools sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 7 | Homepage, Tools | Navigasi | Tujuan tautan "About", "Case Studies", "Read the Report", "Next Chapter", "See Methodology", "Read the Craft Chapter", "Read the Teams Chapter" | Tautan tidak berfungsi di build (tujuan BELUM TERAMATI — tidak diklik) | Cek tujuan tautan di situs asli | Low |
| 8 | Homepage | Form | Perilaku submit form "email" / "Submit" | Tombol Submit tidak mengirim (perilaku BELUM TERAMATI) | Uji submit form di situs asli | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Navigasi "About", "Case Studies", "Read the Report", "Tools 01", "Craft 02", "Teams 03" persis.
- Hero: label kolase "HEAD OF DESIGN", "DESIGN ENGINEER", "PRODUCT DESIGNER", "FREELANCER" persis; bar hitam dengan judul "VantageGrid" persis.
- "The report" + paragraf edisi pertama persis; "Read the Report" persis.
- "About the report": "This report draws from", "Survey responses", "Interviews", "Public sources" persis; count-up dari "0+" ke nilai akhir "900+", "25+", "100+" persis.
- "VantageGrid", "Report", paragraf tujuan, "900+ designers", "across company types, roles, and geographies, and interviewed over 25 senior design leaders…", "The report is divided into three chapters, covering tools, craft, and teams.", "We are particularly interested in how AI is changing what designers do and how they work, what skills and knowledge matter most, and how design teams operate." persis.
- "Contributors", "Acknowledgements" dan paragraf ucapan persis.
- Bab: "01 Tools", "The great toolstack shakeup", "Read the Tools Chapter"; "02 Craft", "Taste is the new moat", "Read the Craft Chapter"; "03 Teams", "The team is the new design system", "Read the Teams Chapter" persis.
- "The VantageGrid is published by", "Draftline Fund", "in partnership with", "Cornerstack Capital" persis.
- "Get the latest", "Case Studies", paragraf signup, form "Get new case studies & report markdown", "Download the markdown version of the report, ready to drop into any tool. Get notified as new case studies are published.", "email", "Submit", "By subscribing, you agree to receive communications from", "Draftline Fund", "and", "Cornerstack Capital", "in accordance with their privacy policies." persis.
- Footer: "METHODOLOGY", "REPORT PARTNERS", "Lumenic", "Pageloom", "Paylane", "Cordillera", "Noteleaf", "Cartwheel", "Strand", "REPORT", "Read the Report", "About", "Case Studies", "©VantageGrid Draftline Fund, Cornerstack Capital. All rights reserved", "Made in Pageloom by ++halohalo" persis.
- Bab Tools: "01", ".", "TOOLS", "The great toolstack shakeup", "Reading time:", "25", "min", "While AI usage has surged, most designers still don’t have a set of go-to tools", "91 % use AI weekly up from 54% in 2025", "7 average tools per designer up from 3 in 2025", "78 % use Aria overtaking ParleyBot at 65%" persis; navigasi bab kiri 8 item persis.
- Section 1: "1. Frequent AI usage jumped from 54% to 91% in one year", paragraf terpotong "…a 37-point j" disalin apa adanya, "How often designers use AI in their design work", "Daily(75%)", "Several times a week(16%)", "Once a week(4%)", "A few times a month(3%)", "Rarely or almost never(2%)", "Source: AI in Design survey, Q1 2026" persis.
- Section 2: "2. The designer’s AI toolstack has more than doubled", paragraf terpotong "…this is th" disalin apa adanya, "The VantageGrid AI toolstack", 4 filter persis, "Aria has overtaken ParleyBot as the primary general AI tool", "78% of respondents use Aria, compared to 65% for ParleyBot, which led in 2025. Twinstar comes in third" persis; bar chart General AI "Aria 78%", "ParleyBot 65%", "Twinstar 48%", "Company internal tools 29%", "Quandary 13%" persis.
- Section 3–5, "Where do we go from here?", "Key takeaways" 01–05, "Relevant posts & resources", "Next Chapter", "02 . Craft", "See Methodology" persis (judul + takeaways).
- Kontradiksi angka metodologi dicatat apa adanya di kedua sisi ("0+" state awal count-up vs "900+" / "25+" / "100+" nilai akhir).
- Animasi §8A: count-up metodologi, count-up bab Tools, reveal blok bab dan heading — diterapkan; munculnya kolase hero, ganti warna tombol filter, pertumbuhan bar chart — ditandai belum teramati.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Gerakan munculnya foto kolase hero saat load.
- Ganti warna tombol filter sebagai animasi gerak (perubahan instan; interaksinya tetap dibuat di build).
- Bar chart tumbuh dari nol.
- Isi filter "Design-Specific", "Coding and Dev", "Research".
- Isi rinci section 3, 4, 5 dan "Where do we go from here?" di bab Tools.
- Teks lengkap paragraf yang terpotong di tampilan.
- Tujuan "Next Chapter", "See Methodology", nav "About", "Case Studies", "Read the Report".
- Perilaku submit form "email" / "Submit".
- Isi bab "Craft" dan "Teams".
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
