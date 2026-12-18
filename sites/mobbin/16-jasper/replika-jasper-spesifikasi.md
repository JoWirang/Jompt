# SPESIFIKASI REPLIKA — VergeCloud Works (Web Application Homepage)
# URL ScreenVault: https://vergecloudworks.example
# URL live: https://vergecloudworks.example
# JENIS SITUS: SaaS / web app — SATU SCREEN aplikasi (homepage aplikasi, empty state), BUKAN website marketing
# Tanggal observasi: 22 Nov 2026 (research Fase 1, 16:27–16:37 WIB; Fase 0, 19:31–19:42 WIB)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet. ScreenVault tidak mempublikasikan hex atau nama font — tidak ada yang dikarang.
# Sumber: ~/workspace/design-prompts/mobbin-research-2-2026-11-22.md (§8) dan ~/workspace/replika-website/mobbin-fase-0-batch2-2026-11-22.md (§16)

---

## 1. IDENTITAS
- Nama situs: VergeCloud Works — Web Application Homepage (AI marketing)
- URL ScreenVault: https://vergecloudworks.example
- URL live: https://vergecloudworks.example
- JENIS SITUS: SaaS / web app — SATU SCREEN aplikasi (homepage aplikasi dalam keadaan kosong/empty state). Ini BUKAN website marketing dan BUKAN satu halaman panjang; yang ditiru adalah SATU screen yang ditangkap di ScreenVault.
- Deskripsi ScreenVault: "Homepage with a welcome message, search bar, and quick action buttons."
- Tanggal observasi: 22 Nov 2026 (snapshot — lihat §12)

## 2. PETA SITUS
- Arsitektur: SATU SCREEN. Tidak ada peta situs multi-halaman yang bisa ditiru dari capture ini — capture ScreenVault hanya menampilkan satu screen aplikasi.
- Yang ditiru: screen homepage aplikasi VergeCloud Works seperti yang tertangkap di ScreenVault (URL ScreenVault di atas).
- Halaman lain di balik login: aplikasi VergeCloud Works sendiri berada di balik login — screen ini adalah tampilan aplikasi setelah login (workspace "AlexSmith"). Isi di balik login tidak bisa diverifikasi lebih jauh; hanya screen yang tertangkap ini yang ditiru.
- PENTING: situs live https://vergecloudworks.example adalah homepage MARKETING yang BERBEDA dari screen ini — hero biru pucat, logo "VergeCloud Works" merah huruf kecil, nav "Product, Solutions, Resources, Pricing", tombol "Sign in" dan "Get a demo", banner "WEBINAR — AI in Action: See the New VergeCloud Works Canvas | December 3, 10am PT | Register now", headline serif navy gelap "Applied AI for Enterprise Marketing", sub-copy "Build your brand. Run campaigns. Ship content that converts. VergeCloud Works puts real AI agents to work across every team and every touchpoint.", tombol "Get a Demo" dan "Start Free Trial", strip "Trusted by marketing teams at". Replika ini meniru CAPTURE SCREENVAULT, BUKAN situs live vergecloudworks.example. Perbedaan ini dicatat di §12.
- Sifat konten: STATIS (capture screenshot statis). Tidak ada video, audio, peta, atau 3D di screen yang ditangkap. Tidak ada harga live, stok, atau feed. Bahasa: Inggris saja. Mode gelap/terang: tidak teramati.
- Tidak ada tautan situs brand eksternal yang terlihat di halaman ScreenVault; di screen ini tidak ada tautan keluar yang teramati.

## 3. PALET WARNA (perkiraan visual)
- Area utama: putih ~#FFFFFF (perkiraan)
- Sidebar: abu-abu sangat pucat ~#F7F7F8 (perkiraan)
- Bar "Home" aktif: abu-abu muda ~#E8E8EA (perkiraan)
- Teks utama: hitam ~#111111 (perkiraan)
- Teks placeholder di input: abu-abu ~#9CA3AF (perkiraan)
- Biru pucat: ~#DCE9FB (perkiraan) — dipakai pada badge "New" di "Projects" dan bar "Onboarding Checklist 0/4"
- Ikon kecil di tombol aksi: teal ~#0D9488 (perkiraan) pada "Create a Project", kuning ~#FACC15 (perkiraan) pada "Discover Apps", hitam ~#111111 (perkiraan) pada "Create an App"
- Avatar: kotak hitam ~#111111 dengan huruf "A" putih
- Tidak ada nama warna/hex yang dipublikasikan ScreenVault — semua hex di atas adalah perkiraan visual dari screenshot.

