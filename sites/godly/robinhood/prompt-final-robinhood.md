# PROMPT FINAL — Bridgeport Pay Systems

Buat replika 1:1 situs Bridgeport Pay Systems (https://bridgeportpaysystems.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Gambar hero hitam saat first load, lalu terlihat (orang pegang ponsel, grid titik, ikon chart hijau naik) | Load | Area hero di bawah "Get started" hitam kosong saat first load; di tab homepage berikutnya gambar terlihat (orang memegang ponsel, dotted grid, ikon chart hijau naik) | 2 <video> loop+muted+playsInline di HTML mentah; tanpa autoplay di markup (digerakkan JS) | Terverifikasi |
| 2 | Gambar section pending saat scroll (Trading Tools hitam, crypto putih, 4 ikon Protection kotak hitam) | Load | Area gambar "Trading Tools" tetap hitam kosong, area crypto putih kosong, 4 ikon Protection kotak hitam kosong saat scroll; dilaporkan pending, tidak ada yang decode di tampilan itu | Tidak ditiming | Terverifikasi |
| 3 | Reload mempertahankan posisi scroll di footer | Load | Reload dari footer mempertahankan posisi scroll di footer, bukan kembali ke atas; percobaan scroll-up berulang tetap menampilkan footer | Tidak ditiming | Terverifikasi |
| 4 | Dialog "Cookie Settings" muncul setelah reload | Load | Dialog tidak terlihat di screenshot atas pertama, setelah reload terlihat sebagai kotak putih di kanan bawah dengan teks dan tombol yang sama | tidak ada elemen cookie dialog di HTML mentah (dialog diinjeksikan JS; 0 'cookie' di HTML mentah) | Terverifikasi |
| 5 | Layar loading hitam + busur putih kecil di tengah (subpage /pricing, /blog, /contact) | Load | Subpage /pricing, /blog dan /contact mula-mula menampilkan layar hitam dengan busur loading putih kecil di tengah, lalu konten selesai | tidak ada elemen loader/spinner di HTML mentah dan CSS | Terverifikasi |
| 6 | Menu dropdown header ("What We Offer", "Agents", "Crypto", "US") | Klik | Menu dropdown header tidak diklik — isinya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 7 | Tombol "Get started" / "Log in" / "Sign up" | Klik | Tombol header dan hero tidak diklik — tujuan dan perilakunya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Tautan "Learn more" / "Fee Schedule" / "Crypto Risk Disclosures" / "Explore Strategies now" | Klik | Tautan-tautan section tidak diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Tombol "Go Home" di halaman 404 | Klik | Tombol "Go Home" tidak diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 10 | Tombol "Sign In" / "Help" di /contact dan "Browse Openings" / "Open Roles" di /careers | Klik | Tombol-tombol subpage tidak diklik — tujuannya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 11 | Pop-up selain dialog cookie | Load | Tidak ada pop-up lain yang muncul di kunjungan ini | 0 <dialog> di HTML mentah | TIDAK ada |
| 12 | Statistik pengguna / aset / jumlah pelanggan | Load | Tidak ada statistik pengguna, pelanggan, atau aset yang terlihat di homepage maupun atas subpage | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 5 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://bridgeportpaysystems.example (redirect ke https://bridgeportpaysystems.example) — dicek terminal 27 Nov 2026, homepage 269.443 byte, CSS 1 file eksternal, total 3.296 karakter + 2 blok <style> inline, total 81.389 karakter.
- Font: Capsule Sans Text / Capsule Sans Display (woff2, mis. CapsuleSansText-Bold__0ef7c688bd1385a7df6941a13f3b4e980cd2f90f01b9268c9bb3e95394eec486.woff2), Geist, ITC Garamond Std, Instrument Serif, Martina Plantijn (H1 serif), Nib Pro Display, Phonic, Maison Neue Extended.
- Warna token: header hitam #000000; hijau lime announcement; hijau aksen rgba(0,200,5,0.8) (keyframe border, opacity 65% → 100% hover chart).
- Prompt box / elemen utama: tidak ada prompt box. Header nav class css-13k8mxh (height 64px, position:relative, bukan sticky/fixed). Elemen .css-vu66o7 position:fixed top:0 z-index:1; .css-1gyt32g position:sticky top:64px.
- Durasi & easing:
| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Transisi umum | 300ms | — | transition:transform 300ms (inline <style>, class css-1h1o26f; elemen pemakainya tidak teridentifikasi dari class) |
| Chart hover | 0,15 detik | — | transition:opacity .15s / stroke .15s di 3e7328d479a66ab254a5.css (chart_priceGraph) |
| Keyframe | tidak tercatat | — | 22 @bridgeportpaysystems ter-hash Emotion ada di inline <style>, tetapi TIDAK ada pemakaian animation (shorthand maupun longhand) di CSS/HTML mentah, jadi durasinya tidak terukur |
| Video hero | loop+muted+playsInline, tanpa autoplay di markup | — | 2 <video> di HTML mentah (aria-label "Built for the Future of Trading" + "Join a new generation of investors"), sumber HPTO_V3-Fade-Mobile/Desktop.mp4 dan Dotcom_NewGeneration_Animation_WEB.webm |
- Layout & mobile: breakpoint 425 / 426 / 768 / 1024 / 1280 / 1400 px; H1 "Trade all in one place" class css-flmd2p, Martina Plantijn serif — dua set aturan untuk class yang sama, set yang belakangan menang: 60px HP / 80px tablet / 110px desktop (72/58/44px tertimpa); H1 section lain 72px desktop / 58px tablet / 44px HP; radius tersering 36px.
- Yang BELUM TERAMATI: 0 "cookie" di HTML mentah dan CSS (dialog "Cookie Settings" diinjeksikan JS, tidak ada elemennya di HTML mentah); 0 "loader"/"loading" di HTML mentah dan CSS (layar loading hitam + busur putih adalah app shell JS, tidak ada aturan spinner di CSS); 0 <header> di HTML mentah (nav role=navigation); 0 <dialog> di HTML mentah; durasi keyframe tidak terukur (lihat tabel di atas); durasi dropdown header, tombol, dan tautan tidak ada di CSS.
