# Spesifikasi Replika — SyncHarbor 15

- **URL:** https://syncharbor15.example
- **JENIS SITUS:** Developer-tools site untuk Basechain/Strata — landing developer tools (banyak halaman: homepage + halaman Docs)
- **Tanggal observasi:** Sabtu 28 Nov 2026 (live browser, load 2×, browser cloud Environment 1, desktop)
- **Catatan:** warna dideskripsikan dengan kata-kata saja, tanpa kode hex ("described, no hex published"); nama font tidak dicatat, hanya jenis huruf secara umum.
- **Bahasa situs:** Inggris. Semua teks situs di bawah ini verbatim Inggris, tidak diterjemahkan.

## 1. IDENTITAS

- **Nama situs:** SyncHarbor 15
- **URL:** https://syncharbor15.example
- **JENIS SITUS:** Developer-tools site untuk Basechain/Strata — landing developer tools
- **Tanggal observasi:** Sabtu 28 Nov 2026
- **Judul tab homepage:** tidak tercatat dalam laporan — lihat §12.
- **Judul tab halaman kedua:** tidak tercatat dalam laporan — lihat §12.

## 2. PETA SITUS

- **Banyak halaman.** Halaman utama adalah homepage (https://syncharbor15.example) dan halaman Docs (https://syncharbor15.example).
- Halaman yang ditiru: homepage + halaman Docs.
- Link "Docs ↗" di header menuju halaman Docs — tetapi link itu pertama kali membuka alamat rusak https://syncharbor15.example (halaman kosong, lalu "Page not found" setelah reload); alamat bersih https://syncharbor15.example yang dimuat dengan benar (lihat §11/§12).
- Link header lainnya ("APIs & Tools", "Build", "Resources", "Blog") tidak dibuka saat observasi — halaman-halaman itu tidak teramati, hanya nama linknya yang tercatat (§12).
- Tidak ada halaman di balik login / paywall. "Sign in" tidak digunakan (tidak ada percobaan login).

## 3. PALET WARNA

- Latar abu-abu hangat pucat / off-white; teks hitam (described, no hex published).
- Aksen oranye-merah terang (tombol "Sign in", pola ASCII-art hero).
- Tombol hero "Start building →" abu-abu; kartu dan border abu-abu.
- Pop-up newsletter hijau pucat di sudut kanan bawah — hanya §12, TIDAK dibangun.
- Tidak ada warna aksen lain yang tercatat.

## 4. TIPOGRAFI

- Headline sangat tebal, condensed, sans-serif hitam, huruf kapital.
- Teks body kecil, sans-serif polos.
- Logo dan beberapa label memakai gaya monospace.
- Tidak ada nama font yang dicatat.

## 5. LAYOUT UMUM

- Header atas: logo "//sh15" di kiri; "APIs & Tools", "Build", "Resources", "Blog", "Docs ↗", tombol oranye "Sign in" di kanan.
- Panel hero besar membulat: headline di tengah, subtext, tombol, lalu pola ASCII-art oranye padat di paruh bawah yang menjulang seperti skyline.
- Seksi developer-tools dengan tab tampilan BENTO/TREE dan kartu FEATURED.
- Seksi "Latest posts & videos" (2 kartu besar + 2 kartu kecil).
- Call-to-action besar "Let's get building."
- Footer pucat dengan form newsletter dan kolom link bergaya tree.
- Pop-up newsletter hijau pucat menutupi sudut kanan bawah di setiap tampilan — hanya §12, TIDAK dibangun.

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://syncharbor15.example)
1. Header (logo "//sh15" + nav + "Docs ↗" + "Sign in")
2. Hero ("BUILD ON BASECHAIN LAYERS." + subtext + "Start building →" + pola ASCII-art oranye)
3. Seksi developer-tools ("DEVELOPER TOOLS FOR BASECHAIN LAYERS" + "VIEW:" BENTO/TREE + "MODE:" FEATURED + kartu Eventhook dan Strata Blockchain API)
4. "Latest posts & videos" (4 kartu postingan)
5. "Let's get building." (call-to-action)
6. Footer (form newsletter + 6 kolom link tree + "Patent Pledge" / "Terms of Service" / "Privacy" / "Status All systems normal")

### Halaman Docs (https://syncharbor15.example — alamat bersih)
1. Header Docs ("Tools", "APIs", "Resources", "Search ⌘ K", toggle terang/gelap, "EN", "Get API keys ↗")
2. "Welcome to SyncHarbor 15 Docs" + intro + kartu "Strata API Reference" dan "Guides"
3. "TOOLS" — "Eventhooks BETA"
4. "APIS" — daftar API
5. "RESOURCES" — "Guides", "SyncHarbor 15 Archive"

## 7. PER SECTION

### 7.1 Header (homepage)

- Kiri: logo "//sh15".
- Kanan: "APIs & Tools", "Build", "Resources", "Blog", "Docs ↗" (tombol ber-outline), "Sign in" (tombol oranye solid).
- Hover "Build" membuka dropdown yang menampilkan "SyncHarbor 15 Docs" dan "Guides" — menu muncul tanpa transisi yang teramati (lihat §8A baris 2).
- "Sign in" tidak digunakan saat observasi; efek klik BELUM TERAMATI; di build data-dead.
- "Docs ↗" membuka halaman Docs (view kedua di build, alamat bersih — lihat §7.7 dan §12).

### 7.2 Hero (homepage)

- Panel besar membulat berlatar abu-abu hangat pucat.
- Headline (H1): "BUILD ON BASECHAIN LAYERS."
- Subtext: "Building on Basechain is hard. SyncHarbor 15's developer tools make it easier."
- Tombol abu-abu: "Start building →" (efek klik BELUM TERAMATI; di build data-dead).
- Paruh bawah hero: pola ASCII-art oranye padat berisi garis miring, hash, asterisk, dan tanda mirip huruf, menjulang seperti skyline.
- Pola ASCII-art pada load pertama tidak ada / sangat jarang di screenshot pertama, lalu terisi makin padat pada tampilan berikutnya — lihat §8A baris 1.

### 7.3 Seksi developer-tools

- Label: "DEVELOPER TOOLS FOR BASECHAIN LAYERS"
- "VIEW:" — tab "BENTO" dan "TREE" (efek klik BELUM TERAMATI; di build data-dead).
- "MODE:" — "FEATURED"
- Kartu 1: "Eventhook →" / "Build smarter apps with webhook-like triggers that react to onchain events in real time."
- Kartu 2: "Strata Blockchain API →" / "The foundation for every Strata app. Get onchain data, interact with smart contracts, and broadcast" — deskripsi terpotong di observasi; kalimat tidak dilengkapi (lihat §12).
- Efek klik kartu BELUM TERAMATI; di build data-dead.
- Beberapa gambar postingan / tool masih loading saat disampling — lihat §12.

### 7.4 "Latest posts & videos"

- Heading: "Latest posts & videos"
- 4 kartu postingan, verbatim, berurutan:
  1. "August 11, 2026" / "Introducing Free API Access for Every Strata Builder"
  2. "February 6, 2026" / "Eventhooks v2 Is Now Generally Available"
  3. "June 10, 2025" / "A Breakdown of Strata' Proof of Transfer Smart Contract"
  4. "June 10, 2025" / "Building Faster Payment Solutions for Basechain"
- Link: "View the Blog →" (efek klik BELUM TERAMATI; di build data-dead).
- Laporan menyebut 2 kartu besar + 2 kartu kecil; penetapan kartu mana yang besar dan mana yang kecil mengikuti urutan pencantuman di atas (dua pertama besar, dua berikutnya kecil) — lihat §12.

### 7.5 "Let's get building." (call-to-action)

- Heading besar: "Let's get building."
- Tidak ada tombol atau teks lain yang tercatat di seksi ini — lihat §12.

### 7.6 Footer (homepage)

- Form newsletter: "STAY UP TO DATE WITH PRODUCT UPDATES, LEARNING RESOURCES, AND MORE." / "YOUR EMAIL" / "[ SUBSCRIBE ]" (tombol "[ SUBSCRIBE ]" tidak digunakan saat observasi; di build data-dead).
- Enam heading kolom link: "APIs /", "Tools /", "Build /", "Company /", "Resources /", "Social /".
- Link-link tree, verbatim, dalam urutan pencantuman laporan: "├── Strata Blockchain API", "├── Token Metadata API", "├── Eventhooks", "├── Documentation", "├── Guides", "├── Careers # we're hiring", "├── About us", "└── Press", "├── Blog", "├── Videos", "└── Newsletter", "├── X", "├── Join Discord", "├── Github", "└── YouTube".
- Penetapan link mana masuk kolom mana TIDAK tercatat dalam laporan — di build link-link dirender sebagai satu daftar tree dalam urutan pencantuman, tanpa dikelompokkan ke kolom (lihat §12).
- Baris bawah footer: "Patent Pledge", "Terms of Service", "Privacy", "Status All systems normal".
- Baris copyright TIDAK terlihat di screenshot yang disimpan — lihat §12.
- bot-check dan checkbox consent HANYA §12 (milik pop-up newsletter) — TIDAK dibangun; lihat §12.

### 7.7 Halaman Docs (https://syncharbor15.example — alamat bersih)

- Header: "Tools", "APIs", "Resources", "Search ⌘ K", toggle terang/gelap, "EN", tombol oranye "Get API keys ↗" (efek klik BELUM TERAMATI; di build data-dead).
- Heading: "Welcome to SyncHarbor 15 Docs"
- Intro: "Find all the guides and resources you need to build on Strata."
- Kartu: "Strata API Reference" / "Explore API endpoints for interacting with the Strata Blockchain."
- Kartu: "Guides" / "Explore guides for building on Strata."
- "TOOLS" — "Eventhooks BETA" / "Create custom event streams and triggers for real-time blockchain data processing."
- "APIS" — "Strata Blockchain API", "Strata Node RPC API", "Eventhooks API NEW", "Token Metadata API", "Signer Metrics API".
- "RESOURCES" — "Guides", "SyncHarbor 15 Archive".
- Header dan footer halaman Docs tidak dideskripsikan terpisah selain header di atas; di build header homepage TIDAK dipakai di view Docs — view Docs memakai header Docs-nya sendiri seperti tercatat. Footer view Docs tidak tercatat — di build footer homepage dipakai juga di view Docs untuk navigasi kembali (lihat laporan beda).
- CACAT: link header "Docs ↗" di homepage pertama kali membuka https://syncharbor15.example yang menampilkan halaman putih kosong, lalu setelah reload "Page not found". Alamat bersih https://syncharbor15.example (redirect ke https://syncharbor15.example) baru memuat dengan benar. Di build, "Docs ↗" membuka view Docs di alamat bersih — cacat link rusak dicatat di §11/§12 dan laporan beda, bukan direproduksi sebagai halaman rusak.

## 8. KOMPONEN & INTERAKSI

- Dropdown "Build": hover membuka menu berisi "SyncHarbor 15 Docs" dan "Guides"; menu muncul tanpa transisi yang teramati — di build dropdown tampil saat hover, tanpa animasi transisi.
- Pola ASCII-art hero: terisi makin padat saat load dan saat scroll kembali ke atas — di build pola dirender dengan pengisian progresif per frame animasi (tanpa konstanta durasi; durasi tidak tercatat — lihat §8A baris 1 dan laporan beda).
- Tab BENTO/TREE: efek klik BELUM TERAMATI; di build data-dead.
- Tombol "Start building →", "Sign in", "View the Blog →", kartu tool, kartu postingan, link footer, "[ SUBSCRIBE ]", "Get API keys ↗": efek klik BELUM TERAMATI; di build data-dead.
- Form newsletter footer: field "YOUR EMAIL" kosong dan data-dead (tidak ada yang diisi/dikirim saat observasi).
- Pop-up newsletter hijau pucat TIDAK dibangun (hanya §12).
- Tidak ada banner cookie.
- Tidak ada gerakan lain yang terverifikasi saat load atau scroll.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Pola ASCII-art oranye hero — muncul / terisi makin padat dari jarang ke padat | Load / Scroll — homepage, hero | TERVERIFIKASI | tidak tercatat |
| 2 | Dropdown "Build" — menu muncul menampilkan "SyncHarbor 15 Docs" dan "Guides" | Hover — header homepage | BELUM TERAMATI | tidak tercatat |
| 3 | Hover "Start building →" / item nav — tidak ada perubahan warna atau underline yang terlihat di screenshot | Hover — homepage | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 1 Terverifikasi, 2 Belum teramati. Durasi TIDAK ADA yang terisi dari inspeksi terminal: durasi pola ASCII-art TIDAK terukur dari CSS (tidak ada keyframes/animation untuk pola ASCII); nilai .2s (`.dropdown-link`) dan .25s (tombol hero `.orange-rebrand-button.homepage-hero`) ada di CSS tetapi TIDAK dipetakan ke baris §8A karena observasi browser tidak memverifikasi gerakan/transisinya (baris 2 muncul tanpa transisi teramati; baris 3 tidak ada perubahan terlihat). Lihat section INSPEKSI TERMINAL di prompt.md.

## 9. ALUR (jika ada)

- Klik "Docs ↗" di header → halaman Docs (https://syncharbor15.example alamat bersih; link aslinya rusak ke /en/en — lihat §7.7).
- Dropdown "Build" (hover) menampilkan "SyncHarbor 15 Docs" dan "Guides".
- Tidak ada alur form / keranjang / checkout / pencarian lain yang teramati di situs ini.
- Tidak ada sign-up / akun yang dipakai — "Sign in" tidak digunakan.

## 10. RESPONSIF

- Observasi hanya di satu ukuran desktop; perilaku tablet/mobile BELUM TERAMATI.
- Tidak ada ukuran layar lain yang dicek.

## 11. YANG TIDAK ADA

- Tidak ada banner cookie / consent — satu-satunya elemen consent adalah bot-check dan checkbox consent di pop-up newsletter (§12).
- Tidak ada login / paywall yang dipakai.
- Tidak ada baris copyright yang terlihat di footer.
- Link "Docs ↗" di header RUSAK — pertama kali membuka https://syncharbor15.example (halaman putih kosong, lalu "Page not found" setelah reload); hanya alamat bersih https://syncharbor15.example yang memuat benar.
- Tidak ada tombol atau teks lain yang tercatat di seksi "Let's get building." selain headingnya.
- Tidak ada animasi hover yang terverifikasi (baris 2–3 §8A BELUM TERAMATI).

## 12. YANG BELUM PASTI

- Pop-up newsletter hijau pucat di sudut kanan bawah — tampil menutupi sudut kanan bawah di setiap tampilan, TIDAK dibangun, dicatat di sini saja. Teks pop-up yang tercatat: bot-check "I'm not a robot" / "bot-check" dan checkbox consent "I AGREE TO RECEIVE MARKETING COMMUNICATIONS FROM SyncHarbor 15, AND I CONSENT TO MY PERSONAL INFORMATION BEING PROCESSED IN ACCORDANCE WITH SyncHarbor 15'S PRIVACY POLICY." — keduanya TIDAK diklik / diisi saat observasi dan TIDAK dirender di build.
- Deskripsi kartu "Strata Blockchain API" terpotong di observasi: "The foundation for every Strata app. Get onchain data, interact with smart contracts, and broadcast" — kelanjutan kalimat BELUM TERAMATI; di build kalimat dirender terpotong apa adanya, tanpa dilengkapi.
- Penetapan link footer mana masuk kolom mana (APIs / Tools / Build / Company / Resources / Social) TIDAK tercatat dalam laporan — di build ke-14 link tree dirender sebagai satu daftar dalam urutan pencantuman, tanpa dikelompokkan ke kolom.
- Penetapan kartu "Latest posts & videos" mana yang besar dan mana yang kecil TIDAK tercatat pasti (laporan hanya menyebut 2 besar + 2 kecil) — di build dua kartu pertama dirender besar dan dua berikutnya kecil, mengikuti urutan pencantuman.
- Beberapa gambar postingan / tool masih loading saat disampling — isi gambar-gambar itu BELUM TERAMATI; di build kartu postingan dan kartu tool dirender tanpa gambar.
- Baris copyright footer TIDAK terlihat di screenshot yang disimpan — BELUM TERAMATI; tidak dirender di build.
- Judul tab homepage dan halaman Docs TIDAK tercatat dalam laporan — di build judul dokumen memakai nama situs saja ("SyncHarbor 15" / "SyncHarbor 15 Docs").
- Link header "APIs & Tools", "Build", "Resources", "Blog" tidak dibuka saat observasi — isi halaman-halaman itu BELUM TERAMATI.
- Efek klik "Start building →", "Sign in", "View the Blog →", kartu tool, kartu postingan, link footer, "[ SUBSCRIBE ]", "Get API keys ↗", dan tab BENTO/TREE BELUM TERAMATI.
- Header dan footer halaman Docs tidak dideskripsikan terpisah dalam laporan selain header di §7.7 — di build footer homepage dipakai juga di view Docs untuk navigasi kembali.
- Perilaku tablet/mobile BELUM TERAMATI.
- CACAT (dicatat dua arah, tidak direkonsiliasi): link header "Docs ↗" mengarah ke https://syncharbor15.example yang rusak (kosong lalu "Page not found"), SEMENTARA alamat bersih https://syncharbor15.example memuat Docs dengan benar. Di build yang dibuka adalah view Docs di alamat bersih.
