# Laporan Beda — Fieldnote Guild (gabungan No. 609)

Perbandingan antara situs asli (laporan inspeksi batch 82) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Jam Jezero | "It is 13:52 in Jezero Crater — afternoon on Perseverance's sol 2,052." maju ke 13:53, 13:54 | Jam JS nyata: mulai 13:52, maju 1 menit tiap 60 detik (tick dicek tiap 1000ms) | Tidak — sesuai §8A baris 1 (1000ms = 1 detik) |
| 2 | Homepage | Label orbiter | Label melayang di cincin orbit, jarak berubah ("MRO NASA · 296 km" → "236 km" → "276 km"; "TGO ESA · 401 km", "ODYSSEY NASA · 394 km" juga muncul) | Readout JS hidup: MRO mengulang siklus 296 → 236 → 276 km tiap 8 detik (stand-in, dinyatakan §11); label lain statis sesuai pengamatan | Tidak — §8A baris 2 Terverifikasi, "tidak tercatat"; interval 8 detik stand-in build |
| 3 | Homepage | Rotasi globe | Globe tidak menunjukkan rotasi yang jelas antar screenshot | Globe CSS statis (lingkaran oranye-cokelat + cincin orbit) | Tidak — §8A baris 3 BELUM |
| 4 | Homepage | Hover ENTER Fieldnote Guild | Tidak ada perubahan yang bisa dibedakan | Hover state tanpa perubahan visual yang dikarang | Tidak — §8A baris 4 BELUM |
| 5 | Homepage | Hover SHOP | Tidak ada perubahan warna, ukuran, atau teks yang bisa dibedakan | Hover state tanpa perubahan visual yang dikarang | Tidak — §8A baris 5 BELUM |
| 6 | Map view | Transisi fly-in | "Fieldnote Guild", "JEZERO CRATER", "18.44° N · 77.45° E", "APPROACHING Fieldnote Guild · 4,668,228 KM · JEZERO CRATER", tombol pil "SKIP ▸", planet memenuhi layar | Layar fly-in dengan judul muncul bertahap (opacity 0,7 detik ease + transform 0,8 detik cubic-bezier(.2,.8,.2,1), stagger 0,12/0,26/0,42 detik); tombol "SKIP ▸" ke peta | Tidak — sesuai §8A baris 6 |
| 7 | Map view | Tombol play timeline | Tombol play lingkaran di ujung kiri strip timeline, tidak diputar | Tombol tampil apa adanya, tidak memutar apa pun | Tidak — §8A baris 7 bukan baris |
| 8 | Homepage | Headline + statistik | "A Fieldnote Guild open onto another planet."; "EARTH–Fieldnote Guild DISTANCE" / "179.8 M km"; "RADIO DELAY" / "9 min 59 s"; "SEASON AT JEZERO" / "Early spring"; "Fieldnote Guild YEAR" / "MY 39" | Dibangun apa adanya | Tidak |
| 9 | Homepage | Bar atas + footer | "Fieldnote Guild" / "NEWS" / "INSTAGRAM" / "SHOP"; "LIVE FROM Fieldnote Guild"; "ENTER Fieldnote Guild"; "MAKING-OF How this site is built ↗"; "Designed & built by Baptiste & Magali · Data: NASA / JPL-Caltech, HiRISE, MOLA, Mastcam-Z · Legal notice & privacy"; "Orbiters: real positions (NASA/JPL)" | Dibangun apa adanya | Tidak |
| 10 | Map view | Peta Jezero | Peta satelit Jezero, rute oranye→pink→ungu, marker bernomor, "LANDING ELLIPSE", "PERSEVERANCE · SOL 2,052", "LANDING · SOL 0", "OCTAVIA E. BUTLER LA", kartu "SOL 2,032" / "TODAY ON Fieldnote Guild" / "Latest image received: SkyCam (sky, MEDA), sol 2,032." / "EXPLORE", strip "-1,722 m" / "POLYGON VALLEY" / "FAN FRONT" / "MARGIN" / "NERETVA VALLIS" / "CRATER RIM" / "2021"–"2026" / "1.0 km", "CURRENT POSITION · SOL 2,052" / "Nov 28, 2026 · 45.25 km · -1,936 m", "JEZERO CRATER · EARLY SPRING (N) · LIVE" / "SOL" / "2,052" | Dibangun sebagai view kedua di file yang sama; terrain + rute sebagai placeholder CSS, teks verbatim | Tidak — terrain asli diganti placeholder (§11) |
| 11 | Homepage | Sol | Homepage sol 2,052; kartu map sol 2,032 | Keduanya dibangun apa adanya sebagai titik data berbeda | Tidak — dicatat §11 |

## Yang tidak bisa direplika (dan kenapa)

- Label orbiter drift (§8A baris 2, Terverifikasi, "tidak tercatat"): tidak ada durasi CSS untuk drift/jarak itu sendiri (kandidat terminal-only); build memakai readout JS hidup dengan siklus nilai teramati dan interval stand-in 8 detik yang dinyatakan di §11 spec, §11 prompt, dan laporan ini.
- Rotasi globe (§8A baris 3, BELUM): tidak teramati antar screenshot; globe dibangun statis.
- Hover ENTER Fieldnote Guild / SHOP (§8A baris 4–5, BELUM): tidak ada perubahan teramati; build tidak mengarang perubahan visual.
- Globe Fieldnote Guild dan peta satelit Jezero asli tidak bisa dipakai — digambar sebagai placeholder CSS (lingkaran + shading + cincin orbit; bidang terrain + garis rute + marker bernomor), teks dan angka tetap verbatim.
- Label orbiter terpotong "MAR" / "MA" dan "OCTAVIA E. BUTLER LA" dikutip apa adanya di §12 spec, tidak dilengkapi; label "MAR"/"MA" tidak dibangun sebagai label utuh.
- Isi di balik "NEWS", "INSTAGRAM", "SHOP", "MAKING-OF How this site is built ↗", "Baptiste & Magali", dan "Legal notice & privacy", tab "CURIOSITY" / "INGENUITY", dan tombol "EXPLORE" tidak dibuka saat observasi — tidak dibangun.
- Thumbnail foto lingkaran kecil di rute peta isinya tidak terbaca — dibangun sebagai lingkaran placeholder tanpa foto.
- Tidak ada cookie banner / pop-up newsletter / widget chat terlihat — tidak dibangun.
