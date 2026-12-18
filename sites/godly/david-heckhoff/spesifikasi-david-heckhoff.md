# SPESIFIKASI REPLIKA — Aurelia Lab Press

- URL: https://aurelialabpress.example
- JENIS SITUS: Portfolio developer — Aurelia Lab Press, web developer (WebGL & Node.js), karakter 3D interaktif
- Tanggal observasi: 27 Nov 2026 (15:34–15:37 +03)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Aurelia Lab Press
- URL: https://aurelialabpress.example (tidak ada redirect)
- Judul tab homepage: "Aurelia Lab Press - Web Developer (WebGL & Node.js)"
- Bahasa: Inggris.
- Jenis: portfolio satu halaman dengan karakter 3D (canvas, bukan gambar HTML).

## §2. PETA SITUS

- /pricing → termuat, BUKAN 404 dan TIDAK redirect; judul tab sama dengan homepage; H1 "Aurelia Lab Press"; yang tampil di atas adalah hero homepage, BUKAN konten pricing; heading bawah halaman "Projects" dan "Let's work together!". Tidak ada harga, plan, heading, atau copy tentang pricing di atas halaman.
- /about → termuat, BUKAN 404 dan TIDAK redirect; judul tab sama dengan homepage; H1 "Aurelia Lab Press"; yang tampil di atas adalah hero homepage (mid-animation); tidak ada heading "About" atau copy about yang berbeda di atas halaman.
- /blog → termuat, BUKAN 404 dan TIDAK redirect; judul tab sama dengan homepage; H1 "Aurelia Lab Press"; yang tampil di atas adalah hero homepage (mid-animation); tidak ada heading blog, judul post, tanggal, atau copy blog di atas halaman.
- /contact → termuat, BUKAN 404 dan TIDAK redirect; judul tab sama dengan homepage; H1 "Aurelia Lab Press"; yang tampil di atas adalah hero homepage (mid-animation); tidak ada form kontak, alamat email, atau heading kontak di atas halaman.
- /careers → termuat, BUKAN 404 dan TIDAK redirect; judul tab sama dengan homepage; H1 "Aurelia Lab Press"; yang tampil di atas adalah hero homepage (mid-animation); tidak ada heading careers, lowongan, atau copy careers di atas halaman.

## §3. PALET WARNA

- Loader beige polos; tombol "GET IN TOUCH" oranye; badge "WEB DEVELOPER" biru; karakter hologram biru; latar terang.
- Hex adalah perkiraan visual.

## §4. TIPOGRAFI

- Font sans-serif; H1 "Aurelia Lab Press" besar; badge "WEB DEVELOPER" huruf besar semua.

## §5. LAYOUT UMUM

- TIDAK ada announcement bar. TIDAK ada cookie dialog, consent banner, atau pop-up di kunjungan ini.
- Header (kiri ke kanan): logo kubus berisi "</>", pill tengah berisi "ABOUT", "PROJECTS", "CONTACT", tombol oranye "GET IN TOUCH", dan tombol suara bundar berlabel "Enable sounds".
- Loader: layar beige polos, hanya garis kubus gelap berisi "</>", tanpa teks terlihat; muncul saat first load dan lagi setelah reload, lalu hilang ke hero → dibangun sebagai panel loader statis + anotasi.
- Hero: H1 (persis): "Aurelia Lab Press". Di bawahnya badge biru "WEB DEVELOPER". Copy hero: "I help companies and individuals craft immersive digital experiences, combining clean code, creative design and interactive 3D to make every project feel alive." Adegan 3D → panel berlabel: karakter kartun 3D di meja dengan dua monitor, papan pengumuman, buku, tanaman, dan figur penguin, dengan ikon mouse/scroll di tengah bawah.
- Footer: "Privacy", "Legal Notice", "DE", "Music produced by", "HM Surf", "© 2026 Aurelia Lab Press". Tombol panah atas juga terlihat di area footer.

## §6. URUTAN SECTION PER HALAMAN

Homepage (dari atas ke bawah):
1. Loader beige kubus "</>" → panel loader statis + anotasi.
2. Header + hero (H1, badge "WEB DEVELOPER", copy, adegan 3D → panel).
3. Karakter hologram scroll-linked: karakter 3D holografik biru di platform melingkar, dengan counter di bawahnya yang membaca "000", lalu "050", "080", dan "100" di posisi scroll berurutan. Kotak callout: "Aurelia Lab Press" / "Germany"; "Skills" — "Three.js & WebGL", "Node.js & WebSockets", "React & Vue", "Kubernetes & Redis", "Real-time Multiplayer"; dan "Builds interactive 3D experiences and real-time systems that are fast, responsive, and fun to use."
4. Projects — label "SELECTED" dan heading "Projects". Lima proyek, masing-masing dengan thumbnail (→ panel berlabel) dan deskripsi satu baris: "CubeWar" — "Multiplayer strategy game"; "Quibbo" — "Multiplayer gaming platform"; "Sharkie" — "2D adventure game"; "WebGL Particles" — "Dynamic 3D particles"; "Pokédex" — "Open-source learning project". Tile keenam bergaris putus-putus: "Start a new project" dengan simbol "+".
5. Contact — heading "Let's work together!" dengan empat tautan ikon berlabel "Go to Mail", "Go to Github", "Go to Linkedin" dan "Go to X". Karakter 3D tidur dengan simbol "Z" dan kotak kardus di bawah → panel berlabel.
6. Footer (lihat §5).

Sub-page /pricing, /about, /blog, /contact, /careers (masing-masing):
- Dibangun sebagai konten homepage lengkap + anotasi jujur di atas: di situs asli, path tersebut menampilkan hero homepage (bukan konten sub-page yang berbeda) dan tidak di-scroll di observasi, sehingga konten berbeda di bawah atas halaman TIDAK terverifikasi.

