# SPESIFIKASI REPLIKA — Camber Design 41 (#883, SiteInspire, batch 177)

## 1. IDENTITAS
- Situs: Camber Design 41 — https://camberdesign41.example
- Nomor: #883 (fase 2 SiteInspire)
- Folder: `siteinspire/studio-dumbar/`
- Judul tab: homepage "Camber Design 41 - Home"; /about "Camber Design 41 - About"; /contact "Camber Design 41 - Contact"; /pricing, /blog, /careers tab title "camberdesign41.example" (browser error page).

## 2. RINGKASAN
Camber Design 41 adalah design studio (bagian dari DEPT.). Homepage TIDAK punya H1 dan TIDAK punya H2 — hanya reel kerja fullscreen scroll-driven yang LOOPING (14 proyek, urutan teracak setelah reload), 6 slide hitam/kosong, TANPA footer yang tercapai. /pricing, /blog, /careers 404 berupa BROWSER error page (TANPA 404 bermerek situs). /about H2 satu-satunya "Curious and driven"; /contact TANPA H1/H2. TANPA cookie banner, TANPA harga, TANPA testimoni. 14 &lt;video&gt; di HTML mentah vs 0 di struktur browser.

## 3. STRUKTUR NAVIGASI
- Header: "Camber Design 41" + "*DEPT." + nav "Work", "Services", "About", "Jobs", "Contact". Header tetap fixed di atas sepanjang scroll.
- Footer homepage: TIDAK tercapai (reel looping). /about dan /contact menampilkan link "Privacy" dan "Cookies" (bukan banner).

## 4. WARNA & TIPOGRAFI
- Warna (terminal): #ffffff (×51), #000000 (×22), #767676, #ff3000, #151515, #f8ce46, #d3d3d1.
- Font (terminal): "Graphik", "Haas", "HaasDisplay" (font-family di CSS; tidak ada @camberdesign41-face di main.css).
- Durasi/easing (terminal, main.css 258.868 byte): keyframes letter_total_s / letter_total_d — 18s linear infinite (.animation-panel .sd-animation); transisi opacity/transform 0.2s/0.3s cubic-bezier(0,0,0,1) dengan delay stagger 0.05s–0.45s; background-color 1000ms; opacity 0.5s linear; 200ms linear; easing tersering cubic-bezier(0,0,0,1) ×236, lalu cubic-bezier(1,0,1,1) ×70; breakpoint min-width 64em, 768px, 1024px, 480px, 1240px; radius: tidak ada border-radius di CSS; font-size: tidak ada font-size px di CSS (ukuran dari class/relative).
- Inline &lt;style&gt; 385 karakter: .project position fixed !important, width 100vw, height 100%, flex center.
- H1 mentah: 0; H2 mentah: 0; 14 &lt;video&gt;; 0 &lt;iframe&gt;; 0 &lt;img&gt;; 0 USD.
- Catatan: file CSS kedua yang direferensikan adalah cookieconsent.css dari CDN (library orestbida/cookieconsent v2.8.0) — library pihak ketiga, bukan CSS situs; tidak didownload sebagai sumber nilai situs.

## 5. URUTAN SECTION HOMEPAGE
1. Header fixed.
2. Reel fullscreen 14 proyek (looping, tanpa footer).

## 6. HARGA & STATISTIK
- TANPA harga di halaman mana pun; /pricing adalah browser error page tanpa konten situs.
- Tidak ada statistik harga.

