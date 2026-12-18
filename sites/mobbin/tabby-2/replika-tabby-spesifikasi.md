# Spesifikasi Replika 1:1 — EchoShift Nine (iOS Wallet & Balance)

- **URL galeri:** https://echoshiftnine.example (browser redirect ke https://echoshiftnine.example — URL daftar /screens/ dipakai sebagai URL utama)
- **JENIS:** Layar aplikasi iOS — Wallet / Money tab, empty history state
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman galeri dimuat 2×)
- **Sumber:** laporan inspeksi batch-08-galeri (laporan-inspeksi-batch-08.md)
- **Bahasa:** Bahasa Inggris. Semua teks di spesifikasi ini TETAP bahasa Inggris — jangan diterjemahkan.
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## 1. IDENTITAS

- Nama aplikasi: EchoShift Nine
- URL galeri: https://echoshiftnine.example
- Jenis: layar aplikasi iOS — Wallet / Money tab, empty history state
- Tanggal observasi: 26 Nov 2026
- galeri title: "EchoShift Nine iOS Wallet & Balance Screen"
- galeri tags: "Wallet & Balance", "Setting Up".

## 2. PETA SITUS

- SATU LAYAR (bukan website). Yang direplika adalah layar aplikasi di dalam frame ponsel, bukan halaman galeri di sekelilingnya.
- Halaman galeri sebagai sumber: header galeri, breadcrumb "Explore > Mobile > Screens", judul layar dengan tombol "Save" dan "Copy", tag pills di bawah ponsel, "Explore similar screens", footer, tombol bundar putih melayang, dan pill "See similar" — semuanya TIDAK direplika (chrome galeri).
- Tab lain dari aplikasi (Discover, Shop, Profile): tidak dibuka saat observasi — isi dan tampilannya BELUM TERAMATI.
- Detail di balik kedua kartu gelap ("Stride Shoes • In-store Card", "Pay later purchases"): tidak dibuka saat observasi — BELUM TERAMATI.
- Tidak ada halaman di balik login yang relevan — halaman galeri tidak meminta login untuk menampilkan layar ini.

## 3. PALET WARNA

(described, no hex published — semua warna di bawah ini deskripsi kata-kata dari observasi visual)

- Latar layar: dua zona — bagian atas sekitar 55% layar berlatar sangat gelap hampir hitam; bagian bawah putih.
- Dua kartu utama: abu-abu arang gelap, sudut membulat besar.
- Heading "Money": putih, bold, besar.
- Teks kartu: putih (judul dan angka) dan abu-abu (teks sekunder).
- Pill "Earn cashback": gelap dengan teks terang dan ikon lingkaran pink/merah kecil.
- Ikon kotak kartu kedua: magenta / pink terang dengan tanda putih mirip "C" / bulan sabit — satu-satunya aksen kuat di kartu.
- Kartu info "Your Money tab": putih / terang dengan teks hitam; ilustrasi ponsel/kartu gelap di atas bentuk hijau terang (splat/blob) — aksen terang kedua.
- Area bawah: putih; heading "No history yet" hitam bold; teks di bawahnya abu-abu.
- Tab bar: putih; item aktif "Money" hitam/bold; item lain abu-abu.
- Home indicator: hitam.
- Tidak ada kode hex warna yang terpublikasi.

## 4. TIPOGRAFI

(described, no font names published)

- Gaya huruf: sans-serif modern yang bersih.
- Heading "Money": bold, besar, putih, rata kiri.
- Angka "AED 2,000": bold, besar, putih.
- Judul kartu ("Stride Shoes • In-store Card", "Pay later purchases"): bold, putih.
- Teks sekunder kartu ("Active for 2 days 23 h", "Split purchases in up to 12 payments at over 6,000 EchoShift Nine partner stores"): lebih kecil, abu-abu.
- Judul kartu info "Your Money tab": bold, hitam.
- Heading "No history yet": bold, besar, hitam, rata tengah.
- Teks di bawah "No history yet": lebih kecil, abu-abu, rata tengah.
- Label tab bar: kecil; item aktif hitam/bold, item lain abu-abu.
- Tidak ada nama font atau berat font yang terpublikasi; berat font tidak ditebak.

## 5. LAYOUT UMUM

- Frame ponsel portrait dengan sudut membulat, di tengah halaman (latar halaman netral di luar frame), bingkai hitam.
- Status bar di paling atas layar (di atas latar gelap).
- Heading "Money" rata kiri di bawah status bar; pill "Earn cashback" di kanan atas pada baris yang sama.
- Dua kartu gelap bertumpuk penuh lebar dengan margin samping dan celah di antaranya.
- Tombol pill gelap "All products >" terpusat di bawah kedua kartu.
- Kartu info putih menimpa batas antara area gelap atas dan area putih bawah.
- Area bawah putih: ikon lingkaran abu-abu, heading "No history yet", dan teks abu-abu — semuanya rata tengah.
- Tab bar bawah putih dengan empat item, lalu home indicator hitam di bawahnya.
- Lebar / tinggi frame ponsel dan ukuran elemen: tidak diukur di laporan (tidak ada angka persis).

