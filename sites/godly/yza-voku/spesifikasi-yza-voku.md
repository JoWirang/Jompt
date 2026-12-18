# SPESIFIKASI REPLIKA — Sora Takahashi Press

- URL: https://soratakahashipress.example (redirect ke https://soratakahashipress.example)
- JENIS SITUS: Situs portofolio seniman visual / sutradara AI — satu carousel layar penuh dengan 22 proyek
- Tanggal observasi: 27 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Sora Takahashi Press
- URL: https://soratakahashipress.example → redirect ke https://soratakahashipress.example
- Judul tab homepage: "Sora Takahashi Press: AI Visual Artist and Director - Sora Takahashi Press"
- Bahasa: Inggris (judul proyek sebagian berbahasa Spanyol).
- Jenis: situs portofolio seniman visual — satu carousel layar penuh, tanpa header konvensional, tanpa footer.

## §2. PETA SITUS

- / (homepage) — LOADED: satu carousel layar penuh dengan 22 proyek yang berputar (loop).
- /pricing — 404 (presentasi disc bercahaya, TANPA H1; judul tab "Sora Takahashi Press").
- /about — 404 (sama persis).
- /blog — 404 (sama persis).
- /contact — 404 (sama persis).
- /careers — 404 (sama persis).

## §3. PALET WARNA

