# Laporan Beda — Kestrel Works (kestrelworks.example)

- **Nomor gabungan:** 212 (DPS #12, Awwwards)
- **URL:** https://kestrelworks.example
- **Sumber:** laporan inspeksi batch 03 DPS. Observasi utama Env 2, 27 Nov 2026, 08:10–08:23 Makkah (situs terbuka penuh, homepage + halaman Mayweather, masing-masing dimuat 2×). Observasi Env 1, 27 Nov 2026, 07:50–08:09 Makkah, hanya parsial (visual tersekat di preloader/hitam; konten dari teks DOM).

## Perbedaan yang disengaja

1. **Loader** — situs asli di Env 2 selesai dalam 30 detik (batas atas waktu tunggu, bukan durasi pasti) dengan lingkaran putih membesar dan counter "Loading (10%)". Build mempercepat loader secara wajar (lingkaran membesar + counter naik dalam beberapa detik) agar dapat dilihat; fakta loading asli dicatat di §5 dan §12 spesifikasi.
2. **Sayap pita hero** — situs asli menampilkan sayap dari pita warna-warni bercetak logo klien. Build menampilkan sayap sebagai pita-pita warna-warni dari CSS (tanpa gambar, tanpa logo klien) dengan reveal fade/slide-in tertunda yang sama.
3. **Ilustrasi kuda bersayap (Disciplines)** — situs asli menampilkan ilustrasi kuda bersayap. Build menampilkan bentuk sederhana dari CSS (tanpa gambar).
4. **Gambar showcase dan hero Mayweather** — delapan gambar "Showcase 1"–"Showcase 8" dan hero sarung tinju emas / dinding koran di halaman Mayweather ditampilkan sebagai blok placeholder dari CSS (tanpa foto asli); semua teks yang terlihat di atasnya disalin verbatim.
5. **Heading script** — "Works", "Disciplines" dan "Kestrel Works" di situs asli memakai huruf script miring besar. Build mendekatinya dengan serif miring (tanpa nama font), karena nama font tidak boleh dipakai.
6. **"People Worked"** — heading tampil tanpa nama di situs asli. Build menampilkan heading dengan label kecil "tidak tercatat" di bawahnya (nama tidak teramati di laporan), sesuai pola penanganan konten tak tercatat.
7. **"Show more news"** — gerakan perluasan daftar tidak teramati di laporan; build memperluas daftar secara langsung tanpa animasi yang diklaim.
8. **"Back to top" dan klik logo** — lompatan anchor / kembali tanpa flash reload; build melakukan hal yang sama secara langsung tanpa animasi yang diklaim.
9. **Teks marquee tiap panel Disciplines** — ditampilkan statis di build. Laporan menyebut "scrolling marquee band" di deskripsi warna, tetapi bagian Animasi laporan tidak mencatat gerakan marquee secara terpisah, jadi tidak dianimasikan di build dan tidak masuk §8A sebagai Terverifikasi.

## Yang tidak dibuat

- Semua teks yang hanya dari DOM Env 1 (intro panjang "founded in 2021… Based in Turin, Italy", section Services, Methodology, Selected Work 01–08, Recognition, Collaboration, teks sistem/diagram, detail preloader Env 1, "THE PROS", "TOWN HALL MEETING TOMORROW", marquee "MAYWEATHER BY Kestrel Works — SCROLL DOWN —", "LEARN MORE ABOUT MAYWEATHER — LET'S WORK —") dicatat di §12 spesifikasi dan TIDAK masuk build — penempatan visualnya tidak terverifikasi di layar.
- Tidak ada foto, video, atau aset eksternal — semua visual dibuat dengan CSS/JS.
- Tidak ada suara — tombol suara hanya presentasional (statusnya ambigu di situs asli).
- Tidak ada form; tombol "WATCH VIDEO" bersifat presentasional (tidak diklik selama observasi).

## Animasi

- Terverifikasi dan diimplementasikan: loader lingkaran membesar + counter naik; hero sayap pita reveal tertunda; hover "Mayweather" jitter/scramble huruf; scroll pinned horizontal 4 panel Disciplines; kursor lingkaran putih berpanah mengikuti pointer; panel menu gelap menggeser masuk dari sisi; logo trusted-by blur-ke-tajam saat scroll; quote staggered letter reveal dengan huruf ghost.
- Belum teramati (tidak diimplementasikan sebagai animasi): perluasan daftar "Show more news"; lompatan "Back to top"; kembali ke homepage lewat klik logo; perilaku tombol "WATCH VIDEO"; isi "People Worked".
- Semua durasi "tidak tercatat" — sesuai laporan.

## Kontradiksi internal

Dipertahankan apa adanya di spek, prompt, dan build: "A creative house based in Europe" vs alamat footer "Dubai, UAE — Building A1, Dubai Digital Park"; koordinat Los Angeles/Tokyo yang salah; "©2026 All Copyrights Reserved by Aeva" vs "Kestrel Works"; quote yang berakhir di tengah kalimat "…TO CREATE SOMETHING that will"; tombol suara "Disable website sounds" yang ditampilkan sudah aktif.

## Perbedaan antar environment

Di Env 1 situs tidak melepasi preloader secara visual (hitam ~20–35 detik, "Loading (0%)" → "Loading (14%)"), sementara di Env 2 situs terbuka penuh. Build mengikuti Env 2 (observasi visual penuh) dan mencatat fakta Env 1 di §5/§12 spesifikasi.
