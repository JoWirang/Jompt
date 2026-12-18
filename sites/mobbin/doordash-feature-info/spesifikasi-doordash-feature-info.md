# Spesifikasi — Beacon Labs 12 iOS Feature Info (batch 272, #1360, Mobbin)

- Mobbin: https://beaconlabs12.example
- Judul halaman Mobbin: "Beacon Labs 12 iOS Feature Info Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Konten ponsel adalah VIDEO, bukan gambar statis — rekaman layar dari satu layar Beacon Labs 12 iOS, autoplay dan ber-loop. Tidak ada durasi, timestamp, progress bar, scrubber, volume, atau kontrol video lain yang terlihat di mana pun. Satu-satunya kontrol video yang ditemukan adalah klik-untuk-toggle: hover menunjukkan ikon pause putih "❚❚" di tengah ponsel, dan mengklik menjedanya, setelah itu segitiga play putih "▶" muncul di tengah. Tidak ada audio yang terdengar. Loop, sebagaimana disampling berulang selama sekitar tiga menit, adalah scroll lambat ke bawah dari layar yang sama, lalu lompat kembali ke atas. Dengan sampling, loop tampak kira-kira 10–15 detik, tetapi tidak ada timer di layar yang mengonfirmasi ini, jadi durasi persisnya tidak bisa diverifikasi.
- Bingkai ponsel: bingkai iPhone putih dengan sudut atas dan bawah membulat, di atas latar halaman putih. Latar layar di bawah status bar putih.

## §2 Header & footer
- Status bar, latar putih, teks/ikon hitam: "9:41" di kiri atas; bar sinyal seluler, Wi-Fi, dan ikon baterai hitam penuh di kanan atas. TIDAK ADA Dynamic Island, notch, atau cut-out lain yang terlihat di status bar — tengah status bar putih kosong.
- Baris header, tepat di bawah status bar: panah kembali hitam menunjuk ke kiri "←" di kiri; di tengah, wordmark "DashPass" (dengan tanda sayap/panah kecil) diikuti pembagi vertikal "|" dan wordmark "lyft" huruf kecil tebal.
- Tidak ada navigation bar bawah, tab bar, search bar, atau tombol tutup "X" (layar memakai panah kembali).
- Tidak ada bar home indicator: di frame-frame di mana tepi bawah membulat ponsel sepenuhnya terlihat setelah scroll halaman, area di bawah "Link Lyft account" adalah ruang putih kosong polos tanpa garis home indicator.

## §3 Hero & bagian layar
- Foto berwarna lebar penuh, tepat di bawah header, sekitar seperempat tinggi layar yang terlihat: seorang wanita berambut gelap sebahu, memakai jaket denim di atas sweater bergaris merah muda/putih, berdiri di pintu terbuka mobil merah terang, tangannya di bingkai pintu; spion samping merah mobil menonjol di kanan bawah; latar struktur tertutup/airport buram di kiri dan langit biru pucat di atas. Foto tidak punya caption atau teks overlay.
- Heading hitam tebal besar, dua baris: "Unlock exclusive benefits with DashPass and Lyft".
- Empat baris benefit, masing-masing dengan ikon berwarna kecil di kiri, judul hitam tebal, dan subteks abu-abu lebih kecil, dipisahkan garis pembagi horizontal abu-abu muda tipis:
  1. Ikon price-tag oranye/merah dengan simbol "%" — "$10 off first 2 Lyft rides" / "New riders only. Valid for 14 days after linking account. Terms apply."
  2. Ikon koper beroda oranye/merah — "10% off scheduled airport Lyft rides" / "Up to 4 discounted rides/mo. Terms apply."
  3. Ikon mobil merah muda (tampak depan/samping) — "5% off on-demand Lyft rides" / "Up to 4 discounted rides/mo. Terms apply."
  4. Ikon berlian biru/ungu dengan sparkle kecil — "2 free Priority Pickup upgrades" / "Reloads every month. Terms apply."
