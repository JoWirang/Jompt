# SPESIFIKASI REPLIKA — Solstice Works 97 (#751, Lapa, batch 151)

## 1. IDENTITAS
- Situs: Solstice Works 97 — https://solsticeworks97.example
- Nomor: #751 (fase 2 Lapa)
- Folder: `lapa/flesh-and-bones/`
- Judul tab homepage: "Solstice Works 97"

## 2. RINGKASAN
Solstice Works 97 adalah perusahaan produksi mixed media ("BIG TALENT / SMALL FILMS"). Homepage: loader krem "LOADING", hero video iframe "SW97_SIZZLE_2026" (tidak terkonfirmasi bermain), H1 "WHERE EDGE MEETS EXECUTION.", daftar "THE LATEST" dengan 14 item proyek, footer krem dengan tepi robek. TIDAK ADA harga, TIDAK ADA cookie dialog. Empat sub-halaman 404 identik ("ERROR 404"); /contact live (redirect ke /contact/).

## 3. STRUKTUR NAVIGASI
- Header TIDAK sticky (terverifikasi observasi): logo "Solstice Works 97" di tengah dengan "BIG TALENT / SMALL FILMS" di atasnya, tombol "Menu" bulat oranye di kanan atas. Tidak ada nav link lain yang terlihat.
- Halaman 404: tanpa header/footer, latar hitam, heading oranye besar.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #000 (25×), #f25f36 (oranye, 12×), #faeed9 (krem, 11×), #1a1a1a (6×).
- Font (terminal): a black-weight grotesk untuk H1 (44px dasar, calc(27.43px + 5.18vw) menengah, 102px besar) + a brush script (a font service, aksen tulisan tangan).
- Ukuran teks tersering (terminal, inline style): 18px (8×), 14px (5×), 30px (5×), 24px (5×). Radius tersering: 50% (11×), 4px. Breakpoint: min-width 768px (16×), 1440px (9×), 1280px, 1680px.
- prefers-reduced-motion: 0 aturan.

## 5. URUTAN SECTION HOMEPAGE
1. Loader krem "LOADING" (terlihat beberapa detik saat load pertama; setelah reload tampil layar krem dengan garis hitam bergelombang + ilustrasi kaleng/botol oranye "Solstice Works 97").
2. Hero video iframe "SW97_SIZZLE_2026" (tiga jendela abu-abu/putih di latar hitam bertekstur; spinner putih di jendela tengah).
3. H1 "WHERE EDGE MEETS EXECUTION." + subteks "THE MIXED MEDIA PRODUCTION COMPANY CREATING KILLER CONTENT FOR BRANDS, BANDS, AND BROADCAST."
4. "THE LATEST" — 14 item (daftar proyek + berita singkat), link "VIEW ALL WORK".
5. Footer krem.

## 6. HARGA & STATISTIK
- TIDAK ADA harga di mana pun. Semua sub-halaman pricing 404.
- TIDAK ADA statistik numerik.

