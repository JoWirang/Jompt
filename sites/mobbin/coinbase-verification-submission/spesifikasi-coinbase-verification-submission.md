# Spesifikasi — Bramble Labs 49 iOS Bramble Labs 49 (batch 274, #1370, Mobbin)

- Mobbin: https://bramblelabs49.example
- Judul halaman Mobbin: "Bramble Labs 49 iOS Bramble Labs 49 Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: layar putih di seluruhnya. Sudut atas dan bawah membulat. Status bar di atas, indikator progres tiga bar di bawahnya, ilustrasi kartu ID besar di tengah, heading dua baris, checklist tiga baris, lalu ruang putih kosong yang besar di bawah baris ketiga. Home indicator ada (bar hitam pendek di bawah).

## §2 Header & footer
- Status bar (tepi atas, latar putih): kiri "9:41" hitam tebal (dengan titik dua, bukan titik); kanan bar sinyal seluler (empat bar menaik), ikon kipas Wi-Fi, dan ikon baterai horizontal (hampir penuh, outline hitam dengan isi hitam), semuanya hitam. Tidak ada notch dan tidak ada Dynamic Island yang terlihat.
- Tidak ada tombol/CTA di layar; tidak ada tab bar, keyboard, tombol kirim, sidebar, model picker, tombol suara, avatar pengguna, harga, persentase, tanggal, atau heading lain selain H1 dua baris di layar ponsel.
- Home indicator: ADA — bar horizontal hitam pendek dan tebal, di tengah di paling bawah layar, tepat di atas tepi bawah membulat.

## §3 Bagian layar
- Baris atas, di bawah status bar: di kiri, chevron hitam menunjuk ke kiri "<". Di baris atas yang sama, di kanan chevron, ada tiga bar horizontal pendek berwarna biru solid (indikator progres 3 segmen, semua biru).
- Ilustrasi tengah: sebuah persegi panjang abu-abu muda yang lebih lebar sebagai latar, dengan kartu ID biru terang di depannya, terpusat dan lebarnya kira-kira dua pertiga lebar layar. Kartu ID berisi: area foto putih dengan lingkaran hitam (kepala) di atas setengah lingkaran kuning (bahu); coretan tanda tangan hitam bergelombang; bar kuning dan baris teks hitam bergaris putus-putus; lingkaran hitam kecil dengan bintang/sparkle putih 4-titik. Tumpang tindih dengan kartu di sudut bawah-kanannya ada lingkaran putih dengan cincin kuning tebal di bagian bawahnya, berisi kaca pembesar dengan lensa biru muda dan gagang hitam. TIDAK ADA teks yang terbaca di ilustrasi.
- Heading, terpusat, hitam tebal, besar, dua baris: "Thanks for submitting your ID." / "We're reviewing it now."
- Checklist, rata kiri, lebar penuh, dengan jarak antar baris yang lega dan TANPA garis pemisah:
  1. Lingkaran bernomor "1" (angka hitam di dalam lingkaran outline hitam tipis) + "Create your account" (hitam tebal, 17px) + di kanan "Completed" (abu-abu muda, 15px).
  2. Lingkaran bernomor "2" + "Secure your account" (hitam tebal) dengan sub-label abu-abu muda di bawahnya "2-step Bramble Labs 49" (15px) + di kanan "Completed" (abu-abu muda).
  3. Lingkaran bernomor "3" + "Verify your identity" (hitam tebal) + di kanan "In review" (abu-abu muda).
- Di bawah baris ketiga: ruang putih kosong yang besar (tanpa teks atau ikon).
- Tidak ada tombol/CTA.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- "<" (chevron kembali).
- H1: "Thanks for submitting your ID." / "We're reviewing it now." (satu H1 — heading dua baris, dibangun dengan <br>).
- "1", "Create your account", "Completed".
- "2", "Secure your account", "2-step Bramble Labs 49", "Completed".
- "3", "Verify your identity", "In review".

## §5 Formulir
- Tidak ada kolom input. Chevron "<" adalah interaksi layar.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Chevron "<" + indikator progres 3 bar biru (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Ilustrasi kartu ID + kaca pembesar (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | H1 "Thanks for submitting your ID." / "We're reviewing it now." (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Baris checklist 1 "Create your account — Completed" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Baris checklist 2 "Secure your account — 2-step Bramble Labs 49 — Completed" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Baris checklist 3 "Verify your identity — In review" + home indicator (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ilustrasi kartu ID dibangun sebagai panel warna CSS/SVG).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Bramble Labs 49 iOS Bramble Labs 49 Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Bramble Labs 49", "Loading", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (524.020 byte) — CSS-nya milik Mobbin, bukan layar Bramble Labs 49, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Angka langkah 1–3 dan "2-step Bramble Labs 49" adalah teks, BUKAN durasi. Tidak ada tombol/CTA; ruang putih kosong yang besar di bawah baris 3 adalah bagian dari layar.
