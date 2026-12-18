# SPESIFIKASI REPLIKA — Forma Lab Studio
# URL: https://formalabstudio.example
# JENIS SITUS: Company profile / landing page — perusahaan teater (multi-page)
# Tanggal observasi: 22 Nov 2026 (observasi live, desktop; research SiteInspire)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/design-prompts/siteinspire-research-2026-11-22.md (§5)
# dan ~/workspace/replika-website/siteinspire-fase-0-batch1-2026-11-22.md (§05).
# Tidak ada hex atau nama font yang dipublikasikan di sumber mana pun — jangan karang.

---

## 1. IDENTITAS
- Nama situs: Forma Lab Studio
- URL: https://formalabstudio.example
- JENIS SITUS: Company profile / landing page — perusahaan teater. Bukan toko, bukan blog, bukan portofolio, bukan SaaS.
- SiteInspire: published 11 November 2026. Categories: Big Type; Monochrome; Culture; Dance & Forma Lab Studio. Credits: KINFOLD — Branding & Identity. Tidak ada SiteInspire award yang ditampilkan untuk situs ini. Forma Lab Studio menyebut dirinya sendiri "award-winning Forma Lab Studio" di situsnya — itu klaim teater itu sendiri, bukan award SiteInspire.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN. Tidak ada login, paywall, atau langganan.
- Halaman utama (ditiru dulu): Homepage — https://formalabstudio.example
- Halaman 2: Shows & Tickets — /shows/ — dicapai dari menu atas "Shows & Tickets".
- Halaman 3: Visiting — /visiting/ — dicapai dari menu atas "Visiting".
- Halaman 4: About Us — /about-us/ — dicapai dari menu atas "About Us".
- Halaman 5: Donate / Support Us — /donate/ — dicapai dari menu atas "Support Us" dan dari tombol "Donate" di header; tautan "Donate" di section "Support Us" juga mengarah ke sana.
- Halaman pertunjukan: /shows/<slug>, mis. /shows/lumin/ (Lumin, 14 Feb–14 Mar 2027) — dicapai dari kartu pertunjukan di homepage dan dari halaman Shows & Tickets.
- "Discover Our Mission" adalah tautan dalam halaman / About — mengarah ke halaman About Us (tautan dalam halaman).
- Hierarki: Home → Shows & Tickets → Show detail; Home → Visiting / About Us / Support Us (saudara).
- Urutan replikasi: Homepage, lalu Shows & Tickets, lalu satu halaman pertunjukan (Lumin).
- Sifat konten: STATIS, diperbarui musiman (tanggal pertunjukan/tiket). Tidak ada harga live, stok, feed, atau data API yang teramati. Tidak ada video, audio, peta, 3D, atau embed yang teramati di homepage. Bahasa Inggris saja, tidak ada pengalih bahasa. Tidak ada toggle gelap/terang. Tema pink/terang.

## 3. PALET WARNA (perkiraan visual)
- Latar halaman: SATU ground dusty-pink datar di seluruh halaman ~#E8A7B8 (perkiraan) — warna ini menutupi seluruh halaman, dari hero sampai footer.
- Teks utama: hitam ~#111111 (perkiraan).
- Tombol "Donate": hitam ~#111111 (perkiraan), teks putih.
- Poster pertunjukan memasok warnanya sendiri (bukan warna halaman):
  - Lumin: sky blue ~#8FC3E8 (perkiraan) dengan cactus.
  - Lamoise New Works Festival: cream ~#F2E8D5 (perkiraan).
  - Untitled R*wr*te Th*s Play: merah ~#D92B2B (perkiraan) dengan lettering pink ~#F2A0C0 (perkiraan).
  - This Is Government: pucat ~#EDE8DC (perkiraan) dengan lettering hijau ~#5A7A4A (perkiraan).
- Tidak ada warna aksen lain yang teramati di halaman. Tidak ada hex yang dipublikasikan — semua nilai di atas adalah perkiraan visual dari deskripsi warna di catatan observasi.

## 4. TIPOGRAFI
- Dua keluarga font (tidak ada nama font yang dipublikasikan — jangan karang nama font):
  1. Display: face yang sangat condensed, heavy, black — dipakai untuk "Forma Lab Studio" (memenuhi lebar penuh) dan untuk judul pertunjukan.
  2. Isi: grotesque sans bold dan tight — dipakai untuk body copy, heading, dan navigasi, dengan kata kunci dalam berat yang lebih berat.
