# SPESIFIKASI REPLIKA — Meridian Studio 97 (#874, SiteInspire, batch 175)

## 1. IDENTITAS
- Situs: Meridian Studio 97 — https://meridianstudio97.example
- Nomor: #874 (fase 2 SiteInspire)
- Folder: `siteinspire/Meridian Studio 97/`
- Judul tab homepage: "Meridian Studio 97 — Experiential & Production Studio"

## 2. RINGKASAN
Meridian Studio 97 adalah studio kreatif digital; homepage TANPA H1 (H2 "EXP" / "INTERACTIVE" / "FILM" abu-abu sangat pucat di tengah), satu viewport fixed — di-scroll lima langkah 0,7 layar dan view tidak bergerak sama sekali, tidak ada konten lanjutan, tidak ada footer terpisah yang tercapai, /pricing /blog /careers 404 (tanpa H1/H2, "THIS PAGE DOESN'T EXIST", "YOU'LL BE REDIRECTED HOME IN 5S" — redirect TIDAK diverifikasi), /about tanpa H1/H2 (statement sejak 1997, fade-in dari blank — capture pertama halaman putih kosong kecuali logo samar), /contact tanpa H1/H2 ("DM US", link PHONE/NEWSLETTER/EMAIL tanpa nomor/email sebagai teks, fade-in dari blank; alamat Goswell Road di footer). 0 HTML image di semua halaman. TANPA harga, TANPA testimoni. Cookie banner di semua halaman, TIDAK didismiss — kadang hanya berupa bar hitam kosong di capture pertama setelah navigasi/reload sebelum teks dan tombolnya render; checkbox cookie (NECESSARY checked + disabled "REQUIRED FOR THE WEBSITE TO FUNCTION.", ANALYTICS checked soal traffic/performa, MARKETING checked soal iklan personal) hanya di struktur, TIDAK terlihat — panel catatan saja. **CSS TIDAK BISA DIUKUR: tidak ada file CSS yang direferensikan di HTML mentah homepage (Next.js, CSS di-inject via JS) — nilai CSS BELUM TERAMATI.**

## 3. STRUKTUR NAVIGASI
- Header: brand "Meridian Studio 97®" + navigasi kanan atas "SEARCH", "EXP", "INTERACTIVE", "FILM".
- Footer/navigasi bawah: link "ABOUT", "CONTACT", "COOKIES", "POLICIES", "ARCHIVE9" di kiri bawah; "INSTAGRAM" dan "LINKEDIN" ada di struktur (termasuk duplikat navigasi mobile) tapi TIDAK terlihat di screenshot — area kanan bawah tertutup cookie banner.

## 4. WARNA & TIPOGRAFI
- Warna (terminal): meta theme-color #111010.
- Font (terminal): Satoshi (Regular/Bold/Black/Variable woff2, dari preloads).
- Durasi/easing (terminal): BELUM TERAMATI — tidak ada file CSS yang direferensikan di HTML mentah homepage, jadi tidak ada durasi, easing, token warna, breakpoint, radius, atau ukuran teks CSS yang bisa diukur. Aturan Moy: tulis BELUM TERAMATI, TANPA bypass.
- H1 mentah: 0 H1 sesuai observasi browser; 3 &lt;video&gt; + 1 &lt;iframe&gt; mentah vs 0/0 di observasi browser — dicatat §12, TIDAK dibangun sebagai video/iframe; 0 &lt;img&gt;; 0 USD.

## 5. URUTAN SECTION HOMEPAGE
1. Header (brand + nav).
2. Satu viewport fixed: H2 "EXP" / "INTERACTIVE" / "FILM" (abu-abu sangat pucat, di tengah).
3. Footer.
4. Cookie banner (semua halaman).

## 6. HARGA & STATISTIK
- TANPA harga di halaman mana pun; /pricing adalah 404 tanpa konten pricing.
- "SINCE 1997" (bukan harga).

