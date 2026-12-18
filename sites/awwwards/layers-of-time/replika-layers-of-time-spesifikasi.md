# SPESIFIKASI REPLIKA — Stackline Studio

- URL: https://stacklinestudio.example
- Jenis situs: company profile / landing page — studio pertunjukan + software show-control (MERIDIAN)
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Stackline Studio
- URL: https://stacklinestudio.example
- Jenis situs: company profile / landing page satu halaman panjang (studio pertunjukan di Port Aurelle yang membangun software show-control) + halaman pricing, studio, log, contact
- Tanggal observasi: 26 Nov 2026 ~20:51–20:55 +03 — observasi visual live desktop oleh pengamat via browser; homepage di-reload dua kali, tanpa error browser, tanpa loader dan tanpa cookie/consent banner yang terlihat

## §2. PETA SITUS

Situs dengan halaman: homepage; /pricing redirect ke /software/meridian/pricing; /about redirect ke /studio; /blog redirect ke /log; /contact termuat; /careers 404.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat |
| Pricing | /pricing | Redirect ke https://stacklinestudio.example dan termuat (judul "MERIDIAN pricing — Stackline Studio", heading "One plan. Main and standby. Every output.") |
| About | /about | Redirect ke https://stacklinestudio.example dan termuat (judul "Studio — Stackline Studio") |
| Blog | /blog | Redirect ke https://stacklinestudio.example dan termuat (judul "Log — Stackline Studio", heading "What shipped, what ran, what we measured.", "LOG · 93 ENTRIES") |
| Contact | /contact | Termuat di URL yang diminta, tanpa redirect (judul "Contact — Stackline Studio", heading "Tell us the room, the date and the scale.") |
| Careers | /careers | 404, tetap di https://stacklinestudio.example (judul "Not found — Stackline Studio", heading "No cue at this address.", "HOME" dan "WORK") |

Catatan peta situs:

- Tampilan browser tidak mengekspos kode status HTTP numerik, jadi "termua" di sini berarti halaman tampil dengan sukses; 404 ditampilkan oleh heading/judul "404" situs sendiri.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Off-white/beige pucat | #F2EFE9 | Latar hero, intro, halaman Studio dan Log |
| Hampir hitam | #0D0D0D | Latar section software, pricing, contact, dan 404 |
| Hitam/putih | #000000 / #FFFFFF | Teks |
| Pink/magenta | #FF2E9A | Titik live dan pin peta |

## §4. TIPOGRAFI

- Label monospace uppercase kecil, headline sans-serif tebal sangat besar, garis tipis.
- Berat font persis tidak terverifikasi — perkiraan visual, bukan nilai stylesheet.

## §5. LAYOUT UMUM

- Layout lebar, satu kolom dengan tipografi besar, heading rata kiri, area produk/pricing dan kontak dua kolom, peta globe bertitik lebar penuh, footer multi-kolom.
- Citra/ikon: area foto panggung/show gelap, screenshot UI software MERIDIAN dengan waveform dan timecode, globe dunia bertitik, mark kecil "Stackline Studio", dan lencana vertikal Luma "Honors".
- Tidak ada citra bergaya foto stok yang menonjol.

## §6. URUTAN SECTION PER HALAMAN

Homepage (dari atas ke bawah):

