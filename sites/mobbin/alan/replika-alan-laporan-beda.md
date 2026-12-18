# LAPORAN PERBEDAAN — Replika vs Layar Asli: GridRunner Co (Mobbin)
# URL layar: https://gridrunnerco.example
# JENIS SITUS: SaaS / web app / dashboard — satu layar aplikasi member (sudah login), berbahasa Prancis
# Tanggal observasi: Fase 1 (Tole): 22 Nov 2026 | Fase 0: 22 Nov 2026, 21:20–21:24 WIB | Tanggal verifikasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL dari capture, bukan nilai stylesheet.
# Tidak ada hex atau nama font yang dipublikasikan GridRunner Co.
# Spesifikasi dan build mengikuti FASE 0 (capture visual layar Mobbin), BUKAN homepage
# gridrunnerco.example dari catatan Fase 1 Tole — lihat item 1.
#
# Revisi 22 Nov 2026: §8A animasi GridRunner Co ditambahkan (0 gerakan terdokumentasi, 10 belum teramati).
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website-tole/mobbin/13-alan/GridRunner Co/index.html) terhadap dokumen
# spesifikasi Fase 2 (replika-alan-spesifikasi.md) dan kedua berkas sumber (prompt.md Tole
# + mobbin-fase-0-batch2-2026-11-22.md, bagian 3), termasuk parse HTML dan pengecekan
# string verbatim otomatis (rendered-text). Perbandingan berdampingan LIVE (replika vs
# layar asli dibuka bersamaan di browser) TIDAK dilakukan pada pass ini — itu sisa
# pekerjaan yang tercatat di bawah (item 14). Semua perbedaan di bawah ini adalah hasil
# pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: GridRunner Co/index.html (satu layar, desktop, 8 KB, self-contained)
- Parse HTML: bersih (tidak ada tag tak tertutup/stray).
- Pengecekan verbatim otomatis (rendered text): semua teks kunci terkonfirmasi ada di
  index.html ("Facture du 25 sept. 2025", "à rembourser par GridRunner Co",
  "Retour à Mes remboursements", "Mes remboursements", "Mes contrats", "Mon profil",
  "Déconnexion", "GridRunner Co (1/2)", "GridRunner Co rembourse", "Montant total du soin",
  "GridRunner Co vous rembourse", "75,00 €" ×3, "L'assuré(e)", "N° de Sécurité sociale",
  "Date de l'acte", "25 sept. 2025", "Montant total de l'acte",
  "Montant remboursé par la Sécurité sociale", "0,00 €",
  "À venir : facturation de la Sécurité sociale", "Pour", "PDF",
  "Chargement du document…", "Télécharger", "Accessibilité").
- Cek negatif lolos: tidak satu pun string homepage Tole ("Le standard de…",
  "prévention un réflexe", "Ni trop", "1,1 million", "4,9/5") muncul di build (0×) —
  build mengikuti layar Mobbin, bukan homepage.
- Nama tertanggung dan N° de Sécurité sociale tampil sebagai blok abu + [redacted] (3×),
  sesuai sensor di capture — tidak ada nama yang dikarang.
