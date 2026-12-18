# Laporan Beda — Sketchwell (gabungan No. 764)

Perbandingan antara situs asli (laporan inspeksi batch 113) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Hover "Pricing" | Kata "Pricing" berubah warna dari hitam menjadi biru terang (2×); ganti warna tanpa gerak | Ganti warna hitam ke biru terang secara instan saat hover, tanpa transisi gerak | Tidak — §8A r1 BELUM, durasi tidak tercatat; .15s linear terminal-only |
| 2 | Homepage | Hover "Sign up free" | Tidak ada perubahan terlihat (2×); tombol tetap biru terang dengan teks putih | Tanpa perubahan saat hover | Tidak — §8A r2 BELUM; 80ms linear terminal-only |
| 3 | Homepage | Area gambar hero | Area lebar di bawah hero tampil kosong putih di screenshot; gambar tidak ter-render di browser | Placeholder berlabel [GAMBAR — area gambar hero: tampil kosong putih di screenshot, gambar tidak ter-render di browser] | Tidak — sesuai yang teramati (§11) |
| 4 | Homepage | Sisi "Scale Design" | Area besar di sisi teks "Scale Design" tampil kosong putih di screenshot; gambar tidak ter-render | Placeholder berlabel di kedua sisi teks | Tidak — sesuai yang teramati (§11) |
| 5 | Homepage | Headline hero | "Design, prototype and collaborate, all in one place." dengan garis bawah merah kecil di bawah salah satu kata | Headline dibangun apa adanya + garis merah pendek di bawah headline; kata yang digarisbawahi tidak dapat dipastikan dari screenshot (§11) | Tidak |
| 6 | Homepage | Hero | "Sketchwell is the design platform for digital products. Helping teams to design better products faster." + "Sign up free" + "No credit card required" + "Trusted by teams at" + vmstack / Stayfinder / BuzzFeast / Deliverly / K29 / Wunder & Tamsin / TEK / InSight | Dibangun apa adanya | Tidak |
| 7 | Homepage | Fitur | "Design in one place" / "Prototype easily" / "Collaborate effectively" / "Handoff seamlessly" / "User Testing" / "Integrations" + "Learn more" | Dibangun apa adanya; ilustrasi kecil diganti placeholder berlabel | Tidak |
| 8 | Homepage | Enterprise | "Enterprise" + "A plan to meet the needs of any enterprise, no matter the size." + "Design Systems" / "Security & Control" / "Support & Success" + "Enterprise plan" / "Contact sales" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Section biru | "Thousands of teams use Sketchwell to make design their competitive edge." + "“Sketchwell is the easiest prototyping tool to use. It's a great way to get a feel for the product before you commit to it.”" + logo-logo putih | Dibangun apa adanya; logo putih tidak terbaca namanya di screenshot, tidak dibangun (§11) | Tidak |
| 10 | Homepage | Footer | Kolom Platform / Features / Support / Resources / Company / Follow dengan semua tautan teramati | Dibangun apa adanya | Tidak |
| 11 | /pricing | Halaman kedua | "Supercharge your design productivity" + "Sketchwell is perfect for individuals and teams of all sizes. Start for free." + "Sketchwell for Education" 70% off + "Sketchwell for Non-Profits" 50% off + "Thousands of teams use Sketchwell to make design [terpotong]"; area kartu harga tampil kosong putih, tidak ada harga terlihat | Dibangun sebagai view kedua di file yang sama (klik "Pricing"); area kartu harga diganti placeholder berlabel, TANPA harga; "Thousands of teams use Sketchwell to make design [terpotong]" tidak dilengkapi (ditulis "Thousands of teams use Sketchwell to make design") | Tidak |
| 12 | Homepage + /pricing | Kartu cookie kanan bawah | Kartu putih kecil "We use essential cookies to make our site work. With your consent, we may also use non-essential cookies to improve user experience and analyze website traffic. By clicking “Accept,” you agree to our website's cookie use as described in our Cookie Policy and Privacy Policy. You can change your cookie settings at any time by clicking “Preferences.”" + "Preferences" / "Decline" / "Accept"; tidak menutupi konten utama | TIDAK dibangun — teksnya hanya di §12 | Tidak — banner cookie tidak pernah dibangun |

## Yang tidak bisa direplika (dan kenapa)

- Hover "Pricing" (§8A baris 1, BELUM): ganti warna teramati, dibangun sebagai ganti warna instan; durasi .15s linear dari terminal tetap terminal-only, §8A tetap "tidak tercatat".
- Hover "Sign up free" (§8A baris 2, BELUM): tidak ada perubahan terlihat — dibangun tanpa perubahan hover; 80ms linear terminal-only.
- Area gambar hero + sisi "Scale Design" (§11): gambar tidak ter-render di browser saat observasi — dibangun sebagai placeholder berlabel, bukan gambar.
- Area kartu harga /pricing (§9/§11): tampil kosong putih, tidak ada harga terlihat — dibangun sebagai placeholder berlabel tanpa harga; tidak ada harga yang dikutip di mana pun.
- Garis bawah merah headline + label biru kecil "Scale Design" + logo putih section biru (§11): kata/label/nama tidak dapat dipastikan dari screenshot — tidak dilengkapi, dicatat di §11.
- Kartu cookie (§12): tidak dibangun, sesuai aturan — teksnya hanya dicatat di spesifikasi §12.
- Teks [terpotong] ("Thousands of teams use Sketchwell to make design [terpotong]") — tidak dilengkapi di build maupun di dokumen.