- Alignment: masthead memenuhi lebar penuh; mission statement rata kanan; navigasi rata kanan.
- Radius sudut: tidak teramati — tidak ada sudut membulat yang dicatat; desain datar (flat).
- Bayangan: tidak ada yang teramati (desain datar).
- Garis pemisah: tidak ada yang dicatat secara spesifik di observasi.

## 5. LAYOUT UMUM
- Satu ground dusty-pink datar di seluruh halaman; halaman adalah "flat poster" — satu bidang pink dengan tipe hitam.
- Header berada DI DALAM hero pink (bukan bar terpisah di atas latar lain).
- Masthead raksasa "Forma Lab Studio" memenuhi lebar penuh di bagian atas.
- Di bawah masthead: navigasi rata kanan + tombol "Donate" hitam.
- Section mengikuti dari atas ke bawah sesuai §6; kartu pertunjukan empat sebaris; kartu event empat sebaris.
- Lebar maksimum, padding sisi, dan jarak antar-section persis TIDAK TERCATAT di observasi — lihat §12.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Header (di dalam hero pink) — masthead "Forma Lab Studio" + navigasi + tombol "Donate"
2. Mission statement (blok rata kanan) + tautan "Discover Our Mission"
3. "On Stage at Forma Lab Studio" — empat kartu poster pertunjukan sebaris
4. "Events & Calls for Submission" — empat kartu event
5. Season 22 — "Season 22: Ungovernable" + tautan "Season Packages"
6. "Support Us" + tautan "Donate"
7. "Explore Past Shows" — daftar tautan teks polos
8. Footer — alamat + telepon + sosial + form newsletter + tautan donasi tax-deductible
Halaman Shows & Tickets (/shows/): isi detail section TIDAK TERCATAT di observasi — lihat §12.
Halaman pertunjukan Lumin (/shows/lumin/): isi detail section TIDAK TERCATAT di observasi selain judul, tanggal, dan penulis — lihat §12.

## 7. PER SECTION
### 7.1 Header (di dalam hero pink)
- Masthead raksasa: "Forma Lab Studio" — display face sangat condensed, heavy, black, memenuhi lebar penuh.
- Di bawah masthead, rata kanan: navigasi "Shows & Tickets / Visiting / About Us / Support Us" (urutan persis itu) dan tombol "Donate" hitam.
- Href menu (dari Fase 0): Shows & Tickets → /shows/; Visiting → /visiting/; About Us → /about-us/; Support Us → /donate/; tombol "Donate" → /donate/.
- Tidak ada: logo gambar terpisah, kolom pencarian, ikon keranjang/akun, pengalih bahasa, jam live.

### 7.2 Mission statement (blok rata kanan)
- Teks, verbatim, berurutan:
  - "AWARD-WINNING Forma Lab Studio. UNAPOLOGETICALLY BOLD for voices that refuse to be silenced."
  - "Forma Lab Studio champions women+ and gender-expansive artists, bringing powerful, provocative stories to the Valmarin stage."
- "women+" adalah singkatan dengan tooltip yang menjelaskan istilahnya (isi tooltip TIDAK TERCATAT di observasi — lihat §12).
- Tautan bergaris bawah: "Discover Our Mission" (tautan dalam halaman / About).

### 7.3 "On Stage at Forma Lab Studio" — empat kartu poster pertunjukan sebaris
- Judul section persis: "On Stage at Forma Lab Studio".
- Pola kartu: poster (gambar) + judul pertunjukan + tanggal + penulis (bila tercatat). Tiap kartu adalah tautan ke halaman pertunjukan.
- Kartu 1 — *Lumin* — 14 Feb–14 Mar 2027, by Ella Gibbard; poster cactus / sky-blue.
- Kartu 2 — *Lamoise New Works Festival* — 9–11 Apr 2027, Third Edition; poster cream.
- Kartu 3 — *Untitled R*wr*te Th*s Play* — 2 May–6 Jun 2027, by Kira Leeds; poster merah dengan lettering pink.
- Kartu 4 — *This Is Government* — 27 Sep–25 Oct 2026, by Nora Kessling; poster pucat dengan lettering hijau.
- Ejaan judul kartu 3 persis seperti tercatat: "Untitled R*wr*te Th*s Play" — jangan "diperbaiki" atau dilengkapi.
- Urutan tanggal kartu TIDAK kronologis (kartu 4, This Is Government, Sep–Okt 2026, adalah yang paling awal) — jangan diurutkan ulang.

