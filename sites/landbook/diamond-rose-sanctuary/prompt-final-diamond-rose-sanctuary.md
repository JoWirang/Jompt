# PROMPT FINAL — Haven Physio Craft

Buat replika 1:1 situs Haven Physio Craft (https://havenphysiocraft.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Heading dan panel fade/blur-in saat scroll | Scroll | Heading dan panel memudar dan blur saat scroll: di satu langkah hanya label "THE RESIDENCE" yang terlihat di layar beige kosong; di langkah lain "PRESERVED LAND. OPEN WATER" blur/ghost di belakang "THE HOUSE AWAITS" yang tajam | reveal [data-md-reveal] opacity 0 → 1 digerakkan JS (fc-reveal-ready); durasi transisi tidak ada di CSS | Terverifikasi |
| 2 | Seksi Residence pinned (heading + gambar tetap, teks berubah) | Scroll | Area Residence berperilaku sebagai seksi pinned panjang: heading dan gambar yang sama tetap terlihat selama beberapa langkah scroll 0.7 layar sementara teks di samping/bawahnya berubah (empat item "HOW THE SPACE IS LIVED IN") | seksi pinned digerakkan Lenis/Webflow JS; durasi tidak ada di CSS | Terverifikasi |
| 3 | Panel Lotus Temple pinned berputar saat scroll | Scroll | Area Lotus Temple berperilaku pinned: empat sub-panel (Stewardship / Architecture / Research / Scale) bergiliran saat halaman di-scroll | panel pinned digerakkan Lenis/Webflow JS; durasi tidak ada di CSS | Terverifikasi |
| 4 | Heading 404 "PAGE NOT FOUND" besar, abu-abu, blur | Load | Di halaman 404 heading "PAGE NOT FOUND" tampil besar, abu-abu, dan blur | nilai blur heading 404 tidak ada di CSS (hanya .hover_image blur(10px) inline, bukan heading) | Terverifikasi |
| 5 | Gambar belum ter-decode saat capture (gradien beige/abu) | Load | Beberapa gambar belum ter-decode saat capture dan tampil sebagai gradien beige/abu kosong — foto rumah Residence, foto retreat, kartu "DISCOVER RENTALS", hero About; browser juga melaporkan gambar "pending" | Tidak ditiming | Terverifikasi |
| 6 | H1 homepage "Haven Physio Craft / Haven Physio Craft" terlihat jelas | Load | H1 ada di page text tetapi TIDAK terlihat jelas di screenshot atas halaman sebelum maupun sesudah reload — penampilan di layar tidak dapat dikonfirmasi | H1 .h1.main ada di HTML mentah (text-split .char); visibility:hidden sampai fc-reveal-ready (JS) | BELUM terverifikasi |
| 7 | Akhir deskripsi kedua retreat dan beberapa bagian lain | Load | Page text memotong akhir deskripsi retreat dan beberapa bagian lain — akhiran tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 8 | Gambar yang pending akhirnya load penuh dengan menunggu lebih lama | Load | Gambar yang tampil gradien beige/abu saat capture hanya diamati sebagai belum ter-decode saat itu — apakah load penuh dengan menunggu lebih lama tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 9 | Alamat alternatif /pricing, /blog, /contact, /careers | Klik | Hanya alamat persis yang diuji — keempatnya 404; tautan header/footer tidak diklik untuk memeriksa rute alternatif | Tidak ditiming | BELUM terverifikasi |
| 10 | Loader / splash screen | Load | Tidak ada loader yang terlihat di load pertama, saat scroll, saat reload, atau di subpage mana pun | 0 'loader' di HTML mentah maupun CSS | TIDAK ada |
| 11 | Cookie dialog | Load / Scroll | Tidak ada cookie dialog yang terlihat di halaman mana pun | tidak ada dialog cookie; hanya tautan 'Cookie Policy' di footer | TIDAK ada |
| 12 | Pop-up / newsletter overlay | Load / Scroll | Tidak ada pop-up atau overlay newsletter yang terlihat | 0 <dialog> di HTML mentah; tidak ada elemen pop-up/modal | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 4 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://havenphysiocraft.example — dicek terminal 27 Nov 2026, homepage 84.604 byte, CSS 2 file (Webflow shared 116.944 byte + lenis.css 457 byte, total 117.391 karakter) + 4 blok <style> inline di HTML.
- Font: Aime (Aime-Light.woff2, display), NM / PP Neue Montreal (PPNeueMontreal-Regular.woff2, PPNeueMontreal-Medium.woff2, body).
- Warna token: --beige #dfd7c9, --beige-2nd #f2eada, --black #303030, #fff, #333.
- Prompt box / elemen utama: H1 `.h1.main` font-size 5.8em (base) → 11em (desktop), `.h1.second` 5.9em → 11em, `.h1.black._404` 9em → 19em; body font-size 1vw (fluid), font Aime; header position:sticky (5 aturan di CSS); hero memakai 1 <video> autoplay="true" loop playsinline muted (Mux HLS, poster avif); scroll halus Lenis (lenis.css + inline style).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Hero video | autoplay=true, loop, playsinline, muted | (Mux HLS, tanpa durasi waktu) | HTML (<video class="video">) |
  | Panah "Scroll to explore" (arrows-bounce) | 2 detik | ease-in-out infinite | HTML inline <style> (.arrows_icon) |
  | Spinner (spin) | 0,8 detik | linear infinite | CSS Webflow shared (@havenphysiocraft spin) |
  | Transisi umum Webflow | 0,1–0,45 detik | (all .3s/.35s/.4s/.45s; transform .3s cubic-bezier(.165,.84,.44,1)) | CSS Webflow shared |
  | Reveal [data-md-reveal] | tanpa durasi di CSS | opacity 0 → 1 via JS (fc-reveal-ready) | HTML inline <style> + JS |
  | H1 split (.char) | tanpa durasi di CSS | visibility:hidden sampai fc-reveal-ready (JS) | HTML inline <style> |
  | Hover image (list interaktif) | tanpa durasi di CSS | opacity 0 + blur(10px) → tampil (Webflow JS) | HTML inline <style> (.hover_image) |
  | Transisi scrollbar | 0ms | !important | HTML inline <style> |
- Layout & mobile: H1 main 5.8em → 11em desktop; breakpoint max-width 991/767/479px; radius tersering 4px, 100%, 3px; font-size body 1vw.
- Yang BELUM TERAMATI: 0 'loader' di HTML mentah maupun CSS; tidak ada dialog cookie (hanya tautan 'Cookie Policy' di footer); 0 <dialog> di HTML mentah; durasi reveal heading/panel saat scroll tidak ada di CSS (0 kemunculan 'md-reveal' di CSS, 18 di HTML — digerakkan JS); durasi seksi pinned (Residence / Lotus Temple) tidak ada di CSS (Lenis/Webflow JS); nilai blur heading 404 tidak ada di CSS (hanya .hover_image blur(10px) inline, bukan heading); durasi load gambar (pending) tidak ada di CSS.
