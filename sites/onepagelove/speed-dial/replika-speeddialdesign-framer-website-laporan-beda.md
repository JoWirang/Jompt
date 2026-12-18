# Laporan Beda — Folio Essays One (gabungan No. 556, DPS #356)

Perbandingan antara situs asli (laporan inspeksi batch 72) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load — slideshow hero | Area slideshow awalnya blank putih, lalu gambar muncul | Kedua slide tampil sebagai placeholder berlabel sejak awal; keadaan blank saat load tidak direplika | Tidak — pemuatan gambar, bukan gerakan terverifikasi (§8A BELUM TERAMATI) |
| 2 | Homepage | Scroll — kolom kanan melewati kolom kiri sticky | Konten kolom kanan bergerak naik melewati kolom kiri sticky; mockup lain masuk pandangan | Kolom kiri memakai posisi sticky; kolom kanan berisi kedua slide berurutan saat di-scroll | Tidak — scroll biasa, §8A BELUM TERAMATI |
| 3 | Homepage | Hover — "Pricing" | Latar pill abu pucat muncul di belakang kata | Dibangun sebagai :hover state (latar pill abu pucat) | Tidak — hover state, §8A tetap BELUM TERAMATI |
| 4 | Homepage | Hover — "General Inquiry" | Di-hover 2×; tidak ada perubahan terlihat | Hover tidak mengubah apa pun | Tidak — gerakan tidak teramati |
| 5 | Homepage | Reload — slideshow | Slide berbeda tampil antar load (panel surya vs Mojave) | Kedua slide yang teramati ditampilkan berurutan di kolom kanan; tidak ada auto-advance | Tidak — beda konten antar load, bukan gerakan |
| 6 | Homepage | Hero | "Design Partner for Startup Founders"; "Premium design support for early-stage startups to raise faster, build 0–1 sooner, and make a meaningful impact."; "Currently unavailable for new projects."; "General Inquiry" | Dibangun apa adanya | Tidak |
| 7 | Homepage | Testimoni | Kutipan Carl Holwell (Founder at Noisy) dan Will Barker (UX Director at Trainline) | Dibangun verbatim di kolom kiri | Tidak |
| 8 | Homepage | Slideshow | Slide panel surya "SOLAR IRRADIANCE W/M2 400"; slide ponsel Mojave "Mojave Supercharger", "Works with your vehicles", "10 Stalls", "Fast", "Cheap", "Green", "16 Main St, Mojave California, USA 93500", "10 min" | Keduanya dibangun sebagai placeholder berlabel dengan teks verbatim | Tidak — gambar asli adalah aset gambar |
| 9 | Homepage | Services / Benefits / Process | Services 5 item; Benefits 4 item; Simple Process "Subscribe" / "Request" / "Receive" | Dibangun apa adanya | Tidak |
| 10 | Homepage | Harga | "Full-time Hire" "$100k+"; "Folio Essays One" "From $2k"; plan "Founder" / "Growth" / "Boost" tanpa harga per plan | Dibangun verbatim; tidak ada harga per plan yang ditambahkan | Tidak |
| 11 | Homepage | Tentang Mike | "Hi I'm Mike." + "For over 10 years I've partnered with founders and teams to facilitate meaningful, strategic impact."; kalimat kedua terpotong di tepi layar | Dibangun sampai kalimat yang dikutip; kalimat terpotong tidak dilengkapi | Tidak — teks terpotong, §12 |
| 12 | Homepage | Footer | "© 2026 Folio Essays One Design." | Dibangun verbatim | Tidak |
| 13 | Halaman kedua | Layers (eksternal) | layers.to/Folio Essays One — profil Mike Sizer, "Brisbane, QLD", "Joined February 2025", tile "AGR-VIS-4", "100% Field Visibility. 0% Guesswork." | Tidak dibangun; didokumentasikan di §9 spesifikasi | Tidak — halaman eksternal |
| 14 | Semua | Cookie modal / pop-up / chat widget | Tidak ada yang terlihat di screenshot | Tidak ada di build | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Mockup slideshow asli: aset gambar; build memakai placeholder berlabel.
- Kalimat kedua paragraf "Hi I'm Mike": terpotong di tepi layar dan tidak dikutip; tidak dilengkapi.
- Halaman kedua Layers: situs eksternal; hanya didokumentasikan, tidak dibangun.
- Keadaan blank putih slideshow saat load: keadaan loading, tidak direplika.
- Entrance H1 (opacity 0.001 + blur 4px + translateY 8px, state awal SSR): petunjuk entrance JS Folio Essays One Motion tanpa durasi terukur; H1 di build tampil statis.
- NOL durasi CSS terukur di situs ini (Folio Essays One; angka duration di bundle JS adalah konstanta library generik) — tidak ada nilai yang dipetakan ke §8A; hanya tercatat di section INSPEKSI TERMINAL pada prompt final.