### 7.4 "Events & Calls for Submission" — empat kartu event
- Judul section persis: "Events & Calls for Submission".
- Pola kartu: label kategori + judul event + tanggal dan jam.
- Kartu-kartu yang tercatat:
  - Beginner Adult Acting Class — 23 Nov 2026, 6:30pm; dan 23 Nov 2026–11 Jan 2027, 6:30–8pm. Label kategori: "classes".
  - Stand Up Comedy Class — 1 Dec 2026, 6:00pm. Label kategori: "classes".
  - Very Beary Nutcracker — puppet show by Kate Fenwick — 6 Dec 2026, 2:00pm and 4:00pm. Label kategori: "puppet show".
- KONFLIK CATATAN (lihat §12): observasi menyebut "empat kartu event" tetapi hanya tiga event yang dinamai; Beginner Adult Acting Class tercatat dengan dua entri tanggal — apakah itu dua kartu terpisah atau satu kartu dengan dua tanggal TIDAK JELAS dari catatan.

### 7.5 Season 22
- Judul: "Season 22: Ungovernable".
- Teks, verbatim: "Forma Lab Studio's Season 22, 'Ungovernable', explores what happens when we ask the questions they don't want us to ask. Season 22 runs from October 2026 to June 2027."
- Tautan: "Season Packages".

### 7.6 "Support Us"
- Judul section persis: "Support Us".
- Teks, verbatim (terpotong di catatan observasi — elipsis adalah bagian dari catatan, bukan karangan): "When you donate to Forma Lab Studio, you support our mission to create more diverse and honest images of women+…"
- Tautan: "Donate".

### 7.7 "Explore Past Shows"
- Judul section persis: "Explore Past Shows".
- Daftar tautan teks polos, berurutan:
  - Little Women & Our Dear Dead Drug Lord
  - Man and Moon
  - Yoga Play
  - Cry It Out
  - The Chronicles of Kalki
  - Birds of North America
- URL tujuan tiap tautan TIDAK TERCATAT di observasi — lihat §12.

### 7.8 Footer
- Teks alamat dan telepon, verbatim: "Forma Lab Studio, 66 Lantern Row Suite N, Valmarin, VM 00115, (555) 010-7620".
- Sosial media: Instagram, Facebook, YouTube, X.
- Form newsletter — teks pengantar, verbatim: "Be the first to hear about new seasons, shows, and events from Forma Lab Studio."
  - Field, berurutan: Email, First Name, Last Name, Postal Code.
  - Tombol: "Sign Up!".
  - Dilayani a mailing-list service.
- Tautan donasi tax-deductible (teks persis tautan TIDAK TERCATAT — lihat §12).
- Baris copyright TIDAK TERCATAT di observasi — lihat §12.

## 8. KOMPONEN & INTERAKSI
- Masthead full-width: statis, bukan tautan yang dicatat (perilaku klik masthead TIDAK TERCATAT — lihat §12).
- Navigasi: tautan teks biasa + tombol "Donate" hitam. Tidak ada dropdown/mega-menu yang teramati. Tidak ada menu hamburger yang tercatat di desktop.
- Tooltip "women+": singkatan dengan tooltip yang menjelaskan istilahnya — interaksi hover; isi tooltip TIDAK TERCATAT.
- Kartu pertunjukan: kartu poster yang menaut ke halaman pertunjukan. Bukan carousel — keempat kartu tampil sebaris sekaligus.
- Kartu event: kartu statis dengan label kategori, tanggal, dan jam. Bukan carousel, bukan accordion.
- Form newsletter: field Email, First Name, Last Name, Postal Code + tombol "Sign Up!" — dilayani a mailing-list service. Pesan sukses/error TIDAK TERCATAT. Tidak ada form yang dikirim saat observasi.
- Animasi: MINIMAL di homepage — halaman adalah flat poster; interaksi terbatas pada tautan, tooltip "women+", dan form newsletter. Poster adalah "visual event"-nya.