## 4. TIPOGRAFI
- Heading: bergaya SERIF — "Welcome Alex, what do you want to work on?" (serif, berbeda dari sans-serif di tempat lain). Berat: tidak diverifikasi berat persisnya; tampil sebagai serif ukuran besar, rata tengah. Jangan karang nama font — ScreenVault tidak mempublikasikan nama font.
- Nav dan body: sans-serif kecil untuk navigasi sidebar dan teks body.
- Placeholder input: teks abu-abu di dalam kotak input — "Ask VergeCloud Works anything…".
- Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai serif yang mirip untuk heading dan sans-serif sistem untuk sisanya.
- Radius sudut: besar/membulat pada kotak input dan tombol pill aksi; kecil pada bar navigasi sidebar.
- Bayangan: tidak ada bayangan yang teramati secara jelas di capture.
- Garis pemisah: tidak ada garis pemisah yang menonjol di antara sidebar dan area utama selain perbedaan warna latar.

## 5. LAYOUT UMUM
- Layout DESKTOP landscape: dua kolom — sidebar kiri (sempit, abu-abu sangat pucat) + area utama putih yang lebar.
- Area utama: ruang putih kosong yang besar di bagian atas, lalu konten terpusat di tengah layar (heading, kotak input, tiga tombol aksi) — konten berada di tengah vertikal area utama, bukan di atas.
- Tidak ada header atas terpisah di area utama; tidak ada footer.
- Tidak ada container sempit; area utama mengisi sisa lebar layar di kanan sidebar.

## 6. URUTAN SECTION PER HALAMAN (satu screen, atas ke bawah)
Screen ini hanya punya dua zona — sidebar kiri (atas ke bawah) dan area utama (atas ke bawah):
- Sidebar kiri:
  1. Baris workspace: avatar kotak hitam "A" + "AlexSmith" + chevron collapse
  2. Navigasi: "Home" (aktif, abu-abu muda), "Projects" (dengan badge "New" biru pucat), "Apps", "VergeCloud Works IQ"
  3. Bawah sidebar: pill "Free trial ends in 4 days" (ikon jam), bar biru pucat "Onboarding Checklist 0/4" + chevron, "Explore VergeCloud Works Community", "Contact Support", "Browser Extension" (sebagian terpotong di bawah)
- Area utama (tengah, atas ke bawah):
  1. Ruang putih kosong yang besar
  2. Heading: "Welcome Alex, what do you want to work on?"
  3. Kotak input bulat besar dengan placeholder "Ask VergeCloud Works anything…", ikon "+" dan attach di kiri bawah kotak, tombol submit panah naik di kanan bawah
  4. Tiga tombol pill dengan chevron: "Create a Project" (ikon teal), "Discover Apps" (ikon kuning), "Create an App" (ikon hitam)
- Tidak ada apa pun di bawah tiga tombol pill aksi yang terlihat di capture.

## 7. PER SECTION
### 7.1 Sidebar — baris workspace (atas)
- Avatar: kotak hitam berisi huruf "A" putih.
- Teks di samping avatar: "AlexSmith" (satu kata, tanpa spasi — sesuai capture).
- Chevron collapse di kanan baris (ikon chevron, arah tidak diverifikasi persisnya).
- Tidak ada teks lain di baris ini.

### 7.2 Sidebar — navigasi
- Empat item, berurutan dari atas:
  1. "Home" — AKTIF, ditandai dengan latar bar abu-abu muda.
  2. "Projects" — dengan badge "New" biru pucat di kanan teks.
  3. "Apps"
  4. "VergeCloud Works IQ"
- Teks nav sans-serif kecil, hitam. Tidak ada ikon yang terverifikasi di depan tiap item nav (tidak ada di catatan — jangan ditambah).
- Tidak ada item nav lain.

### 7.3 Sidebar — bawah
- Pill "Free trial ends in 4 days" — pill dengan ikon jam di kiri teks.
- Bar biru pucat "Onboarding Checklist 0/4" — bar dengan chevron di kanan. Angka "0/4" adalah snapshot 22 Nov 2026.
- "Explore VergeCloud Works Community" — baris teks (tautan).
- "Contact Support" — baris teks (tautan).
- "Browser Extension" — baris teks, SEBAGIAN TERPOTONG di bawah (bawah capture memotong item ini; teks lengkapnya tidak terverifikasi — lihat §12).
- Tidak ada item sidebar lain yang terlihat.

