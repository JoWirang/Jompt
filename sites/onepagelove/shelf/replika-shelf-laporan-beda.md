# Laporan Beda — BriefcaseOps 79 (replika vs asli)

- **URL asli:** https://briefcaseops79.example
- **Tanggal observasi:** Kamis 26 Nov 2026 (live browser, load 2×, scroll penuh)
- **Tanggal replika:** Kamis 26 Nov 2026

## Ringkasan

Replika dibangun dari laporan observasi batch 36. Semua teks yang tercatat di laporan disalin verbatim ke build, termasuk jawaban FAQ 1–4 yang terpotong dan body yang terpotong. Perbedaan yang tercatat di bawah ini adalah perbedaan yang disengaja karena keterbatasan replika (gambar asli tidak bisa dipakai ulang, animasi hanya didekati) atau karena laporan tidak mencatat detailnya.

## Perbedaan yang disengaja / diketahui

1. **Mock-up app hero diganti panel HTML.** Mock-up app (sidebar, "Good morning", "Paste a link, or drop it here", "Your last saves") dibangun ulang sebagai panel HTML dengan teks verbatim, bukan gambar. Foto/gambar asli tidak bisa dipakai ulang.
2. **Judul save "OTHER" / "Mon" tidak di-invent.** Judul save itu dihilangkan di laporan karena menyebut nama typeface; di build judul ditulis "[title omitted — names a typeface]" (bukan judul asli, bukan karangan) dengan baris "The weights actually worth licensing" yang tetap verbatim.
3. **Highlight "finally" mengembang saat load.** Di situs asli, highlight hijau di belakang "finally" tertangkap sebagai strip vertikal tipis di tepi kiri kata pada load pertama, lalu menutupi penuh pada reload; gerakan kontinu TIDAK terverifikasi dalam gambar diam. Di build, highlight mengembang dari strip tipis ke penuh saat load (animasi CSS) — ini pendekatan atas dua state yang teramati, bukan gerakan yang terukur. §8A baris 1 ditandai BELUM TERAMATI.
4. **Demo pencarian mengetik saat scroll ke tampilan.** Di situs asli, kotak pencarian tertangkap berisi query yang diketik "typography I saved about two weeks ago", sementara pada load baru anchor #finding panel yang sama tertangkap kosong — kedua state dicatat. Di build, panel dimulai kosong; saat di-scroll ke tampilan, query diketik huruf demi huruf lalu hasil muncul. Pemicu restart yang pasti BELUM TERAMATI; perilaku ini adalah pendekatan atas dua state yang teramati.
5. **"finallyfindable" tidak ditiru.** Ekstraksi browser merender heading hero tanpa spasi; screenshot menunjukkan spasi normal ("finally findable"), jadi di build dipakai spasi normal.
6. **Tombol "Join waitlist" aktif saat field terisi.** Di situs asli tombol ditampilkan disabled saat field kosong; di build tombol menjadi aktif saat ada teks di field (perilaku standar yang tersirat dari state disabled saat kosong). Alur setelah tombol diklik BELUM TERAMATI — tidak ada pengiriman yang terjadi di build.
7. **Accordion FAQ dimulai tertutup semua.** Laporan tidak mencatat pertanyaan mana yang terbuka saat pertama load, jadi di build keenam FAQ dimulai tertutup; mengklik satu membuka dan menutup yang lain, ikon "+" menjadi "×" hijau (sesuai yang teramati).
8. **Efek hover tidak tercatat.** Efek hover pada tombol/nav di laporan tidak tercatat, jadi di build tidak ada efek hover khusus.

## Yang TIDAK ada di replika (sesuai laporan)

- Tidak ada harga (eksplisit: "Not settled yet").
- Tidak ada banner cookie.
- Tidak ada popup.
- Tidak ada login.
- Tidak ada keranjang atau checkout.

## Yang TIDAK diverifikasi

- Efek klik semua tombol dan link (lihat spek §8A baris 3–12).
- Gerakan kontinu highlight hijau "finally" dan pemicu restart demo pencarian (hanya dua state yang teramati).
- Alur lengkap waitlist setelah tombol diklik.
- Perilaku responsif tablet/mobile (observasi hanya satu ukuran desktop).
- Teks yang terpotong di laporan (body "Why BriefcaseOps 79", intro finding, body "Getting things in", jawaban FAQ 1–4) — ditulis sampai titik terpotong, tidak dilengkapi.
