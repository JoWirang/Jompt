# SPESIFIKASI REPLIKA — Alder Systems Systems (#718, Lapa, batch 144)

## 1. IDENTITAS
- Situs: Alder Systems Systems — https://aldersystemssystems.example
- Nomor: #718 (fase 2 Lapa)
- Folder: `lapa/gianluca-patti/`
- Judul tab homepage: "Alder Systems Systems | Alder Systems Systems — Illustrator & 2D Animator"
- Meta description (terminal): "Illustration, character design and frame-by-frame animation by Alder Systems Systems. Explore visual storytelling, commercial work and experimental projects."

## 2. RINGKASAN
Alder Systems Systems adalah illustrator & 2D animator berbasis di Florence. Homepage: kartu lilac "AKA Alder Systems Systems", Featured, Playground, Ad & Animation (dengan region video player "PLAY ▶" yang posternya tidak pernah termuat), "In a Nutshell" / "Hi there", "More to Read" / "After Work" (3 artikel), footer, dan dialog cookie di semua halaman. TIDAK ADA H1 di homepage maupun /about. /pricing, /blog, /contact, /careers semuanya 404 Italia yang auto-redirect ke homepage dalam ~6 detik.

## 3. STRUKTUR NAVIGASI
- Header (fixed/sticky — tetap di atas di setiap langkah scroll): logo grafis kiri atas (tanpa teks di struktur halaman); nav "FEATURED", "PLAYGROUND", "AD & ANIMATION", "ABOUT", "IG", "BE", "Nora".
- Tautan: "About →", "Read it here" (×3), "Check my instagram!", "hello@aldersystemssystems.example", "For Fan", "Visit NORASTUDIO.TV", "Cookie", "Privacy", "Design by", "Code by".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #ead8f9 (lilac), #f5f4f2 (krem), #f1ffdf, #533be2 (ungu), #593c3c.
- Font (terminal): Bitcount, Kaio, National Park.
- Ukuran teks tersering (terminal): 16px, 24px, 15px, 10px. Radius tersering: 50%, 5px, 25px, 1rem, 10px. Breakpoint (min-width): 64rem, 48rem, 600px, 40rem, 80rem, 96rem, 768px.

## 5. URUTAN SECTION HOMEPAGE
1. Top: kartu lilac "AKA Alder Systems Systems" (kanan) — "Alder Systems Systems is a visual Designer and Illustrator based in Florence"
2. "Featured" (H2)
3. "Playground" (H2)
4. "Ad & Animation" (H2) — region video player "PLAY ▶"
5. "In a Nutshell" (H4) / "Hi there" (H3) — kartu lilac besar
6. "More to Read" (H4) / "After Work" (H3) — 3 artikel
7. Footer

## 6. HARGA & STATISTIK
- Tidak ada harga di mana pun (homepage, /about atas, keempat halaman 404).