### 7.4 Area utama — ruang kosong
- Ruang putih kosong yang besar di atas heading. Tidak ada teks, gambar, tombol, atau elemen lain di ruang ini.

### 7.5 Area utama — heading
- Teks verbatim, rata tengah, serif: "Welcome Alex, what do you want to work on?"
- Satu baris (di lebar desktop capture). Tidak ada teks lain di sekitar heading.

### 7.6 Area utama — kotak input
- Kotak input bulat besar (sudut sangat membulat), di tengah area utama, di bawah heading.
- Placeholder verbatim, abu-abu: "Ask VergeCloud Works anything…" (dengan karakter ellipsis "…" — tiga titik dalam satu karakter, sesuai capture).
- Ikon "+" dan ikon attach (penjepit kertas) di KIRI BAWAH kotak.
- Tombol submit panah naik (↑) di KANAN BAWAH kotak.
- Tidak ada teks label di atas kotak, tidak ada tombol lain di dalam/di sekitar kotak.

### 7.7 Area utama — tiga tombol aksi cepat
- Tiga tombol pill, berjejer horizontal di bawah kotak input, masing-masing dengan chevron di kanan:
  1. "Create a Project" — ikon kecil teal di kiri teks.
  2. "Discover Apps" — ikon kecil kuning di kiri teks.
  3. "Create an App" — ikon kecil hitam di kiri teks.
- Tidak ada tombol aksi keempat; tidak ada teks di bawah ketiga tombol ini yang terlihat.

## 8. KOMPONEN & INTERAKSI
- Navigasi sidebar: item "Home" aktif (latar abu-abu muda). Perilaku klik tidak terverifikasi — capture ScreenVault adalah screenshot statis; tidak ada animasi, hover, atau transisi yang teramati.
- Badge "New": badge biru pucat statis di item "Projects".
- Pill "Free trial ends in 4 days": pill statis dengan ikon jam.
- Bar "Onboarding Checklist 0/4": bar biru pucat statis dengan chevron di kanan.
- Kotak input: placeholder "Ask VergeCloud Works anything…" — perilaku ketik/kirim tidak terverifikasi dari screenshot statis (tidak ada pengiriman form yang dilakukan saat observasi).
- Tombol submit panah naik: tombol di kanan bawah kotak input; perilakunya tidak terverifikasi.
- Tiga tombol pill aksi: masing-masing dengan chevron; perilakunya tidak terverifikasi.
- Chevron collapse di baris workspace: perilakunya tidak terverifikasi.
- Animasi: TIDAK ADA yang teramati — screenshot statis ScreenVault; tidak ada motion, hover, atau transisi yang diverifikasi. Situs live hanya dimuat sebentar, bukan diinteraksikan, jadi tidak ada animasi live yang terverifikasi.

### §8A ANIMASI — PER GERAKAN (detail)

Terdokumentasi: 0 gerakan. Belum teramati: 6 gerakan/elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Teks scramble/glitch | load | Tidak ada teks scramble/glitch yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang homepage aplikasi dan amati teks saat load |
| 2 | Count-up angka ("0/4" checklist, "4 days" trial) | load | Angka tampil sebagai teks statis; tidak ada hitungan naik yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: buka aplikasi dan amati apakah angka berubah dengan animasi |
| 3 | Efek ketik sapaan ("Welcome Alex, what do you want to work on?") | load | Heading serif tampil lengkap sebagai teks statis; tidak ada efek ketik huruf-per-huruf yang teramati | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: muat ulang homepage dan amati apakah sapaan muncul dengan efek ketik |
| 4 | Transisi submit input (tombol panah naik) | klik | Tombol submit tampil statis di kanan bawah kotak input; perilaku kirim tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: kirim prompt dan amati respons + transisinya |
| 5 | Transisi pill aksi ("Create a Project" / "Discover Apps" / "Create an App") | klik | Tiga pill tampil statis dengan chevron; perilaku klik tidak terverifikasi | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: klik tiap pill dan amati layar tujuan + transisinya |
| 6 | Animasi hover | hover | Tidak ada animasi hover yang teramati di screen ini | tidak tercatat | BELUM TERAMATI — perlu observasi ulang: arahkan kursor ke nav/pill dan amati perubahan hover |

