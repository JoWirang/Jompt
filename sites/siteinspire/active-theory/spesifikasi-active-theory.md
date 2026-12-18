# SPESIFIKASI REPLIKA — Vespera 340 (#868, SiteInspire, batch 174)

## 1. IDENTITAS
- Situs: Vespera 340 — https://vespera340.example
- Nomor: #868 (fase 2 SiteInspire)
- Folder: `siteinspire/active-theory/`
- Judul tab: "Not Supported" (homepage sempat menampilkan "Vespera 340 · Creative Digital Experiences" sebelum redirect)

## 2. RINGKASAN
Vespera 340 TIDAK menampilkan konten normalnya di kedua browser environment — setiap URL yang diminta langsung redirect ke /unsupported. Build ini HANYA halaman unsupported + catatan (kandidat penggantian menyeluruh, preseden batch 136 / batch 158). H1 "Your browser is not supported" (visual monospace kapital kecil putih, fade-in). Scene gelap navy/black bawah-air: ring/teardrop iridescent dengan mark "a", ubur-ubur kecil di kiri, dot biru kiri bawah, spek emas-hijau kanan bawah; partikel drift pelan. TANPA cookie banner, TANPA video/iframe, TANPA harga, TANPA H2, TANPA footer/nav.

## 3. STRUKTUR NAVIGASI
- Tidak ada navigasi, link, tombol, form, atau footer — tidak ada di tampilan maupun struktur halaman.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, /unsupported): background #000; body background-image unsupported-bg.jpg, cover, 50% 50%; H1 putih, opacity 0.8.
- Font (terminal): "architekt-mono" (ArchitektMono-Regular.woff2).
- Ukuran teks (terminal): h1 font-size 18px, text-align center, opacity 0.8, padding-top 25vh.
- Durasi/easing (terminal): .fade-in: fadeInOpacity 2s ease-in, 1 iteration; @keyframes fadeInOpacity 0%{opacity:0} 100%{opacity:1}.
- Homepage mentah: 11.445 byte, TIDAK ada CSS eksternal (hanya inline &lt;style&gt; 2.341 karakter), TIDAK ada H1 di HTML mentah homepage. /unsupported: 1.834 byte. 0 &lt;video&gt;, 0 &lt;img&gt;, 0 iframe, 0 USD di HTML homepage.

## 5. URUTAN SECTION
1. Scene bawah-air full-screen (ring + "a", ubur-ubur, partikel).
2. H1 "Your browser is not supported" (fade-in).
3. Panel catatan (redirect + kandidat penggantian menyeluruh).

## 6. HARGA & STATISTIK
- TANPA harga di halaman mana pun (tidak ada konten normal yang teramati).
- Stats: tidak ada.

## 7. DETAIL HALAMAN UNSUPPORTED
- Final URL di semua kunjungan: https://vespera340.example title "Not Supported".
- H1 (satu-satunya heading, tanpa H2): "Your browser is not supported". Visual: huruf monospace kapital kecil putih "YOUR BROWSER IS NOT SUPPORTED", di tengah di atas logo, sekitar seperempat layar dari atas. Awalnya sangat redup lalu mencerah — fade-in, bukan langsung muncul.
- Tidak ada teks lain, navigasi, link, tombol, form, harga, testimoni, atau footer yang terlihat, dan tidak ada di struktur halaman.
- Scene: background full-screen navy/black sangat gelap seperti bawah-air. Di tengah ring/teardrop outline besar iridescent seperti kaca berisi mark "a". Di kiri ring ada bentuk ubur-ubur kecil gelap. Dot/partikel biru bercahaya tersebar di kiri bawah, spek emas-hijau di kanan bawah. Tidak ada HTML image yang dilaporkan decoded.
- Scroll 0.7 layar tidak mengubah apa pun: tanpa konten lanjutan, footer, dan scrollbar. Halaman satu viewport.
- Cookie banner: tidak ada di halaman mana pun, tidak ada yang didismiss.
- Video/iframe: tidak ada di struktur halaman, tidak ada video yang memutar. Background tampak seperti graphic/canvas scene, bukan video.
- Animasi/gerakan: background beranimasi — antar screenshot partikel, posisi ubur-ubur, dan warna/highlight iridescent di ring pusat bergeser sedikit; heading fade-in. Logo pusat sendiri tidak tampak bergerak. Tidak ada animasi, gerakan, atau elemen interaktif lain yang teramati.
- 404: tidak ada halaman 404 untuk URL mana pun. Semua URL redirect ke /unsupported. Situs sendiri termuat dan halaman unsupported ter-render; tidak ada area blank, selain viewport hitam singkat saat load awal homepage sebelum redirect.
- Reload: homepage di-reload sekali di tiap environment; kembali redirect ke /unsupported dengan title dan H1 yang sama.
- Kunjungan: homepage + /pricing, /about, /blog, /contact, /careers — semuanya redirect ke /unsupported di KEDUA environment.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | H1 fade-in | 2s (terukur di CSS, fadeInOpacity) | ease-in, 1 iteration | terverifikasi |
| 2 | Partikel drift | tidak tercatat | tidak tercatat | terverifikasi |
| 3 | Posisi ubur-ubur bergeser | tidak tercatat | tidak tercatat | terverifikasi |
| 4 | Highlight iridescent ring bergeser | tidak tercatat | tidak tercatat | terverifikasi |
| 5 | Logo pusat tidak bergerak | logo pusat tidak tampak bergerak (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 6 | Redirect ke /unsupported | tidak tercatat | tidak tercatat | terverifikasi |
| 7 | Viewport hitam singkat sebelum redirect | tidak tercatat | tidak tercatat | terverifikasi |
| 8 | Tanpa cookie banner | tidak tercatat | tidak tercatat | terverifikasi |
| 9 | Tanpa video/iframe | tidak tercatat | tidak tercatat | terverifikasi |
| 10 | Satu viewport, tanpa scrollbar | tidak tercatat | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- H1 fade-in = CSS-only (2s ease-in, terukur). Partikel/ubur-ubur/ring = bentuk CSS statis (durasi drift tidak tercatat — tidak dianimasikan).
- Tidak ada interaksi — script.js hanya penanda.

## 9. SUBPAGE
- /pricing, /about, /blog, /contact, /careers — semuanya redirect ke https://vespera340.example title "Not Supported", H1 yang sama. Masing-masing file mereplikasi halaman unsupported + panel catatan tentang URL yang di-redirect. Tidak ada konten sub-halaman normal yang teramati di halaman mana pun.

## 10. FOOTER
- Tidak ada footer (tidak terlihat dan tidak ada di struktur halaman).

## 11. ALUR PENGGUNA
- Semua URL → /unsupported. Konten normal hanya bisa dilihat di browser yang didukung situs.

## 12. YANG BELUM PASTI
- Temuan ini tentang sesi browser yang dipakai, BUKAN bukti halaman-halaman itu tidak ada.
- H1 mentah homepage: TIDAK ada H1 di HTML mentah homepage (H1 hanya ada di /unsupported). Font homepage: architekt-mono.
- Situs ini kandidat penggantian menyeluruh begitu observasi live situs asli berhasil.
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 3.
