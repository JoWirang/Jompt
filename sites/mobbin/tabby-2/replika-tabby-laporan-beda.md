# Laporan Beda — EchoShift Nine (iOS Wallet & Balance)

- **URL galeri:** https://echoshiftnine.example (browser redirect ke https://echoshiftnine.example)
- **JENIS:** Layar aplikasi iOS — Wallet / Money tab, empty history state
- **Tanggal observasi:** 26 Nov 2026 (live browser, tiap halaman galeri dimuat 2×)
- **Sumber:** laporan inspeksi batch-08-galeri (laporan-inspeksi-batch-08.md)

| No. | Halaman | Section | Asli | Replika | Perbaikan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Layar aplikasi | Kalimat di bawah "No history yet" | "You'll find your purchases and transactions here once you start using" — lanjutannya pudar / terpotong dan tidak terbaca | Kalimat ditampilkan persis sampai bagian yang terbaca itu, tanpa dilengkapi | Observasi ulang dengan crop yang lebih besar untuk membaca lanjutannya | Medium |
| 2 | Layar aplikasi | Ukuran frame & elemen | Tidak diukur di laporan | Frame memakai ukuran perkiraan (lebar 390, rasio 390/844, sudut membulat) | Ukur dari capture | Low |
| 3 | Layar aplikasi | Durasi transisi | Tidak tercatat | Build memakai nilai placeholder | Verifikasi durasi saat observasi lanjutan | Low |
| 4 | Layar aplikasi | Ikon tab bar, logo toko, ilustrasi kartu info | Ikon asli (sparkle/kompas, tas belanja, uang kertas/dompet, orang; logo "level"; ilustrasi ponsel/kartu di atas bentuk hijau) | Blok/glyph placeholder berwarna deskriptif (simbol teks dan bentuk CSS) | Pakai aset gambar asli bila tersedia | Low |
| 5 | Layar aplikasi | Posisi batas area gelap/putih dan kartu info yang menimpanya | Area atas sekitar 55% gelap; kartu info menimpa batas | Batas diperkirakan dari capture (kartu info ditarik naik 28px menimpa zona gelap) | Ukur posisi dari capture | Low |
| 6 | Layar aplikasi | Detail di balik kartu, pill, dan tombol | Tidak dibuka saat observasi | Semua diberi data-dead, tidak menavigasi | Observasi detail lalu bangun | Medium |

## Yang sudah sama

- Status bar "9:41" putih di atas latar gelap, dengan ikon sinyal, Wi-Fi, dan baterai.
- Heading "Money" putih bold besar rata kiri dan pill gelap "Earn cashback" dengan ikon lingkaran pink/merah kecil di kanan atas.
- Kartu gelap 1: "Stride Shoes • In-store Card" / "AED 2,000" / "Active for 2 days 23 h", logo toko putih "level" di kiri, chevron ">" di kanan.
- Kartu gelap 2: "Pay later purchases" / "Split purchases in up to 12 payments at over 6,000 EchoShift Nine partner stores", ikon kotak magenta/pink dengan tanda "C" putih, chevron ">" di kanan.
- Tombol pill gelap terpusat "All products >".
- Kartu info putih "Your Money tab" / "Learn more about payments, cashback and other features" dengan ilustrasi ponsel/kartu gelap di atas bentuk hijau terang dan tombol tutup "×" di kanan atas, menimpa batas gelap/putih.
- Empty state rata tengah: ikon tas/koper abu-abu, heading "No history yet", dan kalimat "You'll find your purchases and transactions here once you start using" (tanpa kelanjutan yang dikarang).
- Tab bar bawah empat item: "Discover" / "Shop" / "Money" (aktif, hitam/bold) / "Profile" + home indicator hitam.
- browser halaman galeri (header, breadcrumb, tombol Save/Copy, tag pills, footer, tombol bundar putih melayang, pill "See similar") sengaja tidak direplika.

## Yang BELUM TERAMATI

- Semua animasi (§8A: 0 terverifikasi, 5 belum teramati) — ketuk kedua kartu gelap, pill "Earn cashback", tombol "All products >", dan tombol tutup "×" kartu info; semua durasi "tidak tercatat".
- Lanjutan kalimat di bawah "No history yet" — pudar/terpotong di capture.
- Detail di balik kedua kartu gelap, pill "Earn cashback", tombol "All products >", dan tombol tutup "×".
- Isi tab Discover, Shop, dan Profile.
- Ukuran persis frame ponsel dan tiap elemen; posisi persis batas area gelap/putih dan kartu info.
