# SPESIFIKASI REPLIKA — BeaconStack Collective
# URL: https://beaconstackcollective.example
# JENIS SITUS: Company profile / landing page (robot pengantar trotoar)
# Tanggal observasi: 22 Nov 2026 (Lapa research 14:51–15:04 WIB; Fase 0 19:06–19:09 WIB, desktop)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: design-prompts/lapa-research-2026-11-22.md (§7) + replika-website/lapa-fase-0-batch1-2026-11-22.md (§7).
# Tidak ada observasi live tambahan di pass ini — spesifikasi ini HANYA dari dua file di atas.

---

## 1. IDENTITAS
- Nama situs: BeaconStack Collective
- URL: https://beaconstackcollective.example
- JENIS SITUS: Company profile / landing page — satu halaman panjang yang mempresentasikan robot pengantar trotoar (sidewalk delivery robot) untuk satu perusahaan, model B2B. Bukan toko, bukan blog, bukan portofolio, bukan SaaS.
- Kategori Lapa Ninja: Software, Artificial Intelligence, Hardware, Lifestyle.
- Tanggal observasi: 22 Nov 2026

## 2. PETA SITUS
- Arsitektur: BANYAK HALAMAN. Homepage adalah halaman utama; halaman anak dicapai lewat menu header dan footer.
- Halaman utama (ditiru dulu): Homepage — https://beaconstackcollective.example
- Halaman yang direplikasi di pass ini (sesuai Fase 0, "Replikasi dulu: homepage + The Robot + Safety + Company"):
  - The Robot — https://beaconstackcollective.example (terverifikasi)
  - Safety — https://beaconstackcollective.example (terverifikasi)
  - Company — https://beaconstackcollective.example (terverifikasi)
  - Contact — https://beaconstackcollective.example (terverifikasi; halaman kontak, isi tidak terekam)
