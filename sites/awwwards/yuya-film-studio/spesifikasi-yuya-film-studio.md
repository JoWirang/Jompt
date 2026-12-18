# SPESIFIKASI REPLIKA — Framehouse

- URL: https://framehouse.example
- Jenis situs: Company profile / studio film — layar briefing satu viewport untuk studio 3D yang bisa dijelajahi (BUKAN halaman scrolling)
- Tanggal observasi: 27 Nov 2026 (03:45–03:48 +03), viewport desktop 1919×998; homepage dibuka, di-reload sekali; kelima path dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Framehouse (YFS)
- URL: https://framehouse.example
- Jenis situs: Company profile / studio film — layar “visitor briefing” satu viewport gelap untuk studio 3D yang bisa dijelajahi
- Tanggal observasi: 27 Nov 2026 (03:45–03:48 +03), viewport desktop 1919×998

## §2. PETA SITUS

SATU HALAMAN (satu viewport, tanpa scroll). Kelima path /pricing, /about, /blog, /contact, /careers semuanya mengembalikan halaman error platform putih polos yang sama — BUKAN halaman 404 bermerek situs.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (layar briefing satu viewport) |
| Pricing | /pricing | Error platform “This page doesn’t exist” / “404 NOT_FOUND” |
| About | /about | Error platform (identik) |
| Blog | /blog | Error platform (identik) |
| Contact | /contact | Error platform (identik) |
| Careers | /careers | Error platform (identik) |

- Header: mark kotak kecil “YFS” di kiri, “VISITOR ACCESS / STUDIO TOUR” di tengah, “PASS V-9768” di kanan. Tidak ada menu navigasi konvensional atau daftar tautan halaman.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam/charcoal hampir hitam | #111214 | Latar halaman |
| Off-white | #EDEDE6 | Teks utama |
| Emas/amber kalem | #C9A86A | Aksen, glow hangat di kanan |
| Hijau | #3FA45B | Titik “STUDIO OPEN” |
| Abu-abu | #8A8A84 | Teks sekunder, divider hairline |

## §4. TIPOGRAFI

- Heading dan label berupa sans-serif huruf kapital dengan letter-spacing lebar.
- Paragraf pengantar (“BEFORE YOU ENTER”) berupa serif.
- Teks kecil monospace-ish untuk label kontrol dan footer.

## §5. LAYOUT UMUM

- Satu viewport, tanpa scroll; panel tiga kolom terpusat dengan area hitam kosong yang luas di atas dan bawah.
- Divider hairline tipis antar kolom.

## §6. URUTAN SECTION PER HALAMAN

Homepage (satu viewport, kiri ke kanan): header (YFS / VISITOR ACCESS / STUDIO TOUR / PASS V-9768) → kolom kiri briefing → kolom tengah CONTROLS → kolom kanan THE STUDIO [M] → baris footer.

## §7. PER SECTION

### Header
- Kiri: mark kotak kecil “YFS”. Tengah: “VISITOR ACCESS / STUDIO TOUR”. Kanan: “PASS V-9768”.

### Kolom kiri — briefing
- Eyebrow: “VISITOR BRIEFING”
- Heading besar: “Framehouse”
- “STATUS — STUDIO OPEN” dengan titik hijau
- “CURRENT PRODUCTION — ÉCLAT / V02 · in review”
- “BEFORE YOU ENTER” + paragraf serif pendek (diringkas): jelajahi studio, berinteraksi dengan proses produksi, dan ikuti sebuah film dari pengembangan hingga screening akhir.
- Tombol: “ENTER Framehouse →”
- Toggle: “AUDIO — OFF”
- “HEADPHONES RECOMMENDED”

### Kolom tengah — CONTROLS
- “MOVE” — W/A/S/D untuk berjalan, SHIFT untuk bergerak lebih cepat
- “EXPLORE” — mouse untuk melihat, E untuk berinteraksi “when the centre dot turns gold”, V untuk “VIEWFINDER — frame the studio like a director”, M untuk “STUDIO MAP”
- “OBJECTS” — “PICK UP / MOVE — E or hold click · scroll to turn”

### Kolom kanan — THE STUDIO [M]
- Daftar tur vertikal: “RECEPTION — TOUR START”, “01 DIRECTOR ROOM”, “02 3D / PREVIS LAB”, “03 STAGE 01”, “04 VIDEO OS”, “05 POST 01”, “06 SCREENING 01”, “07 SCREENING 02”
- “The building is laid out as the production pipeline. Follow the gold line.”