## §7. HARGA & STATISTIK

- TIDAK ada harga di mana pun dalam observasi ini.
- TIDAK ada statistik selain counter hologram "000"–"100" yang terlihat di screenshot.
- TIDAK ada statistik "15+", tahun pengalaman, atau jumlah proyek yang terverifikasi di screenshot.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Loader beige kubus "</>" saat first load, lalu hilang ke hero | Load | Saat first load, loader beige polos memenuhi layar, hanya kubus gelap berisi "</>", tanpa teks; lalu hilang dan hero tampil | preloader opacity .3s ease-in-out (.preloader, fade-out) | Terverifikasi |
| 2 | Loader beige kubus "</>" muncul lagi setelah reload | Load | Setelah reload, loader beige kubus "</>" yang sama muncul lagi, lalu hilang ke hero yang sama | preloader opacity .3s ease-in-out (.preloader, fade-out) | Terverifikasi |
| 3 | Karakter hero naik ke tampilan dari bawah frame | Scroll | Di antara screenshot berurutan, karakter hero naik ke tampilan dari bawah frame | tidak ada aturan animasi hero di CSS (karakter 3D digerakkan JS/WebGL) | Terverifikasi |
| 4 | Karakter hologram berubah seiring scroll (kaki saja → kepala padat → figur holografik penuh) | Scroll | Karakter hologram berubah dari kaki saja, ke kepala padat dengan badan holografik, ke figur holografik penuh, seiring counter 000 → 050 → 080 → 100 | scroll-linked, view-driven (JS/WebGL), tanpa durasi waktu di CSS (0 animation-timeline/scroll-timeline di CSS) | Terverifikasi |
| 5 | Badge "WEB DEVELOPER" ter-render sebagian di beberapa capture, lengkap di capture lain | Load | Badge "WEB DEVELOPER" terpotong/ter-render sebagian di beberapa capture awal dan lengkap di capture berikutnya | Tidak ditiming | Terverifikasi |
| 6 | Tombol "GET IN TOUCH" | Klik | Tombol "GET IN TOUCH" tidak diklik — tujuannya tidak terverifikasi | background-color .1s ease-in-out, color .1s ease-in-out (.button-wrapper) | BELUM terverifikasi |
| 7 | Tautan pill "ABOUT" / "PROJECTS" / "CONTACT" di header | Klik | Tautan pill header tidak diklik — tujuannya tidak terverifikasi | color .1s ease-in-out (.header-link) | BELUM terverifikasi |
| 8 | Tombol suara bundar "Enable sounds" | Klik | Tombol suara tidak diklik — perilakunya tidak terverifikasi | transform .2s ease-in-out, opacity .2s ease-in-out (ikon volume) | BELUM terverifikasi |
| 9 | Tautan proyek (CubeWar, Quibbo, Sharkie, WebGL Particles, Pokédex) | Klik | Tautan proyek tidak diklik — tujuannya tidak terverifikasi | opacity .1s ease-in-out, transform .1s ease-in-out (.preview-card) | BELUM terverifikasi |
| 10 | Tile "Start a new project" (+) | Klik | Tile "Start a new project" tidak diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 11 | Ikon tautan "Go to Mail" / "Go to Github" / "Go to Linkedin" / "Go to X" | Klik | Keempat ikon tautan tidak diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 12 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog, consent banner, atau pop-up yang muncul di kunjungan ini | tidak ada elemen dialog cookie di HTML mentah dan CSS | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 6 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.
## §8. KOMPONEN & INTERAKSI

- Loader beige kubus "</>" muncul saat first load dan setelah reload, lalu hilang.
- Karakter hero naik ke tampilan dari bawah frame.
- Karakter hologram berubah seiring scroll (kaki saja → kepala padat → figur holografik penuh) bersama counter 000 → 050 → 080 → 100.
- Badge "WEB DEVELOPER" ter-render sebagian di beberapa capture awal.
- Semua tombol, tautan, dan ikon TIDAK diklik — tujuan dan perilakunya tidak terverifikasi.

## §9. ALUR

- Tidak ada alur yang terverifikasi (semua tautan dan tombol tidak diklik).

## §10. RESPONSIF

- Hanya desktop 1919 × 998 yang diobservasi. Tablet/mobile BELUM terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada cookie dialog, consent banner, atau pop-up.
- Tidak ada harga di mana pun.
- Tidak ada konten sub-page yang berbeda di atas halaman /pricing, /about, /blog, /contact, /careers.
- Heading "About Me", "Websites & Apps", "Games & Interactive Experiences", "Performance & Polish", "My Tools" dan daftar tools TIDAK ditegaskan sebagai heading homepage — item-item itu tercantum di ekstraksi teks halaman tetapi TIDAK terlihat jelas di screenshot saat scroll, sehingga TIDAK dibangun sebagai heading.

## §12. YANG BELUM PASTI

- Teks kecil di dalam thumbnail Pokédex dan di kertas papan pengumuman tidak terbaca — TIDAK dikutip.
- Apakah gambar gagal dimuat tidak dapat dipastikan dari tampilan yang terlihat (hero dan hologram adalah adegan 3D/canvas, bukan gambar HTML; 0 gambar HTML ter-decode di tampilan hero, 5 ter-decode di tampilan Projects).
- Apakah situs menyajikan situs satu halaman yang sama di path sub-page TIDAK dikonfirmasi dengan klik atau scroll; sub-page di bawah atas halaman TIDAK terverifikasi.
- Tidak ada literal "USD" di situs ini yang perlu penanganan deskriptif; tidak ada harga yang ditulis.