### §8A ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 12 gerakan. Belum teramati: 5 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Tooltip "women+" muncul | hover | Singkatan "women+" menampilkan tooltip yang menjelaskan istilahnya saat di-hover; isi tooltip tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover "women+", catat apakah tooltip muncul dan isi tooltip |
| 2 | Poster pertunjukan termuat bertahap | page load | Dua dari empat poster (Lumin, dan satu lagi) dilaporkan "loading was incomplete" di capture pertama dan ter-render sebagai pink kosong; keempat poster (Lumin, Lamoise New Works Festival, Untitled R*wr*te Th*s Play, This Is Government) ter-decode di observasi berikutnya; tidak ada teks error | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 3 | Isi tooltip "women+" | hover | Isi penjelasan di dalam tooltip tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: hover "women+", catat isi tooltip |
| 4 | Hover animation pada kartu pertunjukan | hover | Hover poster "Lumin" → tidak ada perubahan terlihat: poster tidak zoom, tidak ada overlay, judul/tanggal tidak berubah | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 5 | Scramble/glitch pada teks | auto | Tidak ada scramble/glitch yang teramati di homepage; hero pixel-identik selama ~8,6 detik | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 6 | Count-up/odometer | auto | Tidak ada count-up yang teramati di homepage; hero pixel-identik selama ~8,6 detik | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 7 | Video yang terputar di homepage | auto | Tidak ada video yang terputar; tidak ada video atau canvas di halaman | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 8 | Perilaku klik masthead "Forma Lab Studio" | klik | Apakah masthead menaut ke homepage tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik masthead, catat tujuannya |
| 9 | Respons form newsletter setelah submit | klik | Pesan sukses/error setelah "Sign Up!" diklik tidak tercatat; tidak ada form yang dikirim saat observasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: isi dan kirim form newsletter, catat responsnya |
| 10 | Hero statis (tidak ada gerakan) | none | Hero (bidang salmon-pink, wordmark raksasa Forma Lab Studio, nav, "AWARD-WINNING Forma Lab Studio. UNAPOLOGETICALLY BOLD…"): frame pertama dan terakhir selama ~8,6 detik pixel-identik — tidak ada yang bergerak | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |
| 11 | Scroll reveals (On Stage at Forma Lab Studio, Events & Calls for Submission, Season 22: Ungovernable, Support Us, Explore Past Shows) | scroll | Section tiba pada state akhir; tidak ada fade/slide-in yang tertangkap | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll perlahan section demi section, catat fade/slide-in bila ada |
| 12 | Header sticky transparan (catatan rendering, bukan animasi) | scroll | Header ("Forma Lab Studio" + Shows & Tickets / Visiting / About Us / Support Us / Donate) transparan: teks halaman yang di-scroll terlihat menembus/di belakangnya — mis. "Discover Our Mission" ghosted di belakang nav, dan teks event terlihat lewat area header | tidak tercatat | Terverifikasi — observasi live 23 Nov 2026 |

- Render live: dua dari empat poster pertunjukan awalnya gagal dimuat ("loading was incomplete" di cek gambar browser) dan ter-render sebagai pink kosong, lalu keempat poster ter-decode beberapa detik kemudian saat page load (bukan setelah scroll — klaim pemicu scroll di §8A lama tidak terkonfirmasi observasi 23 Nov 2026). SiteInspire capture menunjukkan hero pink dengan keempat poster.
- State komponen: loading state teramati (poster masuk bertahap/setelah scroll). Empty/no-data state, error state, disabled state, hover state sistematis, filter/sort/search, pagination/load more/infinite scroll: TIDAK ADA / tidak teramati di situs ini.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini. Satu-satunya alur adalah navigasi: klik menu → halaman tujuan; klik kartu pertunjukan → halaman pertunjukan; klik "Donate" → /donate/; isi form newsletter → (pengiriman tidak diuji saat observasi).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Diamati hanya di DESKTOP (ukuran viewport persis TIDAK TERCATAT di observasi). Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari desktop. (Tidak ada menu hamburger yang teramati di ukuran desktop; apakah muncul di mobile BELUM TERVERIFIKASI.)

## 11. YANG TIDAK ADA
- Tidak ada loader/preloader yang teramati di homepage.
- Tidak ada tombol CTA di hero selain tombol "Donate" di header.
- Tidak ada popup, modal, atau banner persetujuan cookie yang teramati selama kunjungan.
- Tidak ada keranjang, checkout, harga jual, atau akun/login.
- Tidak ada pagination, "load more", atau infinite scroll; tidak ada filter/sort/search; tidak ada video player, audio, peta, penampil 3D, atau embed sosial; tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tidak ada komentar; tidak ada widget chat; tidak ada tombol "back to top" yang teramati.
- Tidak ada form selain form newsletter di footer.
- Tidak ada harga tiket yang tercatat di observasi homepage (tanggal pertunjukan ada, harga tidak).