- Header (Fase 0): Solutions (dropdown), About (dropdown), Our Brands (dropdown), News (eksternal https://beaconstackcollective.example), "Contact Us" → /contact.
- Footer merinci isi dropdown (Fase 0):
  - Solutions → Safety, Delivery, Advertising, Data, Software
  - About → Company, Robot, Careers, News
  - Our Brands → BeaconStack Collective (beaconstackcollective.example), Veloway (veloway.example)
- Hierarki: Home → Solutions → (Safety, Delivery, Advertising, Data, Software); Home → About → (Company, Robot, Careers, News).
- Halaman investor/news bersifat eksternal (beaconstackcollective.example); tanpa login/paywall di situs utama.
- KONFLIK CATATAN (lihat §12): observasi visual di research file mencatat nav pill mengambang dengan tautan Robot, Delivery, Company, News, Careers, BeaconStack Collective — struktur yang berbeda dari header Solutions/About/Our Brands di Fase 0. Kedua catatan dipertahankan apa adanya; konflik dicatat di §12.
- Sifat konten: STATIS (teks dan angka marketing tetap). Elemen yang akan berubah seiring waktu: section press/news dan counter armada (2.000 robot pada akhir 2025; 100.000+ pengiriman; 9M+ menit berkendara). Tidak ada harga live, stok, feed, atau data API. Video: YA — hero video full-screen robot pengantar. Tanpa audio, peta, 3D, atau embed VideoTube/Photos. Bahasa: Inggris saja, tidak ada pengalih bahasa. Tema hijau gelap, tanpa toggle gelap/terang.

## 3. PALET WARNA (perkiraan visual)
- Latar splash screen: hijau teal gelap ~#0E2E2B (perkiraan)
- Latar hero: foto full-bleed (ter-render blur di sesi observasi) — robot putih/teal di trotoar, suasana terang siang hari
- Latar section utama di bawah hero: putih ~#FFFFFF
- Teks utama di section putih: teal gelap ~#0E2E2B (perkiraan, sama dengan warna splash)
- Aksen mint/teal (eyebrow hero, cincin brand): mint-hijau ~#7ED3B2–#9BE3C8 (perkiraan)
- Cincin brand blur raksasa: mint-hijau ~#8FD8B8 (perkiraan), blur besar, sebagai grafis latar
- Teks hero: putih ~#FFFFFF
- Nav pill: putih ~#FFFFFF (pill mengambang tersegmentasi)
- Footer: latar gelap (teal gelap, perkiraan ~#0E2E2B — tidak terverifikasi terpisah dari splash; lihat §12)

## 4. TIPOGRAFI
- Satu keluarga font yang dipublikasikan Lapa: geometric grotesk sans (sans-serif).
- Display/heading: sans-serif (geometric grotesk sans), huruf putih raksasa di hero ("The future is here"), berat tidak terverifikasi secara terpisah — tampil sebagai sans-serif tebal sedang (medium/bold teramati secara visual, berat persis tidak dicatat; jangan karang berat spesifik).
- Eyebrow hero: "( BeaconStack Collective )" — mint/teal, sans-serif, ukuran kecil.
- Teks isi section putih: sans-serif, teal gelap.
- Tidak ada nama font kedua yang tercatat; tidak ada font mono yang teramati.
- Radius sudut: besar/membulat — nav berupa pill (fully rounded), logo mark berupa dua cincin.
- Bayangan: tidak tercatat secara terpisah (nav pill mengambang — bayangan lembut diasumsikan dari tampilannya sebagai elemen mengambang, tidak terverifikasi; lihat §12).
- Divider/garis pemisah: tidak tercatat.

## 5. LAYOUT UMUM
- Homepage satu halaman panjang, full-bleed di hero (foto/video memenuhi lebar layar penuh).
- Splash screen satu layar penuh sebelum hero (latar teal gelap + mark logo dua cincin).
- Header: nav pill putih mengambang tersegmentasi, melayang di atas hero — tiga pill terpisah: pill logo, pill tautan, pill "Let's talk". Posisi: atas, di atas foto hero.
- Section di bawah hero: latar putih, teks teal gelap, dengan dua cincin mint-hijau blur raksasa sebagai grafis latar (mark brand dipakai sebagai grafis latar besar, teks menimpanya).
- Grid gambar "Photos" di bawah section statistik/partner.
- Footer di bawah grid Photos.
- Jarak antar-section, lebar maksimum container, dan padding sisi tidak tercatat dalam observasi — lihat §12.

## 6. URUTAN SECTION PER HALAMAN
Homepage (atas ke bawah):
1. Splash screen (setiap kali halaman dimuat)
2. Nav pill mengambang (logo pill, links pill, "Let's talk" pill) — melayang di atas hero
3. Hero — video/foto full-bleed robot putih/teal di trotoar, eyebrow "( BeaconStack Collective )", headline "The future is here" kiri bawah
4. Section putih — cincin brand blur raksasa sebagai latar, copy "Delivery robots are coming", "Meet the cutest low-emissions delivery robot known to humans", logo partner, statistik "~0 G/KM CO₂", "~13 GAL cargo", "~11 MPH"
5. Counter armada (nilai teramati: 2.000 robot pada akhir 2025; 100.000+ pengiriman; 9M+ menit berkendara) — posisi persis dalam urutan tidak tercatat (lihat §12)
6. Grid gambar "Photos" ("@beaconstackcollective")
7. Footer — alamat Harbor City, CA; hello@beaconstackcollective.example; ©2026 BeaconStack Collective, Inc.
Halaman The Robot (/robot), Safety (/safety), Company (/company): isi TIDAK terekam dalam observasi — hanya keberadaan dan URL-nya yang terverifikasi (lihat §12).

## 7. PER SECTION
### 7.1 Splash screen
- Latar: hijau teal gelap ~#0E2E2B (perkiraan), satu layar penuh.
- Mark logo: dua cincin (two-ring logo mark) — bentuk logo brand BeaconStack Collective.
- TIDAK ADA teks lain yang tercatat di splash screen (tidak ada persen, tidak ada "loading", tidak ada tagline yang terekam).
- Durasi splash dan cara hilangnya tidak tercatat — lihat §12.

### 7.2 Header / nav pill mengambang
- Bentuk: nav pill putih mengambang tersegmentasi, tiga pill terpisah, melayang di atas hero:
  - Pill logo (kiri): mark logo dua cincin.
  - Pill tautan (tengah): "Robot", "Delivery", "Company", "News", "Careers", "BeaconStack Collective" — urutan persis seperti tercatat.
  - Pill "Let's talk" (kanan): CTA, teks "Let's talk".
- Struktur header menurut Fase 0 (dicatat terpisah, lihat konflik di §12): Solutions (dropdown), About (dropdown), Our Brands (dropdown), News (eksternal https://beaconstackcollective.example), "Contact Us" → /contact.
- Perilaku saat scroll (fixed? menyusut? hilang?) tidak tercatat — lihat §12.
- Tidak ada: ikon pencarian, keranjang, pengalih bahasa, hamburger yang tercatat.

### 7.3 Hero
- Visual: foto/video full-bleed robot putih/teal di trotoar (di sesi observasi ter-render blur, sehingga detail foto tidak bisa dibaca lebih jauh). Fase 0 mencatat hero adalah VIDEO full-screen robot pengantar.
- Teks, verbatim, berurutan:
  - Eyebrow mint/teal: "( BeaconStack Collective )"
  - Headline sans-serif putih raksasa, kiri bawah: "The future is here"
- Tombol: TIDAK ADA tombol lain yang tercatat di hero selain pill "Let's talk" di nav.
- Hero TIDAK berisi: harga, form, statistik, ikon sosial yang tercatat.

### 7.4 Section putih — intro + partner + statistik
- Latar: putih, teks teal gelap. Dua cincin mint-hijau blur raksasa sebagai grafis latar (mark brand dipakai sebagai grafis latar besar, teks menimpanya).
- Copy, verbatim:
  - "Delivery robots are coming"
  - "Meet the cutest low-emissions delivery robot known to humans"
- Logo partner (nama-nama yang tampil, urutan persis tidak tercatat): QuickEats, Burger Shack, Corner Mart 24, ChipForge, Axle Parts, RoverLab, Wabi Lane.
- Statistik, verbatim (format persis seperti tercatat, termasuk "~" dan satuan):
  - "~0 G/KM CO₂"
  - "~13 GAL cargo"
  - "~11 MPH"
- Teks pengantar/penjelas lain di section ini tidak terekam verbatim — lihat §12.

### 7.5 Counter armada
- Nilai teramati (Fase 0): 2.000 robot pada akhir 2025; 100.000+ pengiriman; 9M+ menit berkendara.
- Format/label persis di halaman TIDAK terekam verbatim (apakah "2,000 robots", "100,000+ deliveries", "9M+ minutes driven" — redaksi label tidak tercatat). Nilai di atas dipertahankan; label ditulis mendekati fakta yang terekam dan ditandai di §12.
- Posisi section ini dalam urutan homepage tidak tercatat.

### 7.6 Grid gambar "Photos"
- Label section: "Photos"
- Handle: "@beaconstackcollective"
- Isi grid: gambar-gambar (foto robot/pengiriman) — jumlah dan isi tiap gambar tidak terekam.
- Tidak ada embed Photos (Fase 0: tanpa embed VideoTube/Photos) — grid berupa gambar di halaman.

### 7.7 Footer
- Alamat: Harbor City, CA (alamat jalan tidak terekam).
- Email: hello@beaconstackcollective.example
- Baris copyright: "©2026 BeaconStack Collective, Inc."
- Kelompok tautan footer (Fase 0 — footer merinci dropdown):
  - Solutions → Safety, Delivery, Advertising, Data, Software
  - About → Company, Robot, Careers, News
  - Our Brands → BeaconStack Collective (beaconstackcollective.example), Veloway (veloway.example)
- Tautan sosial di footer tidak terekam secara terpisah.
- Teks footer lain (tagline, alamat lengkap, nomor telepon) tidak terekam — lihat §12.

## 8. KOMPONEN & INTERAKSI
- Splash/logo intro: splash screen teal gelap dengan mark dua cincin di awal load; durasi dan transisi tidak tercatat.
- Hero: video full-screen robot pengantar (Fase 0) — foto diam yang ter-render blur di sesi research adalah frame dari video tersebut; kontrol video (play/pause) tidak tercatat.
- Nav pill: pill-cluster mengambang tersegmentasi (logo pill, links pill, "Let's talk" pill).
- Cincin brand blur raksasa sebagai latar scroll (background graphic, teks menimpanya).
- Counter armada: angka yang akan berubah seiring waktu (snapshot observasi: 2.000 robot akhir 2025; 100.000+ pengiriman; 9M+ menit berkendara). Apakah counter menghitung naik saat scroll atau statis — tidak tercatat.
- Dropdown header (Solutions, About, Our Brands): isi dropdown tercatat dari footer (lihat §7.2/§7.7); perilaku buka/tutup tidak tercatat.
- State komponen: loading state teramati (splash screen). Empty/no-data, error, disabled, filter/sort/search, pagination, accordion — TIDAK ADA yang tercatat di situs ini. Hover state tidak diverifikasi sistematis.
- Animasi scroll lain tidak tercatat.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 8 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Preloader teal gelap (dua cincin rusak / "mata" robot) | load | Memenuhi layar saat load; bersih dalam 5 detik pada load pertama, total sekitar 10 detik pada reload (panel teal + hero blur masih terlihat pada 5 detik, bersih pada ~10 detik) | ~5 detik (load pertama); ~10 detik (reload); easing tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, Env 2) |
| 2 | De-blur gambar hero | load | Gambar hero berubah dari sangat blur menjadi tajam setelah preloader bersih | ~5–10 detik; easing tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, Env 2) |
| 3 | Video hero diam di 0:00 (tidak autoplay) | rest | Video hero tidak bergerak saat diam: dua screenshot berjarak 5 detik menunjukkan frame identik (robot "Bowen" di trotoar, kaki pejalan kaki kanan atas di posisi sama); tidak ada elemen lain yang bergerak saat diam | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, Env 2) |
| 4 | Sekuens "mata" pinned (scroll-driven) | scroll | Scroll melewati hero mencapai interstitial putih dengan dua mata mint; section tetap pinned selama tiga screenful scroll sementara mata membesar dan blur dan headline "Meet the cutest low-emissions delivery robot known to humans" fade-in di atasnya; section belum keluar setelah tiga langkah scroll | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, Env 2) |
| 5 | Hover pill "Solutions" | hover | Pill disorot (latar hijau muda) dan ditandai expanded, tetapi tidak ada panel dropdown yang terlihat di frame yang ditangkap; isinya (Delivery, Advertising, Data, Software) ada di halaman tetapi tidak terlihat | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, Env 2 — panel dropdown tidak terlihat) |
| 6 | Play/pause video hero | klik | Klik "Play video" (muted, volume 0) mengubah tombol menjadi "Pause video" dan video main (kaki pejalan kaki blur/bergerak), lalu dalam sekitar 3 detik frame menjadi nyaris kosong abu/putih (fade di video); pembacaan seek tetap "0:00" sehingga waktu pemutaran persis tidak tercatat; klik "Pause video" mengembalikan tombol ke "Play video" dan membekukan frame abu itu | ~3 detik hingga fade; easing tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, Env 2) |
| 7 | Video hero autoplay full-screen | auto | Klaim lama: video robot pengantar diputar otomatis full-screen | tidak tercatat | TIDAK terverifikasi di observasi — live 23 Nov 2026: video diam di 0:00 sampai "Play video" diklik (lihat §12) |
| 8 | Counter armada (nilai snapshot) | waktu | Angka snapshot: 2.000 robot akhir 2025, 100.000+ pengiriman, 9M+ menit berkendara | tidak tercatat | Terverifikasi (sumber: Fase 0 — nilai snapshot; count-up saat scroll TIDAK tercatat, lihat baris 10) |
| 9 | Tile Photos tidak memutar video (di browser ini) | rest | Tile "Serving people in the real world" bertuliskan "Unable to play media." / "Play video" — video-video itu tidak main di browser ini; dicatat sebagai video yang tidak main di browser ini, bukan "tidak ada video" | tidak tercatat | Terverifikasi (observasi live 23 Nov 2026, Env 2) |
| 10 | Counter menghitung naik saat scroll | scroll | Apakah counter menghitung naik saat scroll atau statis tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll ke section stats, catat apakah angka menghitung naik atau statis |
| 11 | Panel dropdown Solutions / About / Our Brands | hover/klik | Isi panel tidak terlihat di frame yang ditangkap; perilaku buka/tutup dan transisinya tidak tercatat | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka tiap dropdown, catat isi panel dan transisinya |
| 12 | Section di bawah sekuens mata pinned | scroll | Video player kedua, "Partners", "Small team, big vision", statistik CO₂/cargo/kecepatan tidak tercapai dengan scroll di sesi ini (section mata belum keluar setelah tiga langkah scroll) | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: scroll melewati sekuens mata, catat gerakan tiap section di bawahnya |
| 13 | Pemutaran video Photos | klik | Pemutaran video Photos apa pun tidak teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tile Photos, catat apakah video main (coba browser lain) |
| 14 | Easing/durasi persis de-blur hero | load | Hanya perkiraan ~5–10 detik teramati; easing dan durasi persis tidak terukur | ~5–10 detik (perkiraan kasar); easing tidak tercatat | BELUM TERAMATI — perlu observasi ulang: ukur durasi dan easing de-blur hero |
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di situs ini. Satu-satunya alur adalah navigasi: klik tautan nav pill → halaman (Robot, Delivery, Company, News, Careers, BeaconStack Collective); klik "Let's talk" → halaman kontak (/contact, menurut struktur header Fase 0); klik logo → homepage; klik tautan footer → halaman terkait / situs eksternal (beaconstackcollective.example, Veloway veloway.example, News beaconstackcollective.example).
- Tidak ada transaksi yang bisa diselesaikan; tidak ada form yang dikirim saat observasi.
- Tanpa pricing — model B2B, CTA "Let's talk".