## 7. DETAIL HOMEPAGE
- H1: TIDAK ADA. Display heading bukan H1 dibangun sebagai H2/div ber-style, BUKAN h1.
- H2: "EXP", "INTERACTIVE", "FILM" — abu-abu sangat pucat, di tengah. Tidak ada H2 lain.
- Video/iframe: tidak ada elemen video atau iframe di struktur halaman mana pun; tidak ada yang playing; tidak ada kontrol video.
- Loading: 0 HTML image di semua halaman (0 decoded, 0 pending, 0 unavailable di setiap capture); homepage satu viewport fixed, scroll tidak menggerakkan apa-apa; /about dan /contact fade-in dari blank (durasi tidak tercatat).
- Animasi/gerakan: satu-satunya gerakan yang teramati adalah fade-in teks utama (/about dan /contact) dan isi cookie banner; scroll homepage tidak menghasilkan gerakan.
- Cookie banner: ada di semua halaman, TIDAK didismiss. Teks: "WE USE COOKIES TO ANALYSE SITE TRAFFIC AND IMPROVE YOUR EXPERIENCE. READ OUR PRIVACY POLICY FOR DETAILS." ("PRIVACY POLICY" adalah link.) Tombol: "ACCEPT", "DECLINE", "MANAGE SETTINGS". Di capture pertama setelah navigasi atau reload, banner kadang hanya berupa bar hitam kosong sebelum teks dan tombolnya render. Checkbox cookie di struktur — "NECESSARY" (checked, disabled, "REQUIRED FOR THE WEBSITE TO FUNCTION."), "ANALYTICS" (checked, terkait traffic dan performa situs), "MARKETING" (checked, terkait iklan personal dan konten) — TIDAK terlihat di banner — JANGAN dibangun sebagai checkbox terlihat, panel catatan saja.
- Testimoni: tidak ada di halaman mana pun.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Homepage single viewport fixed | satu viewport fixed, scroll tidak menggerakkan apa-apa (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | /about fade-in dari blank | fade-in dari blank, durasi tidak tercatat (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Tidak ada gerakan teramati | tidak ada gerakan teramati di still screenshot (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Transisi default CSS | BELUM TERAMATI (tidak ada file CSS yang direferensikan di HTML mentah) | tidak tercatat | BELUM terverifikasi |
| 5 | Keyframes CSS | BELUM TERAMATI (tidak ada file CSS yang direferensikan di HTML mentah) | tidak tercatat | BELUM terverifikasi |
| 6 | Easing CSS | BELUM TERAMATI (tidak ada file CSS yang direferensikan di HTML mentah) | tidak tercatat | BELUM terverifikasi |
| 7 | Redirect 404 "5S" | teks "YOU'LL BE REDIRECTED HOME IN 5S" terlihat, redirect tidak ditunggu/diverifikasi (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 8 | Cookie banner | banner terlihat di semua halaman, tidak didismiss (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | 0 HTML image di semua halaman | 0 &lt;img&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | terverifikasi |
| 10 | 3 video mentah vs 0 di observasi | 3 &lt;video&gt; di HTML mentah, 0 di observasi browser (terverifikasi terminal) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Cookie banner = panel + tombol (tidak didismiss); tombol tidak menjalankan aksi di replika.
- Tidak ada interaksi lain yang tercatat — script.js hanya penanda. Replika tidak menganimasikan apa pun (CSS situs tidak terukur).

## 9. SUBPAGE
- /pricing — final URL https://meridianstudio97.example page title "404 — Page Not Found | Meridian Studio 97". 404: TANPA H1/H2 sama sekali. Teks "404", "THIS PAGE DOESN'T EXIST", tombol "GO HOME", "YOU'LL BE REDIRECTED HOME IN 5S" — redirect TIDAK ditunggu/diverifikasi. 0 HTML image. Cookie banner ada, TIDAK didismiss.
- /about — final URL https://meridianstudio97.example page title "Meridian Studio 97 — Experiential & Production Studio" (sama dengan homepage). TANPA H1/H2. Pernyataan "MAKERS OF CONTENT, DIGITAL PLAYGROUNDS & HUMAN EXPERIENCES SINCE 1997." + "LDN - NYC - LA", fade-in dari blank (capture pertama halaman putih kosong kecuali logo samar; durasi tidak tercatat). Link "ABOUT" di navigasi bawah tampil tercoret, menandakan halaman saat ini. 0 HTML image. Cookie banner ada, TIDAK didismiss.
- /blog — final URL https://meridianstudio97.example page title "404 — Page Not Found | Meridian Studio 97". 404, sama bentuknya dengan /pricing: TANPA H1/H2, teks "404", "THIS PAGE DOESN'T EXIST", tombol "GO HOME", "YOU'LL BE REDIRECTED HOME IN 5S" — redirect TIDAK ditunggu/diverifikasi. 0 HTML image. Cookie banner ada, TIDAK didismiss.
- /contact — final URL https://meridianstudio97.example page title "Contact Meridian Studio 97 - Get In Touch". TANPA H1/H2. Teks "DM US" (huruf besar pucat), lalu "PHONE" / "NEWSLETTER" / "EMAIL" — "PHONE" dan "EMAIL" adalah link, tapi tidak ada nomor telepon atau alamat email yang ditampilkan sebagai teks, dan tujuan link tidak terlihat; teks utama fade-in dari blank (capture pertama putih kosong). Footer: "Meridian Studio 97" + alamat "348 Goswell Road, London, Greater London, England, EC1V 7LQ" di kiri bawah (postcode sebagian tertutup cookie banner di screenshot tapi ada di struktur). Tidak ada email atau nomor telepon di footer. 0 HTML image. Cookie banner ada, TIDAK didismiss.
- /careers — final URL https://meridianstudio97.example page title "404 — Page Not Found | Meridian Studio 97". 404, sama bentuknya dengan /pricing: TANPA H1/H2, teks "404", "THIS PAGE DOESN'T EXIST", tombol "GO HOME", "YOU'LL BE REDIRECTED HOME IN 5S" — redirect TIDAK ditunggu/diverifikasi. 0 HTML image. Cookie banner ada, TIDAK didismiss.

## 10. FOOTER
- Semua halaman: link navigasi bawah "ABOUT", "CONTACT", "COOKIES", "POLICIES", "ARCHIVE9" + "INSTAGRAM" dan "LINKEDIN" hanya di struktur (tidak terlihat). /contact: footer kiri bawah "Meridian Studio 97" + "348 Goswell Road, London, Greater London, England, EC1V 7LQ" (postcode sebagian tertutup cookie banner). Tidak ada email atau nomor telepon di footer halaman mana pun.

## 11. ALUR PENGGUNA
- Redirect: 404 mengklaim redirect home dalam 5 detik ("YOU'LL BE REDIRECTED HOME IN 5S") — TIDAK ditunggu/diverifikasi. Tidak ada redirect lain yang tercatat.

## 12. YANG BELUM PASTI
- 3 &lt;video&gt; + 1 &lt;iframe&gt; di HTML mentah vs 0/0 di observasi browser — dicatat di sini, TIDAK dibangun sebagai video/iframe, menunggu verifikasi Moy.
- 0 &lt;img&gt; di HTML mentah; 0 USD.
- CSS BELUM TERAMATI (tidak ada file CSS yang direferensikan di HTML mentah — Next.js, CSS di-inject via JS); font Satoshi dicatat dari preloads, theme-color #111010 dari meta.
- Warna latar/teks replika memakai theme-color #111010 + heading abu-abu pucat — pilihan replika, dicatat di panel catatan homepage karena warna tidak tercatat di laporan.
- H1 counts: 0/0/0/0/0/0 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (7V/3B/0X); sel Durasi/Easing terisi: 3.
- Replika tidak menganimasikan apa pun; tidak ada nilai animasi karangan.
