# Prompt Replika Final — GridRunner 91 — DPS #252 (gabungan No. 452)

- **URL:** https://gridrunner91.example
- **JENIS SITUS:** Landing infrastruktur blockchain / appchain — homepage satu layar (banyak halaman: homepage + halaman Docs)
- **Tanggal observasi:** Sabtu 28 Nov 2026 (live browser, load 2×, browser cloud Environment 1, desktop)
- **Catatan:** warna dideskripsikan dengan kata-kata saja, tanpa kode hex ("described, no hex published"); nama font tidak dicatat, hanya jenis huruf secara umum.
- **Bahasa situs:** Inggris. Semua teks situs verbatim Inggris, tidak diterjemahkan.

## Ringkasan audit / observasi

GridRunner 91 (gridrunner91.example) adalah landing infrastruktur appchain dengan homepage SATU LAYAR yang TIDAK scroll: header "GridRunner 91" + "Products", "Docs", "About", "GridRunner 91 App", "Claim SYND"; hero globe besar bertitik dengan headline "The infrastructure to infinitely scale Ethereum." dan tombol hitam "Stake" + "Build" ber-outline, dikelilingi logo-logo mengorbit ("ADRIFT", "clankerman", "LAYER3", "RELAY", "unite", "Eigen Cloud", "COMMONS", "AERODROME", "AminoChain", "ARBITRUM", "alchemy", "STADIUM" + dua logo tanpa nama); footer "SYND is available:" + "Coinbase", "Bybit", "Kucoin", "HTX", "Gate", "MEXC" + "Privacy" / "Terms" + ikon sosial. Load pertama blank putih total (hero melukis sangat lambat); reload langsung merender. Globe + logo mengorbit berotasi lambat terus-menerus (§8A 1 Terverifikasi / 3, interval tidak tercatat). Hover "Products" dua kali TIDAK PERNAH membuka dropdown — dropdown JANGAN dibangun. Tanpa baris copyright, tanpa banner cookie. Halaman kedua: Docs (gridrunner91.example) — "Build, deploy, and scale with your own appchain" + tiga kartu ("What is GridRunner 91?", "Why Appchains?", "The GridRunner 91 Stack") dengan tombol "Read more". Observasi hanya di satu ukuran desktop; perilaku tablet/mobile BELUM TERAMATI.

## Peta situs

