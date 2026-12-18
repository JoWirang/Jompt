# SPESIFIKASI REPLIKA — Northstack Plus (Northstack Plus)
# URL: https://northstackplus.example
# JENIS SITUS: microsite game-like / WebGL interaktif — TERVERIFIKASI (observasi live)
# Tanggal observasi: 22 Nov 2026 (sesi 1, 22:45–23:00 WIB, parsial — browser gagal saat
#   constellation Discover ronde 2) + 23 Nov 2026 (sesi 2, 05:24–05:39 WIB, lengkap —
#   ketiga dunia selesai, finale tercapai)
# Catatan: semua hex adalah PERKIRAAN VISUAL, bukan nilai dari stylesheet.
# Sumber: ~/workspace/replika-website/awwwards/07-Northstack Plus-ai-guardian/cyera-live-observasi-2026-11-22.md (sesi 1)
#   + ~/workspace/replika-website/awwwards/07-Northstack Plus-ai-guardian/cyera-live-observasi-lanjutan-2026-11-23.md (sesi 2)
#   + ~/workspace/replika-website/awwwards/07-Northstack Plus-ai-guardian/cyera-replika-observasi-2026-11-22.md (dokumentasi replika lama)
# REVISI 23 Nov 2026: spesifikasi ini DITULIS ULANG dari observasi live sesi 1+2. Versi
# sebelumnya (22 Nov 2026) didasarkan HANYA pada research file Fase 1 karena Fase 0
# tidak bisa menilai situs (redirect ke /unsupported, WebGL unsupported di browser
# observasi). Status lama itu SUDAH TIDAK BERLAKU: jenis situs dan peta situs kini
# TERVERIFIKASI. Yang masih BELUM TERAMATI dicatat di §12.

---

## 1. IDENTITAS
- Nama situs: Northstack Plus (Northstack Plus)
- URL: https://northstackplus.example
- Awwwards URL: https://northstackplus.example
- JENIS SITUS: microsite game-like / WebGL interaktif — TERVERIFIKASI (observasi live sesi 1+2): pengunjung mempiloti vessel melalui tiga dunia AI-security (Discover, Govern, Protect), menyelesaikan satu challenge per dunia, lalu mencapai finale. Bukan halaman panjang konvensional.
- Creator (Awwwards): Parallel Orchard (PRO)
- SOTD: 11 November 2026, skor 7.52/10 — Design 7.60 (40%), Usability 7.26 (30%), Creativity 7.78 (20%), Content 7.44 (10%)
- DEV Award: 7.84/10 — Semantics/SEO 7.80, Animations/Transitions 8.80, Accessibility 7.00, WPO 8.20, Responsive Design 7.40, Markup/Meta-data 7.60
- Judul halaman (terverifikasi, sesi 1+2): "Northstack Plus | Northstack Plus"
- Tanggal observasi: 22 Nov 2026 (sesi 1) + 23 Nov 2026 (sesi 2)

## 2. PETA SITUS
- Arsitektur: SATU halaman, satu pengalaman fullscreen yang di-pin — TERVERIFIKASI. Urutan 11 stage (lihat §6): loader → hero → cinematic intro → worlds carousel → world intro card → title zoom → planet exploration → briefing card → challenge → world-complete card → end cards → finale. Tiga dunia (Discover, Govern, Protect) memakai ulang stage 5–10. Tidak ada halaman terpisah yang teramati.
- Satu halaman atau banyak halaman: SATU halaman (microsite) — TERVERIFIKASI. Satu-satunya navigasi keluar yang teramati: tombol header "Request a demo" membuka TAB BARU ke https://northstackplus.example (terverifikasi sesi 2; tab ditutup tanpa mengisi apa pun).
- "Visit our website" (header kanan, teks putih polos): diimplementasikan sebagai elemen <button>, BUKAN link <a> — tidak ada href di page layer, hover tidak menampilkan URL di status bar, TIDAK PERNAH DIKLIK. URL tujuan: TIDAK TERAMATI — jangan dikarang.
- Halaman error /unsupported: teramati di Fase 0 — di browser tanpa dukungan WebGL, situs redirect ke https://northstackplus.example dengan pesan verbatim: "Your browser is not supported. This experience requires a modern browser with WebGL support. Please update your browser or try a different device."
- Tidak ada login, paywall, atau langganan yang tercapai/teramati. Tidak ada footer konvensional di stage mana pun yang teramati.
- Sifat konten: pengalaman WebGL interaktif 3D (scene, vessel, tiga dunia, tiga challenge yang bisa dimainkan) — dinamis menurut sifatnya. Audio: TIDAK ADA yang teramati (lihat §8A baris 25 — dua sesi listen tanpa audio, tidak ada kontrol suara di tampilan mana pun). Bahasa: Inggris saja; tidak ada pengalih bahasa yang tercatat. Mode gelap/terang: tidak tercatat — TIDAK TERVERIFIKASI.