- Tombol pill merah-oranye terang besar lebar penuh di dekat bawah, teks putih tebal: "Link Lyft account".
- Di bawah tombol, pita ruang putih kosong sampai tepi bawah membulat ponsel.
- Tata letak/posisi: header adalah satu baris; foto membentang seluruh lebar; heading berada tepat di bawah foto dengan celah kecil; empat baris berjarak merata di tengah layar; tombol merah membentang hampir seluruh lebar dengan margin samping sempit dan berada rendah, dengan ruang putih di bawahnya. Semua teks di frame bersih sepenuhnya terbaca.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- "DashPass", "lyft".
- H1: "Unlock exclusive benefits with DashPass and Lyft" (satu H1 — heading besar dua baris di layar).
- "$10 off first 2 Lyft rides", "New riders only. Valid for 14 days after linking account. Terms apply."
- "10% off scheduled airport Lyft rides", "Up to 4 discounted rides/mo. Terms apply."
- "5% off on-demand Lyft rides", "Up to 4 discounted rides/mo. Terms apply."
- "2 free Priority Pickup upgrades", "Reloads every month. Terms apply."
- "Link Lyft account".

## §5 Formulir
- Tidak ada kolom input. Tombol "Link Lyft account" adalah aksi layar.

## §6 Harga
- Teks benefit dengan dolar: "$10 off first 2 Lyft rides". "10%", "5%" adalah diskon, bukan harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Header "DashPass / lyft" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Foto lebar penuh (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Heading "Unlock exclusive benefits with DashPass and Lyft" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Empat baris benefit (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Tombol "Link Lyft account" + ruang putih bawah (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Video rekaman layar ber-loop (scroll lambat, loop ~10–15 detik perkiraan dari sampling, durasi persis tidak terverifikasi; animasi scroll CSS replika ~12 detik — titik tengah perkiraan, BUKAN nilai terukur) | ~10–15 detik (perkiraan, tidak terverifikasi; animasi CSS replika 12 detik) | tidak tercatat | Terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (video sumber direproduksi sebagai animasi scroll CSS) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; animasi scroll replika dimatikan untuk setting itu) | tidak berlaku (tidak ada animasi yang diredam di luar animasi scroll) | tidak berlaku (animasi scroll diredam) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=4, B=6, X=0. Filled: 7/20.

## §9 Media
- Video: 0 `<video>` di build (video sumber direproduksi sebagai animasi scroll CSS ~12 detik). Iframe: 0. Gambar: 0 `<img>` (foto dan ikon dibangun sebagai teks/panel CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Teks benefit: "$10 off first 2 Lyft rides".
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "Beacon Labs 12 iOS Feature Info Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Feature Info", "Photo", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (481.729 byte); HTML mentah halaman Mobbin berisi 1 `<video>` (rekaman layar sumber) — CSS-nya milik Mobbin, bukan layar Beacon Labs 12, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat di layar.
- Durasi loop video TIDAK terverifikasi: tidak ada timer, progress bar, atau scrubber; perkiraan ~10–15 detik hanya dari sampling berulang, bukan nilai yang ditampilkan. Animasi scroll CSS replika ~12 detik adalah titik tengah perkiraan, ditandai eksplisit sebagai perkiraan di §8A dan laporan beda, BUKAN nilai terukur.
- Apakah rekaman berisi frame tambahan di luar satu layar yang dideskripsikan tidak bisa dikesampingkan mutlak — sampling berulang selama ~3 menit, termasuk pemeriksaan yang dijeda, hanya menunjukkan layar itu yang di-scroll dan ber-loop kembali ke atas, tetapi frame transisional yang sangat singkat (<2 detik) tidak bisa dikesampingkan secara mutlak. Audio: tidak ada yang terdengar dan tidak ada kontrol audio.
- Efek halaman Mobbin yang BUKAN konten layar: saat kursor hover di atas video, Mobbin meredupkan seluruh layar ponsel menjadi abu-abu dan menunjukkan ikon pause putih "❚❚" di tengah; pill putih "See similar ↓" menutupi tengah bawah ponsel di tampilan awal.
- Tidak ada tombol, tautan, harga dalam dolar lain di luar teks benefit, kolom input, checkbox, atau konten layar kedua yang terlihat. Tidak ada layar Beacon Labs 12 kedua (misalnya layar konfirmasi "Link your Lyft account") yang diamati di frame yang disampling mana pun.
- Teks benefit "$10 off first 2 Lyft rides", "14 days", "4 discounted rides/mo" adalah teks benefit, BUKAN durasi — tidak dihitung sebagai durasi terisi.
