# Laporan Beda — Traceline Systems

- **URL:** https://tracelinesystems.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-31-godly (laporan-inspeksi-batch-31.md) + replika-localcan-spesifikasi.md
- **Build:** index.html (satu file mandiri, inline CSS/JS, tanpa aset eksternal, tanpa preview/gambar)

## 1. CAKUPAN VERIFIKASI

- Build mereplika HOMEPAGE (https://tracelinesystems.example) sebagai view utama: header (logo kaleng + "Traceline Systems™" + "Docs" + "Changelog" + "Pricing" + "Log In" + tombol hitam "Start Building" dengan hint "S"), hero ("Public URLs for localhost." + sub-copy + "Start Building" / "Download the app" + "Free for local development · No credit card required · 14-day free trial on paid plans" + foto wanita di laptop + kotak kuning pucat), "TRUSTED BY TEAMS AT" (baris logo, "FLIX" terpotong di tepi kiri), "Get a Public URL in under 60 seconds" (3 langkah), "Everything your localhost needs", "Three products. One workflow." (3 kartu), 6 blok fitur (Snapshots, Access control, Built for AI agents, Custom domains, Local domains, Traffic inspection), pernyataan, "Built for every workflow" (tab use-case + panel "For Designers" seperti tercatat), "For your team", FAQ (6 pertanyaan, jawaban tertutup), "Twelve seats. One bill.", dan footer.
- Build juga mereplika HALAMAN KEDUA "Pricing" (https://tracelinesystems.example) sebagai view terpisah dalam satu file: heading "Pricing", intro, toggle "Pay monthly" / "Pay yearly Save up to 25%" (tahunan terpilih), 5 kartu plan (Free "$0", Solo "$8 /month, Billed $96 yearly, or $10 monthly", Pro "$12 /month, Billed $144 yearly, or $16 monthly", Teams "$45 /month, $15 per seat, billed monthly", Lifetime License "$99 /once"), "Billing questions" (6 pertanyaan, jawaban tertutup) + footer yang sama.
- §8A spek ↔ prompt final: IDENTIK (prompt final meng-embed file spesifikasi yang sama; diverifikasi byte-per-byte).
- node --check pada JS inline build: LOLOS.
- Nol kode hex, nol nilai warna rgba/rgb, nol nama font di semua file (warna hanya nama warna CSS deskriptif; font hanya sans-serif/serif/monospace generik).

## 2. PERBEDAAN SPEK vs BUILD (jujur, lengkap)

| No. | Hal | Di spek (asli) | Di build | Keterangan |
| --- | --- | --- | --- | --- |
| 1 | Foto hero | Foto besar wanita di laptop, sebagian tertutup kotak kuning pucat | Panel deskriptif "[foto: wanita di laptop]" + kotak kuning pucat yang bergeser posisinya | Tanpa aset eksternal; tidak ada foto yang dikarang. |
| 2 | Kotak kuning pucat hero | Berada di posisi berbeda di kedua load — foto terungkap melalui tile kotak yang bergeser | Kotak kuning bergeser posisinya secara berkala menutupi bagian foto yang berbeda | Perilaku direplikasi; kecepatan adalah implementasi, bukan durasi teramati. |
| 3 | Tiga video fitur | Video autoplay, masing-masing menampilkan kontrol pause | Tiga panel deskriptif "[video fitur: …]" dengan tombol pause yang terlihat, data-dead | Tanpa video sungguhan; efek klik pause BELUM TERAMATI. |
| 4 | Panel "For Designers" | Kalimat berakhir "…work in progress with your clients." dengan tengah kalimat tersembunyi di balik baris tab; baris tab menampilkan "For Designers" tumpang tindih dengan baris di atasnya; rangkaian kata "Show Your Design The Final Polish Feedback Loops In Real Time For Designers Bring your Framea files to life …" tanpa jeda kalimat | Panel menampilkan kalimat terpotong persis seperti tercatat, baris tab yang tumpang tindih, dan rangkaian kata tanpa jeda persis seperti di laporan | Tidak ada kalimat yang dilengkapi; tidak ada jeda kalimat yang ditambah. |
| 5 | Logo "FLIX" | Logo terbaca "FLIX" dengan tepi kirinya terpotong oleh cell-nya di kedua load | Logo "FLIX" ditampilkan dengan tepi kiri terpotong (overflow tersembunyi) | Sesuai keadaan teramati. |
| 6 | Baris logo lain | Logo hanya gambar — tidak ada nama brand sebagai teks | Panel deskriptif "[logo]" berulang, tanpa nama brand | Tidak ada nama brand yang dikarang. |
| 7 | Tab use-case | Empat tab ("For Developers", "For Designers", "For Agencies", "For AI Agents"); pergantian tab BELUM TERAMATI | Baris tab ditampilkan; semua tombol tab data-dead; hanya panel "For Designers" yang ditampilkan (sesuai yang tercatat) | Isi panel lain tidak dikarang. |
| 8 | Toggle billing | "Pay monthly" / "Pay yearly Save up to 25%" (tahunan terpilih); pergantian BELUM TERAMATI | Toggle tampil dalam keadaan tahunan terpilih; tombol toggle data-dead | Harga bulanan tetap tercatat di teks kartu plan ("or $10 monthly", "or $16 monthly"). |
| 9 | FAQ homepage + "Billing questions" | Pertanyaan saja; jawaban tertutup by design | Pertanyaan ditampilkan; tombolnya data-dead, jawaban tidak ditampilkan | Jawaban tidak dikarang. |
| 10 | Kontradiksi hemat | Toggle "Save up to 25%"; hemat Solo 20% (tahunan $96 vs bulanan $120), hemat Pro 25% (tahunan $144 vs bulanan $192) | Kedua angka ditampilkan di tempatnya masing-masing + catatan kontradiksi | Tidak direkonsiliasi. |
| 11 | Warna | Latar krem pucat, teks hampir hitam, footer/panel CTA hijau gelap/hitam, aksen hijau pucat dan kuning pucat, tanda centang hijau kecil, tombol hitam | Nama warna CSS deskriptif saja (beige, black, white, grey, dimgrey, darkgreen, lightgreen, palegoldenrod, green) — tanpa kode hex, tanpa rgba | Sesuai aturan: tidak ada kode hex yang dipublikasikan. |
| 12 | Harga | Homepage: Free "60-minute sessions, 1 GB/month"; Teams "$180/mo" untuk dua belas kursi. Pricing: 5 plan lengkap + promo Black Friday | Semua harga ditampilkan persis di tempatnya | Tidak ada harga yang diubah atau ditambah. |
| 13 | Judul tab | Homepage "Traceline Systems: Public URLs for developers, designers and agents"; Pricing "Pricing - Traceline Systems™" | Judul tab berubah via JS saat ganti view | Sesuai aslinya. |

## 3. YANG TIDAK DIREPLIKA (sesuai spek)

- TIDAK ADA isi panel use-case "For Developers", "For Agencies", "For AI Agents" — BELUM TERAMATI lengkap.
- TIDAK ADA kalimat tengah panel "For Designers" yang tersembunyi di balik baris tab — tidak dilengkapi.
- TIDAK ADA jawaban FAQ homepage dan "Billing questions" — tertutup by design, tidak tercatat.
- TIDAK ADA efek klik "Start Building", "Download the app", "Log In", "Sign Up Free", "Buy now", "Start Free Trial", "Download", kontrol pause video, toggle billing, tab use-case, dan semua link footer — semua data-dead karena efek kliknya BELUM TERAMATI.
- TIDAK ADA halaman di balik login — tidak ada login yang dibutuhkan.
- TIDAK ADA isi halaman "Docs", "Changelog", dan halaman-halaman footer — tidak dibuka saat observasi.
- TIDAK ADA versi tablet/mobile — hanya desktop yang teramati (not verified).
