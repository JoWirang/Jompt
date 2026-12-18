# Laporan Beda — Klara Holm East (gabungan No. 600)

Perbandingan antara situs asli (laporan inspeksi batch 80) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Load — intro grid merah | Intro grid merah, lalu nama hero tampil | Hero merah tampil langsung (homepage dalam keadaan sudah dimuat); tanpa animasi intro | Tidak — §8A Terverifikasi, "tidak tercatat" (hanya state awal, tanpa durasi) |
| 2 | Homepage | Scroll hero — pixelate + video membesar | Nama pixelate/pecah + video membesar saat scroll | Nama pecah bertahap mengikuti scroll (JS, variabel --break) + video still membesar mengikuti scroll; grain/noise pada still memakai grain_shift 0,6 detik steps(8) dan gray_glitch 5 detik steps(1,end) | Tidak — sesuai §8A baris 2; membesarnya video tanpa durasi di CSS (scroll-linked) |
| 3 | Homepage | Counter scroll | "[ SCROLL TO Klara Holm East IT ] 000" naik ke "100" saat scroll | Counter JS scroll-linked 000→100 mengikuti progres scroll | Tidak — sesuai §8A baris 3 |
| 4 | Homepage | Caption video | Caption gothic "He was a b-boy named Coolnine" fade in di bawah | Caption tampil saat section masuk view (fade-in tanpa durasi) | Tidak — §8A Terverifikasi, "tidak tercatat" |
| 5 | Homepage | Diagram + galeri My Story | Diagram tipografi + galeri My Story slide in, galeri bergerak horizontal | Section tampil saat masuk view (fade-in tanpa durasi); galeri horizontal bisa di-scroll | Tidak — §8A Terverifikasi, "tidak tercatat" |
| 6 | Field Notes | Load | Layar hitam lalu merah + judul besar | View kedua berlatar merah dengan judul besar "FIELD NOTES" | Tidak — §8A Terverifikasi, "tidak tercatat" |
| 7 | Homepage | Hover nav | Link nav underline saat hover | Hover state: underline saat di-hover; tanpa durasi | Tidak — §8A BELUM, hover state |
| 8 | Homepage | Reload — hero mid-break | Hero mid-break, nama larut jadi pixel | Tidak dibangun sebagai animasi terpisah | Tidak — §8A BELUM; state yang sama dengan baris 2, bukan animasi baru |
| 9 | Homepage | Jam lokal | "[ LOCAL TIME ] 03:45:40" tick per detik (03:45:21 → 03:49:27) | Jam lokal JS nyata, tick per detik (HH:MM:SS) | Tidak |
| 10 | Homepage | H1 | "Instinct, refined." (baris kedua dikonfirmasi curl + bot-check) | Dibangun lengkap "Instinct," / "refined." | Tidak — catatan §11 |
| 11 | Homepage | Hero | "Klara Holm East" besar putih di merah; "[ NAME ] Klara Holm East" / "[ MENU ] Index About Field Notes Contact" / "[ STUDIO ] Castelvento — Italy" / "ARTIST · DESIGNER · CREATIVE DEVELOPER" / "2026" / "BASE" / "PROTOCOLLI CREATIVI"; asterisk putih 3D | Dibangun apa adanya; asterisk digambar dengan CSS; video still sebagai placeholder berlabel | Tidak |
| 12 | Homepage | Video | Video frame pixel terlihat (hero + full-screen), tapi playback TIDAK terkonfirmasi | Still/placeholder berlabel "Video placeholder — Breaking, archive footage" (bukan video yang main) | Tidak — video tidak terkonfirmasi (§11) |
| 13 | Homepage | Diagram tipografi | "Cap height 1464" / "x-height 1047" / "Baseline" / "Baseline 0" / "Descender -465" / huruf "a" raksasa + garis putih bergelombang | Dibangun apa adanya | Tidak |
| 14 | Homepage | Galeri My Story | "[ MY STORY — 1990 / 2026 ]" / "[terpotong]varuss [ 01 ]" / "Passion [ 02 ]" (foto kucing) / "Glow-up [ 03 ]" (polaroid) / "Protocolli Creativi Team [ 04 ]" | Dibangun apa adanya; foto kucing/polaroid sebagai placeholder berlabel | Tidak |
| 15 | Field Notes | Kartu | "[ 06 NOTES ] [ DRAG ]" + kartu [ 01 ] LENZ Klara Holm East / [ 02 ] LOGIGATE / [ 03 ] RITIRO… / [ 05 ] THE BOOK / [ 06 ] SHOP + AI, teks + tanggal verbatim | Dibangun sebagai view kedua (klik "Field Notes"); kartu [ 04 ] tidak dibangun | Tidak — kartu [ 04 ] tidak teramati (§12) |
| 16 | Semua | Strip cookie | Strip hitam kecil non-covering: "[ COOKIES ] Can I count your visit? …" + "Reject" / "Accept" | Tidak ada di build | Tidak — teks strip hanya §12 |
| 17 | Semua | Bot check | "Checking your browser before accessing klaraholmeast.example" saat load pertama, lolos sendiri | Tidak dibangun | Tidak — bukan konten situs (§11) |

## Yang tidak bisa direplika (dan kenapa)

- Intro grid merah (§8A baris 1, Terverifikasi, "tidak tercatat"): CSS hanya state awal merah + tersembunyi, tanpa durasi; build menampilkan homepage dalam keadaan sudah dimuat.
- Nama pixelate + video membesar (§8A baris 2): nilai terpetakan hanya efek pixel/noise gambar hero (grain_shift 0,6 detik steps(8); gray_glitch 5 detik steps(1,end)); membesarnya video tanpa durasi di CSS (scroll-linked, JS) — build memakai scroll-linked JS.
- Counter scroll (§8A baris 3, Terverifikasi, "tidak tercatat"): elemen `.hb_cue_n` tanpa transition/animation di CSS; build memakai JS scroll-linked.
- Caption gothic (§8A baris 4, Terverifikasi, "tidak tercatat"): huruf caption opacity 0 di CSS tanpa durasi (JS-driven); build memakai fade-in tanpa durasi.
- Diagram + galeri (§8A baris 5, Terverifikasi, "tidak tercatat"): tanpa durasi slide-in di CSS; build memakai fade-in tanpa durasi + galeri horizontal yang bisa di-scroll.
- Load Field Notes (§8A baris 6, Terverifikasi, "tidak tercatat"): tidak ada durasi load pada selector Field Notes di CSS.
- Reload mid-break (§8A baris 8, BELUM): state yang sama dengan baris 2 — nilai sama tidak dihitung ganda.
- H1 baris kedua "refined." tidak tercapture di screenshot tapi dikonfirmasi curl + bot-check — build memakai H1 lengkap (preseden 410), dicatat §11.
- Video tidak terkonfirmasi diputar — build sebagai still/placeholder, bukan video.
- Kartu Field Notes [ 04 ], footer/kontak homepage, dan section "From the Street" / "The mark, the colour" / "Klara Holm East IT" tidak teramati — tidak dibangun.
- Strip cookie hanya §12, tidak dibangun.
