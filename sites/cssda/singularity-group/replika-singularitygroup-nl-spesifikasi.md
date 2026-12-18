# Spesifikasi Replika 1:1 — Civic Academy Group — https://civicacademy.example

Gabungan No. 578 (DPS batch 76, CSSDA; DPS #378). Diobservasi live 28 Nov 2026, browser cloud, desktop, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2× pada "OUR COMPANIES", satu halaman kedua dibuka (Civic Academy, eksternal). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie-consent modal yang menutupi halaman.

## 1. Identitas

- Nama situs: Civic Academy
- URL: https://civicacademy.example
- Jenis: situs Dutch holding company dengan visual 3D/WebGL interaktif yang dijelajahi dengan scroll, gerak kursor, dan drag — satu homepage panjang + halaman kedua eksternal (Civic Academy).
- Bahasa: Inggris (pilihan bahasa "NL" / "FR" / "EN" di top bar).
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat; footer menyatakan "No cookies are used on this website."

## 2. Struktur

- Top bar: nama perusahaan, tautan "COMPANIES" / "THE GROUP" / "CONTACT", pilihan bahasa "NL" / "FR" / "EN".
- Hero: black hole dengan cincin oranye di angkasa berbintang, headline besar, label perusahaan.
- Scroll 3D panjang menembus angkasa (scrolling lambat dan sticky di section 3D).
- Section "RENDERED LIVE" / "Civic Academy".
- Section "Our companies" dengan dua kartu perusahaan.
- Footer end-screen dengan menu, legal, dan kontak.
- Urutan halaman: top bar — hero (black hole) — scroll 3D angkasa — "RENDERED LIVE" / "Civic Academy" — "Our companies" — footer.

## 3. Warna

- Latar hitam angkasa, teks putih.
- Cincin oranye dan glow nebula oranye, aksen oranye kecil.
- Label kecil kapital polos.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Headline memakai huruf putih besar.
- Label memakai huruf kapital kecil polos.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu halaman scroll panjang, hero fullscreen.
- Section "Our companies" dengan dua kartu perusahaan berdampingan.
- Footer end-screen di bawah section perusahaan.

## 6. Komponen

- Top bar: "Civic Academy GROUP B.V.", tautan "COMPANIES" / "THE GROUP" / "CONTACT", "NL" / "FR" / "EN".
- Dialog vote (bukan cookie modal): "DESIGN AWARDS · NOMINEE" / "Vote for the Civic Academy website" dengan countdown live dan tombol dismiss "Later".
- Hero: black hole dengan cincin oranye, headline, label perusahaan, tautan "EXPERIENCE ORIGINS" / "OUR COMPANIES" / "EXPLORE THE UNIVERSE" / "DISCOVER".
- Section "RENDERED LIVE" / "Civic Academy" dengan tautan "EXPERIENCE ORIGINS →" / "EXPLORE THE UNIVERSE →".
- Kartu perusahaan: Civic Academy dan Hexuvium.
- Footer: menu "OUR COMPANIES" / "THE GROUP", "MENU", "NL FR EN", "Legal Notice", "Privacy", alamat, email, "© 2026 Civic Academy Group B.V.", "KvK 00000000".

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- H1: "The moment everything aligns."
- Top bar: "COMPANIES" / "THE GROUP" / "CONTACT" / "Civic Academy GROUP B.V." / "NL" / "FR" / "EN"
- "DUTCH HOLDING COMPANY · SINCE 2026"
- "Dutch holding company of civicacademy.example (technology & AI) and Hexuvium (property management)."
- "Civic Academy" / "TECHNOLOGY & AI · NETHERLANDS"
- "HEXUVIUM." / "PROPERTY MANAGEMENT · IRELAND · 100 %"
- "EXPERIENCE ORIGINS" / "OUR COMPANIES" / "EXPLORE THE UNIVERSE" / "DISCOVER"
- "[terpotong] B.V. aligns capital, governance and independent teams, in technology and property management."
- "RENDERED LIVE" / "Civic Academy" / "At the centre, one force: build, automate, last." / "EXPERIENCE ORIGINS →" / "EXPLORE THE UNIVERSE →"
- "Our companies" / "TWO BODIES · ONE CENTRE" / "MOVE YOUR CURSOR: GRAVITY BENDS THE LIGHT. CLICK A COMPANY." / "civicacademy.example" / "B2B appointment setting, software and digital products, branding and content, AI tools training." / "Hexuvium Services Ltd" / "Short-term rental management on behalf of owners: listings, bookings, guests, upkeep."
- Dialog vote: "DESIGN AWARDS · NOMINEE" / "Vote for the Civic Academy website" / "Our group's website, built by civicacademy.example, is in the running for the UI, UX and Innovation awards. Public vote, no account needed." / "Voting ends: Monday 30 November, 7:35 am (CET)" / "02 DAYS 04 HOURS 06 MIN 18 SEC" (lalu "16 SEC" pada view berikutnya) / "Later"
- Footer: "Civic Academy Group B.V. Dutch holding company, Havenstad." / "The universe is too big for small ambitions." / "OUR COMPANIES" / "civicacademy.example" / "Technology & AI" / "Hexuvium Services Ltd" / "Property Management" / "THE GROUP" / "The Group" / "Companies" / "The Universe" / "Contact" / "MENU" / "NL FR EN" / "Legal Notice" / "Privacy" / "© 2026 Civic Academy Group B.V." / "KvK 00000000" / "Canal Row 420, 0000 XX, Havenstad" / "hello@civicacademy.example" / "Built entirely in 3D by civicacademy.example · The site is interactive — move your cursor, scroll, drag. It is meant to be explored." / "No cookies are used on this website."

## 8. Animasi

- Scroll: black hole membesar sampai penuhi layar lalu view lewat ke nebula.
- Scroll: starfield streak dan view maju menembus angkasa.
- Mouse move: cincin oranye ikuti kursor dan cahaya membengkok.
- Hover "OUR COMPANIES" 2×: link jadi underline dan cincin oranye muncul di kartu perusahaan (hover state).
- Waktu berjalan: countdown dialog vote berdetik turun ("02 DAYS 04 HOURS 06 MIN 18 SEC" lalu "16 SEC").
- Tidak ada durasi animasi yang terukur dari observasi browser — durasi terisi hanya dari inspeksi terminal untuk baris 3 dan baris 5 di §8A.

### 8A. Tabel per-animasi

| No. | Gerakan / Elemen | Status | Durasi / Easing | Keterangan |
| 1 | Scroll — black hole membesar sampai penuhi layar lalu lewat ke nebula | Terverifikasi | tidak tercatat | Scroll-linked WebGL, tidak terpetakan di terminal |
| 2 | Scroll — starfield streak + view maju menembus angkasa | Terverifikasi | tidak tercatat | Scroll-driven canvas, tidak terpetakan di terminal |
| 3 | Mouse move — cincin oranye ikuti kursor + cahaya membengkok | Terverifikasi | 0,3 detik, ease | Transisi cincin kursor (opacity/background/border-color); posisi cincin ikut kursor langsung via JS |
| 4 | Hover "OUR COMPANIES" — underline + cincin oranye di kartu perusahaan | BELUM | tidak tercatat | Hover state |
| 5 | Waktu berjalan — countdown dialog vote "02 DAYS 04 HOURS 06 MIN 18 SEC" berdetik turun | Terverifikasi | tick 1 detik (1000 ms); dialog 0,35 detik | Hitung mundur ke deadline "Monday 30 November, 7:35 am (CET)" |

Terverifikasi: 4 animasi. Belum teramati: 1 animasi.

## 9. Halaman kedua

- Civic Academy — EKSTERNAL: https://civicacademy.example — dokumentasi saja, TIDAK dibangun.
- Copy yang terlihat di halaman kedua (dokumentasi saja, bukan build): "UNPLUGGED FRIDAY" / "Unplug yourself. Your tools stay plugged in." / "-30%" / "-30% on setup fees, from Monday 23 November 00:00 to Monday 30 November 23:59 (Brussels time)." / "ENDS IN 2D 20H" / "SEE PRICING →"; "YOUR BUSINESS KEEPS RUNNING. EVEN WHILE YOU SLEEP."; "Websites, advertising and AI assistants for tradespeople, shops and small businesses."; "ORION" / "ON DUTY" / "02:14 Follow-up drafted for a silent client" / "03:10 Tomorrow's calendar reshuffled, 1 clash solved" / "04:20 3 overdue invoices spotted" / "05:45 Summary of the night's emails" / "06:30 Morning report ready for the boss"; "Demo: fictional scenarios."; "→ TELL US ABOUT YOUR PROJECT" / "SEE PRICING".
- Harga/promo halaman kedua ("-30%", "ENDS IN 2D 20H") hanya dokumentasi, bukan build.

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Dialog vote (§8A baris 5): countdown live dari deadline "Monday 30 November, 7:35 am (CET)" — di build dihitung JS nyata (tick 1 detik) dari deadline tersebut; dialog bisa ditutup dengan "Later" dan dibangun sebagai overlay yang bisa ditutup. Nilai "02 DAYS 04 HOURS 06 MIN 18 SEC" adalah nilai yang terlihat saat observasi, bukan angka settled.
- Black hole / starfield (§8A baris 1–2, Terverifikasi, tidak tercatat): gerakan digerakkan scroll via WebGL Three.js, tanpa durasi CSS — di build visual 3D diganti visual statis (lingkaran hitam + cincin oranye + titik bintang) dengan label "[Gambar] Black hole dengan cincin oranye di angkasa berbintang" dan "[Gambar] Nebula / visual 3D angkasa"; dicatat di laporan-beda.
- Cincin kursor (§8A baris 3): cincin oranye 38px mengikuti pointer; transisi opacity/background/border-color 0,3 detik, ease; posisi cincin di-update JS per pointermove tanpa transition transform — gerakannya mengikuti kursor secara langsung, bukan tween 0,3 detik. "Cahaya membengkok" adalah efek WebGL — tidak ada durasi CSS dan tidak dibangun sebagai efek terpisah.
- Hover "OUR COMPANIES" (§8A baris 4, BELUM, hover state): di build diimplementasikan sebagai hover state — link jadi underline saat di-hover — tanpa durasi. Glow oranye kartu 0,7 detik dari CSS hanya kandidat (terikat hover kartu, bukan hover link nav/footer) dan tidak dipakai.
- Kalimat "[terpotong] B.V. aligns capital, governance and independent teams, in technology and property management." dikutip apa adanya dengan penanda [terpotong]; tidak dilengkapi.
- "PROPERTY MANAGEMENT · IRELAND · 100 %" dikutip verbatim; arti "100 %" tidak dijelaskan di observasi.
- Footer "No cookies are used on this website." adalah copy homepage dan dibangun.
- Tautan top bar "COMPANIES" / "THE GROUP" / "CONTACT" di build menjadi anchor ke section perusahaan, section "RENDERED LIVE" / "Civic Academy", dan footer — target anchor adalah kemudahan build; section Group/showcase/contact di tengah tidak teramati (lihat §12).
- Tidak ada video yang main di homepage; visualnya render 3D, bukan video. Tidak ada form yang diisi.

## 12. Yang TIDAK direplika / tidak teramati

- Section tengah Group / showcase / contact antara "Our companies" dan footer — tidak teramati di screenshot, copy-nya tidak dikutip dan tidak dibangun.
- Halaman kedua Civic Academy (eksternal) — dokumentasi saja (§9), tidak dibangun; harga/promo "-30%" dan "ENDS IN 2D 20H" hanya dokumentasi, bukan build.
- Panel privasi kecil di kiri bawah halaman kedua ("Your privacy, simply" / "With your consent, we use cookies to measure visits to this site (an analytics tool) and how well our ads work (ad networks). Ad networks may process this data in the United States. Refusing [terpotong]", tombol "REJECT ALL" / "CUSTOMISE" / "ACCEPT ALL") — hanya didokumentasikan di §12 ini, tidak dibangun; tidak ada yang diklik di dalamnya.
- Tidak ada cookie modal di homepage; footer "No cookies are used on this website." dibangun.
- Tidak ada video yang main; tidak ada form yang diisi.