### Baris footer
- “A working film production company, built from Framehouse’s real projects”, dengan “Esc — pause” di kanan.

### Halaman error platform (kelima path)
- Halaman putih polos: heading “This page doesn’t exist”, teks “It may have been moved, removed, or never existed.”, “404 NOT_FOUND”, tautan footer “VIEW DOCUMENTATION” dan “COPY DEBUG PROMPT” (tidak diklik).

## §8. KOMPONEN & INTERAKSI

- Loader 3 tahap: “Unlocking the building…” (tombol Enter disabled) → “Pulling stills from the ÉCLAT edit…” → “Ready. The studio is open.” (tombol enabled). Durasi tidak tercatat.
- Latar: garis-garis diagonal samar seperti hujan/cahaya + glow amber hangat di kanan.
- Tombol ENTER tidak diklik saat observasi — interior 3D tidak teramati.
- Tidak ada video, carousel, atau efek scroll.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader 3 tahap | Page load | Layar loader menampilkan “Unlocking the building…” (tombol Enter disabled), lalu “Pulling stills from the ÉCLAT edit…”, lalu “Ready. The studio is open.” (tombol enabled) | Dot bf-pulse 2.8s ease-in-out infinite; panel keluar 0.7s opacity / 0.9s transform cubic-bezier(.4,0,.2,1); fade 1.1s ease (CSS); durasi pergantian tahap tidak tercatat (JS) | Terverifikasi |
| 2 | Garis diagonal samar + glow amber | Page load | Garis-garis diagonal samar seperti hujan/cahaya dan glow amber hangat di kanan latar, sedikit berubah antar screenshot | tidak tercatat | Terverifikasi |
| 3 | Efek scroll | Scroll | Upaya scroll ke bawah tidak mengungkapkan section lebih lanjut dan tampilan tidak berubah — TIDAK ADA efek scroll | tidak tercatat | TIDAK ada |
| 4 | Video autoplay | Page load | TIDAK ADA video yang terlihat diputar | 1 <video muted playsinline> di HTML mentah, tanpa src dan tanpa autoplay (diisi JS); durasi klip tidak tercatat | TIDAK ada |
| 5 | Toggle AUDIO | Klik | Toggle “AUDIO — OFF” tidak dipakai saat observasi | tidak tercatat | BELUM terverifikasi |
| 6 | Interior studio 3D | Klik tombol ENTER | Tombol “ENTER Framehouse →” TIDAK diklik — interior studio 3D tidak dimasuki atau diamati | Overlay interior: fadein .3s/.35s/.8s ease; ocIn .4s/.5s ease forwards; flash viewfinder .5s ease-out; REC blink 1s steps(2) infinite (CSS); interior 3D tidak teramati live | BELUM terverifikasi |
| 7 | Efek hover | Hover | Hover tidak dites saat observasi | Background .2s–.3s, color .3s, opacity .2s–.3s (CSS) | BELUM terverifikasi |

Ringkasan §8A: Terdokumentasi: 2 gerakan. Belum teramati: 3 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.
## §9. ALUR

- Tidak ada form, keranjang, atau checkout. Satu-satunya alur adalah loader → layar briefing → (tombol ENTER menuju interior 3D — tidak dimasuki saat observasi).

## §10. RESPONSIF

- Hanya viewport desktop 1919×998 yang teramati; tampilan mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada menu navigasi, tidak ada footer situs konvensional, tidak ada harga, tidak ada dialog cookie, tidak ada video, tidak ada halaman pricing/about/blog/contact/careers bermerek (kelima path hanya error platform), tidak ada badge Awwwards yang terlihat di tampilan yang diamati.

## §12. YANG BELUM PASTI

- Interior studio 3D (di balik tombol ENTER) TIDAK teramati sama sekali — jangan karang isi ruangan; replika hanya membangun halaman briefing + catatan jujur.
- Durasi loader dan animasi latar tidak tercatat (tidak ditiming).
- Tautan “VIEW DOCUMENTATION” dan “COPY DEBUG PROMPT” di halaman error tidak diklik; tujuan dan perilakunya tidak terverifikasi.
- Toggle “AUDIO — OFF” tidak dipakai; perilakunya tidak terverifikasi.