## 7. DETAIL HOMEPAGE
- H1: TIDAK ADA — tidak ada di struktur maupun terlihat. H2: TIDAK ADA — tidak ada di struktur maupun terlihat.
- Copy: tidak ada copy intro, tombol, harga, statistik, atau testimoni yang terlihat di homepage.
- Reel (urutan first load): "MTV VMAs 2022", "Modyfi", "MSI 24/League of Legends", "Feyenoord", "OpenAI", "NN North Sea Jazz Festival", "Instagram", "Google Sans Flex", "PostNL", "NextStep 22", "Entropy", "Utah Jazz", "DEMO 2025", "INTO". Label kecil di kanan bawah menyebut proyek saat ini saat berubah. Setelah reload urutan teracak — "OpenAI" pertama di struktur dan tampil di atas — jadi urutan reel tidak tetap.
- Rendered terlihat: "OpenAI" (pixelated biru/hijau dengan kotak putih dan "DevDay"); "Instagram" (putih, logo Instagram gradient besar); "Google Sans Flex" (merah gelap, letterforms colourful sliced/glitched besar); "PostNL" (oranye, logo "postnl" putih dengan crown, di dalam outline oval); "Entropy" (gradient hijau-teal polos, tanpa gambar tengah); "Utah Jazz" (gelap, "50" metalik besar dengan basketball dan mark "J"); "DEMO 2025" (foto jalanan senja, gedung dengan LED screen pink/oranye/putih besar); "INTO" (magenta/pink solid, tanpa gambar tengah).
- Hitam / kosong: "MTV VMAs 2022", "Modyfi", "MSI 24/League of Legends", "Feyenoord", "NN North Sea Jazz Festival" dan "NextStep 22" masing-masing mengisi layar dengan hitam, hanya menampilkan header dan label proyek kanan bawah. Ini konten visual yang tidak ter-render/kosong di browser ini; apakah itu video gelap yang tidak ter-paint tidak bisa dikonfirmasi dari halaman yang terlihat.
- Footer: tidak ada footer yang tercapai di homepage. Setelah "INTO", scroll ~0,7 layar berikutnya loop kembali ke "Modyfi" (magenta, "M" hitam besar), dan scroll selanjutnya tetap di "Modyfi". Homepage berperilaku sebagai reel looping tanpa footer yang tercapai dalam 21 langkah scroll.
- Video/iframe: 0 video dan 0 iframe di struktur halaman yang terdaftar browser di homepage, /about dan /contact di semua view; tidak ada nama video/iframe. Playing state: tidak ada yang dimainkan, tidak ada state playing/paused. Catatan: visual homepage berubah mengikuti scroll dan mungkin background media, tapi tidak teridentifikasi sebagai elemen video/iframe di struktur yang diberikan, jadi tidak bisa dikonfirmasi hanya dari halaman yang terlihat. (HTML mentah: 14 &lt;video&gt; class "videogif", playsinline autoplay loop muted, sumber mp4 — lihat §12.)
- Loading: 404: /pricing, /blog, /careers (lihat §9). Area blank homepage: enam slide hitam di atas (hanya teks header dan label proyek). HTML-image counts di semua view (homepage v1–v23, /about, /contact, tiga halaman 404): 0 decoded / 0 pending / 0 unavailable di tiap view. Check ini hanya mencakup HTML images dan tidak memastikan kesiapan canvas, video, atau CSS backgrounds. Tidak ada broken-image icon atau placeholder pending-image yang terlihat.
- Animasi/gerakan: reel fullscreen scroll-driven: tiap scroll ~0,7 layar memajukan carousel, crossfading/sliding ke proyek berikutnya dan mengganti label kanan bawah; beberapa proyek butuh dua langkah scroll, dengan visual berubah di antaranya — paling jelas "Utah Jazz", di mana "50" besar berubah sudut/orientasi dan mark "J" muncul, dan "OpenAI", yang background pixelated-nya bergeser. Header tetap fixed di atas sepanjang waktu. Setelah "INTO" reel loop kembali ke "Modyfi". Durasi tidak diukur. Setelah reload tunggal, homepage kembali ke reel fullscreen hitam yang sama (menampilkan "OpenAI" di atas), tanpa perubahan layout atau banner.
- Scrolling: reel maju per scroll; tidak ada footer yang tercapai.
- Cookie banner: TIDAK ADA di halaman mana pun (homepage sebelum/sesudah reload, /about, /contact, halaman 404 error). Tidak ada yang ditutup.
- Testimoni: tidak ada di homepage, di atas /about, atau di atas /contact.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Reel scroll-driven (crossfade/slide per scroll step, label changes) | terikat posisi scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | letter_total_s / letter_total_d (S/D letter animation panel) | 18s linear infinite (terukur di CSS, .animation-panel .sd-animation) | linear infinite (terukur di CSS) | terverifikasi |
| 3 | Transisi opacity/transform (staggered) | 0.2s/0.3s (terukur di CSS) | cubic-bezier(0,0,0,1) (terukur di CSS) | terverifikasi |
| 4 | Transisi background-color | 1000ms (terukur di CSS) | tidak tercatat | terverifikasi |
| 5 | Transisi opacity | 0.5s (terukur di CSS) | linear (terukur di CSS) | terverifikasi |
| 6 | 14 &lt;video&gt; di HTML mentah | 14 &lt;video&gt; di HTML mentah (terukur terminal; 0 di struktur browser) | tidak tercatat | terverifikasi |
| 7 | 0 &lt;img&gt; di HTML mentah | 0 &lt;img&gt; di HTML mentah (terverifikasi terminal) | tidak tercatat | terverifikasi |
| 8 | Header fixed (tetap di atas saat scroll) | header position fixed, tetap di atas sepanjang scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Urutan reel teracak setelah reload | urutan reel berubah setelah reload (“OpenAI” pertama; terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | 6 slide hitam persisten (tidak pernah render) | 6 slide hitam persisten di semua view browser (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Reel dibangun sebagai 14 section slide statis (label + deskripsi visual), dengan panel catatan urutan first-load + shuffle setelah reload + 6 slide hitam.
- Halaman 404 dibangun sebagai panel catatan browser error page (tanpa 404 bermerek, tanpa string internal Chrome sebagai konten situs).
- Tidak ada interaksi lain yang tercatat — script.js hanya penanda.

## 9. SUBPAGE
- /pricing — final URL https://camberdesign41.example 404. Browser error page (chrome-error://chromewebdata/), tab title "camberdesign41.example", heading browser "This camberdesign41.example page can’t be found", "HTTP ERROR 404", tombol "Reload". TIDAK ADA halaman 404 bermerek situs. Dibangun sebagai panel catatan (string internal browser TIDAK dibangun sebagai konten situs, preseden Fundable b158).
- /about — final URL https://camberdesign41.example title "Camber Design 41 - About". Live. TANPA H1 di struktur. Satu-satunya H2: "Curious and driven". H3: "We're curious and driven", "Creative", "Strategic", "Innovative", "Collaborative", "Diverse", "Curious", "Open", "Our work", "What we believe", "Design is about making a statement", "Our roots", "Meet the team", "Work with us" (wording seperti di struktur; headline besar yang terlihat di atas adalah "Curious and driven"). Copy terlihat di atas, diringkas: intro yang dimulai "We're a team" tentang sekelompok karakter individual yang bekerja bersama pada brands, identities, campaigns dan digital products; daftar values (creative, strategic, innovative, collaborative, diverse, curious, open); section "Meet the team" (termasuk "Liza Enebeis" dan "Tom Dorresteijn" di kepala daftar); blok penutup: "We are always happy to meet new people." dengan "Give us a call", "+31 10 448 22 22" dan "hello@camberdesign41.example". Tidak ada harga dan testimoni yang terlihat di atas.
- /blog — final URL https://camberdesign41.example 404, browser error page yang sama seperti /pricing.
- /contact — final URL https://camberdesign41.example title "Camber Design 41 - Contact". Live. TANPA H1 atau H2 di struktur. Seluruh atas adalah direktori kontak, diringkas: "New Business" (Wouter), "Press" (Liza), "Jobs" / "Interns", link sosial "Instagram", "LinkedIn", "Facebook", "X", dan blok "Locations" / legal. Tidak ada harga dan testimoni yang terlihat.
- /careers — final URL https://camberdesign41.example 404, browser error page yang sama seperti /pricing.

## 10. FOOTER
- Homepage: TIDAK ADA footer yang tercapai (reel looping).
- /about dan /contact: link "Privacy" dan "Cookies" (bukan banner). Detail kontak (dari /contact): alamat "Delftseplein 27N", "3013 AA Rotterdam", "The Netherlands"; telepon "+31 10 448 22 22" (juga di /about), "+31 (0)6 4347 21 26" (new business), "+31 (0)6 4488 40 48" (press); email "hello@camberdesign41.example", "hello@camberdesign41.example", "hello@camberdesign41.example", "hello@camberdesign41.example", "hello@camberdesign41.example"; email blok penutup /about: "hello@camberdesign41.example"; legal: "Chamber of Commerce" "27239483", "VAT" "NL8044.91.550.B.01".

## 11. CATATAN TERMINAL
- Homepage 35.385 byte (curl 28 Nov 2026, HTTP 200). CSS 1 file: main.css 258.868 byte, total 258.866 karakter (+ cookieconsent.css CDN library, bukan CSS situs).
- 14 &lt;video&gt;, 0 &lt;iframe&gt;, 0 &lt;img&gt;, 0 &lt;h1&gt;, 0 &lt;h2&gt;, 0 USD di HTML mentah.
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## 12. PERBEDAAN & BATASAN
- Raw vs browser: 14 &lt;video&gt; (class "videogif", playsinline autoplay loop muted, mp4) di HTML mentah vs 0 elemen video di struktur browser — reel dibangun sebagai panel berlabel, bukan video. Daftar file mp4 mentah (nama file saja, bukan konten): mpeg-4-movie.mp4, 01-2-1-gekleurde-postlijn-loop.mp4 / postnlthumb.mp4, instagram_motion-identity-system_logo_1920x1080.mp4, modify_website-header_16-9-hand.mp4, homepage-header-utah50-d-.mp4.mp4, homepage-header-entropy-d.mp4, homepage-header-nsj-d.mp4, league-of-legends_website-header_16-9-hand.mp4, demo_website-header_16-9-hand.mp4, homepage-header-googlesans-d.mp4, cover-case.mp4 / ns22thumb.mp4, fabric_1920x1080-hand-2.mp4, homepage-header-vma-2022-d.mp4, homepage-header-into-d.mp4.
- Halaman 404 adalah browser error page — TIDAK ADA 404 bermerek situs yang bisa direplika; string internal Chrome tidak dibangun sebagai konten situs.
- Sub-page dibaca hanya di atas, sesuai instruksi — konten di bawah atas /about dan /contact tidak di-scroll.
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 11. (Koreksi Agot: R9 "urutan reel berubah setelah reload" bukan timing fact — perubahan urutan antar load tidak menjawab pertanyaan durasi/mekanisme; R7 "0 <img> di HTML mentah" juga bukan timing fact.)
