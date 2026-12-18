# Laporan Beda — Nori Pantry (No. 227)

Perbandingan antara spesifikasi (`replika-depoluxe-xyz-spesifikasi.md`) dan build (`index.html`). Semua teks di build berasal dari laporan inspeksi; tidak ada konten yang dikarang.

## Perbedaan yang disengaja (didokumentasikan)

1. **Film/foto fashion diganti placeholder berlabel.** Tidak ada aset gambar eksternal; hero memakai kotak gelap berlabel dengan deskripsi still yang teramati ("[Still film — placeholder]"). Crossfade antar still, perubahan judul tengah + angka Romawi, dan zoom/pan pelan tetap diterapkan.
2. **Pergantian item lewat scroll disederhanakan.** Situs asli: scroll menggerakkan film penuh layar dan judul berganti (teramati I→IX). Build: hero menempel penuh layar dengan spacer scroll 7 langkah; tiap langkah mengganti still, judul tengah, dan angka Romawi; setelah VII loop kembali ke I — sesuai observasi.
3. **Video proyek diganti placeholder frame statis.** Video asli berjalan (frame berubah: tirai biru / wanita, lalu close-up kupu-kupu). Di build halaman proyek memakai dua kotak frame statis berlabel dengan deskripsi yang teramati; TANPA autoplay, TANPA audio, TANPA tag video. Frame tidak bergerak.
4. **Kontrol tepi halaman proyek.** "Fullscreen" memakai fullscreen browser; "Close" kembali ke homepage; "Pause" dan "Sound On" non-fungsional (ditandai data-dead). Kontrol fade masuk saat mouse bergerak/scroll dan fade keluar setelah beberapa detik tanpa gerakan — sesuai observasi.
5. **Tombol cookie menutup box.** "Settings" / "Cancel" / "Accept" tidak diklik saat observasi; di build "Cancel" dan "Accept" menutup box, "Settings" non-fungsional (ditandai data-dead). Box tampil di kanan bawah sampai ditutup.
6. **Ikon menu non-fungsional.** Fungsi ikon menu di bar atas tidak diuji saat observasi; di build ikon menu non-fungsional (ditandai data-dead).
7. **Judul tab halaman proyek.** Saat view proyek dibuka, judul tab diubah menjadi "Número France - Nori Pantry" sesuai judul tab yang teramati; kembali ke "Nori Pantry" saat menutup view.
8. **Tidak ada footer di build.** Footer tidak tercapai secara visual saat observasi; build berakhir di hero (loop) tanpa footer, sesuai §12.

## Yang TIDAK direplika (sesuai §12 spesifikasi)

- Daftar arsip kiri (I–XIV) — hanya data halaman; tidak ada di build.
- Navigasi "Featured", "Archive", "Talent", "Approach", "Contact" — hanya data halaman; tidak ada di build.
- Footer dan seluruh teksnya ("All work © Nori Pantry (and respective owners), 2026", "Instagram", "Vimeo", "Linkedin", "Information Security Policy", "Privacy Policy", "Legal Notice", "Cookies Policy") — hanya data halaman; tidak ada di build.
- Heading halaman proyek "Número France Gus and Lo" dan "A strategic and cinematic approach to contemporary luxury" — hanya data halaman; tidak ada di build.
- Tautan daftar arsip — klik ditolak saat observasi; tidak ada di build.
- Efek hover pada judul tengah — tidak ada perubahan terkonfirmasi; tidak ada efek hover yang ditambahkan.

## Yang dipertahankan verbatim

- Semua kontradiksi ejaan: "Gus And Lo" (judul tengah), "Número France", "The Most Wanted" vs "Most Wanted", pengulangan "Romeo — Turbo Anitta" (V, VI, VII).
- Semua teks cookie box, kontrol tepi, dan judul proyek.
- §8A identik antara spesifikasi dan prompt final (4 Terverifikasi / 3 BELUM TERAMATI; semua durasi "tidak tercatat").
