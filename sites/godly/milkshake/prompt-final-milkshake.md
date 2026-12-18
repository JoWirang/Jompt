# PROMPT FINAL — Solstice Works Nine

Buat replika 1:1 situs Solstice Works Nine (https://solsticeworksnine.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Ticker "BLACK FRIDAY" berjalan berulang di atas halaman | Load | Ticker "BLACK FRIDAY • BLACK FRIDAY • …" terlihat berjalan berulang di atas halaman, dengan tombol "DOWNLOAD APP →" di ujung kanan | marquee 90 detik linear infinite (sale-marquee, var default 90s; var tidak di-override di HTML/CSS) | Terverifikasi |
| 2 | Header tetap terlihat saat scroll | Scroll | Header (wordmark "Solstice Works Nine" + navigasi + tombol "Get Started") tetap terlihat saat scroll ke bawah | header position:fixed (terverifikasi di HTML mentah), transition-all duration-300 | Terverifikasi |
| 3 | How It Works sticky — hanya satu langkah legible penuh dalam satu waktu | Scroll | Section "How It Works" sticky dan scroll-driven; hanya satu langkah yang sepenuhnya legible dalam satu waktu, langkah lain faded/greyed out | elemen sticky ada di HTML mentah (class sticky, top:50vh inline, di section How It Works); gerakan scroll-driven, tanpa durasi waktu di CSS (0 animation-timeline di CSS) | Terverifikasi |
| 4 | "Made for" — kata berputar bergantian | Scroll | Heading "Made for" diikuti kata yang berputar dan terlihat bergantian: Creators, Influencers, Small Businesses, Affiliates, Artists, Podcasters, Go-getters | kata berputar digerakkan JS (#word-carousel, .word-slide); keyframe word-rotate 12s ada di CSS tapi tidak dipakai elemen ini (0 pemakaian class animate-word-rotate di HTML mentah) | Terverifikasi |
| 5 | Reload mengembalikan posisi scroll ke footer | Load | Setelah reload, browser mengembalikan posisi scroll ke footer; halaman tidak kembali ke atas dengan sendirinya | posisi scroll setelah reload digerakkan browser (scroll restoration); tanpa nilai durasi di CSS | Terverifikasi |
| 6 | Statistik hero count-up (4M+ → 6M+ dst.) | Load | Screenshot pertama menunjukkan "4M+ Users", "3.3 Stars", "47.7K+ Ratings", sedangkan page text di semua view berikutnya "6M+ Users", "4.9 Stars", "70K+ Ratings" — apakah ini count-up tidak dapat diverifikasi karena timing tidak diukur | angka statistik teks statis di HTML mentah ("6M+", "70K+"); 0 aturan animasi counter di CSS (0 count-up, 0 data-count) | BELUM terverifikasi |
| 7 | Video "Watch how it works" | Klik | Video tidak diputar (tidak ada klik) — konten, audio, dan caption video tidak terverifikasi | 0 <video> di HTML mentah (video adalah iframe YouTube embed) | BELUM terverifikasi |
| 8 | FAQ expanders | Klik | Tidak ada jawaban FAQ yang dibuka (tidak ada klik) — isi jawaban tidak terverifikasi | FAQ memakai <details>/<summary> native (18 item); tanpa aturan transition/animasi buka-tutup di CSS | BELUM terverifikasi |
| 9 | Tombol klaim nama | Klik | Tombol klaim pink tidak diklik dan labelnya tidak legibly readable di screenshot — perilaku dan label tidak terverifikasi penuh | tombol "Claim it" transition default 150ms (--default-transition-duration:.15s) | BELUM terverifikasi |
| 10 | Dropdown "How It Works" di header | Klik | Dropdown tidak dibuka — isinya tidak terverifikasi | dropdown panel transition-all duration-200 (opacity/visibility); chevron rotate 180deg, transition-transform duration-200 | BELUM terverifikasi |
| 11 | Loader / spinner | Load | Tidak ada loader, spinner, atau teks "loading" yang legibly visible | 0 "loader" di HTML mentah dan CSS | TIDAK ada |
| 12 | Cookie dialog / consent banner / pop-up | Load | Tidak ada cookie dialog, consent banner, atau pop-up yang legibly visible di homepage maupun sub-page | 0 elemen dialog cookie di HTML mentah ("cookie" hanya tautan "Cookie Policy" di footer) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 5 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://solsticeworksnine.example — dicek terminal 27 Nov 2026, homepage 538.427 byte, CSS 0 file eksternal, 3 blok <style> inline, total 140.952 karakter.
- Font: TT Commons (woff2: tt-commons-light/medium/regular + tt-commons-black-marquee); fallback Arial.
- Warna token: oranye #ff4716, navy #123659, kuning #ffc300, teal #53b8c0, pink #ef8684.
- Prompt box / elemen utama: header #site-nav position:fixed top:0, transition-all duration-300; H1 text-4xl (36px) HP / sm:text-5xl (48px) / lg:text-[3.5rem] (56px); container max-w-7xl.
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Ticker BLACK FRIDAY (.sale-row) | marquee 90 detik linear infinite (sale-marquee, var default 90s; var tidak di-override di HTML/CSS) | linear | CSS inline |
  | Header (#site-nav) | transition-all duration-300; position:fixed | easing tidak dispesifikasi di class (default Tailwind ease) | HTML mentah |
  | How It Works sticky | elemen sticky ada di HTML mentah (class sticky, top:50vh inline, di section How It Works); gerakan scroll-driven, tanpa durasi waktu | — | HTML mentah |
  | "Made for" kata berputar | digerakkan JS (#word-carousel, .word-slide); keyframe word-rotate 12s ada di CSS tapi tidak dipakai elemen ini (0 pemakaian class animate-word-rotate di HTML mentah) | — | HTML mentah + CSS |
  | Reload (scroll restoration) | posisi scroll setelah reload digerakkan browser (scroll restoration); tanpa nilai durasi di CSS | — | — |
  | Statistik hero | angka teks statis di HTML mentah ("6M+", "70K+"); 0 aturan animasi counter di CSS (0 count-up, 0 data-count) | — | HTML mentah + CSS |
  | Video "Watch how it works" | 0 <video> di HTML mentah (video adalah iframe YouTube embed) | — | HTML mentah |
  | FAQ | memakai <details>/<summary> native (18 item); tanpa aturan transition/animasi buka-tutup di CSS | — | HTML mentah + CSS |
  | Tombol klaim "Claim it" | transition default 150ms (--default-transition-duration:.15s) | — | CSS inline |
  | Dropdown "How It Works" | panel transition-all duration-200 (opacity/visibility); chevron rotate 180deg, transition-transform duration-200 | — | HTML mentah |
  | Loader | 0 "loader" di HTML mentah dan CSS | — | HTML mentah + CSS |
  | Cookie dialog | 0 elemen dialog cookie di HTML mentah ("cookie" hanya tautan "Cookie Policy" di footer) | — | HTML mentah |
  | Lainnya | heroCardIn .8s cubic-bezier(.16,1,.3,1); heroFadeIn .2s ease-out (delay .25s); pricing-card-enter .7s cubic-bezier(.16,1,.3,1); photo-float 6s ease-in-out infinite; shimmer 3s; pulse-glow 3s; marquee 40s / marquee-reverse 45s linear infinite (testimonial) | — | CSS inline |
- Layout & mobile: container max-w-7xl; H1 36px HP / 48px sm / 56px lg; grid 1 kolom HP / sm:2–3 / lg:2–4; breakpoint 40rem/48rem/64rem/80rem/96rem; radius tersering 1px; prefers-reduced-motion 4 aturan.
- Yang BELUM TERAMATI: durasi fade langkah How It Works (scroll-driven JS, tanpa nilai di CSS); durasi count-up statistik (tidak ada animasi counter); durasi buka-tutup FAQ (native details, tanpa transition).
- Catatan: daftar kata "Made for" di HTML mentah (creators, game changers, trendsetters, go-getters, quiet achievers, …) BERBEDA dari observasi browser (Creators, Influencers, Small Businesses, Affiliates, Artists, Podcasters, Go-getters) — dicatat, perlu verifikasi ulang Moy; replika tidak diubah sepihak.