- Hitam: latar layar dan panel (perkiraan #000000 / #0A0A0A).
- Putih: teks garis tengah dan disc 404 (perkiraan #FFFFFF).
- Merah: panel dan disc kecil (perkiraan #C8102E / #D42A2A).
- Oranye: rim disc 404 (perkiraan #FF7A1A).
- Abu-abu: panel dan teks sekunder (perkiraan #888888 / #CCCCCC).
- Teks garis tengah: putih di atas latar gelap.

## §4. HEADER

- TIDAK ADA header konvensional. Yang ada hanya satu garis horizontal di tengah viewport: "Sora Takahashi Press™", judul proyek saat ini, "Archive", "Info & Contact" (di load pertama, item terakhir terpotong menjadi "Info & Co…" di tepi panel abu-abu → anotasi).
- "Sora Takahashi Press™" adalah H1 halaman ini (status level-1-nya hanya page-text-only → H1 + anotasi).

## §5. URUTAN SECTION HOMEPAGE

1. Carousel layar penuh (satu-satunya section): tampilan tiga panel artwork (kiri, tengah besar, kanan) + cincin thumbnail kecil berbentuk lingkaran di atas panel tengah; setiap langkah scroll memajukan tepat satu proyek dan mengubah judul di garis tengah; setelah proyek ke-22, carousel kembali ke proyek pertama (loop). Panel artwork dibangun sebagai panel bergaya (0 gambar HTML ter-decode; artwork dirender oleh canvas/video/CSS, mekanismenya tidak terverifikasi → TIDAK PERNAH tag img atau video).
2. Cookie dialog di kanan bawah — TERBUKA di semua tampilan, tidak pernah ditutup: teks "This website uses its own and third-party cookies necessary for its operation and to analyze your browsing habits. Also, some cookies are related to functionalities offered on the web. For more information, please access our cookies policy" + tombol "Settings" / "Cancel" / "Got it" + link "cookies policy" — dibangun sebagai dialog statis yang terbuka di semua halaman + anotasi.
3. Frame pertama saat buka tab putih kosong, lalu layar hitam, lalu panel muncul → anotasi (frame transisi, timing tidak diukur).
4. TIDAK ADA section about / services / pricing / testimonial / contact / footer di homepage — TIDAK dibangun.

## §6. HARGA & STATISTIK

- TIDAK ADA harga di situs ini.
- Statistik: 22 proyek di carousel (semuanya dibangun sesuai urutan load pertama).

## §7. DETAIL HOMEPAGE

- 22 proyek sesuai urutan load pertama, dengan deskripsi artwork dari observasi:
  1. "Steps that leave no trace" — gambar hitam-putih sosok berlari, panel tengah hitam dengan cincin thumbnail
  2. "Lost Lynch." — siluet sosok bersetelan di jalan
  3. "Uncertain Path." — merah, sosok blur bertopi
  4. "Night Camouflage." — potret hitam-putih, panel samping merah
  5. "Carpa Vacía." — latar merah, wajah pucat profil, potret hitam-putih
  6. "Traverse." — kuda hitam-putih, panel merah berisi wajah pucat, panel hitam berisi goresan putih
  7. "Nefelibata." — bentuk bulat putih berduri, kuda di kiri, panel abu-abu di kanan
  8. "The Minimalism of being absent." — sosok blur bertopi, latar abu-abu, panel merah berisi dahan hitam di kanan
  9. "XG.AWE." — siluet merah-hitam beruntai panjang, sosok bertopi di kiri, wajah blur di kanan
  10. "Posturas sin resolver." — sosok jatuh blur, latar abu-abu, panel merah di kiri, panel hitam di kanan
  11. "The weight of the invisible." — kepala merah berbutir, sosok jatuh di kiri, lengan di kanan
  12. "Caress of the End." — sosok jatuh terbalik, panel merah berbutir di kiri dan kanan
  13. "Danza Alada." — siluet merah dengan bentuk kupu-kupu/ngengat, sosok putih jatuh di kiri, dua siluet berjubah di kanan
  14. "Fading empires, sequels in fog." — sosok berjubah dalam kabut, panel merah di kiri, panel hitam-putih di kanan
  15. "ATMAN." — sosok bertopi, cincin thumbnail
  16. "Perpetual Dance." — sosok pucat, panel merah di kiri dan kanan
  17. "Parpadeo Revelado." — wajah merah, wajah hitam-putih di kiri dan kanan, cincin thumbnail
  18. "Sunrise of two faces." — wajah blur besar, cincin thumbnail
  19. "Base Plate." — latar merah, siluet dengan sorot cahaya/cakram sebagai kepala
  20. "No Way without a Loop." — sosok bertopi, panel merah di kiri, kuda di kanan
  21. "It just is…" — kuda dengan penunggang bertopi, asap, cincin thumbnail
  22. "Por cada huella, una en contra." — tangga berkabut dengan siluet sosok bertopi/bermantel, cincin thumbnail
- Dua diskrepansi yang dicatat jujur: (a) saat loop kembali, "Steps that leave no trace" menampilkan sosok siluet merah sebagai gambar tengah, sedangkan saat load pertama panel tengahnya tampak hitam hanya dengan cincin thumbnail; (b) setelah reload, carousel menetap di "Lost Lynch." bukan proyek pertama. Replika membangun urutan load pertama + anotasi.
- Tidak ada paragraf hero, tagline, atau CTA di homepage.
- Tidak ada teks loader yang terlihat — hanya frame putih kosong lalu layar hitam sebelum panel muncul.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Carousel maju satu proyek per scroll | Scroll | Setiap langkah scroll memajukan carousel layar penuh tepat satu proyek; ketiga panel berubah dan judul di garis tengah berubah; setelah proyek ke-22 kembali ke proyek pertama (loop) | media proyek transition transform .4s cubic-bezier(0.455,0.03,0.515,0.955); advance per scroll digerakkan JS | Terverifikasi |
| 2 | Cincin thumbnail bergeser antar tampilan | Scroll | Cincin thumbnail kecil di atas panel tengah bergeser posisinya antar tampilan | cincin thumbnail digerakkan JS per scroll; class .basic-marquee (8s linear infinite) ada di CSS tapi 0 pemakaian di HTML mentah | Terverifikasi |
| 3 | Frame transisi hitam sebelum panel muncul | Load | Frame pertama saat buka tab putih kosong, lalu layar hitam; panel besar baru muncul setelahnya. Frame hitam serupa muncul setelah reload | frame hitam = #Preloader (overlay hitam layar penuh, background var(--black)); tanpa aturan transisi di CSS — muncul/hilang digerakkan JS (preload.js) | Terverifikasi |
| 4 | Disc 404 tumbuh dan berubah warna | Load | Di halaman 404, disc bercahaya di tengah tampak kecil dan merah di frame pertama, lalu tumbuh menjadi disc putih besar dengan rim oranye di frame berikutnya | Tidak ditiming | Terverifikasi |
| 5 | Reload mereset carousel ke proyek berbeda | Load | Setelah reload, carousel kembali ke awal tetapi menetap di proyek "Lost Lynch." (bukan proyek pertama saat load pertama, "Steps that leave no trace") | proyek awal dipilih JS saat load; tanpa nilai durasi di CSS | Terverifikasi |
| 6 | Cookie dialog hadir di semua tampilan | Load | Cookie dialog di kanan bawah hadir di setiap tampilan (homepage dan kelima sub-page) dan dibiarkan terbuka, tidak pernah ditutup | dialog #CMP ADA di HTML mentah (role=dialog); toggle switch thumb transition transform .1s ease-out; dialog sendiri tanpa aturan transition di CSS (tampil/sembunyi via aria-expanded) | Terverifikasi |
| 7 | Tautan "Archive" dan "Info & Contact" | Klik | Tautan di garis tengah tidak diklik — tujuan dan perilakunya tidak terverifikasi | tautan garis tengah transition opacity .4s ease-out; hover .2s ease-in | BELUM terverifikasi |
| 8 | Kontrol "Prev" / "Next" carousel | Klik | Kontrol player tidak diklik — perilakunya tidak terverifikasi | kontrol Prev/Next ada di HTML mentah tapi 0 aturan transition/animasi untuk kontrol di CSS; perilaku digerakkan JS | BELUM terverifikasi |
| 9 | Kontrol player (Play, Pause, Sound, Fullscreen, dll.) | Klik | Kontrol player hanya page-text-only dan tidak diklik — perilakunya tidak terverifikasi | kontrol player (Play/Pause/Sound/Fullscreen) hanya page-text-only; 0 aturan transition/animasi untuk kontrol di CSS; perilaku digerakkan JS | BELUM terverifikasi |
| 10 | Tautan footer / legal (Accessibility, Privacy, Legal, Cookies) | Klik | Tautan footer/legal hanya page-text-only dan tidak diklik — tujuannya tidak terverifikasi | tautan footer/legal tanpa aturan transition di CSS (hanya :focus outline) | BELUM terverifikasi |
| 11 | Loader / spinner berteks | Load | Tidak ada teks loader atau spinner yang terlihat — hanya frame putih kosong lalu layar hitam sebelum panel muncul | elemen #Preloader ADA di HTML mentah (overlay hitam layar penuh + progress bar .thumb scaleX(0)); tanpa teks loader dan tanpa aturan animasi/transisi di CSS | TIDAK ada |
| 12 | Pop-up selain cookie dialog | Load | Tidak ada pop-up lain selain cookie dialog yang muncul | 0 elemen dialog/pop-up lain di HTML mentah (satu-satunya role=dialog adalah #CMP cookie) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 6 gerakan. Belum teramati: 4 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §8. KOMPONEN & INTERAKSI

- Carousel maju satu proyek per langkah scroll (loop setelah proyek ke-22); cincin thumbnail bergeser antar tampilan; cookie dialog statis terbuka di semua halaman.
- Tautan "Archive" dan "Info & Contact", kontrol "Prev" / "Next", dan kontrol player TIDAK diklik — semuanya tercatat BELUM terverifikasi (lihat §8A).

## §9. SUBPAGE

- /pricing, /about, /blog, /contact, /careers — KELIMANYA presentasi 404 yang IDENTIK: layar hitam dengan disc bercahaya di tengah (kecil dan merah di frame pertama, tumbuh menjadi disc putih besar dengan rim oranye) + garis tengah "Sora Takahashi Press™ 404. Page not found Archive Info & Contact" + cookie dialog; TANPA H1; judul tab "Sora Takahashi Press". Disc dibangun sebagai lingkaran CSS yang tumbuh/berubah (panel statis dua keadaan + anotasi bahwa timing tidak diukur), BUKAN video.

## §10. FOOTER

- TIDAK ADA footer di homepage maupun di halaman 404. Tautan footer/legal hanya page text → TIDAK dibangun.

## §11. ALUR (FLOW)

- Pengunjung membuka https://soratakahashipress.example → redirect ke www → frame putih kosong, lalu layar hitam, lalu carousel proyek pertama → scroll memajukan satu proyek per langkah, loop setelah proyek ke-22 → membuka /pricing, /about, /blog, /contact, atau /careers langsung → halaman 404 disc bercahaya.

## §12. YANG BELUM PASTI

- Level-1 "Sora Takahashi Press™" hanya page-text-only → dibangun sebagai H1 + anotasi.
- Mekanisme render artwork (canvas / video / CSS) tidak terverifikasi → panel bergaya, bukan img atau video.
- Timing frame transisi (putih → hitam → panel) dan pertumbuhan disc 404 tidak diukur → anotasi.
- Teks artikel panjang, kontrol player ("00:00:00", "Play", "Pause", "Sound off", "Fullscreen", "Open details", "Prev", "Next", "Close"), link filter ("Film", "Image", "Video-Loop"), tautan footer/legal, dan "Sora Takahashi Press.Studio™" / "Sora Takahashi Press.Design™" / "IG" / "YT" / "hello@soratakahashipress.example" / "Volver" hanya page text → TIDAK dibangun.
