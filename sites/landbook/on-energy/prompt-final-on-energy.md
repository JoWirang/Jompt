# PROMPT FINAL — briefcaseopsnine.example

Buat replika 1:1 situs briefcaseopsnine.example (https://briefcaseopsnine.example) berdasarkan spesifikasi di file spesifikasi.md. Ikuti semua section spesifikasi (§1–§12) apa adanya: identitas, peta situs, desain global, header, urutan section homepage, harga & statistik, detail homepage, subpage, footer, komponen & interaksi, alur, dan yang belum pasti.

Aturan: jangan menambah halaman, harga, statistik, testimoni, atau konten yang tidak ada di spesifikasi. Semua foto diganti panel berlabel. Jangan memakai tag <video> atau tag <img>. Semua JavaScript di file script.js eksternal (0 inline script). Tulis karakter unicode asli, jangan escape literal. Mata uang ditulis apa adanya, jangan dikonversi; literal "USD" di situs asli ditulis deskriptif "US dollar" di build. Jangan mengarang isi kutipan/testimoni yang tidak terverifikasi — bangun panel catatan "quote text not verified". Jangan membangun <h1> di halaman yang tidak punya H1 di situs asli.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Foto hero hitam/pending lalu foto tampil | Load | Foto hero gelap/metalik masih hitam/pending di capture pertama, kemudian tampil setelah scroll ke atas; teks hero (H1, copy, kartu kuning) tetap terlihat di atasnya | hero adalah <video> autoplay loop muted playsinline (home-hero.mp4, poster Storyblok), bukan foto | Terverifikasi |
| 2 | Header pills memanjang saat scroll | Scroll | Pill header (Expertise/Solutions/Financing/About/Resources) pada awalnya kompak di tengah, lalu setelah scroll pertama memanjang hingga selebar layar penuh dan tetap melebar setelah reload dan di subpage | menu .menu position:fixed; logo-bg/logo-svg transform .3s cubic-bezier(.16,1,.3,1) (--ease-expo-out); nav link background-color/color .3s (desktop .2s) | Terverifikasi |
| 3 | Heading "ERCOT-grade voltage ride-through" scroll/fade keluar, lalu area hitam panjang | Scroll | H2 ERCOT scroll/fade keluar, lalu halaman lanjut hitam panjang selama beberapa langkah 0.7 layar (hanya header + caption kecil di bawah) sebelum 4 kartu fitur gelap muncul | judul ERCOT memakai reveal JS (fade-reveal/blur-reveal: opacity 0 + visibility hidden awal); tanpa aturan transition di CSS — durasi reveal digerakkan JS | Terverifikasi |
| 4 | Judul "Performance Proven at Scale" pudar → legible → pudar | Scroll | Judul "Performance Proven at Scale" terlihat pucat saat sebagian tampil, legible setelah scroll penuh, lalu pucat lagi saat scroll berlanjut | judul memakai reveal JS (tanpa aturan transition di CSS untuk reveal) | Terverifikasi |
| 5 | Teks halaman /contact hitam lalu tampil saat scroll | Load / Scroll | Halaman /contact tampak hitam di awal, lalu H1 dan teks tampil saat scroll | Tidak ditiming | Terverifikasi |
| 6 | Isi area hitam panjang ERCOT (video/animasi/3D?) | Scroll | Isi area hitam panjang tidak pernah ter-render — tidak ada gambar, video, atau teks yang terlihat selama beberapa langkah scroll; tidak ada cara menentukan apa isinya dari screenshot atau page text | area hitam berisi <video src="/video/trail.mp4" class="source-video" autoplay muted loop playsinline> + <canvas class="video-displacement-canvas"> — video autoplay terverifikasi di HTML mentah, perlu verifikasi ulang Moy | BELUM terverifikasi |
| 7 | Perilaku header melebar: default halaman vs state saat scroll | Load / Scroll | Pill header memanjang setelah scroll pertama, tetapi perilaku default di subpage dan apakah melebar adalah keadaan normal tidak dapat dipastikan | Tidak ditiming | BELUM terverifikasi |
| 8 | Loader | Load | Tidak ada loader yang terlihat jelas; hero hitam di capture pertama bisa jadi media pending atau transisi masuk — tidak dapat dipastikan | Tidak ditiming | BELUM terverifikasi |
| 9 | Apakah /pricing adalah route nyata, rusak, atau gagal load | Load | Halaman /pricing tampil kosong hitam tanpa H1 dan page text hanya dua glyph; tidak dapat dipastikan apakah ini disengaja atau gagal load | Tidak ditiming | BELUM terverifikasi |
| 10 | Nomor telepon Houston dan Tysons | Load | Link "tel:" ada di page text untuk Houston dan Tysons, tetapi nomornya tidak terlihat di screenshot — tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 11 | Alamat email perusahaan | Load | Tidak ada alamat email yang terlihat di footer maupun halaman /contact | Tidak ditiming | BELUM terverifikasi |
| 12 | Glyph gambar rusak di tepi kiri seksi Performance | Load | Glyph gambar rusak kecil terlihat di tepi kiri seksi Performance di satu screenshot — sumber dan maknanya tidak terverifikasi | Tidak ditiming | BELUM terverifikasi |
| 13 | Cookie dialog / pop-up | Load / Scroll | Tidak ada cookie dialog atau pop-up yang muncul selama observasi | 0 "cookie" di HTML mentah; tidak ada elemen cookie dialog; modal post (.modal) hanya di-render saat klik kartu berita | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 7 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://briefcaseopsnine.example (redirect ke https://briefcaseopsnine.example), diunduh 27 Nov 2026. Homepage 835.226 byte. CSS 8 file, total 81.352 karakter (entry 41.741; index 14.532; List 6.331; useSeo 6.599; ExpertisesOverview 4.418; useIsHydrated 3.182; FeatureCard 3.112; IconFeature 1.433) + 31 blok `<style>` inline, total 61.401 karakter.
- Font: Univers Next Pro (Light / Regular / Thin / UltLt, file woff2) + ABC Monument Grotesk Mono.
- Warna token: #202020, #7d7d7d, #fff313 (kuning --color-yellow), #c0b400.
- Prompt box / elemen utama: tidak ada prompt box. H1 "The Power Layer for AI Factories." (.title): clamp(2.8rem, 9.6vw) mobile / clamp(5rem, 4.44vw) desktop. Hero adalah `<video>` autoplay loop muted playsinline (home-hero.mp4, Storyblok) — bukan foto. Area hitam ERCOT berisi `<video src="/video/trail.mp4" class="source-video" autoplay muted loop playsinline>` + `<canvas class="video-displacement-canvas">`. `0 "cookie"` dan `0 "loader"` di HTML mentah.
- Durasi & easing:

| Elemen | Durasi | Easing | Sumber CSS/HTML |
|---|---|---|---|
| Stream-flow (efek hover tombol) | 0,7 detik | linear | satu-satunya @briefcaseopsnine di CSS |
| Logo / logo-bg menu | 0,3 detik | cubic-bezier(.16,1,.3,1) (--ease-expo-out) | transform |
| Nav link | 0,3 detik (desktop 0,2 detik) | — | background-color / color |
| Contact button | 0,3 detik | — | background-color / color |
| Transisi umum | 0,6 detik (opacity), 0,3 detik | ease | opacity .6s ease; transform .3s ease |

- Layout & mobile: breakpoint 834px (min-width). Grid gutter luar 2.5vw desktop / 4.2666666667vw mobile.
- Yang BELUM TERAMATI: sistem reveal (blur-reveal / fade-reveal / slide-up-reveal / copy-reveal) hanya mendefinisikan keadaan awal (opacity:0 + visibility:hidden) — TANPA aturan transition di CSS, reveal digerakkan JS; durasi reveal judul ERCOT dan "Performance" tidak ada di CSS; tidak ada nilai durasi untuk header yang melebar di /contact, loader, kartu yang membuka modal, carousel, atau pop-up.
- CATATAN PENTING: hero terverifikasi sebagai video autoplay (bukan foto seperti kesan observasi), dan area hitam ERCOT berisi video autoplay + canvas displacement — keduanya perlu verifikasi ulang oleh Moy; status §8A tidak diubah sepihak.
