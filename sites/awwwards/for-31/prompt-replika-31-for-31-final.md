# PROMPT FINAL — REPLIKA Monograph

Bangun ulang website Monograph (https://monograph.example) agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Monograph

- URL: https://monograph.example
- Jenis situs: panduan film horor Oktober — VHS interaktif
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Monograph
- URL: https://monograph.example
- Jenis situs: panduan film horor Oktober — satu film seram untuk tiap malam Oktober, presentasi VHS interaktif
- Tanggal observasi: 26 Nov 2026 ~22:36–22:51 +03; homepage dibuka, di-reload sekali, di-scroll dari atas ke bawah — observasi visual live desktop oleh Agot sendiri via browser
- Judul halaman: "Monograph · One scary movie for every night of October"

## §2. PETA SITUS

Homepage satu halaman panjang dengan 31 film + 3 interstitial + penutup; kelima path standar semuanya halaman not-found kustom yang sama ("Tape not found").

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat |
| Pricing | /pricing | Halaman "Tape not found" kustom (judul tab "Tape not found · Monograph") |
| About | /about | Halaman "Tape not found" kustom (template yang sama) |
| Blog | /blog | Halaman "Tape not found" kustom (template yang sama) |
| Contact | /contact | Halaman "Tape not found" kustom (template yang sama) |
| Careers | /careers | Halaman "Tape not found" kustom (template yang sama) |

- Kelima path tidak redirect; URL tetap; tidak ada kode status HTTP yang ditampilkan di browser, jadi tidak ada kode status yang diklaim — hanya halaman "Tape not found" yang disajikan.
- Tidak ada loader, sign-in, pembelian, form atau dialog cookie yang terlihat; tidak ada dialog cookie yang disentuh.
- Navigasi "View" ada di struktur halaman ("Back to the start", "SCROLL", "SHELF", "LIST", "MY LIST [0/31]") tapi tidak terlihat sebagai menu terbuka di screenshot mana pun dan tidak diklik.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam kehijauan sangat gelap | #0A0F0A | Latar halaman |
| Hijau gelap berasap | #0E1A0C | Kartu interstitial |
| Off-white / tulang | #EDE8D8 | Teks utama |
| Hijau terang | #3FA34D | Tombol 404, aksen cahaya, label NIGHT |
| Merah rekaman | #E83C0A | Titik REC |
| Biru menyala | #7FB8E8 | Mata figur hantu penutup |

## §4. TIPOGRAFI

- Huruf display brush / lukisan tangan kasar yang sangat besar untuk logo, judul film dan heading interstitial; huruf kapital monospace kecil untuk HUD ("REC SP OCT", "PLAY", "NIGHT", "DIR.", timer) dan kredit footer; sans polos bersih untuk sinopsis dan teks isi.
- Satu-satunya nama typeface yang terlihat ada di baris kredit footer: ZOMBIE PUNKS, SAANS dan SAANS MONO BY DISPLAAY. Nama font, nilai hex warna, dan ukuran tipe persis tidak terverifikasi (perkiraan visual).

## §5. LAYOUT UMUM

- Presentasi satu kolom, full-viewport, kaset VHS / layar camcorder — teks HUD fixed di sudut, satu poster film di tengah per layar, judul dan sinopsis di tengah di bawahnya, kontrol dalam satu baris di bawahnya, dan kartu interstitial gelap full-screen antar minggu.
- Tab putih vertikal "W. Honors" di tepi kanan tengah halaman.

## §6. URUTAN SECTION PER HALAMAN

Homepage (dari atas ke bawah): HUD fixed ("● REC SP OCT 01" kiri atas; logo "31" kanan atas; ikon speaker bisu "Sound" kiri bawah; "PLAY ▶" + timer + "0/31" kanan bawah); hero (logo brush besar "Monograph"; teks "One scary movie for every night of October. Thirty one tapes, rewound and ready. Scroll to press play."; kaset VHS / player gaya VCR 3D di tengah dengan cahaya hijau dan grain/glitch VHS); 31 film dengan pola berulang (poster dengan "PLAY", "SP" dan timecode seperti "0:01:00" / "OCT 01"; "NIGHT n/31"; judul brush sangat besar; tahun; "DIR. …"; sinopsis pendek di tengah; tombol "MARK WATCHED" dan "WHERE TO WATCH"; "Rate it" dengan tombol Like / Dislike dan hitungan; angka malam outline besar yang samar melayang di belakang/di samping poster); 3 interstitial (setelah film 8: "Turn off the lights." / "WEEK ONE IS OVER" + ikon pisau kecil, latar berasap hijau gelap; setelah film 16: "Don’t answer the phone." / "HALFWAY THERE"; setelah film 24: "Don’t look behind you." / "ONE WEEK LEFT"); penutup "Something in the dark" (figur hantu/reaper berkerudung 3D besar dengan mata biru menyala dan ikon pisau kecil di dada, cahaya hijau); "Be kind, rewind." + section rewind (player VHS 3D besar, heading "Click the player to rewind."); footer (lihat §7).
Film berurutan: 1 Rope (1948, Alfred Hitchcock, 11/3); 2 Mandy (2018, Panos Cosmatos, 14/3); 3 Wes Craven’s New Nightmare (1994, Wes Craven, 8/4); 4 Candyman (1992, Bernard Rose, 9/2); 5 It Follows (2014, David Robert Mitchell, 8/1); 6 Videodrome (1983, David Cronenberg, 7/3); 7 Friday the 13th (1980, Sean S. Cunningham, 6/1); 8 Terrifier 2 (2022, Damien Leone, 5/3); 9 Sinister (2012, Scott Derrickson, 3/0); 10 Haunt (2019, Scott Beck & Bryan Woods, 3/2); 11 The Witch (2015, Robert Eggers, 3/1); 12 Sleepy Hollow (1999, Tim Burton, 5/0); 13 The House of the Devil (2009, Ti West, 4/1); 14 Evil Dead Burn (2026, Sébastien Vaniček, 8/1); 15 Ready or Not (2019, Matt Bettinelli-Olpin & Tyler Gillett, 7/2); 16 The Monkey (2025, Osgood Perkins, 2/0); 17 Weapons (2025, Zach Cregger, 4/0); 18 The Vanishing (1988, George Sluizer, 4/1); 19 Young Frankenstein (1974, Mel Brooks, 2/0); 20 It (2017, Andy Muschietti, 4/0); 21 Undertone (2025, Ian Tuason, 4/0); 22 Hush (2016, Mike Flanagan, 5/0); 23 Revenge (2017, Coralie Fargeat, 3/0); 24 Scream (1996, Wes Craven, 4/0); 25 Insidious (2010, James Wan, 3/0); 26 Talk to Me (2022, Danny & Michael Philippou, 5/1); 27 A Girl Walks Home Alone at Night (2014, Ana Lily Amirpour, 4/0); 28 Deep Red (1975, Dario Argento, 2/1); 29 Green Room (2015, Jeremy Saulnier, 3/0); 30 The Silence of the Lambs (1991, Jonathan Demme, 5/0); 31 Halloween (1978, John Carpenter, 4/0; tagline poster "The Night He Came Home!").
Halaman "Tape not found" (kelima path): logo "Monograph"; "● TAPE NOT FOUND"; heading "Nothing on this channel"; teks "That page was never recorded, or someone taped over it. Rewind to the start and pick a night."; tombol/tautan hijau terang "REWIND TO THE START ◀◀"; kiri atas "STOP ▪ SP"; kanan bawah "NO SIGNAL".

## §7. PER SECTION

- Footer selengkapnya: "Thirty one films, thirty one nights. Likes and dislikes are shared with everyone who visits. One vote per film, per browser." / "Posters belong to their respective studios and are shown here for commentary and recommendation. Streaming links open a search on each service, so availability depends on your region." / "MADE BY MEREDITH MCGRADE · TYPE LOCKUPS SET IN ZOMBIE PUNKS · SAANS AND SAANS MONO BY DISPLAAY · 3D MODELS: MESHY AI, BLENDER AND MODIFIED STOCK · BUILT WITH THREE.JS, GSAP AND LENIS" / tautan "Monograph on Awwwards, Honorable Mention".
- Sinopsis film di spesifikasi ini diringkas dari teks halaman (bukan kutipan verbatim penuh); kata-kata lengkap sinopsis tidak dicatat verbatim saat observasi.
- Film yang dilewati dalam lompatan scroll multi-layar tanpa screenshot yang menetap: Night 4 Candyman, Night 17 Weapons, Night 19 Young Frankenstein, Night 21 Undertone, Night 23 Revenge, Night 25 Insidious — judul, tahun, sutradara dan hitungan Like/Dislike mereka dari teks halaman; sinopsisnya diringkas hanya dari teks halaman. Heading penutup "Be kind, rewind." dan "Click the player to rewind." juga dari teks halaman, bukan tertangkap di screenshot yang menetap.

## §8. KOMPONEN & INTERAKSI

- HUD fixed: tanggal OCT maju OCT 01 → OCT 31 mengikuti scroll; timer PLAY naik mengikuti scroll (0:02:28 di Night 3; 0:06:11 di jeda minggu pertama; 0:15:28 di tengah jalan; 0:21:02 di jeda satu minggu tersisa; 0:31:00 di bawah); hitungan "0/31".
- Poster bergeser / fade saat film berikutnya tiba; angka malam outline besar melayang; kaset/player VHS 3D dan figur hantu penutup bergeser/berputar mengikuti scroll; tekstur grain/glitch VHS di atas halaman.
- Tombol "MARK WATCHED" dan "WHERE TO WATCH" (dideskripsikan di halaman membuka pencarian JustWatch untuk film itu); "Rate it" Like / Dislike dengan hitungan; tombol "Sound" ditampilkan bisu (suara tidak diuji); "REWIND TO THE START"; tombol player rewind; navigasi "View" — semuanya tidak diklik/diuji.

## §9. ALUR

- Homepage (scroll 31 film + 3 interstitial + penutup) → halaman "Tape not found" (via /pricing, /about, /blog, /contact, /careers).
- Tampilan Shelf/List/My List dan perilaku setelah voting, menandai watched atau rewind tidak terverifikasi.

## §10. RESPONSIF

- Layout mobile/tablet tidak terverifikasi (desktop saja).
- Replika memakai layout responsif dasar.

## §11. YANG TIDAK ADA

- Tidak ada harga, mata uang, biaya, langganan, toko atau keranjang di mana pun di homepage atau kelima path. Satu-satunya angka adalah tanggal, tahun, timecode, hitungan malam (n/31) dan hitungan Like/Dislike.
- Tidak ada loader atau spinner yang terlihat; tidak ada video autoplay (poster adalah gambar diam); tidak ada carousel; tidak ada pop-up; tidak ada dialog cookie.

## §12. YANG BELUM PASTI

- Nama font, nilai hex warna, dan ukuran tipe persis tidak terverifikasi (perkiraan visual).
- Kata-kata lengkap sinopsis film tidak dicatat verbatim; sinopsis di replika adalah ringkasan singkat dari teks halaman.
- Kode status HTTP untuk kelima path, tampilan Shelf/List/My List, dan perilaku setelah voting, menandai watched atau rewind tidak terverifikasi.
- Durasi animasi apa pun tidak ditiming.

Documented: 8 movement(s). Not observed: 14 movement(s).

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Poster bergeser / fade saat film berikutnya tiba | Scroll | Poster bergeser dan berpindah posisi seiring scroll; di beberapa titik scroll poster sebagian keluar tepi atau sedang transisi — di replika section film berganti dengan reveal scroll | 0.35s ease-out (transform, .film-poster .frame — transisi tilt poster; gerakan scroll digerakkan GSAP, durasinya tidak tercatat di CSS) | V |
| 2 | Angka malam outline besar melayang | Scroll | Angka malam outline besar yang samar melayang di belakang/di samping poster — di replika angka outline besar di sudut section film | tidak tercatat | V |
| 3 | Kaset/player VHS 3D bergeser/berputar mengikuti scroll | Scroll | Kaset VHS / player gaya VCR 3D bergeser/berputar mengikuti scroll — di replika panel berlabel + animasi CSS, BUKAN tag video | tidak tercatat | V |
| 4 | Figur hantu penutup bergeser/berputar mengikuti scroll | Scroll | Figur hantu/reaper berkerudung 3D bergeser/berputar mengikuti scroll — di replika panel berlabel + animasi CSS | tidak tercatat | V |
| 5 | Tanggal HUD atas maju OCT 01 ke OCT 31 | Scroll | Tanggal HUD kiri atas maju OCT 01 sampai OCT 31 mengikuti scroll — di replika JS menghitung tanggal dari progres scroll | tidak tercatat | V |
| 6 | Timecode poster maju 0:01:00 ke 0:31:00 | Scroll | Timecode poster maju 0:01:00 sampai 0:31:00 — di replika tiap poster menampilkan timecode malamnya | tidak tercatat | V |
| 7 | Timer PLAY kanan bawah naik saat scroll | Scroll | Timer PLAY naik (0:02:28 di Night 3; 0:06:11 di jeda minggu pertama; 0:15:28 di tengah jalan; 0:21:02 di jeda satu minggu tersisa; 0:31:00 di bawah) — di replika JS menghitung timer dari progres scroll | tidak tercatat | V |
| 8 | Tekstur grain/glitch VHS di atas halaman | Page load | Tekstur grain/glitch VHS menutupi halaman — di replika overlay garis halus fixed | 0.55s steps(6) (page-glitch, main.is-glitching) + 1.4s steps(3) infinite (head-switch, .film-poster.frame::before) + 1s steps(1) infinite (blink, REC dot) | V |
| 9 | Tombol MARK WATCHED | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 10 | Tombol WHERE TO WATCH | Klik | Tombol tidak diklik/diuji; dideskripsikan membuka pencarian JustWatch | tidak tercatat | B |
| 11 | Like / Dislike | Klik | Tombol Like/Dislike tidak diklik/diuji | tidak tercatat | B |
| 12 | Tombol REWIND TO THE START | Klik | Tombol tidak diklik/diuji | tidak tercatat | B |
| 13 | Tombol player rewind | Klik | Tombol player rewind tidak diklik/diuji | tidak tercatat | B |
| 14 | Tombol Sound | Klik | Tombol ditampilkan bisu; suara tidak diuji | tidak tercatat | B |
| 15 | Navigasi View (SCROLL / SHELF / LIST / MY LIST) | Klik | Navigasi tidak terlihat sebagai menu terbuka dan tidak diklik | 0.45s cubic-bezier(.2,.8,.2,1) (power-on, .overlay.is-open) + 0.5s steps(1) (deck-base/glitch hover, .deck button[data-view]) | B |
| 16 | Tautan Awwwards | Klik | Tautan tidak diklik | tidak tercatat | B |
| 17 | Efek hover | Hover | Efek hover tidak diuji | 0.5s steps(1) (deck-base + glitch-cyan/red, hover) + 0.18s (transisi warna/border umum) | B |
| 18 | Durasi animasi | Page load | Durasi animasi yang dipicu scroll tidak ditiming | tidak tercatat | B |
| 19 | Page loader | Page load | TIDAK ADA loader atau spinner yang terlihat saat load pertama maupun setelah satu reload | tidak tercatat | X |
| 20 | Video autoplay | Page load | TIDAK ADA video autoplay yang terlihat; poster adalah gambar diam | 0 <video> di HTML mentah (terverifikasi); tidak ada durasi | X |
| 21 | Carousel autoplay | Page load | TIDAK ADA carousel yang terlihat | tidak tercatat | X |
| 22 | Pop-up | Page load | TIDAK ADA pop-up yang terlihat | tidak tercatat | X |

Ringkasan §8A: Terdokumentasi: 8 gerakan. Belum teramati: 10 gerakan. Tidak ada: 4 gerakan.

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- **Sumber:** https://monograph.example — dicek terminal 27 Nov 2026; homepage 115.756 byte (HTTP 200, curl, 1× unduh); CSS 1 file (css/style.css), total 68.742 karakter.
- **Font:** "Zombie Punks", "Zombie Punks Alt" (display/judul), "Saans", "Saans Mono", "OC Blimp" (fallback Creepster/Impact). H1 = `<h1 class="title">` berisi `<img>` (hero-type.svg, tanpa ukuran teks). Angka malam `.film-day`: font-size clamp(160px, 34vw, 520px), warna transparan + -webkit-text-stroke 1px rgba(255,255,255,.17).
- **Warna token:** #fff 17×, #000 9×, #f3efe4 6×, #07090c 5×, #ff3b3b 4×, hijau #53eb8a / #4dff8c.
- **Prompt box / elemen utama:** tidak ada prompt box; elemen utama: poster `.film-poster .frame` (transform .35s ease-out, tilt 3D); overlay View `.overlay.is-open` (power-on .45s cubic-bezier(.2,.8,.2,1)); tombol deck `.deck button` (hover glitch .5s steps(1)); REC dot blink 1s steps(1) infinite; panah scroll-cue (cue-drop 1.8s cubic-bezier(.4,0,.2,1) infinite); container max-width 1080px.
- **Durasi & easing:**

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Poster (frame tilt) | 0.35s | ease-out | .film-poster .frame, style.css |
| Grain/glitch halaman | 0.55s (page-glitch) + 1.4s infinite (head-switch) + 1s infinite (blink REC) | steps(6) / steps(3) / steps(1) | main.is-glitching; .film-poster.frame::before; .osd.rec, style.css |
| Overlay View (SCROLL/SHELF/LIST) | 0.45s | cubic-bezier(.2,.8,.2,1) | .overlay.is-open (power-on), style.css |
| Hover tombol/poster | 0.5s + 0.18s | steps(1) / — | .deck button:hover, .list a:hover.t, .gallery a:hover, style.css |
| Video | 0 <video> | — | homepage.html (terverifikasi) |

- **Layout & mobile:** container max-width 1080px; breakpoint max-width 720/860/600px; prefers-reduced-motion 2 aturan.
- **Yang BELUM TERAMATI:** gerakan scroll (poster bergeser, angka malam melayang, kaset VHS 3D, figur hantu) digerakkan GSAP — durasinya tidak ada di CSS; HUD tanggal/timecode/timer PLAY digerakkan JS; tombol MARK WATCHED / WHERE TO WATCH / Like-Dislike / REWIND TO THE START / player rewind / Sound tidak punya transition di CSS; tombol REWIND TO THE START ada di halaman 404 (bukan homepage yang diunduh); tidak ada loader/carousel/pop-up (status X §8A baris 19/21/22).
