# Laporan Beda — Index Weekly 25 (gabungan No. 559)

Perbandingan antara situs asli (laporan inspeksi batch 72) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Scroll readout | Live: "0/100%" → "52/100%" → "100/100%" ikut scroll; pointer "0(X),0(Y)" → "960(X),499(Y)" | Dibangun dengan JS nyata: mulai "0/100%" + "0(X),0(Y)", persentase mengikuti posisi scroll, koordinat mengikuti posisi pointer | Tidak — readout live (§8A Terverifikasi, tidak tercatat) |
| 2 | Homepage | Hover — baris study | Baris mendapat highlight abu + preview muncul di kiri | Dibangun sebagai :hover state (highlight abu + preview muncul di kiri) | Tidak — hover state, §8A tetap BELUM TERAMATI |
| 3 | Homepage | Scroll — tombol "Submit Inquiry" | Tombol oranye muncul setelah scroll; tidak terlihat di hero | Muncul setelah scroll dengan animasi inView 0.25s ease-in-out (scale 0→1, nilai terminal terukur) | Tidak — §8A Terverifikasi 0.25s ease-in-out |
| 4 | Homepage | Reload | Hero sama; readout reset ke "0/100%" dan "0(X),0(Y)" | Hero sama; readout mulai dari 0 saat load | Tidak — reset adalah state awal, bukan gerakan (§8A BELUM TERAMATI) |
| 5 | Homepage | Hero | "BEAUTY ENGINEERED™" + "We are an award-winning, multidisciplinary design and technology studio focused on beauty." + logo bundar "BF" | Dibangun apa adanya | Tidak |
| 6 | Homepage | Indeks Studies/Clients | 25 entri bernomor 051–160 verbatim | Dibangun apa adanya sebagai daftar baris | Tidak |
| 7 | Homepage | Programs | "Brand ID" / "Ecommerce" / "Campaigns" / "Photography" / "Factory" | Dibangun apa adanya | Tidak |
| 8 | Homepage | About + Contact | Paragraf About (est. 2011, Daniel Will-Harris); "hello@indexweekly25.example" / "Index Weekly 25 1016 W Ojai Ave. Ojai, California 93023" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Form inquiry | Label "Area of Interest:" / "Details:" / "Name" / "Company Name" / "Email Address" / "Notes (Optional)" + "Submit Form"; form TIDAK diisi | Dibangun statis (label + kolom isian saja, tanpa pengiriman) | Tidak — form tidak diisi di observasi |
| 10 | Le Labo (internal) | Halaman kedua | "051/ LE LABO" / "Year 2015-Present" / "Team Strategy, Design, Photography, Music" / "Program Factory" / daftar Service (8 item) + paragraf kemitraan + nav kanan (Top, Brief, Discovery, Ecommerce, Campaigns, Misc., Results, Studies) | Dibangun sebagai view kedua (klik "051_LE LABO"; klik kembali ke homepage); foto botol parfum memakai placeholder berlabel | Tidak |
| 11 | Le Labo | Results | Angka "Results" di bawah fold, tidak dikutip | TIDAK dibangun | Tidak — tidak teramati (§12) |
| 12 | Semua | Foto produk | Foto-foto kecil hitam-putih / abu-abu | Placeholder berlabel "[Foto] ..." | Tidak — foto asli adalah aset gambar |
| 13 | Semua | Cookie modal / pop-up / chat widget | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Angka "Results" di halaman Le Labo: di bawah fold, tidak dikutip, tidak dibangun.
- Kalimat terakhir paragraf Le Labo setelah "...through the redesign of their ecommerce website": kata-kata di tepi layar tidak dikutip, tidak dilengkapi.
- Foto-foto produk dan foto botol parfum Le Labo: aset gambar; build memakai placeholder berlabel.
- Form inquiry: tidak diisi di observasi; build statis, tanpa pengiriman.
- Nilai `.study-thumb` .35s dari terminal HANYA untuk preview (hover baris) — §8A baris 2 tetap BELUM TERAMATI; nilai diungkap di §11 spesifikasi dan di sini, bukan sebagai durasi §8A.
- `slotScroll` 10s dari terminal adalah teks slot yang berjalan saat hover baris — BUKAN readout scroll §8A baris 1; tidak dipakai untuk readout.
- Readout scroll TIDAK punya durasi CSS (JS-driven) — §8A baris 1 tetap "tidak tercatat".