Batas observasi: sumbernya satu capture statis ScreenVault (22 Nov 2026) — tidak ada sesi live dari screen ini yang diamati, jadi tidak ada gerak yang bisa diklaim terverifikasi; jangan membangun animasi dari tabel ini.
- State: empty state (area utama kosong kecuali heading + input + aksi) — itulah isi screen ini. State loading/error/no-data lain: tidak ada yang teramati. Filter/sort/search: tidak ada (kotak input adalah prompt input, bukan pencarian daftar). Pagination/load more/infinite scroll: tidak ada.
## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di screen ini. Tidak ada alur yang teramati — screen ini adalah empty state dengan satu kotak input dan tiga tombol aksi; langkah setelah klik tidak teramati dan tidak ditebak.
- Satu-satunya "alur" yang bisa ditulis: tidak ada.

## 10. RESPONSIF
- Diamati hanya sebagai SATU CAPTURE DESKTOP (landscape) dari ScreenVault. Layout tablet dan mobile BELUM TERVERIFIKASI — jangan ditebak dari capture desktop. Replika dibangun untuk layout DESKTOP landscape sesuai capture.
- Lebar sidebar persis dalam piksel tidak tercatat di research — jangan dikarang; pakai lebar yang proporsional dengan capture (~250–280 px pada lebar desktop).

## 11. YANG TIDAK ADA
- Tidak ada header atas di area utama (tidak ada logo, menu atas, tombol CTA, kolom pencarian terpisah, ikon akun di area utama).
- Tidak ada footer.
- Tidak ada konten di bawah tiga tombol pill aksi.
- Tidak ada gambar/foto di screen ini (hanya avatar kotak hitam "A" dan ikon-ikon kecil).
- Tidak ada form selain kotak input prompt; tidak ada tombol CTA lain; tidak ada popup, modal, atau banner cookie; tidak ada newsletter, langganan, keranjang, checkout, atau harga jual.
- Tidak ada pagination, "load more", atau infinite scroll; tidak ada filter/sort; tidak ada video player, audio, peta, penampil 3D, atau embed; tidak ada pengalih bahasa; tidak ada toggle gelap/terang; tidak ada komentar, widget chat, atau tombol "back to top".
- Tidak ada item nav sidebar selain keempat item di §7.2; tidak ada item bawah sidebar selain kelima item di §7.3.

## 12. YANG BELUM PASTI
- Item sidebar bawah "Browser Extension" SEBAGIAN TERPOTONG di bawah capture — teks lengkapnya tidak terverifikasi (hanya "Browser Extension" yang terbaca); apa pun di bawahnya tidak terlihat dan tidak dikarang.
- Tidak ada yang terlihat di bawah tiga tombol pill aksi — apakah ada konten lain di bawahnya TIDAK TERVERIFIKASI.
- Angka "0/4" pada "Onboarding Checklist 0/4" dan "4 days" pada "Free trial ends in 4 days" adalah SNAPSHOT 22 Nov 2026 — nilai live bisa berubah; di replika dipakai nilai snapshot ini.
- Situs live vergecloudworks.example adalah homepage MARKETING yang berbeda dari screen ini — replika meniru CAPTURE SCREENVAULT, BUKAN situs live. Jangan "memperbaiki" replika agar cocok dengan situs live.
- Hex dan nama font: ScreenVault tidak mempublikasikan hex atau nama font — semua hex di §3 adalah perkiraan visual; nama font tidak dikarang.
- Perilaku klik/hover semua komponen (nav, checklist, input, tombol submit, tombol aksi, chevron collapse) tidak terverifikasi — capture statis.
- Lebar sidebar persis dalam piksel tidak tercatat — perkiraan proporsional.
- Ikon di depan tiap item nav sidebar tidak terverifikasi (tidak ada di catatan) — jangan ditambah.
- Arah chevron collapse di baris workspace tidak diverifikasi persisnya.
- Halaman di balik login: aplikasi VergeCloud Works berada di balik login — hanya screen yang tertangkap ini yang bisa ditiru; isi aplikasi lainnya tidak bisa diverifikasi tanpa login (tidak dilakukan).
- Foto/gambar berhak cipta: tidak ada foto di screen ini — tidak berlaku, kecuali avatar "A" (kotak hitam generik, bukan foto).