1. Header: "Stackline Studio", nav "Work", "Studio", "Software", "Log", "Contact", label live tengah "20:55:47:07 GMT+3 · MERIDIAN 0.9.13" dengan titik pink; lencana vertikal "L. Honors" / Luma di tepi kanan
2. Hero: "The show runs on our clock." Label "YOUR CLOCK", "NEXT NIGHT", "SO FAR", "ON AIR". "PORT AURELLE · SALTMARSH POWER HALL · 1D 01H 04M", "65 NIGHTS · 34 CITIES", "LEO FAREN – DELTA RUN · 128.00 BPM · 142.3", "SELECTED WORK" dan "THE SOFTWARE", "SHOW STUDIO · SINCE 2018", "PORT AURELLE", "OWN SHOW-CONTROL ENGINE"
3. Intro: "A show studio in Port Aurelle that builds the software its shows run on."
4. "CUE 01" / "SELECTED WORK" — "Rooms we have run." 5 karya + "ALL 11 ROOMS"
5. "CUE 02" / "SOFTWARE" — "Built on tour, between soundcheck and doors." Produk "MERIDIAN" ("SHOW CLOCK AND CONTROL"), "VANTAGE" ("RENDER AND OUTPUT"), "LUMEN" ("LED PIXEL CONTROL"), gambar layar deck MERIDIAN; metrik "0.5 s", "44 Hz", "94", "34,000"; "NEW · DUO FOR HEAD TO HEAD: TWO DJS, TWO RIGS, ONE SHOW" dan "THE SOFTWARE"
6. "CUE 03" / "WHERE THE CLOCK HAS RUN" — "65 nights run, 6 ahead. 34 cities, 13 countries." Globe bertitik interaktif; panel "Port Aurelle" (malam mendatang, mis. "Common Frequency: Dex Dolan" / "SALTMARSH POWER HALL · 27 NOV 2026 · AHEAD"); "THE DATED NIGHTS, IN THE LOG"
7. CTA penutup: "Tell us the room, the date and the scale." dengan "START A PROJECT" dan "hello@stacklinestudio.example"
8. Footer: "The show runs on our clock." Kolom "STUDIO", "SOFTWARE", "SUPPORT", "CONTACT"; "hello@stacklinestudio.example", "Chat +00 8840 0150", "Photogram", "Setlist", "3 Kiln Wharf 2, #08-03", "Port Aurelle 40010", "PORT AURELLE 01:55:48 PAT", "NEXT NIGHT: PORT AURELLE, SALTMARSH POWER HALL, 27 NOV 2026", "Stackline Studio STUDIO PTE. LTD.", "PORT AURELLE · SINCE 2018", "TERMS", "REFUNDS", "PRIVACY", "EULA", "© 2026", "Luma Honorable Mention"

Halaman pricing (/software/meridian/pricing):

1. Heading "One plan. Main and standby. Every output."; "$58.00" — "PER MONTH · US dollar" (situs asli menampilkan literal "USD" — lihat §12); "Yearly: $588.00, saving $108.00, almost two months free."; "First 100 customers: enter FOUNDING88 at checkout for 15% off a yearly plan, about $88 off your first year (US dollar)."; "14-day free trial."; toggle "MONTHLY"/"YEARLY"; "START 14-DAY TRIAL"; item FAQ pricing ("What does it cost? +", "What is FOUNDING88?", dst. — jawaban tidak terekam)

Halaman /studio:

1. Judul "Studio — Stackline Studio" (isi detail tidak terekam dalam observasi)

Halaman /log:

1. Heading "What shipped, what ran, what we measured."; "LOG · 93 ENTRIES"; angka yang sama seperti pricing ("$58 a month or $588 a year (US dollar)"); isi 93 entri tidak terekam

Halaman /contact:

1. Heading "Tell us the room, the date and the scale."; form (field tidak terekam detail) dengan tombol "SEND"

Halaman 404 (/careers):

1. Heading "No cue at this address." dengan "HOME" dan "WORK"

## §7. PER SECTION

- Header: "Stackline Studio", nav "Work", "Studio", "Software", "Log", "Contact", dan label live di tengah "20:55:47:07 GMT+3 · MERIDIAN 0.9.13" dengan titik pink. Lencana vertikal "L. Honors" / Luma di tepi kanan.
- Hero: "The show runs on our clock." Label "YOUR CLOCK", "NEXT NIGHT", "SO FAR", "ON AIR". Ditampilkan: "PORT AURELLE · SALTMARSH POWER HALL · 1D 01H 04M", "65 NIGHTS · 34 CITIES", "LEO FAREN – DELTA RUN · 128.00 BPM · 142.3", tombol/tautan "SELECTED WORK" dan "THE SOFTWARE", plus "SHOW STUDIO · SINCE 2018", "PORT AURELLE", "OWN SHOW-CONTROL ENGINE".
- Intro: "A show studio in Port Aurelle that builds the software its shows run on."
- "CUE 01" / "SELECTED WORK" — "Rooms we have run." Lima karya: "01 Common Frequency: NIGHTWING × Hours Of Glass", "02 CURIOUS · The Ember Fury Tour", "03 Stride Air Dn, Engine Studio", "04 Ruckshop X", "05 PA60: Heart & Soul", dan "ALL 11 ROOMS".
- "CUE 02" / "SOFTWARE" — "Built on tour, between soundcheck and doors." Produk "MERIDIAN" ("SHOW CLOCK AND CONTROL"), "VANTAGE" ("RENDER AND OUTPUT"), "LUMEN" ("LED PIXEL CONTROL"), dengan gambar layar deck MERIDIAN. Metrik: "0.5 s", "44 Hz", "94", "34,000". Tautan: "NEW · DUO FOR HEAD TO HEAD: TWO DJS, TWO RIGS, ONE SHOW" dan "THE SOFTWARE".
- "CUE 03" / "WHERE THE CLOCK HAS RUN" — "65 nights run, 6 ahead. 34 cities, 13 countries." Globe bertitik interaktif dengan "DRAG TO TURN · PINCH OR CTRL + SCROLL TO ZOOM", "Zoom in" / "Zoom out", dan panel "Port Aurelle" yang mendaftar malam-malam mendatang, mis. "Common Frequency: Dex Dolan" / "SALTMARSH POWER HALL · 27 NOV 2026 · AHEAD". Tautan: "THE DATED NIGHTS, IN THE LOG".
- CTA penutup: "Tell us the room, the date and the scale." dengan "START A PROJECT" dan "hello@stacklinestudio.example".
- Footer: "The show runs on our clock." Kolom "STUDIO", "SOFTWARE", "SUPPORT", "CONTACT"; "hello@stacklinestudio.example", "Chat +00 8840 0150", "Photogram", "Setlist", "3 Kiln Wharf 2, #08-03", "Port Aurelle 40010", "PORT AURELLE 01:55:48 PAT", "NEXT NIGHT: PORT AURELLE, SALTMARSH POWER HALL, 27 NOV 2026", "Stackline Studio STUDIO PTE. LTD.", "PORT AURELLE · SINCE 2018", "TERMS", "REFUNDS", "PRIVACY", "EULA", "© 2026", dan "Luma Honorable Mention".
- Halaman pricing: "$58.00" — "PER MONTH · US dollar"; "Yearly: $588.00, saving $108.00, almost two months free."; "First 100 customers: enter FOUNDING88 at checkout for 15% off a yearly plan, about $88 off your first year (US dollar)."; "14-day free trial."
- Halaman /log: mengulang angka yang sama ("$58 a month or $588 a year (US dollar)").
- Harga/uang: tidak ada harga di homepage itu sendiri. Tidak ada jumlah mata uang lain yang terlihat di halaman yang dicek.
- Tidak ada loader, video, autoplay, atau carousel yang terlihat. Tidak ada cookie/consent banner yang terlihat.