## 6. URUTAN SECTION PER HALAMAN

1. Status bar ("9:41" + ikon status, di atas latar gelap)
2. Heading — "Money" + pill "Earn cashback" (kanan atas)
3. Kartu gelap 1 — "Stride Shoes • In-store Card" / "AED 2,000" / "Active for 2 days 23 h"
4. Kartu gelap 2 — "Pay later purchases" / "Split purchases in up to 12 payments at over 6,000 EchoShift Nine partner stores"
5. Tombol pill — "All products >" (terpusat)
6. Kartu info — "Your Money tab" / "Learn more about payments, cashback and other features" (menimpa batas gelap/putih, dengan tombol tutup "×")
7. Empty state — ikon tas/koper, heading "No history yet", teks "You'll find your purchases and transactions here once you start using" (TERPOTONG)
8. Tab bar — "Discover" / "Shop" / "Money" (aktif) / "Profile" + home indicator

## 7. PER SECTION

### 7.1 Status bar
- Paling atas layar, di atas latar gelap.
- Kiri: "9:41" (teks putih).
- Kanan: bar sinyal seluler, ikon Wi-Fi, ikon baterai (putih).
- Waktu "9:41" adalah waktu yang terekam di screenshot, bukan waktu live — replika persis seperti tampil.

### 7.2 Heading dan pill "Earn cashback"
- Di bawah status bar, di area gelap.
- Kiri: heading verbatim "Money", putih, bold, besar.
- Kanan atas (satu baris yang sama): pill gelap berisi teks "Earn cashback" dengan ikon lingkaran pink/merah kecil.

### 7.3 Kartu gelap 1 — "Stride Shoes • In-store Card"
- Kartu abu-abu arang gelap, sudut membulat besar, lebar penuh dengan margin samping.
- Kiri: logo toko putih membulat berisi teks "level" dengan badge lingkaran kecil.
- Teks verbatim, putih:
  - "Stride Shoes • In-store Card"
  - "AED 2,000" (besar, bold; simbol mata uang yang ditampilkan adalah simbol AED/dhs)
  - "Active for 2 days 23 h" (lebih kecil, abu-abu)
- Kanan: chevron kanan ">" di tepi kanan kartu.

### 7.4 Kartu gelap 2 — "Pay later purchases"
- Kartu abu-abu arang gelap, sudut membulat besar, di bawah kartu pertama, dengan celah di antaranya.
- Kiri: ikon kotak membulat magenta / pink terang dengan tanda putih mirip "C" / bulan sabit.
- Teks verbatim:
  - "Pay later purchases" (bold, putih)
  - "Split purchases in up to 12 payments at over 6,000 EchoShift Nine partner stores" (lebih kecil, abu-abu, terbungkus tiga baris)
- Kanan: chevron kanan ">" di tepi kanan kartu.

### 7.5 Tombol "All products >"
- Tombol pill gelap kecil, terpusat di bawah kedua kartu.
- Teks verbatim: "All products >".

### 7.6 Kartu info "Your Money tab"
- Kartu putih / terang dengan sudut membulat, menimpa batas antara area gelap atas dan area putih bawah.
- Kiri: judul verbatim bold hitam "Your Money tab", lalu teks verbatim lebih kecil hitam dua baris: "Learn more about payments, cashback and other features".
- Kanan: ilustrasi kecil ponsel/kartu gelap di atas bentuk hijau terang (splat/blob).
- Kanan atas kartu: tombol tutup "×" kecil.

### 7.7 Empty state — "No history yet"
- Area bawah putih, semua elemen rata tengah.
- Atas: ikon lingkaran abu-abu kecil berisi outline tas/koper.
- Heading verbatim, bold hitam, besar: "No history yet".
- Di bawah heading, teks abu-abu lebih kecil: "You'll find your purchases and transactions here once you start using" — LANJUTAN KALIMAT INI TIDAK TERBACA: kalimat pudar / terpotong di tempat tab bar bawah dimulai, dan TIDAK dilengkapi di sini. Replika menampilkan kalimat persis sampai bagian yang terbaca itu, tanpa melengkapinya.

