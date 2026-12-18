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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

Inspeksi terminal 28 Nov 2026 (cara Moy: curl homepage + unduh CSS + bedah python3). Homepage HTTP 200, 169.137 byte. CSS: 1 file eksternal (Google Fonts css2: Anton, Instrument Serif, Space Grotesk, Space Mono — 6.839 byte) + 2 blok `<style>` inline (76.354 + 619 karakter — hampir semua CSS situs ada di sini). File mentah hanya di /tmp dan sudah dihapus setelah selesai.

- Durasi (transition/animation, dari `<style>` inline): reveal scroll `.rv{transition:opacity 1.1s cubic-bezier(0.19,1,0.22,1), transform 1.3s cubic-bezier(0.19,1,0.22,1);transition-delay:var(--d, 0s)}` (`.rv` awal `opacity:0;transform:translateY(42px)`); `.rv-mask > span{transform:translateY(105%);transition:transform 1.3s cubic-bezier(0.19,1,0.22,1)}`; `.ring-stage.rv{transform:translateY(60px) scale(.94)}` + `.vp-row.rv{transition:opacity 1.1s cubic-bezier(0.19,1,0.22,1),transform 1.3s cubic-bezier(0.19,1,0.22,1),filter 1.1s ease}`; plasma reveal `.mxf.in{transition:opacity .6s ease var(--d,0s), filter 1s ease var(--d,0s), mask-position 1.4s cubic-bezier(.45,0,.25,1) var(--d,0s)}` (varian slow: `opacity 1.1s, filter 1.6s, mask-position 2.2s`; panel "What NightRun 34 AI is.": `opacity .8s, filter 1.1s, mask-position 1.5s`); `.mx .mx-ch.on{transition:opacity .18s ease, transform .35s cubic-bezier(.22,1,.36,1)}`; `.mxw .mxw-w.on{transition:opacity .45s ease, filter .6s ease, transform .55s cubic-bezier(.22,1,.36,1), color 1.4s ease .25s, text-shadow 1.6s ease .1s}`; nav `.nav-link-text{transition:all .4s cubic-bezier(0.19,1,0.22,1)}`, `nav a{transition:color .35s ease}`; drawer `.navbar-drawer{transition:all .8s cubic-bezier(0.19,1,0.22,1)}`, `.drawer-item{transition:all .8s cubic-bezier(0.19,1,0.22,1)}`, `.drawer-login{transition:all 1s cubic-bezier(0.19,1,0.22,1) 0s}` (+ `transition-delay:.6s` saat open); kartu `.card__face{transition:transform .5s cubic-bezier(0.19,1,0.22,1),box-shadow .5s ease,filter .5s ease}`; `.work__nav button{transition:border-color .3s ease,color .3s ease,transform .3s ease}`; `.plan` `transition:opacity 1.1s cubic-bezier(0.19,1,0.22,1),transform .9s cubic-bezier(0.19,1,0.22,1),border-color .6s ease,box-shadow .7s ease,background-color .6s ease,color .6s ease`; `.btn::after{transition:transform .6s cubic-bezier(0.19,1,0.22,1)}`; FAQ `.xp__more{transition:grid-template-rows .45s cubic-bezier(.22,1,.36,1), opacity .35s ease}`; `.rule{transition:transform 1.6s cubic-bezier(0.19,1,0.22,1)}`; `.step-fill-bar` aktif `transition:width 1.6s linear` (non-aktif `.3s ease`).
- Easing: `cubic-bezier(0.19,1,0.22,1)` (easing utama situs, puluhan kali), `cubic-bezier(.22,1,.36,1)`, `cubic-bezier(.45,0,.25,1)`, `cubic-bezier(0.23,1,0.32,1)`, `cubic-bezier(0.2,0.8,0.2,1)`, `ease`, `ease-in-out`, `linear`.
- @keyframes (19): `pulse` (opacity .15↔.5, `3s ease-in-out infinite` pada `.hint`); `pulse-touch`; `reticle-beat` + `reticle-glow` (`1.8s ease-out infinite`, crosshair sentuh); `mx-scan` (`var(--mx-dur,1.6s) cubic-bezier(.45,0,.25,1) forwards`, sapuan plasma, translateX -60%→480%); `hud-pulse` (`2s ease-in-out infinite`); `hud-ticker` (`35s linear infinite`, translateX 0→-50%); `live-pulse` (`2.2s cubic-bezier(0.2,0.8,0.2,1) infinite`, scale .6→2.2, opacity .85→0); `celestial-spin` (`.6s cubic-bezier(0.23,1,0.32,1)`); `sun-glow` (`4s ease-in-out infinite`); `moon-glow` (`5s ease-in-out infinite`); `card-bob` (`6s ease-in-out infinite`, translateY, delay `var(--bob, 0s)`); `plans-glow` (`12s ease-in-out infinite`); `plan-float` (`8s ease-in-out infinite`); `scan` (`1.6s cubic-bezier(0.19,1,0.22,1) forwards`); `orb-morph` (`11s` dan `14s ease-in-out infinite`); `badgeBreath` (`9s ease-in-out infinite`, opacity .38↔.62); `drawerFade` (`.3s ease`, opacity 0→1, translateY -8px).
- Font: `Anton` (display, uppercase), `Instrument Serif` (italic/regular), `Space Grotesk` (400/500, UI), `Space Mono` (label/mono); fallback `Anton Fallback`/`Space Grotesk Fallback`/`Space Mono Fallback` (local Arial). Tidak ada `<h1>` di HTML (konsisten dengan laporan: H1 tidak terbaca).
- Warna (token `:root`): `--accent:#6d5cff` (ungu-biru); plasma `--plasma-a:#6d5cff`, `--plasma-b:#c86bff`, `--plasma-c:#4fd1ff`; tema gelap `--page-background:#000000`, `--neutral-on-background-strong:#ffffff`, `--neutral-on-background-weak:#a3a3a3`; tema terang `#ffffff`/`#0a0a0a`/`#6b6b6b`; hijau live `#22c55e` (dot + ring LIVE NOW), `#4ade80`, `#00ffaa` (security); `--naples-moss:#2A4A3E`, `--naples-terracotta:#C17F3A`, `--naples-gold:#D4A24E`.
- Breakpoint media query: `max-width:980px/820px/600px/520px/380px/767px/760px/900px/1024px/1279.98px`, `min-width:768px/1024px/1280px`, `768px–1023px`, `hover:hover`, `hover:none`, `prefers-reduced-motion: reduce`.
- Border-radius: `999px` (pill LIVE NOW/tombol), `50%` (dot/orb), `1rem` (media), `12px` (drawer), `8px`/`6px`/`4px`/`2px`/`1px`; orb `60% 40% 55% 45% / 40% 60% 42% 58%` (morph).
- Ukuran teks: display Anton `clamp(1.5rem,6.5vw,7rem)` dan `clamp(3rem,7.5vw,7.5rem)` (brandline), `clamp(3rem,8vw,8rem)` (headline pricing); H2 `clamp(2.2rem,4.6vw,4rem)`; body/lede `1.15rem`; nav `.66rem`–`.72rem`; mono label `.55rem`–`.68rem`; `.card-title` `.92rem`.
- Class H1/container/grid: tidak ada H1; hero `.hero` (`position:fixed;inset:0`, `transform:scale(calc(1 - var(--p, 0) * .07)) translateY(calc(var(--p, 0) * -4vh))`, `opacity:calc(1 - var(--p, 0) * .65))` — digerakkan scroll via `--p`); `#cover` (canvas, `position:absolute;inset:0;z-index:3`); `.meta`, `.hint`; nav `.ovr-nav`, `.navbar-drawer`, `.drawer-item`, `.nav-live`, `.nav-link-text`; carousel `.ring-stage` (`perspective:1400px`), `.ring`, `.card`, `.card__float`, `.card__face`, `.work__nav`; reveal `.rv`, `.rv-mask`; container tidak bernama semantik (layout via `.work`, `.plan`, `.vp-row` grid).
- Inline style pada elemen kunci: delay reveal per elemen `style="--d:.3s"`, `--d:.45s`, `--d:.6s`, `--d:.35s`, `--d:.55s`, `--d:.36s` (dipakai `transition-delay:var(--d, 0s)` oleh `.rv`/`.mxf`). Tidak ada durasi spotlight di inline style.
- CATATAN PEMETAAN §8A: (a) mouse-move hero spotlight → tidak terpetakan. `#cover` hanya `position:absolute;inset:0;z-index:3` tanpa `transition`/`animation` apa pun; spotlight digerakkan pointer via JS/canvas. Yang terukur di hero adalah reveal teks plasma (`.mx-scan var(--mx-dur,1.6s)`, `.mxf` mask `1.4s`/`2.2s`) — itu reveal huruf, BUKAN spotlight — jadi tidak dipetakan ke (a). (b) hover "PREVIEW" → TERPETAKAN (keduanya). Bukti underline: `.nav-link-text{display:inline-block;padding-bottom:4px;border-bottom:1px solid transparent;transition:all .4s cubic-bezier(0.19,1,0.22,1)}` + `.nav-hover:hover .nav-link-text{color:var(--brand-strong);border-bottom-color:var(--brand-strong)}` — garis bawah muncul 0.4 detik cubic-bezier(0.19,1,0.22,1). Bukti menu: `.navbar-drawer{position:fixed;top:72px;left:32px;width:280px;opacity:0;max-height:0;transform-origin:top left;transform:scale(.95) skewX(-2deg);transition:all .8s cubic-bezier(0.19,1,0.22,1)}` + `.navbar-drawer.is-open{opacity:1;max-height:600px;transform:scale(1) skewX(0deg)}` — menu slide/fade 0.8 detik cubic-bezier(0.19,1,0.22,1); item menu `.drawer-item{transition:all .8s ...}` dan `.drawer-login` delay `.6s`. (c) hover "LIVE NOW" → tidak terpetakan, dengan catatan konflik. CSS memiliki `.nav-live:hover{background:rgba(34,197,94,.16);border-color:rgba(34,197,94,.85);color:#86efac;box-shadow:0 0 16px rgba(34,197,94,.24)}` (perubahan hover nyata, tanpa `transition` di aturan itu) dan cincin dot `.nav-live__ring{animation:live-pulse 2.2s cubic-bezier(0.2,0.8,0.2,1) infinite}` (denyut terus-menerus, bukan hover). Observasi browser tidak melihat perubahan — durasi ini TIDAK dipetakan ke baris (c); konflik diserahkan ke Moy/Jo. (d) scroll kartu + FAQ → TERPETAKAN. Bukti: `.rv{opacity:0;transform:translateY(42px);transition:opacity 1.1s cubic-bezier(0.19,1,0.22,1), transform 1.3s cubic-bezier(0.19,1,0.22,1);transition-delay:var(--d, 0s)}` + `.rv.in{opacity:1;transform:none}` — fade/slide masuk opacity 1.1 detik, transform 1.3 detik, cubic-bezier(0.19,1,0.22,1), delay per elemen `--d` (`.3s`/`.35s`/`.45s`/`.55s`/`.6s` di inline style); varian mask `.rv-mask > span{transform:translateY(105%);transition:transform 1.3s ...}`. FAQ memakai mekanisme yang sama (`.rv`) plus buka-tutup `.xp__more{transition:grid-template-rows .45s cubic-bezier(.22,1,.36,1), opacity .35s ease}`. (e) carousel Preview → tidak terpetakan. Yang terukur hanya gerakan ambient/idle: `.card__float{animation:card-bob 6s ease-in-out infinite;animation-delay:var(--bob, 0s)}` (kartu naik-turun, bukan pindah slide) dan `.work__nav button{transition:border-color .3s ease,color .3s ease,transform .3s ease}` + `:hover{transform:scale(1.06)}` (panah). Rotasi cincin carousel digerakkan drag/JS (`.ring-stage{perspective:1400px}`) tanpa durasi slide di CSS.
- Nilai lain yang terukur tapi BUKAN baris §8A: `hud-ticker 35s linear infinite` (ticker), `orb-morph 11s/14s`, `badgeBreath 9s`, `plan-float 8s`, `plans-glow 12s`, `scan 1.6s`, `.hint` pulse `3s ease-in-out infinite`.