## 7. DETAIL HOMEPAGE
- H1: TIDAK ADA di struktur halaman. Teks display terbesar bukan heading.
- Heading lain (persis): "AKA Alder Systems Systems" (H4); "Featured" (H2); "Playground" (H2); "Ad & Animation" (H2); "In a Nutshell" (H4); "Hi there" (H3); "More to Read" (H4); "After Work" (H3); "Read me!" (H5, tiga kali); "Euronics x Lucca Comics 2025" (H4); "Nora at Graphic Days 2024" (H4); "Launching my Studio" (H4).
- Kartu "AKA Alder Systems Systems": di dalamnya outline poligonal besar KOSONG di setiap screenshot — gambar portrait di dalamnya dilaporkan masih loading ("pending", 200 × 200) dan tidak pernah muncul. Area "Featured", "Playground", "Ad & Animation" juga menampilkan persegi panjang blank pucat di mana gambar seharusnya ada.
- Video player: satu region berlabel "video player", dengan kontrol "play" di struktur halaman dan label besar "PLAY ▶" di kanan bawah. Poster/frame dilaporkan masih loading (1.850 × 1.039) dan area tetap pucat blank. Video TIDAK diputar (tidak ada klik), tidak ada kontrol playback atau durasi yang terlihat. 0 <video> di HTML mentah — dibangun sebagai panel berlabel, BUKAN elemen video.
- "In a Nutshell" / "Hi there": kartu lilac besar dengan foto, bubble lettering, dan thumbs-up kartun. Teks (ringkasan): penulis bekerja di ilustrasi dan animasi 2D, mengundang proyek yang cocok, dan memperkenalkan Nora, esensi studio kreatifnya. Link: "About →".
- "More to Read" / "After Work": teks pengantar (ringkasan) tentang pemikiran, proses, dan insight yang muncul saat bekerja, jauh dari kebisingan dan dekat dengan ide. Tiga artikel, masing-masing "Read me!" dengan tombol "Read it here": "Euronics x Lucca Comics 2025", "Nora at Graphic Days 2024", "Launching my Studio".
- Footer: "Check my instagram!", "Write at" dengan "hello@aldersystemssystems.example", "Fan Stuff" dengan "For Fan", "I work also at Nora Studio" dengan "Visit NORASTUDIO.TV", "All Rights Reserved | 2026", plus link "Design by", "Code by", "Cookie", "Privacy" (nama setelah "Design by" / "Code by" tidak terlihat di screenshot). Di posisi scroll terbawah, baris footer kiri bawah sebagian tertutup dialog cookie; scroll lebih lanjut tidak menggerakkan halaman; area krem kosong besar tersisa di atas footer.
- Cookie dialog (ada di SEMUA halaman, kiri bawah, tidak di-dismiss): teks persis — "We use cookies on our site to enhance your user experience, provide personalized content, and analyze our traffic." — dengan link "Cookie Policy.". Tombol: "Accept all" (nama struktur: "Accept all cookies"), "Reject non-essential", "Preferences >" (nama struktur: "Toggle preferences").
- Loaders dan kegagalan load: saat load pertama halaman awalnya blank putih, hanya dialog cookie di struktur halaman; konten muncul setelah ~10 detik. Beberapa gambar dilaporkan masih loading/pending dan tampil sebagai persegi blank. Tidak ada pesan error di homepage.
- Animasi: TIDAK ADA yang terlihat bergerak. Tidak ada autoplay, animasi bergerak, atau elemen berubah yang teramati saat menunggu atau scroll; area "PLAY ▶" dan semua heading statis di screenshot.
- Reload: reload sekali. URL tidak berubah. Segera setelah reload halaman menampilkan skeleton placeholder (tiga persegi putih membulat dengan garis, outline pil, dan kartu dengan dua blok gelap di kiri bawah); setelah ~10 detik konten homepage penuh kembali, di posisi scroll dekat-footer sebelumnya, dengan dialog cookie kembali terlihat.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero (kartu AKA Alder Systems Systems) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Loader / skeleton (reload) | 0 "loader" di HTML mentah; skeleton placeholder terlihat setelah reload; konten muncul ~10 detik | tidak tercatat | BELUM terverifikasi |
| 3 | Video player ("PLAY ▶") | 0 <video> di HTML mentah; poster 1850×1039 masih loading, area blank | tidak tercatat | tidak terverifikasi |
| 4 | Header (sticky/fixed) | header fixed (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | Tombol/hover | left .15s ease-out; right .15s ease-out, opacity .15s ease-out; opacity .15s ease-in; gap .3s ease-out ada di CSS | ease-out; ease-in | terverifikasi |
| 6 | Cookie dialog (Silktide) | silktide-slideInDown .35s ease-out (delay .3s); silktide-fadeIn .3s ease-in-out ada di CSS | ease-out; ease-in-out | terverifikasi |
| 7 | Halftone (animasi latar) | halftone-move 4s ease-in-out infinite ada di CSS | ease-in-out | terverifikasi |
| 8 | Marquee | tidak tercatat (CSS marquee pakai translate var, tanpa durasi tetap; gerakan tidak teramati di browser) | tidak tercatat | BELUM terverifikasi |
| 9 | Footer | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 10 | Slider dot progress | sliderDotProgress keyframe ada di CSS; durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Header fixed. Dialog cookie Silktide di kiri bawah semua halaman (animasi masuk .35s ease-out).
- Skeleton placeholder saat reload (~10 detik sebelum konten muncul).
- Gambar portrait (200 × 200) dan poster video (1.850 × 1.039) tidak pernah termuat — dibangun sebagai panel berlabel kosong, bukan gambar.

## 9. SUBPAGE
- /pricing — 404. Judul tab tampak kosong. H1: "404". H2: tidak ada. Teks persis di bawah heading: "La pagina non esiste, verrai a breve reindirizzato in homepage". Tombol di screenshot: "Torna in Homepage" (tidak diklik). Redirect OTOMATIS tanpa klik ke homepage, URL akhir https://aldersystemssystems.example (terkonfirmasi dalam ~6 detik). Tidak ada harga. Header navigasi dan dialog cookie yang sama terlihat di atas.
- /about — live, tanpa redirect. Judul tab: "About — Alder Systems Systems Illustrator & Animator | Alder Systems Systems". H1: TIDAK ADA di struktur halaman di atas. Teks display atas (bukan heading): "Ciao ☺︎ Nice to meet you!" H2 di atas: tidak ada. Konten atas (ringkasan): penulis memperkenalkan diri sebagai illustrator dan animator berbasis di Florence, menjelaskan mulai 2017 dan pendekatannya ke klien dan proyek, dan terbuka mendengar tentang proyek. Tombol/link di atas: "Send email →". Gambar: "Profile Picture" terdaftar di kiri atas, tapi area blank krem dan tidak ada gambar yang ter-decode — tidak terlihat ter-render. Dialog cookie sama, kiri bawah. Tidak ada harga di atas. Tidak ada animasi/video player di atas. Bagian bawah halaman tidak dibaca.
- /blog — 404, identik dengan /pricing (H1 "404", teks Italia yang sama, tombol "Torna in Homepage", auto-redirect ~6 detik).
- /contact — 404, identik (H1 "404", teks Italia yang sama, auto-redirect ~6 detik). Tombol "Torna in Homepage" TIDAK terlihat di capture halaman ini (tidak seperti /pricing dan /blog); mungkin perbedaan timing. Alamat kontak "hello@aldersystemssystems.example" hanya muncul di footer homepage.
- /careers — 404, identik (H1 "404", teks Italia yang sama, auto-redirect ~6 detik). Tombol "Torna in Homepage" TIDAK terlihat di capture halaman ini.

## 10. FOOTER
- Lihat §7. Nama setelah "Design by" dan "Code by" tidak terlihat di screenshot — tidak dibangun.

## 11. ALUR PENGGUNA
- Hero (AKA Alder Systems Systems) → Featured → Playground → Ad & Animation → In a Nutshell → More to Read → Footer.
- /pricing, /blog, /contact, /careers → 404 Italia → auto-redirect ke homepage (~6 detik). /about → halaman about (tanpa H1).

## 12. YANG BELUM PASTI
- Apakah gambar portrait, gambar Featured/Playground/Ad & Animation, poster video, dan foto profil /about akan termuat dengan menunggu lebih lama — di observasi tampil blank/pending; dibangun sebagai panel berlabel.
- Apakah ada animasi bergerak yang tidak tertangkap screenshot diam — tidak ada yang terverifikasi bergerak.
- Nama setelah "Design by" / "Code by" di footer — tidak terlihat.
- Apakah /pricing, /blog, /contact, /careers ada di URL lain — hanya 5 URL langsung yang diuji.
- H1 counts: 0/1/0/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (4V/5B/1X); sel Durasi/Easing terisi: 11.