## 7. DETAIL HOMEPAGE
- H1: "WHERE EDGE MEETS EXECUTION." (level 1). TIDAK ADA H2; heading berikutnya H3 (nama proyek).
- H3 (persis, urut): BROOKHAVEN; OTTO IS A FOOL - TRAILER; THE LOWLIGHTS; OTTO IS A FOOL - MAIN TITLES; HEX TRAIL ALE; PRAIRIE STATE HEALTH DEPT. - SNOW WHITE; HOMEWELL PETS; EMBER HOUND - SIZZLE; QUIET OWL.
- Teks vertikal tepi kiri: "- THE LATEST"; tepi kanan: "x ANALOG + DIGITAL + CRAFT OBSESSED x".
- Item "THE LATEST" (persis): "The Strange Little Story of Walter" — "READ ABOUT IT"; "BROOKHAVEN" — "DIRECTOR - ELLIS VANCE"; "Welcome to our new site! Designed by Ellis Vance. Developed by Hookline Dev." — "READ ABOUT IT"; ""Otto is a Fool" in theaters in the US and for Pre-Sale on streamers!" — "READ ABOUT IT"; "OTTO IS A FOOL - TRAILER" — "DIRECTOR - RAFE DORAN"; "THE LOWLIGHTS" — "DIRECTOR - SAMI OKAFOR"; "Our mixed media work featured in a creative software film." — "READ ABOUT IT"; "OTTO IS A FOOL - MAIN TITLES" — "DIRECTOR - ELLIS VANCE"; "HEX TRAIL ALE" — "DIRECTOR - ELLIS VANCE"; "PRAIRIE STATE HEALTH DEPT. - SNOW WHITE" — "DIRECTOR - ELLIS VANCE"; "HOMEWELL PETS" — "DIRECTOR - RAFE DORAN"; "Trade Ad Weekly's fiery article on Ellis Vance's animated ad series - Warrior's of the Flame!" — "READ ABOUT IT"; "EMBER HOUND - SIZZLE" — "DIRECTOR - ELLIS VANCE"; "QUIET OWL" — "DIRECTOR - ELLIS VANCE".
- Link: "VIEW ALL WORK".
- Loader: layar krem kosong beberapa detik + "LOADING" di struktur halaman; setelah reload layar krem dengan garis hitam bergelombang + ilustrasi kaleng/botol oranye "Solstice Works 97"; loader masih tampil sesaat setelah reload, hilang setelah tunggu ~10 detik.
- Video: hero iframe "SW97_SIZZLE_2026" terlihat, TIDAK terkonfirmasi bermain; spinner putih di jendela tengah; tidak ada kontrol play/pause atau teks error.
- Gambar: banyak thumbnail proyek tampil sebagai area hitam kosong di screenshot, padahal file gambar terdaftar di struktur halaman (mis. SpringWell_Thumb.png, andre_trailer.png). Dua view melaporkan 1 gambar tidak tersedia (48 × 64 px, "loading or decoding failed"). Dua view lain hanya latar hitam bertekstur tanpa teks/gambar.
- Footer: footer krem dengan tepi atas robek: "LOS ANGELES X CHARLESTON" (tulisan tangan oranye), link "WORK", "DIRECTORS", "MANIFESTO", "CONTACT", empat ikon sosial bulat oranye tanpa label terlihat, "© 2026 Solstice Works 97, INC." (tulisan tangan oranye).
- Header tidak sticky: logo dan tombol Menu tidak terlihat di view yang sudah di-scroll.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Header (tidak sticky) | header tidak sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Loader | loader krem "LOADING" terlihat di browser; 1× "LOADING" di HTML mentah; durasi tidak tercatat | tidak tercatat | terverifikasi |
| 4 | Hero video | 0 <video> / 0 <iframe> di HTML mentah; iframe "SW97_SIZZLE_2026" tidak terkonfirmasi bermain (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | Tombol/hover | transition opacity 333ms / 666ms cubic-bezier(.333,1,.666,1) ada di CSS | cubic-bezier(.333,1,.666,1) | terverifikasi |
| 6 | Spinner | animation spinner 1.3s linear infinite ada di CSS | linear | terverifikasi |
| 7 | Grid proyek | transition transform 666ms cubic-bezier(.333,1,.666,1) ada di CSS | cubic-bezier(.333,1,.666,1) | terverifikasi |
| 8 | Gambar gagal load | gambar thumbnail gagal load di browser (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Footer | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 10 | Halaman 404 | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Loader krem "LOADING" tampil saat load lalu hilang (di build: hilang setelah 1,2 detik via script).
- Tombol "Menu" oranye: menu tidak dibuka saat observasi; di build menampilkan catatan bahwa item menu tidak tercatat.
- Video hero: TIDAK dibangun sebagai video (hanya panel berlabel).

## 9. SUBPAGE
- /pricing, /about, /blog, /careers — SEMUANYA 404 identik, tanpa redirect. H1: "ERROR 404". Teks: "The page you requested could not be found." Link: "Go Home". Latar hitam, heading oranye besar. Tanpa header/footer.
- /contact — redirect ke /contact/ (trailing slash). Title "Contact | Solstice Works 97". H1 "CONTACT", dengan "LOS ANGELES X CHARLESTON" di atasnya. Teks: "GOT A PROJECT YOU WANNA TALK ABOUT? REACH OUT!", "NEW BUSINESS", "CAL MERRICK - FOUNDER / MANAGING DIRECTOR", "hello@solsticeworks97.example", "555.010.0197". Tidak ada H2 di atas. Header sama seperti homepage. Loader krem yang sama tampil dulu (ilustrasi pensil patah oranye).

## 10. FOOTER
- Lihat §7: link WORK / DIRECTORS / MANIFESTO / CONTACT, "© 2026 Solstice Works 97, INC."

## 11. ALUR PENGGUNA
- Hero → THE LATEST → VIEW ALL WORK → Footer.
- /pricing, /about, /blog, /careers → 404 yang sama ("Go Home" kembali ke homepage); /contact → halaman kontak.

## 12. YANG BELUM PASTI
- H1 "WHERE EDGE MEETS EXECUTION." TIDAK ditemukan di HTML mentah (situs a JS framework, konten di-render JS) — dibangun sesuai observasi browser.
- 0 <video> dan 0 <iframe> di HTML mentah, padahal browser melihat iframe hero "SW97_SIZZLE_2026" — iframe di-render JS; TIDAK dibangun sebagai video, hanya panel berlabel.
- Apakah ada animasi lain di hero — tidak terverifikasi dari screenshot diam.
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (7V/3B/0X); sel Durasi/Easing terisi: 10.
