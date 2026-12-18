# SPESIFIKASI REPLIKA — NightRun 18
# URL: https://nightrun18.example
# JENIS SITUS: Company profile / landing page untuk aplikasi kamera instan (FlipPhone Duo) — efektif SATU halaman di bawah situs induk Hearthside Apps
# Tanggal observasi: 22 Nov 2026
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: onepagelove-research-2-2026-11-22.md section "=== 7. NightRun 18 ===" (observasi
# live Fase 1) + onepagelove-fase-0-batch2-2026-11-22.md entri 7 (Fase 0).

---

## 1. IDENTITAS
- Nama situs: NightRun 18 (oleh Hearthside Apps)
- URL: https://nightrun18.example
- JENIS SITUS: Company profile / landing page untuk aplikasi kamera instan — aplikasi untuk memotret film pack, mengumpulkan kenangan bersama, dan membuat film kustom (FlipPhone Duo). Bukan toko, bukan blog, bukan portofolio, bukan SaaS.
- Judul halaman: tidak tercatat verbatim dalam observasi.
- Tanggal observasi: 22 Nov 2026
- Teknologi (menurut the gallery): js, a React framework, a WebGL library. Typefaces (menurut the gallery): a system sans, a heavy display serif, a neo-grotesque sans.

## 2. PETA SITUS
- Arsitektur: efektif SATU HALAMAN, di bawah situs induk Hearthside Apps. Navigasi utama berupa anchor dalam halaman. Tidak ada login, paywall, atau langganan.
- Halaman utama (ditiru — satu-satunya halaman): Homepage — https://nightrun18.example — hero + 3D section + Features + Film Packs + Photo Booth + Collage + Limited Edition + reviews + final CTA + footer.
- Navigasi utama (anchor dalam halaman, menurut Fase 0): Features #features, Film Packs, Create, About, Download — semua di index.html. Href persis tiap anchor tidak terverifikasi satu per satu, kecuali #features.
- Footer menambah: Privacy Policy, Terms of Service, Cookies, Contact (URL tidak terverifikasi dari homepage — TIDAK dibangun sebagai halaman pada pass ini; tautan footer di replika memakai href "#" dan dicatat di section 12).
- Tautan eksternal: "Hearthside Apps home" mengarah ke situs induk Hearthside Apps; "NightRun 18 on Photogram" dan "NightRun 18 on ClipTok" (URL tidak tercatat verbatim).
- Hierarki: homepage satu-satunya halaman yang direplikasi.
- Sifat konten: STATIS (copy marketing tetap). Tidak ada harga live, stok, feed, atau data API. Tidak ada video, audio, atau peta. Ada penampil 3D (a WebGL library) yang tidak pernah tampil saat observasi ("Loading the model…"). Bahasa: Inggris saja, tidak ada pengalih bahasa. Ada toggle terang/gelap ("Toggle light and dark", ikon bulan).

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: krem hangat / off-white ~#FAF3E7 (perkiraan)
- Teks utama: hitam ~#111111 (perkiraan)
- Tombol "Download": hitam ~#111111 dengan teks putih
- Label "SHOOT LIKE REAL FILM": ungu ~#7B4FD0 (perkiraan)
- Bar multi-warna tipis di atas wordmark: ungu, hijau, kuning, merah ~#7B4FD0 / #4CAF50 / #F2C200 / #E23B3B (perkiraan, urutan seperti tercatat)
- Garis bawah (underline) nav aktif "Film Packs": merah ~#E23B3B (perkiraan)
- Foto instant-print dan film pack: leopard-print, gaya 80-an, polka-dot (hanya tercatat dari data halaman, tidak terlihat render).
- Mode gelap: tidak terverifikasi tampilannya (toggle tidak diuji) — lihat section 12.

## 4. TIPOGRAFI
- Display: serif besar, BERAT (heavy), rapat (tight) — dipakai untuk headline hero "The instant camera you'll never run out of." dan "Every pack starts with just 8 shots." (menurut the gallery: a heavy display serif).
- Isi: sans-serif biasa (plain) — dipakai untuk paragraf isi (menurut the gallery: a system sans dan a neo-grotesque sans).
- Label kecil: huruf kapital semua (uppercase), ukuran kecil — dipakai untuk label section ("SHOOT LIKE REAL FILM", "MADE FOR THE FLIPPHONE DUO", "PHOTO BOOTH", "COLLAGE", "LIMITED EDITION FILM").
- Wordmark header: sans-serif kapital semua dengan tracking lebar — "N I G H T R U N" (huruf berjarak lebar).
- Tidak ada nama font yang terverifikasi dari stylesheet — nama font di atas berasal dari halaman detail the gallery, bukan dari stylesheet situs.
- Radius sudut: kartu bento dan kartu film membulat sedang; tidak ada pengukuran persis yang tercatat.
- Bayangan: tidak tercatat secara spesifik dalam observasi.

## 5. LAYOUT UMUM
- Satu halaman panjang dengan latar krem hangat; section-section mengikuti urutan vertikal dari atas ke bawah.
- Header: sticky, satu baris — logo "C" melingkar kiri, wordmark "NightRun 18" dengan bar multi-warna di atasnya, navigasi tengah, tombol "Download" hitam, tombol toggle terang/gelap (ikon bulan) di tepi kanan.
- Konten memakai grid bento untuk section Features.
- Footer: latar krem yang sama, berisi wordmark, copyright, tautan legal, dan tautan sosial.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Header (sticky) — logo "C", wordmark "NightRun 18" + bar multi-warna, nav, tombol "Download", toggle terang/gelap
2. Hero — headline + sub-teks + dua tombol store
3. 3D section — "MADE FOR THE FLIPPHONE DUO" + teks + penampil model 3D
4. Features (bento grid) — "SHOOT LIKE REAL FILM" + checklist + 3 kartu + Photo Booth + Collage + Limited Edition
5. Reviews — 3 ulasan bintang 5
6. Final CTA — "Your moments deserve to be instant." + teks (dengan typo asli) + dua tombol store
7. Footer — wordmark + copyright + tautan legal + tautan sosial

## 7. PER SECTION
### 7.1 Header (sticky, satu baris)
- Kiri: logo melingkar "C" (logo Hearthside Apps).
- Tengah-kiri: wordmark "NightRun 18" (kapital semua, tracking lebar) dengan bar multi-warna tipis di atasnya (ungu, hijau, kuning, merah).
- Navigasi, berurutan: "Features", "Film Packs", "Create", "About". "Film Packs" bergaris bawah merah di screenshot (nav aktif saat scroll).
- Kanan: tombol hitam "Download", dan tombol "Toggle light and dark" (ikon bulan) di tepi paling kanan.
- Perilaku nav: garis bawah (underline) berpindah mengikuti posisi scroll (teramati berpindah ke "Film Packs" saat scroll).
- Tidak ada: kolom pencarian, pengalih bahasa, hamburger, keranjang yang tercatat.

### 7.2 Hero
- Headline (serif besar, heavy, tight, verbatim): "The instant camera you'll never run out of."
- Sub-teks (verbatim): "Shoot real 8 NightRun 18 film packs, collect memories together and create your own custom film."
- Tombol: "Download on the App Market" dan "Get it on Play Market" (badge-nya masih loading saat observasi).
- Gambar hero: kolase telepon/instant-print (6 gambar) — masih "pending" setelah menunggu 6 detik dan TIDAK PERNAH muncul saat observasi. Gambar ini hanya terverifikasi dari data halaman dan deskripsi the gallery, bukan dari render. Di replika diganti pengganti (bingkai instant-print kosong / blok warna) dan dicatat sebagai perbedaan.
- TIDAK ADA tombol lain di hero yang tercatat.

### 7.3 3D section
- Label (verbatim): "MADE FOR THE FLIPPHONE DUO"
- Judul (verbatim): "Fold it shut. Shoot. Open it up."
- Teks (verbatim): "Closed, the cover screen is an instant camera you can shoot with one hand."
- Penampil model 3D: selama observasi section ini TETAP menampilkan "Loading the model…" — model 3D tidak pernah tampil. Di replika, section ini dibangun sebagai placeholder sesuai observasi: area penampil dengan teks "Loading the model…" — JANGAN mengarang model 3D yang tidak pernah terlihat.
- Animasi lipat (fold) 3D hanya terverifikasi dari data halaman dan deskripsi the gallery, bukan dari render — lihat section 12.

### 7.4 Features (bento grid)
- Label (verbatim, ungu): "SHOOT LIKE REAL FILM"
- Judul (verbatim): "Every pack starts with just 8 shots."
- Paragraf (verbatim): "Load a film pack, watch the counter tick down and think before you press the shutter. Just like shooting real instant film."
- Checklist (verbatim, berurutan):
  - "Real 8 NightRun 18 film packs"
  - "Double exposure feature"
  - "Vintage camera controls"
  - "Beautiful instant frames"
  - "Flash with photo"
  - "Front & rear cameras"
- Tiga kartu (verbatim):
  - "Collect Film packs. — Load classic Colour 600, B&W and limited edition packs. New releases every season."
  - "Create your own film. — Design your own instant frames, adjust colours, grain, saturation and share your creations."
  - "One camera. Everyone shoots. — Create a shared album and invite friends. Everyone can add photos to the same album."
- Kartu "PHOTO BOOTH" (verbatim): "PHOTO BOOTH — Four shots. Endless personalities. — Pose, laugh, pull faces and print your own classic photo booth strips."
- Kartu "COLLAGE" (verbatim): "COLLAGE — Nine frames. One memory. — Take nine individual instant photos that combine into one large collage."
- Kartu "LIMITED EDITION FILM" (verbatim): "LIMITED EDITION FILM — New film drops to keep you going. — From Halloween to Christmas and everything in between. Keep your collection fresh." (dengan pack leopard-print, 80-an "coming soon", dan polka-dot — hanya tercatat dari data halaman, tidak terlihat render).
- Sebagian besar foto kartu bento juga pending/kosong di screenshot — hanya teks yang terverifikasi penuh.

### 7.5 Reviews
- Ketiga ulasan bertanda "Rated 5 out of 5".
- Ulasan 1 (verbatim, TERPOTONG di data — tulis apa adanya dengan penanda terpotong, jangan lengkapi): "Shared Albums! — I've been looking for a camera app like this for ages. My favourite part is the shared albums! I hav… [terpotong di data observasi]" — Reviewer A
- Ulasan 2 (verbatim): "Fun photos app — I find this app quite fun. I can't explain it. It's cute and I love the custom films." — Reviewer B
- Ulasan 3 (verbatim): "Love the film packs — Great instant camera, really love the custom film packs. Make more please!" — Reviewer C
- Gambar bintang/ulasan juga pending/kosong di screenshot.

### 7.6 Final CTA
- Judul (verbatim): "Your moments deserve to be instant."
- Paragraf (verbatim, TYPO ASLI — JANGAN diperbaiki): "Donwload NightRunn 18 and start creating your instant memories today."
- Tombol: "Download on the App Market" dan "Get it on Play Market".

### 7.7 Footer
- Wordmark (verbatim): "NightRun 18"
- Copyright (verbatim): "2026 NightRun 18 App, All rights reserved."
- Tautan legal (verbatim, berurutan seperti tercatat): "Privacy Policy", "Terms of Service", "Cookies", "Contact".
- Tautan sosial (verbatim): "NightRun 18 on Photogram" dan "NightRun 18 on ClipTok".
- Tidak ada tanggal, alamat, atau kredit lain di footer yang tercatat.

## 8. KOMPONEN & INTERAKSI
- Header sticky dengan toggle terang/gelap ("Toggle light and dark", ikon bulan) — toggle TIDAK diuji saat observasi, jadi tampilan mode gelap tidak terverifikasi. Di replika, toggle dibangun (mengubah latar ke gelap) dan dicatat sebagai perilaku yang belum terverifikasi.
- Nav underline: garis bawah berpindah mengikuti posisi scroll (teramati di "Film Packs").
- Kartu bento: fade/slide masuk saat scroll (kartu fitur ketiga tampak pudar/abu di tengah animasi dalam satu screenshot).
- Penampil 3D: tetap di "Loading the model…" selama observasi — model tidak pernah tampil.
- Tombol store: tautan tidak diikuti saat observasi.
- State komponen: loading state teramati (hero collage pending; 3D "Loading the model…"; badge store masih loading). Empty/no-data state: tidak ada di situs ini. Error state: tidak ada di situs ini. Hover state: tidak diverifikasi sistematis. Active/selected state: teramati di nav (underline merah di "Film Packs"). Filter/sort/search: tidak ada di situs ini. Pagination/load more/infinite scroll: tidak ada di situs ini.

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 11 gerakan. Belum teramati: 5 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Kartu bento fade/slide masuk | scroll | Kartu fade/slide masuk saat scroll (kartu fitur ketiga tampak pudar/abu di tengah animasi dalam satu screenshot) | tidak tercatat | Terverifikasi (sumber: riset) |
| 2 | Nav underline berpindah | scroll | Garis bawah berpindah mengikuti posisi scroll (teramati di "Film Packs") | tidak tercatat | Terverifikasi (sumber: riset) |
| 3 | Model 3D selesai loading ("Loading the model…" hilang) | load | Catatan "Loading the model…" ada di data halaman pada tampilan pertama untuk model 3D phone dan hilang setelah rest 5 detik — model selesai loading selama rest; hero terlihat lengkap dan bisa dipakai seketika, tanpa preloader text/logo/counter | tidak tercatat | Terverifikasi (observasi 23 Nov 2026, batch 31) |
| 4 | Hero langsung bisa dipakai, tanpa preloader | load | Tab langsung terbuka ke halaman yang bisa dipakai ("NightRun 18", nav, headline "The instant camera you'll never run out of.", tombol store, mockup phone dengan foto); durasi load tidak tercatat | tidak tercatat | Terverifikasi (observasi 23 Nov 2026, batch 31) |
| 5 | Hero diam (tanpa gerakan kontinu) | rest | Dua screenshot berjarak 5 detik menunjukkan hero yang sama — tanpa video autoplay, marquee, drift, counter, atau rotasi | tidak tercatat | Terverifikasi (observasi 23 Nov 2026, batch 31) |
| 6 | Header sticky mendapat shadow | scroll | Header mendapat shadow dan tetap terlihat setelah scroll pertama | tidak tercatat | Terverifikasi (observasi 23 Nov 2026, batch 31) |
| 7 | Phone 3D pinned di tengah, "Scroll to open" | scroll | Scroll 1 halaman: mockup phone pinned di tengah dengan teks "Scroll to open" | tidak tercatat | Terverifikasi (observasi 23 Nov 2026, batch 31) |
| 8 | Phone 3D terlipat terbuka (unfold) | scroll | Scroll 2 halaman: phone terlipat terbuka — dua layar berdampingan, layar kiri cover kamera ("8:14", shutter merah, counter "8"), layar kanan inner screen ("8:16", gelap) | tidak tercatat | Terverifikasi (observasi 23 Nov 2026, batch 31) |
| 9 | Phone 3D berotasi ke landscape (photo roll + viewfinder) | scroll | Scroll 3 halaman: phone berotasi ke landscape — layar kiri kini photo roll ("My Photos / Photo Booth / Shared Albums", grid foto, "Share to Photogram"), layar kanan viewfinder kamera ("NightRun 18", foto wanita, shutter merah, counter "8"); setiap langkah scroll mengubah lipatan/rotasi phone; tidak ada scroll-jacking di luar sekuens pinned yang digerakkan scroll ini | tidak tercatat | Terverifikasi (observasi 23 Nov 2026, batch 31) |
| 10 | Hover nav "Features" underline merah | hover | Hover "Features" di nav atas menggarisbawahinya merah; tidak ada perubahan nav lain yang terlihat | tidak tercatat | Terverifikasi (observasi 23 Nov 2026, batch 31) |
| 11 | Toggle terang/gelap ke dark mode | klik | Klik "Toggle light and dark" mengganti seluruh halaman ke dark mode dalam frame — latar gelap, teks putih, tombol "Download" putih, ikon toggle dikelilingi merah di kanan atas; terlihat seketika dalam frame | tidak tercatat | Terverifikasi (observasi 23 Nov 2026, batch 31) |
| 12 | Klaim lama: model 3D "tidak pernah tampil" / tetap "Loading the model…" | load | Klaim observasi 22 Nov bahwa model tidak pernah tampil | tidak tercatat | TIDAK terverifikasi di observasi 23 Nov 2026 — catatan "Loading the model…" hilang setelah rest 5 detik, model selesai loading selama rest |
| 13 | Drag/rotasi model 3D phone secara langsung | drag | Belum dicoba | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: drag/rotasi model 3D phone secara langsung, catat apakah model berputar dan bagaimana responsnya |
| 14 | Counter "8 shots" berkurang saat memotret | klik (shutter) | Tidak ada NightRun 18 yang diambil saat observasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ambil satu NightRun 18, catat apakah counter "8" berkurang dan bagaimana animasinya |
| 15 | Animasi section di bawah fold | scroll | Section "Every pack starts with just 8 shots.", "Collect Film packs.", "Create your own film.", "One camera. Everyone shoots.", "Four shots. Endless personalities.", "Nine frames. One memory.", dan reviews tidak teramati kecuali yang terdaftar di atas | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll ke tiap section bawah fold, catat reveal/animasi tiap section |
| 16 | Tautan store ("Download on the App Market" / "Get it on Play Market") | klik | Tautan tidak diklik (aturan tanpa install) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tautan store, catat tujuannya |
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini. Satu-satunya alur: klik nav → scroll ke section; klik tombol "Download" / store → App Market / Play Market (tidak diikuti); klik toggle terang/gelap → ganti tema (tidak diuji); klik tautan footer → halaman legal / sosial (URL tidak terverifikasi).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Ukuran viewport observasi tidak tercatat dalam berkas observasi. Layout desktop, tablet, dan mobile BELUM TERVERIFIKASI secara terpisah — jangan asumsikan layout mobile dari layout desktop. (Tidak ada menu hamburger yang tercatat di observasi; apakah muncul di mobile BELUM TERVERIFIKASI.)

## 11. YANG TIDAK ADA
- Tidak ada form apa pun di homepage (tidak ada form kontak, kotak pencarian, signup newsletter, form login).
- Tidak ada popup, modal, atau banner persetujuan cookie yang tercatat selama kunjungan. (Tautan footer "Cookies" ada, tapi tidak ada banner yang tercatat.)
- Tidak ada newsletter, langganan, akun/login, keranjang, checkout, atau harga jual yang tercatat.
- Tidak ada pagination, "load more", atau infinite scroll; tidak ada filter/sort/search; tidak ada video player, audio, atau peta; tidak ada pengalih bahasa; tidak ada komentar; tidak ada widget chat; tidak ada tombol "back to top" yang tercatat.
- Checklist Fase 0 yang tidak ada: empty/no-data state, error state, disabled state, filter/sort/search, pagination/load more/infinite scroll — semuanya tidak ada di situs ini.

## 12. YANG BELUM PASTI
- KONFLIK (observasi 23 Nov 2026, batch 31): klaim lama bahwa model 3D "tidak pernah tampil" / tetap "Loading the model…" DIBANTAH — catatan "Loading the model…" hilang setelah rest 5 detik, model selesai loading selama rest. Phone 3D tidak sepenuhnya hadir pada saat load meski hero terlihat lengkap. Toggle terang/gelap kini TERVERIFIKASI (dark mode: latar gelap, teks putih, tombol "Download" putih) dan sekuens scroll phone 3D (pinned "Scroll to open" → unfold dua layar → rotasi landscape photo roll + viewfinder) kini TERVERIFIKASI; lihat §8A baris 3 dan 6–11.

- Gambar hero (kolase telepon/instant-print, 6 gambar) — tidak pernah render saat observasi; hanya terverifikasi dari data halaman dan deskripsi the gallery. Replika memakai pengganti dan mencatatnya sebagai perbedaan.
- Penampil 3D — tetap "Loading the model…" selama observasi; model 3D dan animasi lipatnya tidak pernah terlihat. Replika memakai placeholder "Loading the model…" sesuai observasi.
- Foto-foto kartu bento, artwork film pack (leopard-print, 80-an "coming soon", polka-dot), dan gambar bintang/ulasan — sebagian besar pending/kosong di screenshot; hanya teks yang terverifikasi.
- Teks lengkap ulasan pertama — terpotong di data ("I hav…") dan tidak terbaca penuh. Jangan lengkapi; tulis apa adanya dengan penanda terpotong.
- Tampilan mode gelap — toggle terang/gelap tidak diuji; warna dan layout mode gelap tidak terverifikasi.
- Tautan store (App Market / Play Market) — tidak diikuti; URL tidak tercatat.
- URL halaman legal footer (Privacy Policy, Terms of Service, Cookies, Contact) — tidak terverifikasi dari homepage; halaman-halaman itu TIDAK dibangun pada pass ini.
- URL tautan sosial Photogram/ClipTok — tidak tercatat verbatim.
- Href persis anchor nav (Film Packs, Create, About, Download) — hanya #features yang terverifikasi polanya dari Fase 0; sisanya mengikuti pola anchor dalam halaman.
- Layout tablet/mobile — belum terverifikasi.
- Foto/gambar berhak cipta: foto instant-print, artwork film pack, dan gambar produk tidak bisa disalin mentah — replika memakai pengganti yang paling mirip (bingkai instant-print kosong / blok warna / pola) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Konten dinamis: tidak ada elemen live yang tercatat di situs ini (tidak ada jam live, harga live, atau feed).