### 7.8 Tab bar bawah
- Bar putih di paling bawah layar, empat item dengan ikon di atas label:
  - "Discover" — ikon mirip sparkle / kompas (abu-abu)
  - "Shop" — ikon (abu-abu; di tampilan awal sebagian tertutup pill "See similar" milik galeri, bukan bagian layar)
  - "Money" — ikon uang kertas / dompet, AKTIF (hitam/bold, sedangkan item lain abu-abu)
  - "Profile" — ikon orang (abu-abu)
- Di bawah tab bar: home indicator hitam, bar pendek terpusat.

## 8. KOMPONEN & INTERAKSI

- Dua kartu gelap ("Stride Shoes • In-store Card", "Pay later purchases") — chevron menunjukkan masing-masing membuka detail; isinya BELUM TERAMATI.
- Pill "Earn cashback" — tampak bisa diketuk; tujuannya BELUM TERAMATI.
- Tombol "All products >" — tampak bisa diketuk; tujuannya BELUM TERAMATI.
- Tombol tutup "×" pada kartu info "Your Money tab" — tampak bisa diketuk; perilakunya BELUM TERAMATI.
- Empat item tab bar bawah — tampak bisa diketuk; tab lain (Discover, Shop, Profile) tidak dibuka — BELUM TERAMATI.
- Tidak ada field input, toggle, atau checkbox yang terlihat di layar ini.
- Tidak ada interaksi yang diuji saat observasi (tidak ada tombol aplikasi yang diklik, tidak ada field yang diisi).

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Umpan balik ketuk kartu "Stride Shoes • In-store Card" | Ketuk — kartu gelap 1 | BELUM TERAMATI | tidak tercatat |
| 2 | Umpan balik ketuk kartu "Pay later purchases" | Ketuk — kartu gelap 2 | BELUM TERAMATI | tidak tercatat |
| 3 | Umpan balik ketuk pill "Earn cashback" | Ketuk — pill kanan atas | BELUM TERAMATI | tidak tercatat |
| 4 | Umpan balik ketuk tombol "All products >" | Ketuk — tombol pill terpusat | BELUM TERAMATI | tidak tercatat |
| 5 | Penutupan kartu info "Your Money tab" (tombol "×") | Ketuk — "×" kanan atas kartu info | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 0 gerakan. Belum teramati: 5 gerakan/elemen.

## 9. ALUR

1. Tab "Money" terbuka dengan dua kartu gelap, tombol "All products >", dan kartu info "Your Money tab".
2. Ketuk kartu "Stride Shoes • In-store Card": detail BELUM TERAMATI (tidak dibuka).
3. Ketuk kartu "Pay later purchases": detail BELUM TERAMATI (tidak dibuka).
4. Ketuk pill "Earn cashback" atau tombol "All products >": tujuan BELUM TERAMATI.
5. Ketuk "×" pada kartu info: perilaku BELUM TERAMATI.
6. Area riwayat menampilkan "No history yet" — kalimat di bawahnya terpotong dan lanjutannya tidak terbaca.

## 10. RESPONSIF

- Hanya capture layar ponsel yang teramati (frame portrait). Ukuran frame ponsel tidak diukur.
- Tablet dan desktop: not verified — layar ini adalah layar ponsel, bukan halaman web responsif.
- browser halaman galeri di sekeliling frame tidak direplika.

## 11. YANG TIDAK ADA

- Tidak ada field input, toggle, atau checkbox di layar ini.
- Tidak ada kelanjutan kalimat "You'll find your purchases and transactions here once you start using" — kalimat terpotong/pudar di capture dan lanjutannya tidak terbaca; jangan dilengkapi.
- Tidak ada detail di balik kedua kartu gelap, pill "Earn cashback", atau tombol "All products >".
- Tidak ada tab bar dengan lima item — tab bar layar ini hanya empat item (Discover, Shop, Money, Profile).
- Tidak ada header / breadcrumb / tombol "Save" / "Copy" / tag pills / footer galeri di dalam replika (itu chrome galeri, bukan layar aplikasi).
- Tidak ada pill "See similar" milik galeri di dalam replika (itu UI galeri, bukan layar aplikasi).

## 12. YANG BELUM PASTI

- Lanjutan kalimat di bawah "No history yet": BELUM TERAMATI — kalimat pudar/terpotong di capture.
- Tujuan kedua kartu gelap, pill "Earn cashback", tombol "All products >", dan tombol tutup "×": BELUM TERAMATI.
- Isi tab Discover, Shop, dan Profile: BELUM TERAMATI.
- Durasi / easing semua animasi: tidak tercatat.
- Ukuran persis frame ponsel dan tiap elemen: tidak tercatat di laporan.
- Posisi persis batas area gelap/putih dan kartu info yang menimpanya: diperkirakan dari capture (lihat laporan beda).
