# Spesifikasi — Northbound 371 Flag & Report (batch 261, #1303, galeri layar)

- galeri layar: https://northbound371.example
- Judul halaman galeri layar: "Northbound 371 Flag & Report Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan pemilik proyek 23 Nov 2026: "galeri layar cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot ponsel tinggi dan tegak dengan sudut membulat, di tengah kartu putih galeri, di atas latar halaman putih polos. Latar layar itu sendiri juga putih polos di seluruh layar; tidak ada foto, ilustrasi, foto profil, atau gambar lain di dalam layar, dan tidak ada navigation bar bawah.

## §2 Header & footer
- Status bar (atas layar, teks/ikon hitam di atas putih): di kiri, waktu "9:41" hitam tebal; di kanan, berkelompok, ikon sinyal seluler (empat bar menanjak), ikon kipas Wi-Fi, dan ikon baterai (persegi panjang membulat, terisi hitam). TIDAK ada notch dan TIDAK ada potongan kamera yang terlihat — tepi atas adalah sudut membulat putih bersih dan status bar berada di bawahnya tanpa ada yang terpotong atau tumpang tindih.
- Baris header, tepat di bawah status bar: di kiri, tombol lingkaran putih berisi chevron hitam yang menunjuk ke kiri "<" (kembali); di tengah, ikon perisai biru solid kecil; di kanan, tombol lingkaran putih berisi kata "Cancel" berwarna biru.
- Tidak ada footer aplikasi; tidak ada bar home indicator di bawah, dan tidak ada navigasi bawah seluler, tab bar, atau navigasi Northbound 371 — layar berakhir dengan ruang putih polos di bawah tombol Submit, dengan sudut bawah gambar ponsel yang membulat.

## §3 Hero & bagian layar
- Bar stepper/progres: tiga segmen horizontal pendek yang sama panjang berwarna merah muda-merah solid (pink/merah Northbound 371), membentang selebar layar dengan celah putih kecil di antaranya, tepat di bawah baris header.
- Label stepper, dalam teks kecil tepat di bawah setiap segmen, kiri ke kanan: "Reason" (abu-abu, berat reguler, di bawah segmen pertama), "Details" (abu-abu, berat reguler, di bawah segmen kedua), "Submit" (hitam, tebal — langkah saat ini — di bawah segmen ketiga). Ketiga segmen tampak terisi, yaitu ini langkah ketiga/terakhir.
- Heading utama, di tengah, hitam tebal, dalam dua baris, di tengah-atas layar, dengan ruang putih yang lega di atas dan di bawahnya: "Would you like to share any final details?"
- Label, rata kiri, hitam tebal, kecil: "Add a comment" — di atas kolom teks.
- Kolom teks: kotak putih kosong besar dengan border membulat abu-abu muda tipis, menempati bagian tengah layar (kira-kira sepertiga atas sampai tengah). Teks placeholder-nya, berwarna abu-abu, dalam dua baris di kiri atas di dalam kotak, berbunyi persis: "Please provide additional details about what you're reporting." Sisa kotak kosong putih. Kolom itu jauh lebih tinggi dari teks placeholder, menyisakan area kosong besar di bawahnya.
- Hamparan ruang putih kosong besar di bawah kolom teks (kira-kira setengah tinggi layar).
- Baris penenang, di tengah, teks abu-abu kecil, tepat di atas tombol submit: "We won't tell Marisol you reported them"
- Tombol submit: tombol pill (membulat penuh) hitam lebar penuh di dekat bawah layar, dengan kata "Submit" putih tebal, di tengah. Di bawahnya ada strip pendek ruang putih kosong sampai sudut bawah layar yang membulat.
- Warna: latar putih; teks hitam dan tombol Submit hitam; ikon perisai biru dan teks "Cancel" biru; segmen progres merah muda-merah; abu-abu untuk label "Reason"/"Details", teks placeholder, dan baris penenang; border abu-abu muda tipis pada kotak komentar.
- Ukuran/posisi: heading adalah teks terbesar di layar; kotak komentar adalah elemen dominan di tengah; tombol Submit adalah elemen terlebar, membentang hampir selebar layar dengan margin samping kecil; waktu status bar dan tombol "Cancel" adalah elemen terkecil di sudut atas.
- Tidak ada keyboard yang ditampilkan, meski ada kolom teks; tidak ada kursor atau teks yang diketik di kolom. Tidak ada foto profil, nama, atau informasi pengenal tentang orang yang dilaporkan di layar ini, selain nama depan "Marisol" di baris penenang. Tidak ada konten "Reason" atau "Details" dari langkah sebelumnya yang ditampilkan — hanya tiga label langkah.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- Header: "Cancel".
- Label stepper: "Reason", "Details", "Submit".
- H1: "Would you like to share any final details?" (satu H1 — heading utama di tengah).
- Label kolom: "Add a comment".
- Placeholder kolom: "Please provide additional details about what you're reporting."
- Baris penenang: "We won't tell Marisol you reported them".
- Tombol: "Submit".
- Tidak ada teks lain di layar.

## §5 Formulir
- Kolom komentar kosong dengan placeholder (layar statis — bukan formulir yang bisa diisi). Tombol "Submit" hitam lebar penuh. Tidak ada keyboard.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header (tombol kembali, perisai, "Cancel", statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Stepper 3 segmen + label (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Heading "Would you like to share any final details?" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Kolom komentar + placeholder (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Baris penenang "We won't tell Marisol you reported them" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Tombol "Submit" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (ikon perisai dibangun sebagai bentuk CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label galeri sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Northbound 371 Flag & Report Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Flag & Report", "Reporting", "Selecting & Choosing", pill "See similar" (UI galeri), bagian "Explore similar screens".
- Terminal: halaman galeri layar terdownload (527.393 byte) — CSS-nya milik galeri layar, bukan layar Northbound 371, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Tidak ada yang terpotong atau tidak terbaca di gambar sumber itu sendiri. Di tampilan halaman awal, bawah gambar ponsel melampaui viewport browser dan pill mengambang "See similar" milik galeri menutupi tepi paling bawah gambar ponsel (efek halaman, bukan konten layar); setelah scroll ke bawah, seluruh gambar ponsel terlihat penuh dan setiap kata terbaca.
