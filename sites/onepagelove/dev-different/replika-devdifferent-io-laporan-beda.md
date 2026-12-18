# Laporan Beda — VantageGrid 12 (gabungan No. 909)

Perbandingan antara situs asli (laporan inspeksi batch 142) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | Mark hijau kecil + "VantageGrid 12" hijau huruf kecil di kiri atas; pill "Login" dengan mark sidik jari di kanan atas | Dibangun apa adanya | Tidak |
| 2 | Homepage | Heading + subteks | "Hiring devs is a hassle, / we make it a bit simpler." / "Add a web front-end developer to your / team or build your engineering team — as / simple as a monthly subscription." | Dibangun apa adanya | Tidak |
| 3 | Homepage | Tombol | Pill gelap "Book a discovery call" dengan tombol ikon amplop kecil di sampingnya | Dibangun apa adanya | Tidak |
| 4 | Homepage | Kartu harga | "Senior dev — $1800/m" (cahaya hijau) dan "Super senior dev — $2800/m" (cahaya oranye/merah), masing-masing dengan ikon orang dan lingkaran "+" di kanan bawah | Dibangun apa adanya | Tidak |
| 5 | Homepage | "How does it work?" | 3 langkah verbatim + catatan tulisan tangan "but we also have" + panah coretan menuju pill "Developers available right now" + strip skill | Dibangun apa adanya | Tidak |
| 6 | Homepage | Strip skill | Strip bergerak sendiri ke kiri: "React Native" → "Native" terpotong setelah jeda 6 detik; skill terlihat: "React Native", "AngularJS", "React", "iOS Swift" | Marquee JS ASLI: geser -545px dalam 8,8 detik + reset instan, loop, dengan skill teramati | Tidak — §8A r2 Terverifikasi, durasi 8,8 detik/loop terisi dari terminal |
| 7 | Homepage | "Add on support team" | "Manager +$500/m", "Quality Assurance +$400/m", "Designer +$800/m" dalam kartu gelap berbatas putus-putus dengan "+" di kanan | Dibangun apa adanya | Tidak |
| 8 | Homepage | "Our story" | Teks verbatim + peta dunia hijau bercahaya di bawahnya | Dibangun apa adanya (peta sebagai area placeholder hijau) | Tidak |
| 9 | Homepage | Blok studi kasus | "Airestate" + pill "Read case study" menumpuk screenshot antarmuka pencarian properti | Dibangun apa adanya; klik "Read case study" membuka overlay | Tidak |
| 10 | Homepage | Overlay case study | Panel overlay abu-abu muda di halaman yang sama, "×" hitam berlingkaran di kanan atas, "Case study / How we built Airestate", screenshot Airestate besar, statistik "2 developers — React + Next JS" / "1 Designer & Product Manager" / "3 months to deliver the V1", pengantar Airestate, "#1 Uncompromising quality", "#2 Collaboration and creativity"; ditutup "×" | Dibangun sebagai panel overlay di halaman yang sama, muncul langsung saat diklik, ditutup "×" | Tidak — §8A r4 BELUM; durasi backdrop 500 ms / panel 400+500 ms dari terminal DITOLAK sebagai fill |
| 11 | Homepage | "Devlink" | Kartu abu-abu muda: "Want the perfect landing page for your product? / We built Devlink for those who need an awesome landing page, but don't want to worry about the design or the development of it. / Let's build your landing page →" | Dibangun apa adanya | Tidak |
| 12 | Homepage | "Questions?" | 9 pertanyaan FAQ verbatim; jawaban terpotong di screenshot | Pertanyaan dibangun; jawaban TIDAK dibangun | Tidak — §11 |
| 13 | Homepage | Bawah + footer | "Let's work together?" / "Book a discovery call", kartu footer gelap miring: "VantageGrid 12", "Home — Pricing — About us — Case study — Login", "Email us hello@vantagegrid12.example" | Dibangun apa adanya | Tidak |
| 14 | Homepage | Hover tombol/kartu/Login | Tidak ada perubahan yang terlihat | Tanpa perubahan saat hover | Tidak — §8A r3 BELUM |
| 15 | Homepage | Mouse-follow hero + bola bergerak | Ada di kode (smoothing 500 ms; bola 3 detik) tapi TIDAK teramati di screenshot | TIDAK dibangun | Tidak — §11, terminal-only |

## Yang tidak bisa direplika (dan kenapa)

- Jawaban FAQ — terpotong di screenshot, tidak dibangun; hanya pertanyaan yang dibangun.
- Overlay case study backdrop 500 ms / panel 400 ms outExpo + move 500 ms (terminal, `a-22`) — DITOLAK sebagai fill §8A r4 oleh parent (gerak slide/fade tidak tertangkap di screenshot); build menampilkan overlay muncul langsung; §8A r4 tetap BELUM, "tidak tercatat".
- Mouse-follow hero (`a-5`, smoothing 500 ms) + bola bergerak (`a-4`, 3000 ms `easeInOut`) — ada di kode, tidak teramati di screenshot — tidak dibangun (§11, terminal-only).
- Hover kartu dev (scale bola 400–500 ms `outExpo`, terminal) — perubahan tidak tertangkap di screenshot — tidak dibangun sebagai animasi.
- Tidak ada cookie banner, pop-up, atau chat widget di situs ini.