## 12. YANG BELUM PASTI
- Isi halaman Shows & Tickets (/shows/), Visiting (/visiting/), About Us (/about-us/), dan Donate (/donate/) — TIDAK TERCATAT di observasi; hanya URL dan jalur navigasinya yang diketahui dari Fase 0. Replika halaman-halaman ini hanya bisa dibangun dari fakta yang sudah terverifikasi (header, footer, kartu pertunjukan) — sisanya ditandai sebagai belum terverifikasi, jangan dikarang.
- Isi halaman pertunjukan Lumin (/shows/lumin/) selain judul "Lumin", tanggal "14 Feb–14 Mar 2027", penulis "by Ella Gibbard", dan deskripsi poster (cactus/sky-blue) — TIDAK TERCATAT (sinopsis, harga tiket, jam pertunjukan, pemeran, venue tidak diketahui).
- KONFLIK JUMLAH KARTU EVENT: observasi menyebut "empat kartu event" tetapi hanya tiga event yang dinamai (Beginner Adult Acting Class, Stand Up Comedy Class, Very Beary Nutcracker). Beginner Adult Acting Class tercatat dengan dua entri tanggal ("23 Nov 2026, 6:30pm" dan "23 Nov 2026–11 Jan 2027, 6:30–8pm") — kemungkinan keempat kartu itu adalah dua kartu Beginner (satu per entri tanggal) + dua kartu lainnya, tetapi ini TIDAK TERKONFIRMASI dari catatan. Jangan mengarang kartu keempat; perlu cek ulang di situs asli.
- KONFLIK §8A (revisi 23 Nov 2026, observasi live batch 6): klaim lama "poster muncul hanya setelah scroll" TIDAK terkonfirmasi — loading poster terjadi saat page load (dua poster "loading was incomplete" di capture pertama, keempat ter-decode beberapa detik kemudian); pemicu §8A baris 2 dikoreksi dari scroll menjadi page load. Klaim lama tooltip "women+" sebagai "Terverifikasi (sumber: riset)" diturunkan menjadi BELUM TERAMATI karena hover tooltip tidak diuji di observasi live 23 Nov 2026.
- BARU 23 Nov 2026 (observasi live batch 6): hero sepenuhnya statis (frame pertama dan terakhir ~8,6 detik pixel-identik); hover poster "Lumin" tanpa efek apa pun (tanpa zoom/overlay); tidak ada scramble/glitch, count-up, video, atau canvas di homepage; header sticky TRANSPARAN — teks halaman yang di-scroll terlihat menembus/di belakang nav (mis. "Discover Our Mission" ghosted di belakang nav). Scroll reveals tidak tertangkap (status: tidak teramati di sini, bukan bukti tidak ada).
- Isi tooltip "women+" — TIDAK TERCATAT; hanya keberadaan tooltip yang diketahui.
- Teks lengkap section "Support Us" — catatan terpotong di "women+…" (elipsis dari catatan observasi); kelanjutan kalimat TIDAK TERCATAT.
- Teks persis tautan donasi tax-deductible di footer — TIDAK TERCATAT.
- Baris copyright footer — TIDAK TERCATAT (tidak ada "© …" yang dicatat di observasi).
- URL tujuan tautan "Explore Past Shows" — TIDAK TERCATAT.
- Perilaku klik masthead "Forma Lab Studio" (apakah menaut ke homepage) — TIDAK TERCATAT.
- Label kategori tiap kartu event — hanya "classes" dan "puppet show" yang tercatat secara umum; pemetaan label ke tiap kartu (selain Very Beary Nutcracker = "puppet show") TIDAK TERKONFIRMASI penuh.
- Lebar maksimum, padding sisi, jarak antar-section, ukuran font persis, dan posisi elemen persis — TIDAK TERCATAT di observasi; replika memakai perkiraan yang masuk akal dari deskripsi dan mencatatnya di laporan verifikasi.
- Layout tablet/mobile — belum terverifikasi.
- Href sosial media (Instagram, Facebook, YouTube, X) — TIDAK TERCATAT.
- Foto/poster berhak cipta: keempat poster pertunjukan tidak bisa disalin mentah — replika memakai pengganti (bidang warna + judul sesuai deskripsi warna poster) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Halaman di balik login/paywall: tidak ada — tidak ada halaman seperti itu di situs ini.
- Konten dinamis: tanggal pertunjukan/tiket adalah snapshot 22 Nov 2026 — di replika dibangun dengan data yang teramati saat observasi dan dicatat di laporan verifikasi bahwa nilainya adalah snapshot, bukan live.