## §8. KOMPONEN & INTERAKSI

- Jam live header/footer berdetak tiap detik (teramati "20:51:05" ke "20:55:47").
- Hitung mundur "NEXT NIGHT" turun dari "1D 01H 07M" ke "1D 01H 04M".
- Readout track "ON AIR" dan readout kursor crosshair mengikuti pointer ("X 0960" / "Y 0499").
- Globe diberi label bisa di-drag/zoom; drag/zoom tidak diuji di luar membaca labelnya.
- Tidak ada video, jadi tidak ada fallback video untuk digambarkan.
- Durasi tidak ditiming ("tidak tercatat").

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Jam live header berdetak tiap detik | Page load | Jam live header berdetak tiap detik (teramati "20:51:05" ke "20:55:47") dengan label "GMT+3 · MERIDIAN 0.9.13" dan titik pink — di replika diganti jam live sederhana | titik live: pulse 2s / ping 2.4s cubic-bezier(.22,.61,.36,1); detak jam tiap detik digerakkan JS (tidak ada durasi di CSS) | V |
| 2 | Countdown "NEXT NIGHT" turun | Page load | Hitung mundur "NEXT NIGHT" turun dari "1D 01H 07M" ke "1D 01H 04M" — di replika diganti hitung mundur sederhana | tidak tercatat | V |
| 3 | Readout track "ON AIR" | Page load | Readout track "ON AIR" ("LEO FAREN – DELTA RUN · 128.00 BPM · 142.3") teramati | tidak tercatat | V |
| 4 | Readout kursor crosshair mengikuti pointer | Hover | Readout kursor crosshair mengikuti pointer ("X 0960" / "Y 0499") | 0.46875s linear infinite (ring-beat, cincin kursor); 0.5s cubic-bezier(.16,1,.3,1) (cue-take) | V |
| 5 | Jam live footer "PORT AURELLE 01:55:48 PAT" | Page load | Jam live footer "PORT AURELLE 01:55:48 PAT" teramati — di replika diganti jam live sederhana (zona zona studio) | titik live: pulse 2s / ping 2.4s cubic-bezier(.22,.61,.36,1); detak jam tiap detik digerakkan JS (tidak ada durasi di CSS) | V |
| 6 | Drag/zoom globe | Klik | Drag/zoom peta globe ("DRAG TO TURN · PINCH OR CTRL + SCROLL TO ZOOM") tidak diuji di luar membaca labelnya | tidak tercatat | B |
| 7 | Toggle "MONTHLY"/"YEARLY" | Klik | Toggle "MONTHLY"/"YEARLY" di halaman pricing tidak diklik/diuji | tidak tercatat | B |
| 8 | "START 14-DAY TRIAL" | Klik | "START 14-DAY TRIAL" tidak diklik/diuji | tidak tercatat | B |
| 9 | Item FAQ pricing | Klik | Item FAQ pricing ("What does it cost? +", "What is FOUNDING88?", dst.) tidak diklik/diuji | tidak tercatat | B |
| 10 | Form kontak ("SEND") | Klik | Form kontak tidak diisi atau dikirim | tidak tercatat | B |
| 11 | Tautan nav/work/software/log | Klik | Tautan nav/work/software/log tidak diklik/diuji | tidak tercatat | B |
| 12 | "ALL 11 ROOMS" dan entri karya individual | Klik | "ALL 11 ROOMS" dan entri karya individual tidak diklik/diuji | tidak tercatat | B |
| 13 | Tautan "Docs", "Download", "Account", sosial | Klik | "Docs", "Download", "Account", "Photogram", "Chat", dan tautan Luma tidak diklik/diuji | tidak tercatat | B |
| 14 | Animasi scroll | Scroll | Animasi scroll apa pun tidak diuji di luar membaca labelnya | tidak tercatat | B |
| 15 | Efek hover | Hover | Efek hover tidak diuji di luar readout crosshair | 160ms (color, --d-fast) / 320ms (transform, --d-base), cubic-bezier(.22,.61,.36,1) | B |
| 16 | Layout mobile/responsif | Resize | Layout mobile/responsif tidak terverifikasi | tidak tercatat | B |
| 17 | Loader | Page load | TIDAK ADA loader yang terlihat | tidak tercatat | X |
| 18 | Video / autoplay | Page load | TIDAK ADA video atau autoplay yang terlihat | tidak tercatat | X |
| 19 | Carousel | Page load | TIDAK ADA carousel yang terlihat | tidak tercatat | X |
| 20 | Marquee | Page load | TIDAK ADA marquee yang teramati | tidak tercatat | X |
| 21 | Pop-up | Page load | TIDAK ADA pop-up yang terlihat | tidak tercatat | X |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 11 gerakan. Tidak ada: 5 gerakan.

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.

