# Laporan Beda — Northstack (replika vs situs asli)

- **URL:** https://northstack.example
- **JENIS SITUS:** SaaS / Alat desain AI-native (3D workspace "Formo" dan 2D drafting "Vellum Sheet")
- **Tanggal observasi:** 27 Nov 2026, 07:45–08:47 +03
- **Sumber:** laporan inspeksi DPS batch-02-dps-awwwards (laporan-inspeksi-batch-02-dps.md) + replika-illoca-com-spesifikasi.md
- **Build yang dibandingkan:** index.html (satu file; homepage + halaman Changelog sebagai view terpisah)

Format per item: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

## Perbedaan yang diketahui (dicatat jujur — bukan kesalahan observasi)

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Video hero | Video asli model bangunan 3D yang diputar otomatis, progres berjalan (terlihat 20.39 dari 1:08) | Panel hitam placeholder deskriptif model bangunan 3D + chrome player statis (progres tetap "20.39 / 1:08", tidak berjalan) — video asli tidak disalin | Ganti placeholder dengan video asli bila tersedia | Medium |
| 2 | Homepage | Semua section | Warna dan font persis dari stylesheet situs | Warna memakai nama warna CSS deskriptif (cream pucat, abu gelap, biru gelap, oranye-merah — bukan kode hex terukur); font memakai keluarga generik sans-serif | Ukur nilai persis dari stylesheet bila tersedia; sampai saat itu biarkan deskriptif | Medium |
| 3 | Homepage | Animasi | Durasi / easing persis tiap animasi | Tidak ada nilai durasi — semua "tidak tercatat" di observasi | Ukur durasi persis dari situs asli bila memungkinkan | Low |
| 4 | Homepage | Project library | Gambar strip proyek asli; gambar Hospitality yang membesar menampilkan foto asli dengan label bagian | Blok placeholder deskriptif (bukan gambar asli); label bagian "CEILING BAFFLE", "LIGHTS", "DIFFUSER", "SERVICE STAINLESS STEEL TABLE" sebagai teks | Gunakan gambar asli bila tersedia | Medium |
| 5 | Semua | Semua | Homepage + Changelog sebagai halaman terpisah (URL berbeda) | Satu file index.html; Changelog sebagai view terpisah yang diganti lewat navigasi (keterbatasan kemasan satu file) | Pisahkan ke file halaman terpisah bila kemasan mengizinkan | Low |
| 6 | Homepage | Cookie banner | Banner muncul di bawah saat reload ("We value your privacy" + "Customise" / "Reject All" / "Accept All") | Tidak direplika di build sama sekali — teks hanya didokumentasikan di §12 spesifikasi (sesuai aturan: tidak direplika sebagai banner interaktif) | — (sengaja tidak direplika) | — |
| 7 | Homepage | Waitlist | Pesan "Thank you for joining the waitlist. We'll be in touch soon." adalah pesan pasca-submit (form tidak di-submit saat observasi) | Teks ditampilkan statis di section waitlist | — (teks dari teks halaman; keadaan tampilnya tidak terverifikasi) | Low |

## Yang sudah sama dengan situs asli (terverifikasi dari spesifikasi)

- Bar atas: readout kursor "X 0.00 Y 0.00" live mengikuti pointer (JS, format dua desimal); logo "Northstack"; "Products ∨" "Pricing" "Changelog"; tombol "Try Formo"; "hello@northstack.example".
- Hero: "Meet Formo." / "The new agentic 3D workspace" + paragraf lengkap; "Start creating with Formo" / "Try Formo"; "You get 100 credits, no card, no commitment." / "Start creating" / "No card required".
- Chrome player hero: "Play" "Seek" "1:08" "Seek back 10 seconds" "Seek forward 10 seconds" "Fullscreen" "Picture-in-Picture" "Mute", progres "20.39 / 1:08".
- Features: "01 Ask the Agent to design with you" / "02 Edit and steer every detail" / "03 Draft and export" / "04 Present in any way" / "Bring your model to life" / "Turn models into drawings, renders, and files" / "From the concept sketch to the construction site".
- Project library: "Start from a real project" / "Each project opens in Formo, where you can chat with the Agent, edit the model, and export it." / "MODELED IN FORMO" / "Built for every discipline"; strip 8 proyek + Hospitality; klik Hospitality membesar dengan label bagian termasuk "...ETRY AND STEMWARE" yang terpotong di tepi kiri.
- Pricing: kartu Explore ("$29.99", "$29.99 / month", "20 credits monthly", "3 projects", "1 seat", "Start free", "Billed monthly", "Cancel anytime"), Team ("Talk to Sales"), Enterprise ("Custom", "Unlimited projects and storage", "SSO & SCIM", "Audit logs", "Talk to Sales"), "All plans include:" + 7 item.
- FAQ: 6 pertanyaan; pertanyaan pertama terbuka dengan jawaban lengkap; klik membiarkannya tetap terbuka (tanpa toggle).
- Waitlist: "We're growing Formo every day." / "Join the waitlist" / "Get early access to new features and help shape the roadmap." / "Join the waitlist" / "Sign up".
- Footer: "AI-native design tools for 3D modeling and 2D drafting.", "Quick links", "Home" "Formo" "Vellum Sheet" "FAQs" "Changelog" "Community", "Legal", "Connect", "LinkedIn" "X / Twitter" "Instagram", "hello@northstack.example", "Copyright ©2026 Northstack", "Terms" "Privacy" "Cookie".
- Changelog: 4 entri lengkap (25 NOV 2026, 12 NOV 2026, 22 OCT 2026, 6 OCT 2026) termasuk "Multiple views and new measure tools", "Review and mark up PDF drawings", "Teach Formo your workflows with skills", "Build on your other projects", dan pengulangan "Formo is in beta, so features and limits will change as we learn from your feedback." di akhir entri 22 Okt dan 6 Okt.
- Kontradiksi dipertahankan apa adanya: hero "100 credits" vs Explore "20 credits monthly"; "$29.99 / month" di bawah "Team" dalam teks halaman vs di kartu "Explore" dalam screenshot; "Formo is in beta..." di dua entri changelog.
- Animasi §8A: readout kursor live dan video hero diputar otomatis (Terverifikasi); dropdown "Products", pembesaran "Hospitality", FAQ, kemunculan section saat scroll, dan cookie banner (BELUM TERAMATI) — diterapkan sesuai status.

## Yang BELUM TERAMATI (tetap belum teramati — bukan ditebak)

- Dropdown "Products" membuka tanpa gerakan teramati.
- Proyek "Hospitality" membesar tanpa gerakan teramati.
- FAQ: klik membiarkan pertanyaan pertama tetap terbuka.
- Section muncul saat scroll tanpa gerakan teramati.
- Cookie banner: muncul saat reload, tidak diklik.
- Tujuan tombol "Try Formo", "Start creating with Formo", "Start creating".
- Perilaku tombol "Sign up" pada waitlist setelah submit.
- Jawaban lima pertanyaan FAQ selain pertanyaan pertama.
- Lima baris perbaikan lainnya dari entri changelog 25 NOV 2026.
- Durasi / easing semua animasi (tidak tercatat).
- Tablet dan mobile: not verified.