- **Banyak halaman.** Halaman utama adalah homepage (https://gridrunner91.example) dan halaman Docs (https://gridrunner91.example).
- Halaman yang ditiru: homepage + halaman Docs.
- Link "Docs" di header menuju halaman Docs.
- "Products" tidak pernah membuka dropdown saat hover — tidak ada halaman/dropdown yang dibangun darinya. "About", "GridRunner 91 App", "Claim SYND" tidak diklik — hanya nama linknya yang tercatat (§12 spesifikasi).
- Tidak ada halaman di balik login / paywall yang teramati.

## Spesifikasi lengkap

# Spesifikasi Replika — GridRunner 91

- **URL:** https://gridrunner91.example
- **JENIS SITUS:** Landing infrastruktur blockchain / appchain — homepage satu layar (banyak halaman: homepage + halaman Docs)
- **Tanggal observasi:** Sabtu 28 Nov 2026 (live browser, load 2×, browser cloud Environment 1, desktop)
- **Catatan:** warna dideskripsikan dengan kata-kata saja, tanpa kode hex ("described, no hex published"); nama font tidak dicatat, hanya jenis huruf secara umum.
- **Bahasa situs:** Inggris. Semua teks situs di bawah ini verbatim Inggris, tidak diterjemahkan.

## 1. IDENTITAS

- **Nama situs:** GridRunner 91
- **URL:** https://gridrunner91.example
- **JENIS SITUS:** Landing infrastruktur blockchain / appchain — homepage satu layar
- **Tanggal observasi:** Sabtu 28 Nov 2026
- **Judul tab homepage:** tidak tercatat dalam laporan — lihat §12.
- **Judul tab halaman kedua:** tidak tercatat dalam laporan — lihat §12.

## 2. PETA SITUS

- **Banyak halaman.** Halaman utama adalah homepage (https://gridrunner91.example) dan halaman Docs (https://gridrunner91.example).
- Halaman yang ditiru: homepage + halaman Docs.
- Link "Docs" di header menuju halaman Docs.
- Link header lainnya ("Products", "About", "GridRunner 91 App", "Claim SYND") tidak membuka halaman yang teramati — "Products" tidak pernah membuka dropdown saat hover; "About", "GridRunner 91 App", "Claim SYND" tidak diklik saat observasi (§12).
- Tidak ada halaman di balik login / paywall yang teramati.

## 3. PALET WARNA

- Latar putih polos; teks hitam dan titik-titik globe hitam; hampir monokrom hitam-putih (described, no hex published).
- Tombol "Stake" hitam solid; tombol "Build" putih ber-outline.
- Satu logo tanpa nama berupa kotak-kotak hijau di sekitar globe — warna hijau logo itu tercatat sebagai pengamatan visual, tanpa nama (lihat §12).
- Tidak ada warna aksen lain yang tercatat.

## 4. TIPOGRAFI

- Headline besar, sans-serif polos, bobot ringan — frasa pertama tebal, sisanya lebih ringan.
- Teks header/footer kecil, sans-serif polos.
- Tidak ada nama font yang dicatat.

## 5. LAYOUT UMUM

- Satu layar penuh, TIDAK scroll — header di atas, satu hero di tengah (globe + headline + dua tombol), strip footer di bawah dengan daftar exchange dan "Privacy / Terms" plus ikon sosial.
- Scroll ke bawah tidak menampilkan seksi lain; halaman tidak scroll melewati satu layar ini.
- Globe besar bertitik di tengah hero, dengan logo/wordmark mengorbit di sekelilingnya.

## 6. URUTAN SECTION PER HALAMAN

### Homepage (https://gridrunner91.example)
1. Header ("GridRunner 91" + "Products", "Docs", "About", "GridRunner 91 App", "Claim SYND")
2. Hero (globe bertitik + headline "The infrastructure to infinitely scale Ethereum." + tombol "Stake" dan "Build" + logo-logo mengorbit)
3. Footer ("SYND is available:" + daftar exchange + "Privacy" / "Terms" + ikon sosial)

### Halaman Docs (https://gridrunner91.example)
1. Header Docs ("GridRunner 91 Stack", "Example App", "SYND", "Commons Chain", "gridrunner91.example", "Search ⌘ K")
2. "Build, deploy, and scale with your own appchain" + intro
3. Tiga kartu ("What is GridRunner 91?", "Why Appchains?", "The GridRunner 91 Stack") — masing-masing dengan tombol "Read more"

## 7. PER SECTION

### 7.1 Header (homepage)

- Kiri: wordmark "GridRunner 91".
- Tengah/kanan: "Products" (tombol dropdown), "Docs", "About", "GridRunner 91 App", "Claim SYND" (dua terakhir dalam tombol pil ber-outline).
- "Docs" membuka halaman Docs (view kedua di build).
- Hover "Products" dua kali TIDAK menghasilkan dropdown yang terlihat di screenshot — dropdown TIDAK pernah terbuka; di build dropdown TIDAK dibuat (lihat §8A baris 3 dan §12).
- "About", "GridRunner 91 App", "Claim SYND" tidak diklik saat observasi; efek klik BELUM TERAMATI; di build data-dead.

### 7.2 Hero (homepage)

- Globe besar bertitik di tengah, dengan logo/wordmark mengorbit di sekelilingnya.
- Headline (H1): "The infrastructure to infinitely scale Ethereum." — "The infrastructure to" dalam huruf tebal gelap, "infinitely scale Ethereum." dalam huruf gelap yang lebih ringan, di tengah di atas globe.
- Tombol di bawah headline: "Stake" (hitam solid) dan "Build" (putih ber-outline). Efek klik BELUM TERAMATI; di build data-dead.
- Logo/wordmark di sekitar globe, verbatim: "ADRIFT", "clankerman", "LAYER3", "RELAY", "unite", "Eigen Cloud", "COMMONS", "AERODROME", "AminoChain", "ARBITRUM", "alchemy", "STADIUM" — plus satu logo kotak-kotak hijau tanpa nama dan satu logo centang gaya Nike tanpa nama (lihat §12).
- Tidak ada teks body lain yang terlihat di homepage.
- Globe dan logo di sekelilingnya berotasi / bergeser perlahan terus-menerus — posisi logo berbeda antar screenshot berurutan (mis. "Eigen Cloud", "AminoChain", dan "ARBITRUM" berpindah mengelilingi globe) — lihat §8A baris 2.

### 7.3 Footer (homepage)

- "SYND is available:" diikuti nama exchange: "Coinbase", "Bybit", "Kucoin", "HTX", "Gate", "MEXC".
- "Privacy", "Terms" (efek klik BELUM TERAMATI; di build data-dead).
- Ikon sosial Discord, Telegram, X, dan GitHub — ikon saja, tanpa teks (lihat §12).
- Tidak ada baris copyright yang terlihat — lihat §12.

### 7.4 Halaman Docs (https://gridrunner91.example)

- Header: "GridRunner 91 Stack", "Example App", "SYND", "Commons Chain", "gridrunner91.example", "Search ⌘ K".
- Heading: "Build, deploy, and scale with your own appchain"
- Intro: "Infrastructure for scalable, programmable, atomically composable appchains. Giving you complete control over your network, sequencer, and economy."
- Kartu 1: "What is GridRunner 91?" / "GridRunner 91 is infrastructure for building and scaling appchains with programmable onchain sequencers." — tombol "Read more".
- Kartu 2: "Why Appchains?" / "An appchain is a blockchain customized to a particular application or ecosystem and its needs." — tombol "Read more".
- Kartu 3: "The GridRunner 91 Stack" / "GridRunner 91 makes it easy to build and scale appchains with programmable onchain sequencers." — tombol "Read more".
- Tombol "Read more" tidak diklik saat observasi; efek klik BELUM TERAMATI; di build data-dead.
- Halaman Docs memuat lambat (kosong dulu) — lihat §8A baris 1 dan §12.
- Header dan footer halaman Docs tidak dideskripsikan terpisah selain header di atas; footer view Docs tidak tercatat — di build footer homepage dipakai juga di view Docs untuk navigasi kembali (lihat laporan beda).

## 8. KOMPONEN & INTERAKSI

- Globe + logo mengorbit: berotasi / bergeser perlahan terus-menerus — di build globe dan cincin logo berotasi lambat lewat penambahan sudut per frame animasi (mengikuti penggerak JS asli yang terukur di inspeksi terminal: `rotation.y += .001` per frame; tanpa konstanta durasi — interval tidak tercatat, lihat §8A baris 2 dan laporan beda).
- Dropdown "Products": TIDAK PERNAH terbuka saat hover — di build TIDAK dibuat dropdown; "Products" data-dead.
- Tombol "Stake" dan "Build", "About", "GridRunner 91 App", "Claim SYND", "Privacy", "Terms", tombol "Read more": efek klik BELUM TERAMATI; di build data-dead.
- Link "Docs" membuka halaman Docs (view kedua).
- Halaman TIDAK scroll — di build halaman homepage dibuat satu layar penuh tanpa scroll.
- Tidak ada banner cookie.
- Tidak ada gerakan lain yang terverifikasi.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Load paint-in — globe dan headline muncul setelah jeda (halaman putih kosong dulu) | Load — homepage, hero | BELUM TERAMATI | tidak tercatat |
| 2 | Rotasi / drift globe — globe bertitik dan logo di sekelilingnya berotasi / bergeser perlahan; posisi logo berbeda antar screenshot | Kontinu / ambient — homepage, hero | TERVERIFIKASI | tidak tercatat |
| 3 | Hover "Products" — tidak ada perubahan terlihat di screenshot | Hover — header homepage | BELUM TERAMATI | tidak tercatat |

Terdokumentasi: 1 Terverifikasi, 2 Belum teramati. Durasi TIDAK ADA yang terisi dari inspeksi terminal: baris 1 adalah loading (halaman putih kosong), BUKAN fade-in — nilai .5s (`.animate-fade-in`) DILARANG diisi; baris 2 durasi rotasi globe TIDAK terukur dari CSS (globe digerakkan JS `rotation.y += .001` per frame, tanpa durasi tetap; tidak ada keyframes rotasi globe di CSS); baris 3 tidak ada gerakan. Lihat section INSPEKSI TERMINAL di prompt.md.

## 9. ALUR (jika ada)

- Klik "Docs" di header → halaman Docs (https://gridrunner91.example).
- Tidak ada alur lain yang teramati — "Products" tidak membuka apa pun saat hover; tombol-tombol lain tidak diklik.
- Tidak ada alur form / keranjang / checkout / pencarian lain yang teramati di situs ini.

## 10. RESPONSIF

- Observasi hanya di satu ukuran desktop; perilaku tablet/mobile BELUM TERAMATI.
- Tidak ada ukuran layar lain yang dicek.

## 11. YANG TIDAK ADA

- Tidak ada scroll — homepage satu layar; scroll ke bawah tidak menampilkan seksi lain.
- Tidak ada dropdown "Products" — hover dua kali tidak membuka menu apa pun.
- Tidak ada baris copyright yang terlihat.
- Tidak ada banner cookie / consent di homepage maupun Docs.
- Tidak ada teks body lain di homepage selain headline, tombol, dan teks header/footer.
- Tidak ada animasi load yang terverifikasi sebagai animasi (blank putih pertama adalah loading, bukan fade-in).

## 12. YANG BELUM PASTI

- Load pertama: dua screenshot pertama menampilkan halaman putih kosong total (hanya header/footer); globe dan headline baru muncul setelah scroll — hero melukis sangat lambat. Load kedua (reload) langsung merender hero. Karena blank putih itu adalah loading, baris 1 §8A berstatus BELUM TERAMATI dan nilai fade-in .5s dari CSS DILARANG diisi — lihat §8A.
- Logo tanpa nama di sekitar globe: satu logo kotak-kotak hijau dan satu logo centang gaya Nike — keduanya tanpa nama; di build keduanya dirender sebagai placeholder bentuk tanpa teks.
- Posisi pasti tiap logo mengorbit di sekitar globe TIDAK tercatat (posisi berubah antar screenshot karena rotasi) — di build logo ditempatkan mengelilingi globe dalam posisi awal yang wajar, lalu cincin berotasi lambat.
- Ikon sosial footer (Discord, Telegram, X, GitHub) hanya ikon tanpa teks — di build dirender sebagai bentuk placeholder kecil dengan label aksesibilitas, tanpa teks terlihat.
- Judul tab homepage dan halaman Docs TIDAK tercatat dalam laporan — di build judul dokumen memakai nama situs saja ("GridRunner 91" / "GridRunner 91 Docs").
- Efek klik "Stake", "Build", "About", "GridRunner 91 App", "Claim SYND", "Privacy", "Terms", dan tombol "Read more" BELUM TERAMATI.
- Footer halaman Docs tidak tercatat — di build footer homepage dipakai juga di view Docs untuk navigasi kembali.
- Perilaku tablet/mobile BELUM TERAMATI.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

### #452 — GridRunner 91

Sumber: https://gridrunner91.example — dicek terminal 28 Nov 2026 ~02:04–02:10 +03, homepage 1.097.284 byte (HTTP 200), CSS 1 file berhasil didownload (38.777 byte).

CSS:
- `https://gridrunner91.example` — 38.777 byte.

Font: Oracle — `var(--font-oracle-book)` / `var(--font-oracle-medium)`; @font-face `oracleLight`, `oracleBook`, `oracleBookItalic`; monospace fallback ui-monospace/SFMono-Regular/Menlo/Monaco/Consolas.

Warna token (hex terbanyak): #0000 (11×), #161616 (3×), #fff (2×), #9ca3af (1×), #FCFCFC (1×), #212629 (1×), #3f3f3f (1×). Situs hampir monokrom hitam-putih.

Elemen utama / inline style: H1 `.text-4xl{font-size:40px;line-height:1}` — class H1 di HTML: `text-black text-4xl font-oracle-medium mb-8 text-center`. Inline style di HTML: 6 atribut — H1 `style="opacity:0;transform:translateY(10px)"` (fade-in via JS), 2× `opacity:0;transform:translateY(10px)` lain, canvas globe `position:relative;width:100%;height:100%;overflow:hidden;pointer-events:auto`.
Container/grid: tidak ada class `container`/`grid` bernama di HTML homepage (layout Tailwind utility + canvas full-screen).

Durasi & easing:
- Durasi terukur: .15s (9×), .5s (2×), 1s (1×), .2s (1×), .3s (1×). Pemakaian: `.animate-fade-in{animation:fade-in .5s ease-in forwards}`; `.animate-spin{animation:spin 1s linear infinite}`; utility `.duration-200` .2s, `.duration-300` .3s, `.duration-500` .5s; transition default `.15s` cubic-bezier(.4,0,.2,1). Durasi rotasi globe TIDAK terukur dari CSS — globe digerakkan JS (chunk halaman utama): `rotation.y += .001` per frame (requestAnimationFrame), tanpa durasi tetap; tidak ada keyframes rotasi globe di CSS.
- Easing: cubic-bezier(.4,0,.2,1) (9×), ease-in (2×), linear (2×), ease (1×), cubic-bezier(.4,0,1,1) (1×), ease-in-out (1×), ease-out (1×), cubic-bezier(0,0,.2,1) (1×).
- Keyframes: `fade-in` (`@keyframes fade-in{0%{opacity:0}to{opacity:1}}`) dan `spin` (rotate 1turn).

Layout & mobile: breakpoint min-width 640px / 768px / 1024px / 1280px / 1536px / 1920px (skala Tailwind); max-width 1300px / 1000px (1× masing-masing). Radius: .25rem (1×), 9999px (1×), .125rem (1×), 0 (1×). Ukuran teks: 3rem (4×), 1.25rem (4×), 1.5rem (3×), 40px (3×), 1.125rem (3×), .875rem (3×), 1.875rem (2×), .75rem (2×).

Cross-check string: "infinitely scale Ethereum" — KETEMU (1× di HTML homepage).
Status: TERINSPEKSI.

Pemetaan ke §8A: TIDAK ADA baris §8A yang terisi durasi dari inspeksi terminal. Baris 1 (load paint-in, BELUM): blank putih adalah loading, BUKAN fade-in — nilai .5s (`.animate-fade-in`) DILARANG diisi. Baris 2 (rotasi globe, TERVERIFIKASI): durasi TIDAK terukur — globe digerakkan JS `rotation.y += .001` per frame tanpa durasi tetap; build memakai penambahan sudut per frame yang sama (bukan konstanta durasi). Baris 3 (hover "Products", BELUM): tidak ada gerakan yang terverifikasi.

Yang BELUM TERAMATI: semua durasi §8A; durasi rotasi globe; durasi load paint-in.

## Catatan verifikasi

- §8A: 1 Terverifikasi / 3 (globe rotation/drift TERVERIFIKASI, tidak tercatat; load paint-in BELUM; hover "Products" BELUM). Durasi TIDAK ADA yang terisi dari inspeksi terminal — lihat pemetaan di section INSPEKSI TERMINAL.
- Perbedaan yang diketahui: dropdown "Products" TIDAK dibangun (tidak pernah terbuka saat hover); rotasi globe + logo mengorbit dibangun lewat penambahan sudut per frame mengikuti `rotation.y += .001` yang terukur (tanpa konstanta durasi); dua logo tanpa nama dirender sebagai placeholder bentuk tanpa teks; posisi awal logo mengorbit tidak tercatat pasti; ikon sosial dirender sebagai placeholder bentuk tanpa teks; footer homepage dipakai juga di view Docs; judul dokumen memakai nama situs saja karena judul tab tidak tercatat; perilaku tablet/mobile BELUM TERAMATI.
- Lihat `replika-syndicate-io-laporan-beda.md` untuk tabel verifikasi lengkap.
