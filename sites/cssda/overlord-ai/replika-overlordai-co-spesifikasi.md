# Spesifikasi Replika 1:1 — NightRun 34 AI — https://nightrun34.example

Gabungan No. 589 (DPS batch 78, CSSDA; DPS #389). Diobservasi live 28 Nov 2026, browser cloud, desktop, homepage dimuat 2×, di-scroll atas–bawah, hover 2×, reload 1×, satu halaman kedua dibuka (PREVIEW, /#work). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie modal yang menutupi halaman; hanya tombol "COOKIE SETTINGS" di footer.

## 1. Identitas

- Nama situs: NightRun 34
- URL: https://nightrun34.example
- Jenis: situs live game guidebook untuk single-player PC games, satu homepage panjang + halaman kedua PREVIEW (anchor /#work, URL sama).
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Halaman berlatar hitam dengan teks putih, aksen ungu-biru, dan pill hijau "LIVE NOW".
- Top bar: logo "NightRun 34 AI", label "LIVE GAME GUIDEBOOK", tautan "HOME" / "PREVIEW" / "PLANS" / "ABOUT" / "SIGN IN", pill hijau "LIVE NOW".
- Hero hitam dengan spotlight oval biru-ungu yang mengikuti kursor.
- Kartu bernomor (NPC, Loot, GPS), carousel PREVIEW, FAQ, footer besar.
- Urutan halaman: top bar — hero — kartu bernomor — PREVIEW — FAQ — footer.

## 3. Warna

- Latar hitam; teks putih.
- Aksen ungu-biru pada spotlight hero.
- Pill hijau "LIVE NOW".
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Heading kartu memakai huruf tebal besar.
- Isi memakai huruf polos kecil.
- Heading PREVIEW memakai huruf kapital berjarak lebar.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu kolom penuh, hero fixed full-screen.
- Kartu bernomor tersusun vertikal.
- Carousel PREVIEW dengan kartu berkipas, panah kiri/kanan, dan penanda "01 / 07".
- Footer besar multi-kolom.

## 6. Komponen

- Top bar: "NightRun 34 AI" / "LIVE GAME GUIDEBOOK" / "HOME" "PREVIEW" "PLANS" "ABOUT" "SIGN IN" / pill hijau "LIVE NOW".
- Menu samping (drawer) yang muncul saat hover "PREVIEW": "LIVE GAMING COMPANION", "HOME", "PREVIEW", "PLANS", "ABOUT", "SUPPORT / FAQ", "MEMBER LOGIN", "LINUX AND WINDOWS".
- Hero dengan spotlight oval biru-ungu mengikuti kursor.
- Kartu bernomor 01 NPC CARD, 02 LOOT CARD, 04 GPS CARD.
- Carousel PREVIEW: kartu video tengah "VIDEO" / "LIVE DEMO · CONTROL" / "1:32" dengan tombol play, kartu kiri "DASHBOARD WALKTHROUGH" / "1:3[terpotong]", kartu kanan "ANIMATION" / "NPC INTERACTION" dan "LOOT CARD", penanda "01 / 07", panah kiri/kanan.
- FAQ: hanya pertanyaan yang dikutip (lihat §7).
- Footer: lihat §7.

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- Top bar: "NightRun 34 AI" / "LIVE GAME GUIDEBOOK" / "HOME" "PREVIEW" "PLANS" "ABOUT" "SIGN IN" / "LIVE NOW"
- Hero corners: "A LIVE GAME GUIDEBOOK FOR SINGLE-PLAYER PC GAMES" (kiri bawah) / "WATCHES, NEVER TOUCHES" / "LINUX AND WINDOWS" / "© 2026" (kanan bawah)
- "01" / "NPC CARD" / "UNLOCK THE RIGHT NPC INTERACTION." / "Pops up when an NPC talks. Shows which answer moves the quest forward, and which one breaks it." / "— Finish every questline."
- "02" / "LOOT CARD" / "FIND THE BEST WEAPONS AND UPGRADES." / "Pops up when you enter an area with gear you'd miss. Tells you what's here and if it fits your build." / "— Never leave gear behind."
- "04" / "GPS CARD" / "IN-GAME GUIDANCE SYSTEM." / "Double-tap F4 and say "direct me to mission objective" or "direct me to secret loot." The card points the way." / "— Less wandering. Never get lost."
- "PREVIEW" / "GAMEPLAY FOOTAGE" / "GAMEPLAY FOO[terpotong]"
- FAQ: "QUESTIONS, ANSWERED." / "What does the free demo include?" / "Do I need a credit card to start?" / "Which games does NightRun 34 cover?" / "What platforms are supported?" / "What do I need to run it?" / "Is this cheating?" / "Does NightRun 34 touch the game or play for me?" / "Is my screen or voice sent anywhere?" / "How many machines can I use it on?" / "How do I cancel?" / "Still stuck? Try the free demo or talk to us."
- Footer: "NightRun 34 AI" / "LIVE GAMING COMPANION" / "LINUX AND WINDOWS" / "A guide's foresight lights the road before your feet." / "Prōvidentia ducis viam ante pedēs illūminat." / "Live Guidebook: New games mapped daily (33) • Black Myth: Wukong • Elden Ring • Soulslikes Hub • Mortal Shell II • Phantom Blade Zero • See the full roster →" / "PLAYS FAIR" / "Never touches the game • Reads the screen and your save files, read-only" / "READS THE SCREEN, NOTHING ELSE" / "Zero Memory Access • Zero DLL Injection" / "SINGLE-PLAYER ONLY" / "No Input Macros • Multiplayer Refused" / "FAIR PLAY →" / "SAFETY SPECS ↓" / "TERMS PRIVACY REFUNDS CONTACT FAIR PLAY EULA DISCORD YOUTUBE FEATURED ON GUIDES COOKIE SETTINGS" / "© 2026 PRIMUS ENTERPRISES LLC, DBA NightRun 34 AI • 411 W 1ST ST, STE 5073, SANFORD, FL 32771 • hello@nightrun34.example"

## 8. Animasi

- Mouse-move hero: spotlight oval biru-ungu mengikuti kursor dan mengungkap gambar/teks di bawah overlay hitam.
- Hover "PREVIEW": kata digarisbawahi dan menu samping slide in dari kiri.
- Hover "LIVE NOW": tidak ada perubahan.
- Scroll: kartu + FAQ fade/slide in saat masuk view.
- Carousel Preview: kartu tersusun berkipas dengan panah kiri/kanan; perpindahan slide tidak teramati di stills.
- Tidak ada durasi animasi yang terukur dari observasi browser — durasi terisi hanya dari inspeksi terminal untuk baris b dan baris d di §8A.

### 8A. Tabel per-animasi

1. Mouse-move / hero — spotlight oval biru-ungu ikuti kursor, ungkap gambar/teks di bawah overlay hitam — Terverifikasi — Durasi: tidak tercatat — Keterangan: spotlight digerakkan pointer via JS/canvas
2. Hover / "PREVIEW" — underline + menu samping slide in dari kiri — Terverifikasi — Durasi: underline 0.4 detik; menu 0.8 detik, cubic-bezier(0.19,1,0.22,1) — Keterangan: menu samping berisi "LIVE GAMING COMPANION", "HOME", "PREVIEW", "PLANS", "ABOUT", "SUPPORT / FAQ", "MEMBER LOGIN", "LINUX AND WINDOWS"
3. Hover / "LIVE NOW" — tidak ada perubahan — BELUM — Durasi: tidak tercatat — Keterangan: tidak ada perubahan warna
4. Scroll / kartu + FAQ — fade/slide in saat masuk view — Terverifikasi — Durasi: opacity 1.1 detik, transform 1.3 detik, cubic-bezier(0.19,1,0.22,1) — Keterangan: kartu + FAQ muncul saat scroll
5. Carousel / Preview — kartu kipas + panah, perpindahan slide tidak teramati di stills — BELUM — Durasi: tidak tercatat — Keterangan: kartu tersusun berkipas, panah kiri/kanan, penanda "01 / 07"

Terverifikasi: 3 animasi. Belum teramati: 2 animasi.

## 9. Halaman kedua

- PREVIEW — anchor internal: https://nightrun34.example
- "GAMEPLAY FOO[terpotong]" di kanan atas, kartu video tengah "VIDEO" / "LIVE DEMO · CONTROL" / "1:32" dengan tombol play, kartu kiri "DASHBOARD WALKTHROUGH" / "1:3[terpotong]", kartu kanan "ANIMATION" / "NPC INTERACTION" dan "LOOT CARD", "01 / 07" kiri bawah, panah kiri/kanan kanan bawah, dan menu samping masih terbuka di kiri ("HOME" "PREVIEW" "PLANS" "ABOUT" "SUPPORT / FAQ" "MEMBER LOGIN" "LINUX AND WINDOWS").
- Video tidak terlihat diputar di stills — kartu dibangun sebagai kartu still + tombol play.
- Halaman kedua ini dibangun di build sebagai view kedua (klik "PREVIEW" di top bar; tautan kembali ke homepage).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- H1 TIDAK terbaca (hero hitam, hanya fragmen lewat spotlight: "…rlor" dan "…e book for single pl…") — H1 tidak direkonstruksi; lihat §12.
- Penomoran kartu melompat 01, 02, 04 — kartu 03 tidak teramati di screenshot; tidak dibangun dan tidak dilengkapi.
- Hover "LIVE NOW" (§8A baris c, BELUM, tidak ada perubahan): CSS memiliki aturan `.nav-live:hover` (background/border/shadow) dan cincin dot `.nav-live__ring` dengan animasi `live-pulse` 2.2 detik, tetapi observasi browser tidak melihat perubahan saat hover — baris c tetap BELUM, durasi tidak dipetakan; konflik ini dicatat di sini dan diserahkan ke Moy/Jo. Di build, "LIVE NOW" tidak diberi perubahan hover (sesuai observasi).
- Spotlight hero (§8A baris a, Terverifikasi, tidak tercatat): `#cover` (canvas) tidak punya transition/animation di CSS; spotlight digerakkan pointer via JS/canvas — di build spotlight mengikuti kursor tanpa durasi transisi.
- Hover "PREVIEW" (§8A baris b): underline 0.4 detik, menu 0.8 detik, cubic-bezier(0.19,1,0.22,1); item menu memakai transisi yang sama 0.8 detik dan login delay 0.6 detik saat open (lihat section INSPEKSI TERMINAL pada prompt final).
- Scroll fade/slide in (§8A baris d): opacity 1.1 detik, transform 1.3 detik, cubic-bezier(0.19,1,0.22,1), translateY awal 42px, delay per elemen `--d` (0.3/0.35/0.45/0.55/0.6 detik di inline style).
- Carousel Preview (§8A baris e, BELUM): yang terukur di CSS hanya gerakan ambient/idle (kartu naik-turun `card-bob` 6 detik) dan transisi tombol panah 0.3 detik + hover scale 1.06 — itu bukan perpindahan slide, jadi tidak dipetakan; panah di build bersifat statis (tidak memindah slide).
- Video Preview tidak terlihat diputar — di build kartu video tampil sebagai kartu still dengan tombol play dan durasi "1:32"; durasi "1:37" hanya ada di page data, lihat §12.
- FAQ: hanya pertanyaan yang dikutip — jawaban tidak teramati; di build FAQ tampil sebagai daftar pertanyaan saja, tanpa jawaban.
- Tidak ada jam live/counter; tidak ada video yang main; tidak ada form yang diisi.

## 12. Yang TIDAK direplika / tidak teramati

- H1: tidak terbaca di screenshot (hanya fragmen "…rlor" dan "…e book for single pl…" lewat spotlight) — tidak direkonstruksi dan tidak dibangun.
- Heading kartu Combo dan section "What NightRun 34 AI is.": hanya ada di page data, tidak terlihat di screenshot — tidak dikutip dan tidak dibangun.
- Durasi video "1:37": hanya ada di page data — tidak dikutip sebagai durasi screenshot dan tidak dibangun (yang dibangun: "1:32" dan "1:3[terpotong]").
- Jawaban FAQ: tidak teramati — tidak dikutip dan tidak dibangun.
- Kartu 03: tidak teramati — tidak dibangun dan tidak dilengkapi.
- Cookie: tidak ada cookie modal/banner yang terlihat; hanya tombol "COOKIE SETTINGS" di footer — banner cookie tidak dibangun.
- Tidak ada newsletter pop-up atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