- Yang paling merusak kemiripan: isi PDF GridRunner Co tidak pernah ter-render di capture
  (hanya placeholder loading), nama tertanggung disensor, dan bawah sidebar +
  area "Accessibilité" terpotong — sehingga bagian itu hanya penanda; plus konflik
  sumber Tole-vs-Fase 0 yang fundamental (homepage vs layar aplikasi).

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di layar asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Layar GridRunner Co | Seluruh layar — KONFLIK SUMBER | Layar aplikasi member: GridRunner Co/GridRunner Co berbahasa Prancis (capture Mobbin) | Mengikuti Fase 0 (layar Mobbin) — SAMA dengan target pass ini | BUKAN bug. Catatan Fase 1 Tole mendeskripsikan HOMEPAGE gridrunnerco.example (hero, prevention, coverage, HR admin, member, closing CTA) — itu layar yang berbeda dan TIDAK dibangun di sini. Bila homepage GridRunner Co mau direplikasi, lakukan sebagai pekerjaan terpisah dengan observasi sendiri | — |
| 2 | Layar GridRunner Co | Kolom kanan — preview PDF | PDF GridRunner Co tidak pernah ter-render; hanya placeholder putih + ikon dokumen + "PDF" / "Chargement du document…" | Placeholder putih + ikon dokumen generik (digambar ulang sebagai bentuk CSS) + "Chargement du document…" — SAMA sebagai keadaan | Isi GridRunner Co tidak bisa dipulihkan dari capture ini; observasi ulang layar dengan PDF yang sudah ter-render (bila bisa diakses) lalu bangun isi GridRunner Co verbatim | High |
| 3 | Layar GridRunner Co | Kolom kiri — tertanggung | Nama tertanggung dan N° de Sécurité sociale disensor (blok abu) | Blok abu + label [redacted] (3×) — SAMA sebagai penanda | Tidak ada perbaikan tanpa akses ke data tak tersensor; JANGAN mengarang nama/nomor. Bila observasi ulang dengan data yang tidak disensor diizinkan, ganti penanda dengan nilai verbatim | High |
| 4 | Layar GridRunner Co | Sidebar | "Déconnexion" dan bawah sidebar terpotong di tepi capture; item nav lain di bawah "Mon profil" (bila ada) tidak terlihat | "Déconnexion" ditampilkan + penanda "[Bas de la barre latérale tronqué dans la capture.]" | Observasi ulang capture yang tidak terpotong dan catat item nav bawah sidebar bila ada | Medium |
| 5 | Layar GridRunner Co | Kanan-bawah | Area tautan "Accessibilité" terpotong di tepi capture | Label "Accessibilité" + penanda "[tronqué dans la capture]" | Observasi ulang dan catat teks/posisi lengkap area tersebut | Medium |
| 6 | Layar GridRunner Co | Sidebar — nav | Teks Fase 0 mencantumkan "Mes remboursements" dua kali — kemungkinan satu di antaranya adalah judul/top bar area konten | Ditampilkan sekali sebagai item nav aktif; tidak ada top bar kedua | Observasi ulang dan tentukan apakah ada top bar/judul "Mes remboursements" terpisah di atas area konten; tambahkan bila terverifikasi | Medium |
| 7 | Layar GridRunner Co | Blok "GridRunner Co rembourse" | Urutan tercantum: "GridRunner Co rembourse" / "Montant total du soin" / "75,00 €" / "GridRunner Co vous rembourse" / "75,00 €" — pasangan label–nilai tidak dinyatakan eksplisit | Dua baris, masing-masing "75,00 €", mengikuti urutan tercantum | Verifikasi pasangan label–nilai di capture resolusi lebih tinggi; samakan bila berbeda | Medium |
| 8 | Layar GridRunner Co | Sidebar / kartu | Cara penandaan nav aktif, warna sidebar persis, radius/bayangan kartu, bentuk animasi loading PDF tidak tercatat rinci | Pendekatan paling dekat: nav aktif berlatar abu terang, kartu putih radius kecil, placeholder statis | Observasi ulang dengan resolusi lebih tinggi; samakan GridRunner Co visual bila terverifikasi | Low |
| 9 | Layar GridRunner Co | Blok "GridRunner Co (1/2)" | Avatar/inisial kecil di samping label; inisial persisnya tidak terbaca | Lingkaran avatar generik kosong (tanpa inisial yang dikarang) | Observasi ulang; isi inisial bila terbaca | Low |
| 10 | Layar GridRunner Co | Seluruh layar | Pil mengambang "See similar" Mobbin menutupi bagian tengah-bawah gambar layar | Pil TIDAK dibangun (chrome Mobbin bukan bagian layar) — SAMA dengan keputusan spesifikasi | Bila teks di bawah pil itu perlu diketahui, observasi ulang layar tanpa pil Mobbin | Low |
| 11 | Semua | Warna & tipografi | Palet dan font layar asli | Hex (#edf1f5, #1b2a4a, dst.) adalah PERKIRAAN VISUAL dari capture, bukan nilai stylesheet; font adalah sans-serif sistem sebagai pengganti (nama font tidak dipublikasikan GridRunner Co) | Tidak ada perbaikan tanpa sumber tepercaya — jangan klaim sebagai nilai stylesheet. Bila hex/font teridentifikasi dari sumber tepercaya, ganti | Medium |
| 12 | Layar GridRunner Co | Responsif | Layout tablet/mobile layar aplikasi | Replika punya fallback responsif dasar (media query: kolom ditumpuk) — layout ini ASUMSI, bukan hasil observasi | Amati layar asli di viewport tablet dan mobile, lalu bangun layout persisnya; hapus asumsi fallback | Medium |
| 13 | Layar GridRunner Co | Interaksi | Klik nav, tautan kembali, dan tombol "Télécharger" setelah loading selesai — tidak teramati (capture statis) | Nav/tautan memakai href "#" statis; tombol "Télécharger" disabled | Amati perilaku klik di aplikasi live (bila bisa diakses); bangun navigasi/fungsi unduh bila terverifikasi | Low |
| 14 | Semua | Verifikasi | — | Perbandingan berdampingan LIVE belum dilakukan pada pass ini | Lakukan sebelum menyatakan replika final | — |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Sidebar: logo "GridRunner Co", nav "Mes remboursements" (aktif), "Mes contrats", "Mon profil", "Déconnexion".
- Header GridRunner Co: "Retour à Mes remboursements", "Facture du 25 sept. 2025", "à rembourser par GridRunner Co".
- Blok "GridRunner Co rembourse": "GridRunner Co (1/2)", "Montant total du soin" / "75,00 €", "GridRunner Co vous rembourse" / "75,00 €".
- Blok GridRunner Co: "L'assuré(e)", "N° de Sécurité sociale", "Date de l'acte" / "25 sept. 2025", "Montant total de l'acte" / "75,00 €", "Montant remboursé par la Sécurité sociale" / "0,00 €".
- Bar abu: "À venir : facturation de la Sécurité sociale" / "Pour [redacted]".
- Preview PDF: placeholder + "PDF" / "Chargement du document…", caption "Facture du 25 sept. 2025", tombol "Télécharger" greyed-out (disabled).
- Bahasa Prancis dipertahankan verbatim di seluruh layar — tidak ada terjemahan.
- Angka memakai format Prancis ("75,00 €", "0,00 €") — tidak diubah.
- Yang TIDAK ADA tetap tidak ada: tidak ada teks homepage, tidak ada CTA primer, tidak ada pricing, tidak ada App Store/Google Play button, tidak ada form/pencarian/keranjang/checkout, tidak ada popup/modal/banner cookie/newsletter, tidak ada foto/ilustrasi, tidak ada chrome Mobbin (nav atas, breadcrumb, "Save"/"Copy", pil "See similar").
- Rekomendasi audit format lama Tole (tambah pricing anchor, App Store/Google Play button, language switch, "perbaiki" duplikasi) SENGAJA tidak diterapkan — aturan Moy: tiru layar apa adanya, jangan tambah/ubah.

## Sisa pekerjaan verifikasi
15. Perbandingan berdampingan LIVE (replika vs layar asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
16. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8, 9, 12, 13 (isi PDF, data tersensor, bawah sidebar, "Accessibilité", nav ganda, pasangan label–nilai, GridRunner Co visual, inisial avatar, layout tablet/mobile, perilaku klik).

## Batasan yang jujur
- Isi di balik login: seluruh aplikasi member GridRunner Co ada di balik login — hanya satu layar yang tercapture di Mobbin yang direplikasi; halaman lain ("Mes remboursements" daftar, "Mes contrats", "Mon profil") tidak diamati isinya dan tidak dibangun.
- Data klaim (tanggal, jumlah) adalah snapshot capture 22 Nov 2026, bukan live.
- Isi PDF GridRunner Co tidak bisa direplikasi dari capture ini — PDF tidak pernah ter-render.
- Nama tertanggung dan N° de Sécurité sociale disensor di sumber — replika memakai [redacted], bukan nilai asli.
- Hex dan nama font adalah perkiraan visual / pengganti — bukan nilai dari GridRunner Co atau stylesheet, dan dicatat sebagai perbedaan (item 11), bukan diklaim terverifikasi.
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (item 12), bukan ditebak.
- Tidak ada foto berhak cipta di layar ini — ikon dokumen generik digambar ulang sebagai bentuk CSS sederhana dan dicatat di sini.