## 3. PALET WARNA (perkiraan visual)
- Ungu sangat gelap (dominan): #441363 — dipublikasikan Awwwards; latar bidang utama (deep-purple field).
- Ungu mid lebih terang: #6D2D93 — dipublikasikan Awwwards.
- Loader: background ungu/violet medium solid, sedikit lebih terang ke arah tengah, sorotan cahaya pucat vertikal samar di tengah; wordmark putih; shard kristal pink/ungu, bar horizontal pink, diamond pink pucat, kristal pink, diamond hijau mint kecil.
- Hero: langit gradien violet gelap di atas melalui ungu/magenta ke cahaya lilac/pink pucat dekat horizon; bintang/sparkle putih kecil; terrain berbatu ungu gelap berfaset; bongkahan hijau besar berfaset kiri bawah; batu/kristal kecil pink/ungu melayang.
- Discover: pegunungan teal mengelilingi danau ungu; langit pink/biru berawan.
- Govern: gurun merah/oranye di bawah langit biru pucat.
- Protect: lanskap ungu berkabut — siluet pegunungan ungu gelap, air/kabut lavender pucat, shard kristal pink/ungu tinggi, kubah pink.
- Vessel: pod/kapsul kaca bulat ungu-violet dengan cincin putih bercahaya (hero); di Protect: bola lavender dengan dua jendela ungu gelap.
- Aksen game: jarum kompas hitam, zona arc ungu; garis konstelasi putih (putus-putus → solid); shield arc hijau bercahaya; kristal pink berfaset; bentuk data hijau (kubus/bar/kotak); shard pink/oranye.
- Putih: dipakai untuk wordmark, kartu putih (intro/briefing/end cards), dan tombol pill "Request a demo".
- Catatan: Awwwards mempublikasikan HANYA dua hex di atas (#441363, #6D2D93). Semua warna lain di spesifikasi ini adalah deskripsi kata-kata dari observasi live, bukan nilai hex — jangan invent hex.

## 4. TIPOGRAFI
- Wordmark: sans lowercase membulat, "Northstack Plus" bold lowercase + "AI Warden" bobot lebih ringan di sampingnya, kecil dan tenang, putih. Logo "Northstack Plus" kecil berbentuk gear melingkar.
- Headline hero (terverifikasi): "Know Your Data. Control Your AI. Northstack Plus." — besar, putih, tengah-kiri.
- Heading finale (terverifikasi): "Mission complete!" — besar, putih.
- Judul dunia raksasa translusen (title zoom): "Govern" / "Discover" / "Protect" — huruf pucat raksasa.
- Label pendukung ("Visit our website", "Request a demo"): kecil, plain, understated.
- Tidak ada nama font yang dipublikasikan — jangan karang nama font; pakai sans lowercase membulat yang mirip, berat ringan/regular untuk wordmark (teramati: "kecil dan tenang" — jangan dibuat extra-bold).
- Radius sudut: tombol "Request a demo" berbentuk pill (membulat penuh); tombol "Begin Your Mission", "Explore other terrains", "Mission complete!", "Sign up for a demo" juga pill. Kartu putih (intro/briefing/end cards) membulat.
- Bayangan: TIDAK TERVERIFIKASI dari catatan.
- Garis pemisah: garis progres tipis (loader dan indikator progres tengah bawah); indikator 3 dot di carousel.

## 5. LAYOUT UMUM
- Full-screen pinned journey (terverifikasi): satu pengalaman fullscreen, bukan halaman panjang konvensional dengan container sempit. Stage di-pin; scroll memajukan sebagian stage, klik memicu stage lain (lihat §6/§9).
- Header persistent di SEMUA layar: kiri atas wordmark "Northstack Plus" (tombol "Northstack Plus, go to home"); kanan atas teks "Visit our website" + tombol pill putih "Request a demo" (teks gelap).
- Tengah bawah: indikator progres horizontal tipis (garis dengan tanda kecil) — terbaca sebagai progres scroll/misi situs. Di carousel: indikator 3 dot.
- Tidak ada footer konvensional di stage mana pun yang teramati.
- Lebar maksimum, padding sisi, jarak antar-section: TIDAK TERVERIFIKASI dari catatan — jangan dikarang. Situs ini bukan halaman panjang dengan section-section konvensional; strukturnya adalah stage-stage perjalanan (lihat §6).

## 6. URUTAN SECTION PER HALAMAN
Urutan di bawah ini TERVERIFIKASI dari observasi live sesi 1+2 (11 stage; tiga dunia memakai ulang stage 5–10):
1. Loader (stage 1)
2. Hero (stage 2) — klik "Begin Your Mission" (scroll tidak menghasilkan apa-apa di sini)
3. Cinematic intro, auto-play 5 langkah (stage 3)
4. Worlds carousel, scroll-driven dan LOOPING (stage 4) — hanya keluar dengan klik "Explore"
5. World intro card (stage 5) — klik "Explore" di carousel
6. World title zoom (stage 6) — klik "Explore" lagi
7. Planet Exploration (stage 7) — scroll sekali dari title zoom; terkunci sampai klik objek bercahaya
8. Location briefing card (stage 8) — klik kristal/kubus bercahaya
9. Challenge (stage 9) — klik "Begin" di kartu briefing ("Skip Game" melompat ke stage 10)
10. World-complete card (stage 10) — "Governance Complete" terverifikasi untuk Govern; kartu completion Discover/Protect BELUM TERAMATI (lihat §12)
11. End cards (stage 11) — scroll sekali dari world-complete; lalu "Explore other terrains" (fly-back ke carousel) atau, setelah ketiga dunia selesai, "Mission complete!" → finale
12. Finale (setelah ketiga dunia) — panel "Mission complete!" / "Ready to see it live?" / "Sign up for a demo" / "← Discover another planet"

## 7. PER SECTION
### 7.1 Loader — TERAMATI LANGSUNG (sesi 1 + sesi 2)
- Background: ungu/violet medium solid, sedikit lebih terang ke arah tengah, sorotan cahaya pucat vertikal samar di tengah.
- Wordmark tengah putih: logo "Northstack Plus" kecil berbentuk gear melingkar, lalu "Northstack Plus" bold lowercase, lalu "AI Warden" bobot lebih ringan — "Northstack Plus".
- Bentuk melayang di sekitarnya (semua kecil, berfaset, seperti kristal/shard): shard pink/ungu kiri atas; bar horizontal pink kanan atas; diamond pink pucat tengah-kanan; kristal pink kiri bawah; diamond hijau mint kecil kanan bawah.
- Di bawah wordmark, teks putih kecil: "Loading".
- Dekat tengah bawah, garis progres horizontal tipis, sebagian besar gelap/abu dengan bagian terisi putih (sekitar 40% terisi di satu screenshot yang tertangkap). Tidak ada angka persen di mana pun.
- Durasi: hanya beberapa detik — tidak diukur persis. Saat selesai, langsung memotong ke hero tanpa fade terlihat atau langkah "click to enter".

### 7.2 Hero — TERAMATI LANGSUNG (sesi 1 + sesi 2)
- Langit: gradien violet gelap di atas melalui ungu/magenta ke cahaya lilac/pink pucat dekat horizon. Bintang/sparkle putih kecil tersebar.
- Lanskap: terrain berbatu ungu gelap, bongkahan berfaset bersudut; bongkahan hijau besar berfaset kiri bawah; batu dan kristal kecil pink/ungu melayang di udara.
- Vessel: pod/kapsul kaca bulat besar, ungu-violet dengan cincin putih bercahaya di tengahnya, fin/antena kecil di atas, interior gelap dengan kursi terlihat. Mengambang di kanan atas tengah, bergoyang lembut.
- Teks (fade in berurutan, satu baris demi satu baris, tengah-kiri): pertama "AI is uncharted territory." (dengan tombol "Skip" kanan bawah dan progress bar tipis di bawah, "0" saat itu), lalu headline hero "Know Your Data. Control Your AI. Northstack Plus." dengan tombol pill hitam "Begin Your Mission" (panah putih →). Kontrol "Skip" melingkar kecil juga terlihat kanan bawah selama intro.
- Baris intro lain yang tertangkap di text layer (sesi 2): "AI launches your data into orbit." / "Northstack Plus secures every landing." / "The race to adopt AI models, agents, and workflows is exposing sensitive data like never before." / "See Every AI. Know Every Risk. Northstack Plus."
- Header (hadir sejak awal, di semua layar): kiri atas wordmark "Northstack Plus" (tombol "Northstack Plus, go to home"); kanan atas teks putih polos "Visit our website" dan tombol pill putih "Request a demo" (teks gelap).
- Tengah bawah: indikator progres horizontal tipis (garis dengan tanda kecil).
- Gerakan tanpa input: ya — batu/kristal melayang pelan, vessel bergoyang lembut, teks headline menganimasikan masuk. Kamera sendiri tidak bergerak sendiri. Tidak ada parallax atau steering yang jelas terdeteksi di hero.

### 7.3 Cinematic intro — TERAMATI LANGSUNG (sesi 1 + sesi 2)
- Dipicu klik "Begin Your Mission". AUTO-PLAY (bukan scroll): cinematic 5 langkah berjalan dengan progress bar bawah menghitung 0→1→2→3→4→5 dan tombol "Skip" kanan bawah.
- Teks berurutan: "AI is uncharted territory." / "AI is uncharted territory. No one has a map. No one has explored its edges. But every company has to cross it." / "AI is uncharted territory. Your Mission" / "Secure your organization's AI future." / "With AI Warden you can confidently navigate every part of this journey." (baris terakhir tertangkap sesi 2).
- Vessel membesar di frame, lalu kamera terbang melewatinya ke kanan menuju carousel dunia. Transisi: fly-through/zoom kamera yang halus, tanpa fade ke hitam.
- Tombol "Skip" memajukan TEPAT SATU langkah intro per klik (progress 1→2→3→4→5) — tidak melompat langsung ke carousel (terverifikasi sesi 2).

### 7.4 Worlds carousel — TERAMATI LANGSUNG (sesi 1 + sesi 2)
- SCROLL-DRIVEN dan LOOPING. Tiga kartu dunia meluncur horizontal melintasi layar saat scroll ke bawah, satu per ~½–1 halaman scroll: 1 "Discover" — "How can I know AI's footprint?" (langit pink/ungu, bintang, tombol "Explore", "World 1 of 3"); 2 "Govern" — "Should AI access this data?" (gurun merah/oranye, ilustrasi kompas, tombol "Explore", "World 2 of 3"); 3 "Protect" — "Can AI be stopped from accessing sensitive data?" (pegunungan hijau/biru berkabut, kubah hijau di atas bentuk bercahaya, tombol "Explore", "World 3 of 3").
- Kiri atas carousel terbaca "Select a world"; di atasnya, teks lebih kecil: "Three worlds await".
- Indikator 3 dot di tengah bawah (dunia saat ini = dot putih solid). Dot menunjukkan checkmark untuk dunia yang selesai.
- PENTING: scroll terus berputar Discover→Govern→Protect→Discover… — scroll TIDAK keluar dari stage ini; harus klik "Explore" pada sebuah dunia.
- Framing sesi 2: carousel dibingkai sebagai bagian dalam kokpit vessel — tiga jendela membulat (kiri Discover, tengah dunia terpilih, kanan dunia berikutnya), dinding lavender, panel konsol ungu gelap di bawah dengan line-art putih, teks "Swipe to explore the worlds" dengan indikator 3-dot di konsol tengah.
- Subtitle dunia (nama tombol, sesi 2): Discover "AI security starts with visibility", Govern "How to secure AI without slowing down adoption", Protect "Blocking AI threats in real-time".

### 7.5 World intro card — TERAMATI LANGSUNG (sesi 1 + sesi 2)
- Dipicu klik "Explore" di carousel. Transisi fly-through — kamera zoom ke jendela/kartu dunia (di Govern, melalui jendela melingkar besar) dan mendarat di lanskap fullscreen dengan kartu putih di tengah.
- Kartu Discover: "What AI is deployed in my environment?" / "AI security begins with this fundamental question. Learn how AI Warden provides visibility into what AI you have and the data it's accessing." / tombol "Explore".
- Kartu Govern: "Should AI access this data?" / "If your AI is deployed with flat permissions, your data is at risk. AI Warden is the platform to scale AI securely." / tombol "Explore".
- Kartu Protect: "Can you block dangerous AI actions?" / "AI adoption is accelerating and security teams are struggling to keep pace. With AI Warden, you enforce the right guardrails to ensure your data stays safe." / tombol "Explore".
- Di bawah kartu, tiga label lokasi didaftar untuk dunia itu: Discover — "Data Leakage", "Shadow AI", "Rogue Agents"; Govern — "Data Overreach", "Weak Access Controls", "Agent Abuse"; Protect — "Leaking Data in Public AI", "AI Specific Attacks", "Identify Blind Spots".

### 7.6 World title zoom — TERAMATI LANGSUNG (sesi 1 + sesi 2)
- Dipicu klik "Explore" lagi di kartu intro. Kamera menarik mundur ke judul raksasa translusen ("Govern" dalam huruf pucat raksasa di atas gurun merah; "Discover" di atas langit pink/biru berawan; "Protect" di atas lanskap ungu berkabut) dengan vessel kecil di frame. Transisi: zoom-out / pull-back.

### 7.7 Planet Exploration — TERAMATI LANGSUNG (sesi 1 + sesi 2)
- Dipicu scroll ke bawah sekali dari title zoom. Kamera turun ke permukaan di dunia itu.
- Govern: gurun berbatu merah di bawah langit biru pucat; vessel kini bola ungu mengambang di tengah frame dengan garis tether vertikal putih tipis ke tanah. Kartu hint putih di bawah "Find the data particle" menampilkan diagram Venn (dua lingkaran bertumpang, garis putus-putus horizontal, "+" kecil) — terverifikasi sesi 2.
- Discover: pegunungan teal mengelilingi danau ungu, judul raksasa translusen "Discover" masih samar terlihat.
- Protect: lanskap ungu berkabut — siluet pegunungan ungu gelap, air/kabut lavender pucat; vessel (bola lavender dengan dua jendela ungu gelap) di tengah frame di bawah judul raksasa translusen "Protect".
- Teks di layar: "Find the data particle" (besar, tengah-kiri) / "Move your mouse to look around." (di bawahnya).
- Tiga label lokasi muncul di dalam dunia di samping objek bercahaya: Govern — "Data Overreach" (kristal berfaset hijau muda), "Weak Access Controls" (shard ungu), "Agent Abuse" (kubus hijau muda); Discover — "Rogue Agents" (kubus hijau muda di pulau), "Shadow AI" (shard pink), "Data Leakage" (tidak terlihat di frame sesi 1; labelnya muncul di page layer saat scroll-back di end cards, sesi 2); Protect — "AI Specific Attacks" (bola berfaset hijau muda melayang, tether putus-putus ke atas menuju labelnya), "Leaking Data in Public AI" (shard pink berfaset melayang di atas air di bawah pulau gelap), "Identify Blind Spots" (kubus hijau muda di atas air).
- Mouse-look menggeser panorama: mouse ke tepi kiri menggeser pandangan ke kiri, ke tepi kanan ke kanan, masing-masing ~4 detik; kamera berputar mengelilingi scene, bukan vessel yang mengemudi; vessel tetap tertambat di dunia dan bergerak melintasi frame saat kamera pan. Tidak ada perubahan cursor yang terlihat dan tidak ada steering click-drag.
- Scroll lebih jauh di sini TIDAK memajukan — stage terkunci sampai klik objek lokasi ("data particle" adalah hotspot 3D tersembunyi; di accessibility tree berupa checkbox bernama "Activate data particle and open mission briefing" — tidak bisa diklik langsung saat di luar layar, "not_visible").

### 7.8 Location briefing card — TERAMATI LANGSUNG, SEBAGIAN (sesi 1 + sesi 2)
- Dipicu klik kristal/kubus bercahaya. Vessel terbang ke objek itu dan menyorotkan beam/spotlight ke bawah, kamera zoom in, label lokasi ke tengah, dan kartu putih meluncur naik.
- Govern — lokasi "Agent Abuse" → kartu berjudul "Identify Blind Spots" / "AI is introducing new identities - agents, machines, delegated users, etc - that is breaking traditional protocols. Northstack Plus ties every data access event to the right identity regardless if it's human or AI." / tombol "Begin" dan "Skip Game". CATATAN (sesi 2): label "Skip Game" di kartu ini adalah teks polos, bukan tombol.
- Discover — lokasi "Rogue Agents" → kartu berjudul "Rogue Agents" / "76% of leaders say autonomous agents are the hardest to secure. Northstack Plus lets you monitor agent actions and apply the right guardrails at every data interaction." / tombol "Begin" dan "Skip Game", dengan ilustrasi starfield biru gelap dengan konstelasi zig-zag putih dan kubus hijau/oranye.
- Govern — lokasi "Data Overreach" → teks kartu hanya terlihat di text layer halaman (kartu putihnya render kosong di screenshot): "2 out of 3 of organizations report that AI tools pull more data than is required. Northstack Plus ensures your" — kalimat TERPOTONG di text layer, akhirnya TIDAK TERAMATI. Kartu menutup sendiri setelah beberapa detik.
- Protect — lokasi "AI Specific Attacks" → kartu info-only: ikon radar/star-burst; heading "AI Specific Attacks" / "Organizations are scrambling to defend against a new category of attacks that target AI models, workflows, and infrastructure. Northstack Plus detects AI prompts and actions to block malicious behavior related to your data." Hanya tombol "Close" (×) bundar hitam — TIDAK ADA Begin/Skip Game.
- Protect — lokasi "Leaking Data in Public AI" → kartu info-only: ikon radar yang sama; heading "Leaking Data in Public AI" / "Shadow AI is widespread and the barrier to access is low. AI Warden identifies AI tools used in the browser, maps each to user identities, and reveals connected corporate or personal accounts" (tanpa tanda baca penutup di text layer — salin apa adanya). Hanya tombol "Close" — info-only.
- Protect — lokasi "Identify Blind Spots" → kartu CHALLENGE berjudul "Agent Abuse" / "AI agents running without guardrails can escalate a small misconfiguration into a major security incident. Northstack Plus enforces guardrails that understand data sensitivity, observe behavior in context, and intervene precisely when risk emerges." / tombol "Begin" dan "Skip Game". Vessel menyorotkan cone spotlight lebar ke kubus di dalam lingkaran putus-putus. CATAT PERTUKARANNYA: di Govern lokasi "Agent Abuse" membuka briefing berjudul "Identify Blind Spots"; di Protect lokasi "Identify Blind Spots" membuka briefing berjudul "Agent Abuse".
- Briefing "Weak Access Controls" (Govern), "Shadow AI" dan "Data Leakage" (Discover): TIDAK TERAMATI (lihat §12).

### 7.9 Challenge — TERAMATI LANGSUNG, SEBAGIAN (sesi 1 + sesi 2)
#### 7.9.1 Govern — Compass minigame ("Navigation Challenge")
- Heading "Stop at the right moment." / instruksi "Compass minigame. Tap or click to stop the needle when it reaches the highlighted zone." / "Tap to stop" (tengah bawah) / "Skip" (kiri bawah, pill hitam).
- Kompas adalah cakram putih besar dengan jarum hitam ujung ganda dan zona arc ungu yang di-highlight di rim-nya. Di sesi 2 kompas berdiri tegak menghadap kamera (miring) di gurun merah, dengan mawar bintang 8 titik merah di tengah; jarum menunjuk utara-barat laut di dalam zona ungu atas (dua zona: arc atas ~300–30° dan arc kanan bawah ~120–180°).
- Jarum berputar searah jarum jam (kira-kira puluhan derajat per detik; timing dari screenshot tidak konsisten, ~20–70°/detik, karena latensi observasi). Sesi 1: 2 zona di ronde 3, 4 zona di ronde 2.
- Klik kompas (atau tap) menghentikan jarum: mendarat di zona ungu mencetak satu ronde; meleset menampilkan teks "Failed" besar di atas kompas dan jarum reset ke utara untuk retry ronde itu.
- Progres: tiga lingkaran tengah bawah (di bawah "Tap to stop") — lingkaran putih terisi dengan checkmark hitam per keberhasilan, lingkaran kosong putus-putus untuk ronde tersisa; yaitu 3 ronde untuk menang. Teramati mencetak 2 dari 3 (sesi 1), lalu 1 dari 3 di sesi 2 sebelum "Skip" dipakai. Tidak ada skor numerik, hanya tiga lingkaran checkmark. Tidak ada kontrol keyboard yang teramati; hanya klik/tap.
- "Skip" mengakhiri game dan menampilkan kartu "Governance Complete" (stage 10), jadi melewati dihitung sebagai menyelesaikan dunia.

#### 7.9.2 Discover — Constellation Challenge ("Constellation Challenge" / "Planet Exploration")
- Heading "Draw constellation" / instruksi "Connect the white stars to secure the green data inside." / "Skip" kiri bawah.
- Papan: bintang putih besar bercahaya yang dihubungkan garis putih putus-putus (outline target), dengan bentuk data hijau di dalam outline (kubus hijau dan bar hijau) dan shard pink/oranye kecil di luarnya.
- Cara main: klik bintang untuk memilihnya (cincin tipis muncul di sekitarnya), lalu DRAG dari bintang ke bintang mengikuti garis putus-putus — tiap drag yang benar mengganti segmen putus-putus dengan garis putih solid. Klik bintang-ke-bintang tanpa drag hanya memindahkan cincin seleksi dan tidak menggambar apa-apa. Game melacak SATU jalur kontinu — drag yang tidak dimulai di kepala jalur saat ini ditolak.
- Ronde 1: poligon tertutup (7 bintang di sesi 1; 8 bintang di sesi 2 — papan mungkin bervariasi per sesi; catat keduanya). Menutup poligon memicu transisi sukses (kamera zoom out, konstelasi menyusut jadi bentuk kecil, pegunungan/danau muncul kembali) dan lingkaran progres pertama menjadi checkmark. Total 3 ronde (tiga lingkaran di bawah "Draw constellation").
- Ronde 2: graf 8 bintang yang sama di kedua sesi (tetap per ronde, bukan acak): bintang kiri atas (A), tengah (B), kanan atas (C), kanan jauh (D), tengah bawah kanan (E), tengah bawah kiri (F), kiri bawah (G), tengah kiri (H); edge putus-putus A–B, A–F, F–E, E–D, D–C, C–B, B–H, H–G, G–D (9 segmen); 3 bentuk data hijau di dalam (kubus hijau kiri atas, kubus hijau tengah kanan, bar hijau kiri bawah) dan 3 shard pink di luar (kiri, tengah atas, kanan). Digambar 3 dari 9 segmen (A–B, B–H, H–G) sebelum browser gagal (sesi 1) / sebelum "Skip" dipakai (sesi 2, setelah segmen tengah panjang G→D gagal terdaftar empat kali).
- Ronde 3: TIDAK TERAMATI. Label "Failed" dan "Success" juga ada di text layer halaman untuk game ini, tapi tidak ada yang terlihat ditampilkan. Tidak ada skor selain tiga lingkaran checkmark.

#### 7.9.3 Protect — Defense Challenge
- Dipicu klik "Begin" di kartu briefing "Agent Abuse" (lokasi "Identify Blind Spots").
- Heading/instruksi: "Move the shield to defend the crystal" / teks status "Keep defending" / "Skip" kiri bawah.
- Papan: shard kristal pink tinggi berdiri di tengah di atas pegunungan ungu gelap di bawah langit ungu gelap, di dalam lingkaran orbit putus-putus. SHIELD adalah segmen arc hijau bercahaya pada lingkaran itu (dengan orb hijau bercahaya) — posisinya mengelilingi kristal mengikuti SUDUT MOUSE di sekitar kristal (terverifikasi: hover kristal memindahkan shield ke sisi kiri; hover sisi kanan memindahkannya ke sisi kanan).
- Batu ungu gelap terbang dari kiri dan kanan menuju kristal; batu yang mencapai arc shield berhenti di situ (blocked); batu yang lolos mengenai kristal — kristal terlihat RETAK (jaringan retakan gelap muncul di faset pink-nya) dan teks putih raksasa "Failed" muncul di separuh bawah layar. Attempt lalu tampak restart (kristal utuh lagi, shield kembali ke atas lingkaran).
- Ada label "Failed" dan "Success" di page layer, tapi "Success" tidak pernah terlihat. Tidak ada skor numerik atau dot ronde yang terlihat; arc putus-putus kecil di bawah kristal (dengan dot bergerak) mungkin survival timer/progress arc — tidak terkonfirmasi.
- Game ini game refleks: di bawah latensi aksi/observasi browser remote yang bermulti-detik, shield tidak bisa melacak batu yang cepat dan gagal berulang kali, jadi dipakai "Skip". Manusia dengan mouse live akan menggerakkan shield terus-menerus.

### 7.10 World-complete card — TERAMATI UNTUK GOVERN SAJA
- Govern (setelah menyelesaikan atau melewati challenge): kartu bertuliskan "Governance Complete" / "AI security must keep up with innovation. AI Warden helps you scale." dengan ikon globe/orbit, vessel di atasnya dan kubah ungu (dengan kubus hijau di dalamnya) di bawah.
- Discover: setelah Skip, game keluar melalui transisi split-screen (atas: lanskap eksplorasi dengan vessel menyorot kubus hijau; bawah: papan konstelasi menyusut menjauh) langsung ke end cards — tidak ada kartu "Discovery Complete" terpisah yang terlihat. Kartu completion Discover mungkin ada tapi terlewat selama transisi; tandai TIDAK TERAMATI.
- Protect: setelah Skip, langsung ke end cards — kartu completion Protect TIDAK TERAMATI.

### 7.11 End cards — TERAMATI LANGSUNG (sesi 1 + sesi 2)
- Dipicu scroll ke bawah sekali dari world-complete (atau dari challenge setelah Skip). Tiga kartu putih muncul di atas lanskap dunia (kamera zoom out, vessel di belakang kartu tengah). Scroll lebih jauh tidak bergerak melewati kartu-kartu ini.
- Discover end cards (di atas lanskap danau teal/ungu, kubah vessel tengah bawah): (1) "One Platform to Discover All AI" / "AI Warden doesn't just find AI. It combines the deep data context of DSPM with purpose-built controls of AI-SPM so you secure your AI future with confidence." (2) Kartu quote Motorline: "As we roll out AI, Data Intelligence is a foundational item for us to make sure to have the proper processes and policies to effectively govern the AI. Prior to Northstack Plus we didn't have the ability to manage this. … It's huge!" / "Devon Ashby" / "Sr. Director/CISO at Motorline" (logo Motorline). (3) "Further Reading" / "Want a framework and best practices for laying a foundation for AI security? Download the "AI Security Field Guide" e-book." / tombol "Request asset". Di bawah: pill hitam "Explore other terrains" dengan panah.
- Govern end cards: (1) "Approve AI Confidently" / "Ensure safe AI adoption by connecting tools with data, identities, across every AI touchpoint, all in one platform." (gambar header gradien ungu dengan ikon outline kubus). (2) Kartu quote TELENOVA dengan logo TELENOVA: "The speed and scale of AI-driven threats are threatening to outpace traditional security approaches. Northstack Plus is providing the clarity and control needed to protect data in real-time. Their unprecedented growth is no surprise—businesses can't afford to be blind to their data risks anymore." / "Hal Brenner" / "CISO at TELENOVA". (3) "Further Reading" / "Want to learn more about AI Warden? Download the "Safe AI Starts with Safe Data" whitepaper, which discusses why Northstack Plus is uniquely suited to secure this next technology era." / tombol pill hitam "Request asset". Di bawahnya tombol pill hitam "Explore other terrains" (dengan panah).
- Protect end cards: (1) "Real Time Blocking" / "AI security that prevents attacks from taking place, powered by an AI-brain that let's you focus on what matters most." [sic — "let's" seperti tertulis di situs; JANGAN diperbaiki]. (2) Quote Harbor Ledger Systems: "Implementing the Northstack Plus data governance solution has significantly improved our visibility and control over sensitive data, helping us address compliance gaps, reduce data sprawl, and enforce consistent security policies across the organization." / "Owen Marsh" / "CISO at Harbor Ledger Systems" (foto pria berjas; logo Harbor Ledger Systems, Inc.). (3) "Further Reading" / "Want to learn more about AI specific security risks? Read our report "When AI Security Risks Become Reality" to learn about the most common attack paths." / tombol "Request asset". Background: lanskap Protect, vessel di belakang kartu kiri, kubah pink tengah bawah dengan kubus beige di dalamnya. CATATAN: tombol "Explore other terrains" [disabled] dulu, lalu enabled setelah animasi/scroll selesai.
- Klik "Explore other terrains": transisi fly-back melalui jendela vessel ke worlds carousel, dengan dunia berikutnya yang belum dikunjungi sudah terpilih (setelah Govern kembali ke Discover, dunia 1; dot lalu menunjukkan checkmark untuk Govern).
- Setelah ketiga dunia selesai, tombol pill bawah di end cards Govern berubah dari "Explore other terrains" menjadi "Mission complete!" (panah putih dalam lingkaran di ujung kanannya); accessible name-nya tetap "Explore other terrains".

### 7.12 Finale — TERAMATI LANGSUNG (sesi 2)
- Dipicu klik "Mission complete!" (tanpa navigasi). Panel finale: scene luar angkasa ungu gelap dengan batu dan kristal melayang (boulder ungu gelap, shard pink, bar vertikal pink, bar hijau kanan atas, kubus hijau kiri bawah, planet berbatu ungu kiri bawah) dan vessel (bola lavender besar, dua jendela ungu gelap) melayang pelan di tengah frame dengan headlight beam.
- Heading putih besar "Mission complete!" / subheading "Ready to see it live?" / tombol pill hitam "Sign up for a demo" (kotak putih dengan panah gelap → di ujung kanannya) / tombol pill putih kecil di bawah vessel "← Discover another planet". Header tidak berubah.
- "Discover another planet" dan "Sign up for a demo" TIDAK DIKLIK — perilaku persisnya TIDAK TERAMATI (kemungkinan kembali ke carousel, dan destinasi demo). Jangan dikarang.

### 7.13 Destinasi "Request a demo" — TERAMATI LANGSUNG (sesi 2)
- Tombol header "Request a demo" TIDAK membuka form dalam halaman: ia membuka TAB BARU ke situs utama Northstack Plus. URL destinasi persis: https://northstackplus.example — judul tab: "Northstack Plus Demo – Secure AI & Sensitive Data | Northstack Plus". Tab ditutup segera tanpa memasukkan apa pun.
- Halaman itu menampilkan form demo (form yang sama yang field-nya ada di hidden page layer microsite): heading "Protect your data in minutes" (layer microsite: "Protect Your" / "Data in Minutes"); bullet kiri "Full visibility of all your sensitive data across your entire environment" / "AI-powered data classification with 95% accuracy" / "Automatic identification & prioritization to reduce your exposure" / "Pre-determined policies ensure fast remediation and compliance"; field form card "First Name", "Last Name", "Work Email", "Company Name" (layer microsite hanya mencantumkan First name / Last name / Business email address — "Company Name" tidak terlihat di sana); checkbox pre-checked "Yes, please keep me updated on Northstack Plus news, events, webcast and special offers. By submitting the form, you are agreeing to our privacy policy" (dengan "privacy policy" sebagai link); tombol "Submit" gelap. Layer microsite juga menampilkan tombol "Back", yang tidak ada di halaman live.
- Background halaman demo: langit gradien pink-ke-ungu di atas siluet pegunungan ungu gelap. Di bawah: "Trusted by leading global enterprises" dengan logo marquee (Blue Harbor Health, Pepperfold, SignQuill, UTL, Wardlen, Finance of Northmere, Motorline, Highcrest, Holloway Coast, Pacewheel, Orrin, ACX, gofluff, NRCC dan lainnya). Halaman juga membawa navigasi utama Northstack Plus dan section quote, heading "Northstack Plus" dengan link "Book a demo", dan footer ("Copyright ©2026 Northstack Plus. All rights reserved." plus Privacy / Cookies / My Privacy Choices dan link YouTube / X / LinkedIn).
- Destinasi tombol "Request asset" (di end cards): TIDAK TERAMATI — jangan dikarang.

## 8. KOMPONEN & INTERAKSI
- Loader (ungu solid, wordmark, shard melayang, "Loading", garis progres tipis) — §7.1.
- Header persistent: wordmark "Northstack Plus" (tombol "Northstack Plus, go to home") kiri atas; "Visit our website" (<button>, tanpa href) + pill putih "Request a demo" kanan atas — §7.13 untuk destinasi demo.
- Hero dengan vessel bobbing, teks fade-in berurutan, pill hitam "Begin Your Mission", tombol "Skip" — §7.2.
- Cinematic intro auto-play 5 langkah, progress 0→5, Skip satu langkah per klik — §7.3.
- Worlds carousel scroll-driven + looping, 3 dot, "Explore" per dunia — §7.4.
- World intro card (fly-through), title zoom, Planet Exploration (mouse-look, terkunci sampai klik objek) — §7.5–§7.7.
- Briefing card (slide-up; Begin/Skip Game, atau Close-only untuk info-only) — §7.8.
- Tiga challenge yang bisa dimainkan: compass (tap-to-stop), constellation (drag), defense (shield mengikuti sudut mouse) — §7.9.
- World-complete card ("Governance Complete" terverifikasi), end cards (3 kartu + pill bawah), finale — §7.10–§7.12.
- Model interaksi ASLI: microsite game-like / WebGL — urutan stage yang di-pin; scroll memajukan sebagian stage, klik memicu stage lain; progres SATU ARAH dan terkunci (scroll-back tidak membalikkan stage — terverifikasi 2 data point, §8A baris 24). Jangan ubah menjadi halaman panjang biasa dengan tombol-tombol, dan jangan membuat challenge menjadi accordion/carousel klik.
- Efek animasi: detail per gerakan di §8A.
- State komponen: loader (loading), progress bar 0→5, indikator 3 dot (aktif/checkmark), lingkaran progres challenge (checkmark per ronde), tombol "Explore other terrains" [disabled] lalu enabled (Protect end cards), pill bawah berubah menjadi "Mission complete!" setelah ketiga dunia. Tidak ada state kosong/error di dalam pengalaman (error /unsupported hanya di browser tanpa WebGL — §2).
- Filter/sort/search, pagination, "load more", infinite scroll: TIDAK ADA — jangan dibuat.

### 8A. ANIMASI — PER GERAKAN (detail)
Terdokumentasi: 25 gerakan. Belum teramati: 4 gerakan/elemen.
Format: # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status

| 1 | Loader — garis progres + potong ke hero | Page load | Layar ungu solid, wordmark putih "Northstack Plus", shard kristal melayang, teks kecil "Loading", garis progres tipis (~40% terisi dalam satu capture, tanpa angka %); selesai lalu langsung memotong ke hero tanpa fade | Beberapa detik (tidak diukur persis) / tidak tercatat | Terverifikasi — observasi live sesi 1 + sesi 2 |
| 2 | Hero — teks fade-in berurutan | Setelah loader selesai | Teks masuk satu baris demi satu baris, tengah-kiri: "AI is uncharted territory." lalu headline "Know Your Data. Control Your AI. Northstack Plus." + pill hitam "Begin Your Mission"; tombol "Skip" kanan bawah; indikator progres tipis tengah bawah | tidak tercatat / tidak tercatat | Terverifikasi — observasi live sesi 1 |
| 3 | Hero — vessel bobbing | Idle (tanpa input) | Pod kaca bulat besar ungu-violet, cincin putih bercahaya, fin/antena, kursi terlihat; mengambang kanan atas tengah, bergoyang lembut | tidak tercatat / tidak tercatat | Terverifikasi — observasi live sesi 1 |
| 4 | Hero + loader — drift kristal/batu | Idle | Batu/kristal kecil pink/ungu melayang pelan ke berbagai arah; posisi berbeda antar screenshot berselang detik; kamera tidak bergerak sendiri | tidak tercatat / tidak tercatat | Terverifikasi — observasi live sesi 1 |
| 5 | Cinematic intro — 5 langkah auto-play + fly-through | Klik "Begin Your Mission" | 5 langkah berjalan otomatis, progress bar bawah 0→1→2→3→4→5; teks berurutan ("AI is uncharted territory." / "...No one has a map. No one has explored its edges. But every company has to cross it." / "...Your Mission" / "Secure your organization's AI future." / "With AI Warden you can confidently navigate every part of this journey."); vessel membesar di frame lalu kamera terbang melewatinya ke kanan menuju carousel; tanpa fade ke hitam | tidak tercatat / tidak tercatat | Terverifikasi — observasi live sesi 1 + sesi 2 |
| 6 | Cinematic intro — Skip satu langkah | Klik "Skip" | Tiap klik "Skip" memajukan TEPAT SATU langkah intro (progress 1→2→3→4→5), tidak melompat langsung ke carousel | tidak tercatat / tidak tercatat | Terverifikasi — observasi live sesi 2 |
| 7 | Worlds carousel — slide horizontal + looping | Scroll ke bawah | Tiga kartu dunia meluncur horizontal, satu per ~½–1 halaman scroll (Discover → Govern → Protect → Discover…); scroll terus berputar, tidak keluar dari stage; hanya klik "Explore" yang keluar; indikator 3 dot tengah bawah (dunia aktif = dot putih solid); di sesi 2 carousel dibingkai sebagai kokpit vessel: tiga jendela membulat, dinding lavender, panel konsol ungu gelap, teks "Swipe to explore the worlds" | Satu kartu per ~½–1 halaman scroll / tidak tercatat | Terverifikasi — observasi live sesi 1 + sesi 2 |
| 8 | Worlds carousel — scenery cross-fade | Bersamaan dengan slide kartu | Background/scenery cross-fade mengikuti dunia (ungu → gurun merah → hijau) | tidak tercatat / tidak tercatat | Terverifikasi — observasi live sesi 1 |
| 9 | Fly-through zoom — masuk dunia | Klik "Explore" di kartu carousel | Kamera zoom ke jendela/kartu dunia (di Govern melalui jendela melingkar besar) dan mendarat di lanskap fullscreen dengan kartu putih di tengah | tidak tercatat / tidak tercatat | Terverifikasi — observasi live sesi 1 |
| 10 | Title zoom — judul raksasa translusen | Klik "Explore" di kartu intro dunia | Kamera menarik mundur ke judul raksasa translusen ("Govern" di atas gurun merah; "Discover" di atas langit pink/biru; "Protect" di atas lanskap ungu berkabut) dengan vessel kecil di frame | tidak tercatat / tidak tercatat | Terverifikasi — observasi live sesi 1 + sesi 2 |
| 11 | Camera descend — turun ke permukaan | Scroll sekali dari title zoom | Kamera turun ke permukaan dunia (Govern: gurun berbatu merah, vessel bola ungu dengan garis tether vertikal putih tipis ke tanah; Discover: pegunungan teal mengelilingi danau ungu; Protect: lanskap ungu berkabut) | tidak tercatat / tidak tercatat | Terverifikasi — observasi live sesi 1 + sesi 2 |
| 12 | Mouse-look panorama | Gerak mouse di Planet Exploration | Mouse mengarahkan kamera: gerak ke tepi kiri menggeser pandangan ke kiri, ke tepi kanan ke kanan, masing-masing ~4 detik; vessel tetap tertambat di dunia dan bergerak melintasi frame saat kamera pan; tanpa click-drag | ~4 detik per arah pan / tidak tercatat | Terverifikasi — observasi live sesi 1 + sesi 2 |
| 13 | Vessel fly-over + beam + kartu briefing slide-up | Klik objek bercahaya (lokasi) | Vessel terbang ke objek, menyorotkan beam/spotlight ke bawah (Protect: cone spotlight lebar; Discover: beam ke kubus hijau), kamera zoom in, label lokasi ke tengah, kartu putih meluncur naik | tidak tercatat / tidak tercatat | Terverifikasi — observasi live sesi 1 + sesi 2 |
| 14 | Compass minigame — jarum berputar + tap-to-stop | Klik "Begin" di briefing Govern | Cakram putih besar, jarum hitam ujung ganda berputar searah jarum jam ≈20–70°/detik (perkiraan dari screenshot, tidak konsisten karena latensi); zona arc ungu ~20–25° di rim (sesi 1: 2 zona ronde 3, 4 zona ronde 2; sesi 2: dua zona, arc atas ~300–30° dan arc kanan bawah ~120–180°); klik/tap menghentikan jarum — mendarat di zona mencetak satu ronde; meleset menampilkan teks "Failed" besar dan jarum reset ke utara; 3 ronde, tiga lingkaran progres (checkmark per keberhasilan); "Skip" mengakhiri game dan menampilkan kartu "Governance Complete" | Jarum ≈20–70°/detik / tidak tercatat | Terverifikasi — observasi live sesi 1 + sesi 2 |
| 15 | Constellation — drag bintang ke bintang | Klik "Begin" di briefing Discover | Klik bintang memilihnya (cincin tipis muncul); DRAG bintang-ke-bintang mengikuti garis putus-putus mengganti segmen dengan garis putih solid; klik tanpa drag hanya memindahkan cincin; game melacak SATU jalur kontinu (drag yang tidak dimulai di kepala jalur ditolak); ronde 1 poligon tertutup (7 bintang sesi 1, 8 bintang sesi 2); ronde 2 graf 8 bintang, 9 segmen; 3 lingkaran progres | tidak tercatat / tidak tercatat | Terverifikasi — observasi live sesi 1 + sesi 2 |
| 16 | Constellation — transisi sukses | Menutup poligon (ronde 1) | Kamera zoom out, konstelasi menyusut jadi bentuk kecil, pegunungan/danau muncul kembali, lingkaran progres pertama menjadi checkmark | tidak tercatat / tidak tercatat | Terverifikasi — observasi live sesi 1 + sesi 2 |
| 17 | Defense Challenge — shield mengikuti sudut mouse | Klik "Begin" di briefing Protect | Shield = segmen arc hijau bercahaya pada lingkaran orbit putus-putus mengelilingi kristal (dengan orb hijau); posisinya mengikuti SUDUT MOUSE di sekitar kristal (hover kristal → shield ke sisi kiri; hover sisi kanan → shield ke sisi kanan) | tidak tercatat / tidak tercatat | Terverifikasi — observasi live sesi 2 |
| 18 | Defense Challenge — batu terbang + retak + Failed | Otomatis selama challenge | Batu ungu gelap terbang dari kiri dan kanan menuju kristal; batu yang mencapai arc shield berhenti (blocked); batu yang lolos mengenai kristal — kristal RETAK (jaringan retakan gelap di faset pink) dan teks putih raksasa "Failed" muncul di separuh bawah layar; attempt restart (kristal utuh lagi, shield kembali ke atas lingkaran); arc putus-putus kecil di bawah kristal dengan dot bergerak mungkin survival timer/progress arc — tidak terkonfirmasi | tidak tercatat / tidak tercatat | Terverifikasi — observasi live sesi 2 |
| 19 | Split-screen transition — keluar dari challenge Discover | Klik "Skip" di constellation | Layar terbelah: atas lanskap eksplorasi dengan vessel menyorot kubus hijau; bawah papan konstelasi menyusut menjauh; langsung ke end cards tanpa kartu completion terpisah | tidak tercatat / tidak tercatat | Terverifikasi — observasi live sesi 2 |
| 20 | End cards — muncul saat scroll | Scroll sekali dari world-complete | Tiga kartu putih muncul di atas lanskap dunia; kamera zoom out, vessel di belakang kartu tengah | tidak tercatat / tidak tercatat | Terverifikasi — observasi live sesi 1 + sesi 2 |
| 21 | Fly-back — "Explore other terrains" | Klik "Explore other terrains" | Transisi fly-back melalui jendela vessel ke worlds carousel, dunia berikutnya yang belum dikunjungi sudah terpilih; dot menunjukkan checkmark untuk dunia yang selesai | tidak tercatat / tidak tercatat | Terverifikasi — observasi live sesi 1 |
| 22 | Finale — panel + vessel drift | Klik "Mission complete!" (setelah ketiga dunia) | Panel finale: scene luar angkasa ungu gelap dengan batu/kristal melayang; vessel (bola lavender besar, dua jendela ungu gelap) melayang pelan di tengah frame dengan headlight beam; heading "Mission complete!" / "Ready to see it live?" / pill hitam "Sign up for a demo" / pill putih "← Discover another planet"; header tidak berubah | tidak tercatat / tidak tercatat | Terverifikasi — observasi live sesi 2 |
| 23 | Pill bawah — "Explore other terrains" → "Mission complete!" | Setelah ketiga dunia selesai | Di end cards Govern, tombol pill bawah berubah dari "Explore other terrains" menjadi "Mission complete!" (panah putih dalam lingkaran di ujung kanannya); accessible name tetap "Explore other terrains" | tidak tercatat / tidak tercatat | Terverifikasi — observasi live sesi 2 |
| 24 | Scroll-back — tidak membalikkan stage | Scroll ke atas di end cards / finale | Scroll ke atas ½ halaman TIDAK kembali ke stage sebelumnya; hanya kamera sedikit pan di dalam stage saat ini; progres satu arah dan terkunci begitu stage selesai | tidak tercatat / tidak tercatat | Terverifikasi — observasi live sesi 2 (2 data point) |
| 25 | Sound — tidak ada audio / kontrol suara | Idle di semua stage | Dua sesi listen (10 detik hero, 15 detik finale) menghasilkan TIDAK ADA transkrip dan tidak ada audio yang dilaporkan; tidak ada kontrol mute/unmute, ikon speaker, atau toggle suara di tampilan mana pun. Caveat: tool listen melaporkan speech/transkrip dan mungkin tidak meregistrasi suara ambient murni, jadi keheningan absolut tidak bisa dibuktikan dari sesi ini saja | tidak tercatat / tidak tercatat | Terverifikasi — observasi live sesi 2 |
| 26 | Constellation — ronde 3 (dan sisa ronde 2) | — | Ronde 3 tidak pernah dimainkan (game di-skip selama ronde 2; segmen G–D, D–C, C–B, A–F, F–E, E–D tidak digambar) | tidak tercatat / tidak tercatat | BELUM TERAMATI — perlu observasi ulang (mainkan ronde 2 sampai selesai lalu ronde 3) |
| 27 | Defense Challenge — hasil "Success" | — | Label "Failed" dan "Success" ada di page layer, tapi "Success" tidak pernah terlihat ditampilkan; tidak ada skor numerik atau dot ronde yang terlihat | tidak tercatat / tidak tercatat | BELUM TERAMATI — perlu observasi ulang (mainkan Defense sampai menang) |
| 28 | World-complete card — "Discovery Complete" / completion Protect | — | Kartu "Governance Complete" terverifikasi (Govern); apakah ada kartu "Discovery Complete" / kartu completion Protect tidak terlihat (Discover langsung ke end cards lewat transisi split-screen; Protect langsung ke end cards setelah Skip) | tidak tercatat / tidak tercatat | BELUM TERAMATI — perlu observasi ulang (selesaikan Discover dan Protect tanpa Skip) |
| 29 | Scroll-back — di carousel dan selama intro | — | Scroll-back hanya dites di end cards Discover dan di finale; perilaku di carousel dan selama cinematic intro tidak dites | tidak tercatat / tidak tercatat | BELUM TERAMATI — perlu observasi ulang |

## 9. ALUR (jika ada)
- Tidak ada alur form/keranjang/checkout/pencarian di dalam microsite.
- Alur utama (terverifikasi): loader → hero → klik "Begin Your Mission" → cinematic intro auto-play 5 langkah (Skip = satu langkah per klik) → worlds carousel (scroll, looping; keluar hanya dengan klik "Explore") → world intro card → title zoom → scroll ke Planet Exploration → mouse-look → klik objek bercahaya → briefing card → klik "Begin" → challenge (compass / constellation / defense) → world-complete card → scroll ke end cards → klik "Explore other terrains" (fly-back ke carousel, dunia berikutnya terpilih) → ulangi untuk dua dunia lain → setelah ketiga dunia, pill bawah menjadi "Mission complete!" → klik → finale.
- Jalur Skip: "Skip Game" di kartu briefing melompat ke world-complete/end cards; "Skip" di challenge mengakhiri game (dihitung sebagai menyelesaikan dunia). "Skip" di cinematic intro memajukan satu langkah.
- Progres SATU ARAH dan terkunci: scroll-back tidak membalikkan stage (terverifikasi 2 data point; carousel/intro belum dites).
- Alur demo: klik header "Request a demo" → tab baru ke https://northstackplus.example → form demo (First Name, Last Name, Work Email, Company Name, checkbox pre-checked, Submit). Tidak ada yang diisi/disubmit saat observasi. Destinasi "Request asset" dan "Sign up for a demo": TIDAK TERAMATI.
- Tidak ada transaksi yang bisa diselesaikan di dalam microsite; tidak ada form yang dikirim saat observasi.

## 10. RESPONSIF
- Observasi live dilakukan di browser desktop (Chrome, Windows). Layout desktop: TERVERIFIKASI (fullscreen pinned journey, header persistent).
- Layout tablet dan mobile: SEMUA BELUM TERVERIFIKASI. Jangan asumsikan layout mobile dari layout desktop. Jangan membangun layout responsif berdasarkan tebakan — replika memakai satu tampilan fullscreen sesuai catatan, tanpa klaim tentang perilaku per ukuran layar.

## 11. YANG TIDAK ADA
- Tidak ada footer konvensional di stage mana pun yang teramati (loader, hero, carousel, eksplorasi, briefing, challenge, end cards, finale — semuanya tanpa footer).
- Tidak ada audio: tidak ada musik, speech, atau sound effect yang teramati dalam dua sesi listen; tidak ada kontrol mute/unmute, ikon speaker, atau toggle suara di tampilan mana pun (caveat di §8A baris 25).
- Tidak ada headline display besar di luar headline hero dan judul dunia raksasa (dunia 3D adalah headline-nya).
- Tidak ada form di dalam microsite (form demo hanya ada sebagai hidden page layer dan di halaman northstackplus.example tujuan "Request a demo").
- Tidak ada keranjang, checkout, harga, atau transaksi.
- Tidak ada popup, modal, atau banner cookie di dalam microsite (popup/modal "Request a demo" di replika lama adalah KARANGAN — live membuka tab baru).
- Tidak ada newsletter, langganan, akun/login.
- Tidak ada pagination, "load more", infinite scroll, filter/sort/search.
- Tidak ada pengalih bahasa atau toggle gelap/terang.
- Tidak ada tombol CTA lain selain yang tercatat di §7 ("Begin Your Mission", "Explore", "Begin"/"Skip Game"/"Close", "Skip", "Explore other terrains", "Mission complete!", "Sign up for a demo", "← Discover another planet", "Request a demo", "Request asset").
- Catatan: daftar di atas adalah "terverifikasi tidak ada di situs asli" untuk yang diamati di semua stage (bukan lagi "tidak tercatat di capture") — kecuali item yang memang belum teramati, yang dicatat di §12.

## 12. YANG BELUM PASTI
- Constellation ronde 3 (dan sisa ronde 2: segmen G–D, D–C, C–B, A–F, F–E, E–D): TIDAK TERAMATI — game di-skip selama ronde 2. Perlu observasi ulang (mainkan ronde 2 sampai selesai lalu ronde 3).
- Defense Challenge "Success": TIDAK TERAMATI — label "Success" ada di page layer tapi tidak pernah terlihat ditampilkan. Perlu observasi ulang (mainkan Defense sampai menang).
- Briefing Govern "Weak Access Controls" dan "Data Overreach": TIDAK TERAMATI sebagai kartu yang terlihat (Data Overreach hanya teks terpotong di text layer: "2 out of 3 of organizations report that AI tools pull more data than is required. Northstack Plus ensures your" — akhir kalimat tidak teramati). Briefing Discover "Data Leakage" dan "Shadow AI": TIDAK TERAMATI.
- Kartu "Discovery Complete" dan kartu completion Protect: TIDAK TERAMATI (mungkin ada, mungkin tidak — lihat §7.10).
- URL tujuan "Visit our website": TIDAK TERAMATI — elemen <button> tanpa href, tidak pernah diklik. Jangan dikarang (jangan ditebak sebagai northstackplus.example atau halaman tertentu).
- Destinasi tombol "Request asset" (end cards) dan "Sign up for a demo" (finale), serta perilaku klik "← Discover another planet": TIDAK TERAMATI — jangan dikarang.
- Scroll-back di carousel dan selama cinematic intro: TIDAK TERAMATI (hanya dites di end cards Discover dan finale).
- Papan constellation ronde 1: 7 bintang di sesi 1, 8 bintang di sesi 2 — papan mungkin bervariasi per sesi; catat keduanya, jangan diputuskan satu.
- Arc kecil putus-putus di bawah kristal Defense (dengan dot bergerak): mungkin survival timer/progress arc — TIDAK TERKONFIRMASI.
- Hex untuk lilac/pink/lime/teal/merah gurun: TIDAK ADA — deskripsikan dengan kata-kata saja.
- Layout tablet/mobile: SEMUA BELUM TERVERIFIKASI.
- Keheningan absolut: tidak bisa dibuktikan dari sesi listen saja (caveat §8A baris 25).
- Foto/gambar berhak cipta: scene WebGL dan aset 3D asli tidak bisa disalin mentah — replika memakai pengganti (gradien/CSS/canvas sederhana sesuai deskripsi) dan mencatatnya sebagai perbedaan di laporan verifikasi.
- Perbandingan berdampingan live KEDUA (replika hasil rebuild vs situs asli) BELUM dilakukan — replika lama didokumentasikan terhadap observasi live (lihat laporan beda), dan rebuild sedang berjalan; setelah rebuild, Jo perlu reload localhost:5507 dan menilai, lalu perbandingan berdampingan dilakukan.