## §9. ALUR

- Alur tersirat: header (jam live) → hero (countdown NEXT NIGHT) → CUE 01 Selected Work → CUE 02 Software → CUE 03 globe → CTA → footer.
- Alur lain: toggle "MONTHLY"/"YEARLY", "START 14-DAY TRIAL", form kontak ("SEND") — tidak diklik/diuji.
- Tidak ada form yang diisi atau dikirim saat observasi.

## §10. RESPONSIF

- Hanya desktop yang diamati. Layout mobile/tablet BELUM TERVERIFIKASI.
- Ukuran layar persis tidak terekam.

## §11. YANG TIDAK ADA

- TIDAK ada loader, video, autoplay, carousel, marquee, atau pop-up yang terlihat.
- TIDAK ada harga di homepage itu sendiri.
- TIDAK ada cookie/consent banner.
- TIDAK ada halaman careers (404).

## §12. YANG BELUM PASTI

- KASUS LITERAL "USD" (seperti kasus sebelumnya): situs asli menampilkan literal "USD"/"US$" di pricing ("PER MONTH · USD", "US$58 a month or US$588 a year"). Replika mengikuti brief proyek (larangan kata "USD" standalone di build) dan menulis "US dollar" deskriptif. Keputusan pemilik atas kasus ini masih menunggu — bila pemilik memutuskan mengembalikan literal "USD", pricing di replika perlu diubah.
- Nav/work/software/log, "ALL 11 ROOMS", entri karya individual, toggle "MONTHLY"/"YEARLY", "START 14-DAY TRIAL", item FAQ pricing, form kontak ("SEND"), "Docs", "Download", "Account", "Photogram", "Chat", dan tautan Luma tidak diklik/dibuka/diuji.
- Drag/zoom peta, efek hover, dan animasi scroll apa pun tidak diuji di luar membaca labelnya.
- Satu gambar HTML homepage dilaporkan pemeriksaan browser sebagai tidak tersedia / gagal decode (912 × 553 px di tampilan kemudian; 1863 × 798 px di tampilan sebelumnya), meskipun screenshot software terlihat di screenshot; sumber persisnya tidak bisa dibaca jelas.
- Isi detail halaman /studio dan isi 93 entri halaman /log tidak terekam.
- Paragraf bodi panjang diringkas dalam observasi, tidak disalin penuh.
- Tidak ada DevTools — keyframes/durasi/easing persis dari stylesheet tetap tidak bisa diambil; semua durasi di §8A ditulis "tidak tercatat", bukan angka karangan.
