# SPESIFIKASI REPLIKA — Halcyon Co 708 (#862, SiteInspire, batch 173)

## 1. IDENTITAS
- Situs: Halcyon Co 708 — https://halcyonco708.example (tanpa redirect)
- Nomor: #862 (fase 2 SiteInspire)
- Folder: `siteinspire/Halcyon Co 708/`
- Judul tab homepage: "Halcyon Co 708 - Creative Digital Agency | Ideation, Design, and Development"

## 2. RINGKASAN
Halcyon Co 708 adalah creative digital agency — situs TIDAK PERNAH render konten visual selama observasi: setiap halaman hanya layar hitam dengan logo droplet putih kecil di tengah dan garis progress tipis di bawahnya. Loader homepage hanya mencapai ~30% setelah 2–3 menit dan tidak pernah selesai. Semua copy dibangun dari struktur halaman (DOM), dengan panel catatan di setiap section. TANPA harga di halaman mana pun. TANPA cookie banner. TANPA video/iframe. Kandidat penggantian menyeluruh (wholesale replacement) begitu observasi live berhasil.

## 3. STRUKTUR NAVIGASI
- Header: logo "Halcyon Co 708" + navigasi replika (About, Contact, Careers) — label nav tidak tercatat di laporan.
- Footer (dari struktur halaman, tidak pernah terlihat): Wellington +64 4 385 0705, Level 7/138 Wakefield Street, Wellington Central, Wellington 6011; Amsterdam +31 20 2610299, Herengracht 420, 1017 BZ, Amsterdam; hello@halcyonco708.example; halcyonco708.example.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, inline style HTML): background hitam #000; droplet putih #fff (24×22px, 30×30px landscape); bar-background rgb(40, 40, 40); bar-progress putih rgb(255, 255, 255), tinggi 1px di bawah halaman; #oldie_message background #121212.
- Font: tidak tercatat (CSS diblokir — lihat §12).
- Ukuran teks: tidak tercatat di CSS (CSS diblokir).
- Durasi/easing (terminal): BELUM TERAMATI — file CSS satu-satunya (critical_mobile.css) mengembalikan AccessDenied (2x percobaan, tanpa bypass); di HTML tidak ada transition (0) dan tidak ada animation dengan durasi.

## 5. URUTAN SECTION HOMEPAGE
1. Loader hitam (droplet + garis progress, macet).
2. H1 "Halcyon Co 708 · Creative Studio Est. 2004" + H2 "Halcyon Co 708 · Creative Studio" + H2 "Bringing your story to life." (semua DOM saja).
3. H2 "Selected Clients" + 8 klien.
4. Daftar proyek (8 proyek, dari struktur halaman).
5. H2 "Awards" (Awwwards Site of the Day ×6, FWA of the Day ×8).
6. H1 "ABOUT" (section heading saja).
7. H1 "Contact" (section heading saja).
8. H1 "PRIVACY" + H2 "Halcyon Co 708 Customer Privacy Notice".
9. Footer kontak.

## 6. HARGA & STATISTIK
- TANPA harga di halaman mana pun; tidak ada mata uang atau jumlah yang muncul.
- Stats: awards Awwwards Site of the Day ×6, FWA of the Day ×8 (dari struktur halaman).