## 10. RESPONSIF
- Diamati hanya di DESKTOP (ukuran viewport persis tidak tercatat dalam research file ini). Layout tablet dan mobile BELUM TERVERIFIKASI — tidak ada viewport tablet/mobile yang tersedia di sesi observasi ini. Jangan asumsikan layout mobile dari layout desktop. (Apakah nav pill berubah menjadi hamburger di mobile BELUM TERVERIFIKASI.)

## 11. YANG TIDAK ADA
- Tidak ada pricing / halaman harga (model B2B, CTA "Let's talk").
- Tidak ada form yang tercatat di homepage (tidak ada form kontak, kotak pencarian, signup newsletter, form login yang teramati).
- Tidak ada popup, modal, atau banner persetujuan cookie yang tercatat selama observasi.
- Tidak ada newsletter, langganan, akun/login, keranjang, checkout, atau harga jual.
- Tidak ada pagination, "load more", atau infinite scroll yang tercatat; tidak ada filter/sort/search; tidak ada audio, peta, penampil 3D, atau embed sosial (VideoTube/Photos); tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tidak ada komentar; tidak ada widget chat; tidak ada tombol "back to top" yang tercatat.
- Checklist Fase 0 yang tidak ada: empty/no-data state, error state, disabled state, filter/sort/search, pagination/load more/infinite scroll — semuanya tidak tercatat di situs ini.

