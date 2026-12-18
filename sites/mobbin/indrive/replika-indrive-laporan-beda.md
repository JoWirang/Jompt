# Laporan Beda — ChronoBox Plus (iOS Welcome & Get Started)

- **URL Mobbin:** https://chronoboxplus.example
- **JENIS:** Layar aplikasi iOS — welcome & get started / onboarding (satu layar, halaman 1 dari carousel)
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman Mobbin dimuat 2×)
- **Sumber:** laporan inspeksi batch-09-mobbin (laporan-inspeksi-batch-09.md)

| No. | Halaman | Section | Asli | Replika | Perbaikan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Layar aplikasi | Ilustrasi jabat tangan | Dua orang bergaya berjabat tangan, line art hitam-putih dengan isian datar, di depan bentuk abstrak hijau lime terang besar (gambar) | Blok placeholder berwarna deskriptif: latar chartreuse dengan dua figur putih bergaris hitam dan lengan berjabat tangan (CSS) | Ganti dengan gambar asli bila tersedia | Low |
| 2 | Layar aplikasi | Ukuran frame & elemen | Tidak diukur di laporan | Frame memakai ukuran perkiraan (lebar 390, rasio 390/844, sudut membulat) | Ukur dari capture | Low |
| 3 | Layar aplikasi | Durasi transisi | Tidak tercatat | Build memakai nilai placeholder | Verifikasi durasi saat observasi lanjutan | Low |
| 4 | Layar aplikasi | Halaman carousel ke-2 dan seterusnya | Tidak dibuka saat observasi | Tidak dibangun — isinya belum teramati | Observasi halaman lain lalu bangun | Medium |
| 5 | Layar aplikasi | Layar setelah "Continue with phone" / "Continue with Passkey" diketuk | Tidak dibuka saat observasi | Tidak dibangun — isinya belum teramati; tombol ditandai data-dead, tidak ada sign-in | Observasi layar-layar itu lalu bangun | Medium |

## Yang sudah sama

- Status bar "9:41" dengan ikon sinyal, Wi-Fi, dan baterai.
- Wordmark hitam "ChronoBox Plus" di kiri atas di bawah status bar.
- Judul bold hitam besar terpusat "Your app for fair deals".
- Subtitle abu-abu lebih kecil terpusat "Choose rides that are right for you".
- Dua titik carousel kecil terpusat: pertama hitam solid (aktif), kedua abu-abu muda.
- Tombol full-width sangat membulat "Continue with phone" berlatar hijau lime terang dengan teks hitam terpusat.
- Tombol full-width sangat membulat "Continue with Passkey" berlatar abu-abu sangat muda dengan teks hitam terpusat dan ikon orang-dan-kunci hitam kecil di kiri teks.
- Footer kecil abu-abu terpusat dua baris: "Joining our app means you agree with our Terms of Use and" / "Privacy Policy" — dengan "Terms of Use" dan "Privacy Policy" sebagai link bergaris bawah.
- Bar hitam tipis home indicator di paling bawah tengah.
- Chrome halaman Mobbin (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja tidak direplika.

## Yang BELUM TERAMATI

- Semua animasi (§8A: 0 terverifikasi, 5 belum teramati) — transisi carousel, umpan balik ketuk tombol "Continue with phone", umpan balik ketuk tombol "Continue with Passkey", umpan balik ketuk link "Terms of Use" / "Privacy Policy", animasi muncul / fade-in ilustrasi dan judul; semua durasi "tidak tercatat".
- Isi halaman carousel ke-2 dan seterusnya.
- Layar setelah tombol "Continue with phone" / "Continue with Passkey" diketuk.
- Tujuan link "Terms of Use" dan "Privacy Policy".
- Bentuk persis ilustrasi jabat tangan dan bentuk abstrak hijau lime (hanya dideskripsikan).
- Ukuran persis frame ponsel dan tiap elemen.