## 7. DETAIL HOMEPAGE
- H1 (DOM saja, tidak pernah terlihat): "Halcyon Co 708 · Creative Studio Est. 2004", "ABOUT", "Contact", "PRIVACY".
- H2 (DOM saja): "Halcyon Co 708 · Creative Studio", "Bringing your story to life.", "Selected Clients", "Awards", "Halcyon Co 708 Customer Privacy Notice".
- Proyek (dari struktur halaman): "Barking Mad", "Adidas — Ultraboost 22", "Glo", "Bacardi", "Suntory", "Kia — EV6", "The Warehouse", "Nespresso".
- Klien (dari struktur halaman): Adidas, Bacardi, BNZ, The Warehouse, Glo, Nespresso, Kia, Suntory.
- Testimonials: tidak ada nama testimoni yang terlihat.
- Loading/blank: seluruh viewport hitam di keenam halaman selama observasi; loader homepage tidak pernah selesai dalam ~3 menit, dan restart di ~5% setelah reload. Tidak ada pesan error atau 404.
- Animasi/gerakan: hanya loader itu sendiri — segmen putih garis progress tipis memanjang perlahan, dan presentasi loading droplet/vertical-band. Tidak ada konten halaman, karousel, atau gerakan lain yang terlihat.
- Reload: segera setelah reload layar seluruhnya hitam tanpa droplet atau garis progress; setelah 10 detik droplet kembali dengan garis progress di ~5%.
- Scroll: 7 langkah ~0,7 layar (total ~4,9 layar); scrollbar mencapai bawah, tetapi tampilan tidak pernah berubah — loader hitam tetap menutupi halaman.
- Cookie banner: tidak ada di halaman mana pun; tidak ada teks cookie. Tidak didismiss — tidak ada upaya dismiss.
- Video/iframe: tidak ada yang terlihat di halaman mana pun; tidak ada elemen video atau iframe yang dilaporkan.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Loader homepage ~5% → ~30% | progress ~5% setelah reload, ~30% setelah 2–3 menit, tidak pernah selesai (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | Loader /pricing ~5% | loader hitam saja, progress ~5% (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Loader /about ~0% + vertical band | progress ~0% + vertical black central band (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Loader /blog entirely black | seluruhnya hitam, tanpa droplet/progress line (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | Loader /contact ~0% + vertical band | progress ~0% + vertical black central band (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 6 | Loader /careers ~0% setelah 10 detik | droplet kembali, progress line tetap kosong ~0% (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 7 | Progress line slowly lengthening | segmen putih garis progress memanjang perlahan, durasi tidak tercatat (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | Seluruh viewport hitam, 0 gambar HTML | seluruh viewport hitam, 0 gambar HTML ter-decode (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | CSS critical_mobile.css diblokir | tidak tercatat (CSS AccessDenied, BELUM TERAMATI) | tidak tercatat | terverifikasi |
| 10 | Tidak ada gerakan konten/karousel | tidak ada gerakan konten, karousel, atau gerakan lain yang teramati (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Loader replika sengaja macet di nilai progress teramati dan tidak pernah selesai (homepage 30%, /pricing 5%, lainnya 0%).
- Semua copy sebagai teks/panel berlabel (bukan &lt;img&gt;); tidak ada &lt;video&gt;.

## 9. SUBPAGE
- /pricing — tanpa redirect, tanpa 404. Title sama seperti homepage. Loader hitam saja, progress ~5%. TANPA H1. Tidak ada heading pricing, harga, atau konten pricing yang terlihat; tidak ada heading pricing di struktur halaman.
- /about — tanpa redirect, tanpa 404. Title sama seperti homepage. Loader hitam saja, vertical black central band, progress ~0%. H1 "ABOUT" (hanya heading section di struktur homepage). Tidak ada konten About yang berbeda yang terlihat.
- /blog — tanpa redirect, tanpa 404. Title sama seperti homepage. Seluruhnya hitam, tanpa droplet/progress line. TANPA H1. Tidak ada heading blog, post, atau list yang terlihat.
- /contact — tanpa redirect, tanpa 404. Title sama seperti homepage. Loader hitam saja, droplet + progress ~0% + vertical black central band. H1 "Contact" (hanya heading section di struktur homepage). Tidak ada form kontak atau detail yang terlihat.
- /careers — tanpa redirect, tanpa 404. Title sama seperti homepage. Seluruhnya hitam saat tiba; setelah 10 detik droplet kembali dengan progress line tetap kosong (~0%). TANPA H1. Tidak ada heading careers, role, atau vacancy yang terlihat; satu-satunya referensi careers di struktur halaman adalah link footer halcyonco708.example.
- Catatan: konsisten dengan single-page site yang menyajikan shell yang sama untuk setiap route, tetapi tidak bisa dikonfirmasi secara visual karena tidak ada route yang render.

## 10. FOOTER
- Lihat §3.

## 11. ALUR PENGGUNA
- Homepage + kelima sub-halaman semuanya loader hitam yang tidak pernah selesai; tidak ada redirect, tidak ada 404.

## 12. YANG BELUM PASTI
- File CSS satu-satunya (./20260721233115_1_0_a02666f/css/critical_mobile.css) mengembalikan AccessDenied (XML error, 263 byte) pada 2x percobaan — BELUM TERAMATI, tanpa bypass. Homepage mentah hanya 4.292 byte (shell; semua konten JS-rendered via require.js). Nilai loader (droplet 24×22px, bar 1px) berasal dari inline &lt;style&gt; di HTML mentah.
- H1 counts: 4/0/1/0/1/0 (index/pricing/about/blog/contact/careers) — index memuat keempat H1 struktur homepage; /about H1 "ABOUT"; /contact H1 "Contact".
- 0 &lt;video&gt; di HTML mentah; 1 &lt;img&gt;; 0 iframe; 0 "USD".
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 4.