## 12. YANG BELUM PASTI
- KONFLIK 23 Nov 2026 (observasi live, Env 2): klaim video hero autoplay (Fase 0) TIDAK terverifikasi — video diam di 0:00 sampai "Play video" diklik; lihat §8A baris 7.
- Tile Photos ("Serving people in the real world") bertuliskan "Unable to play media." / "Play video" di browser observasi — video tidak main di browser ini; bukan bukti "tidak ada video".
- Durasi preloader bervariasi: bersih <5 detik pada load pertama, ~10 detik total pada reload.
- Hover "Solutions" menandai pill expanded tetapi panel dropdown tidak terlihat di frame yang ditangkap; isi panel belum teramati.
- KONFLIK NAVIGASI: research file mencatat nav pill mengambang dengan tautan Robot, Delivery, Company, News, Careers, BeaconStack Collective; Fase 0 mencatat header Solutions (dropdown), About (dropdown), Our Brands (dropdown), News (eksternal), "Contact Us" /contact. Keduanya dipertahankan apa adanya di spesifikasi ini. Kemungkinan: dua keadaan nav yang berbeda (mis. nav pill di hero vs header setelah scroll, atau perubahan situs antar sesi observasi 14:51 dan 19:06). Perlu dicek ulang di situs asli sebelum menyatakan replika final. Build di pass ini memakai nav pill visual (research) sebagai nav utama homepage, dengan kelompok tautan footer dari Fase 0.
- Isi halaman /robot, /safety, /company, /contact TIDAK terekam — hanya URL dan namanya yang terverifikasi. Halaman-halaman itu dibangun sebagai kerangka (header/footer + judul halaman) dengan penanda bahwa isinya belum terekam; JANGAN dikarang.
- Teks lengkap section putih (§7.4): hanya dua kalimat copy, daftar partner, dan tiga statistik yang terekam. Paragraf pengantar/penjelas lain (jika ada) tidak terekam.
- Urutan persis logo partner tidak tercatat.
- Posisi dan format persis counter armada (§7.5) tidak tercatat; label persisnya tidak terekam verbatim.
- Jumlah dan isi tiap gambar grid Photos tidak terekam.
- Alamat footer: hanya "Harbor City, CA" yang terekam — jalan/nomor/kode pos tidak terekam.
- Warna latar footer tidak terverifikasi terpisah (diasumsikan teal gelap seperti splash; ditandai sebagai asumsi).
- Durasi splash screen, cara hilangnya, dan perilaku nav saat scroll tidak tercatat.
- Apakah counter armada menghitung naik saat scroll atau statis — tidak tercatat.
- Detail foto hero tidak bisa dibaca lebih jauh karena ter-render blur di sesi observasi; hero adalah video (Fase 0), bukan foto diam.
- Styling hover tautan, bayangan nav pill, lebar maksimum container, padding sisi, dan jarak antar-section tidak tercatat.
- Layout tablet/mobile — belum terverifikasi.
- Href persis tiap tautan nav pill (Robot → /robot? Delivery → ? Company → /company? News → eksternal BeaconStack Collective? Careers → ? BeaconStack Collective → ?) tidak terverifikasi satu per satu; hanya /robot, /safety, /company, /contact yang terverifikasi. Tautan yang belum terverifikasi ditulis mengikuti pola yang paling masuk akal dan ditandai di laporan verifikasi.
- Konten dinamis: section press/news dan counter armada akan berubah seiring waktu — nilai di spesifikasi ini adalah snapshot observasi 22 Nov 2026.
- Foto/video berhak cipta: foto hero dan gambar grid Photos tidak bisa disalin mentah — replika memakai pengganti yang paling mirip (panel gradien + siluet robot) dan mencatatnya sebagai perbedaan di laporan verifikasi.
