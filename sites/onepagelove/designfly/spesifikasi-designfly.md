# Spesifikasi — Folio System West (batch 217, #1081)

Situs: https://foliosystemwest.example (www https://foliosystemwest.example redirect ke apex https://foliosystemwest.example). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: latar putih, dua kolom — panel kiri intro (sticky) + galeri kerja kanan yang di-scroll; TIDAK ADA elemen heading sama sekali (no H1–H6 di kedua varian); semua baris display dibangun sebagai teks biasa, index H1 count 0. Logo "Folio System West™", dark-mode switch, tombol "Book a Call" (hitam) + "Send Email" (putih), carousel testimoni 9 slide (nama saja), harga Varian A From $3,000/m / $6,000/m / $12,000/m, layanan Product Design / Webflow / Web Design / Branding, "What our clients say.", "Work with us", tombol "Back to top" (TANPA footer); TANPA email/alamat/telepon.
- DUA VARIAN homepage dalam satu sesi: build = Varian A (pertama terlihat); Varian B dicatat LENGKAP di §12 saja.
- Semua 5 sub-halaman (/pricing, /about, /blog, /contact, /careers) 404: H1 "Page not found" + "The page you are looking for doesn't exist or has been moved." + "Go home".
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0. Gambar mentah: 45 `<img>`.

## §2 Struktur halaman
- `index.html` — homepage Varian A.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 yang sama.
- `style.css`, `script.js` — gaya + carousel testimoni (auto-advance 10 detik) + dark-mode toggle + back-to-top.

## §3 Homepage (Varian A)
- Logo "Folio System West™" + dark-mode switch (kanan atas); panel kiri fixed (sticky) sementara galeri kanan di-scroll.
- "We are a design studio focused on creating digital products and experiences." (teks biasa); ringkasan: studio membuat produk dan pengalaman digital, bekerja dengan klien dari startup sampai enterprise, menawarkan product design, web design, Webflow development dan branding.
- Tombol "Book a Call" / "Send Email".
- "Pricing" (teks biasa); "From $3,000/m"; "From $6,000/m"; "From $12,000/m"; "A monthly subscription for unlimited design requests."
- "The services we offer." (teks biasa); "Product Design"; "Webflow"; "Web Design"; "Branding"; deskripsi layanan listing-only dan tidak tercatat — tidak dibangun.
- "What our clients say." (teks biasa); carousel testimoni 9 slide — nama SAJA: 1 Jared Goeller (Co-founder, Maximus); 2 Bryce Edwards; 3 Alexander Jay; 4 Patrick Tobler (Founder, NMKR); 5 TIDAK tertangkap; 6 José Rodriguez (Founder, Creations); 7 João Bernardo; 8 TIDAK tertangkap; 9 Andrew Tiburca. Teks kutipan tidak terverifikasi — panel catatan.
- "Work with us" (teks biasa); "We're always happy to hear about new projects. Book a call and tell us about yours."
- Galeri kanan: 31 gambar; 8 caption Varian A yang SEEN dibangun sebagai panel berlabel: "The ultimate AI chat app for iOS, Android and Web.", "Discover, create, and share family stories.", "Discover new music with an AI app.", "A Webflow website for an accounting software startup.", "The AI-generated website for the Webflow conference.", "The first crypto payment card in the UK.", "Your all-in-one solution for your crypto assets.", "The ultimate online casino for crypto enthusiasts."; hero image panel: product dashboard (pada load berikutnya, board "Projects" Allagi music project-manager). Panel catatan: galeri berisi 31 gambar, sisanya tidak teridentifikasi satu per satu.
- "Back to top" (tombol, kanan bawah). TANPA footer; TANPA email/alamat/telepon.
- First load: logo + hero sempat pending (4 pending), area putih kosong sampai ter-decode; 0 unavailable.

## §4 Sub-halaman
- Semua 5 sub-halaman 404 yang sama: H1 "Page not found" (SEEN, satu-satunya heading di listing), "The page you are looking for doesn't exist or has been moved." (SEEN), link "Go home" (SEEN). Halaman putih kosong, tanpa gambar/navigasi/copy lain. Tab title: "404 - Page not found".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0. Gambar mentah: 45 `<img>` (dibangun sebagai panel berlabel).
- Carousel testimoni maju otomatis (9 slide, interval 10 detik terukur di HTML mentah: data-delay="10000", data-autoplay="true", data-easing="ease"). Panel kiri tetap terlihat saat scroll (sticky, terverifikasi di CSS: .home__aside position:sticky; top:0; height:100vh). Gambar galeri muncul saat di-scroll (tanpa durasi terukur).

## §6 Warna dan tipografi (terukur dari terminal)
- Font: Inter, Helvetica Neue, La Belle Aurore (cursive), Courier Prime.
- Warna: latar #fff; teks #1a1a1a / #000; aksen abu #f0f2f4.
- Breakpoint: max-width 479px / 767px / 991px. `prefers-reduced-motion: reduce` TIDAK ADA.

## §7 Animasi — ringkasan
- Keyframes (1): spin (lightbox spinner 0,8s linear infinite).
- Carousel: auto-advance 10 detik, easing ease (data-delay="10000", data-autoplay="true").
- View transition: theme-fade 500ms ease; theme-knob (dark-mode switch) 250ms cubic-bezier(0.65,0,0.35,1).
- Transisi: background-color .1s, all .3s/.2s, box-shadow .4s, opacity 1.5s (.waitlist-container, fixed bawah), opacity 1s ease-in-out, border-color .3s.
- Easing tersering: linear (15×), ease (11×).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Carousel testimoni auto-advance (data-delay="10000", data-autoplay="true") | 10 detik | ease | Terverifikasi |
| 2 | spin .w-lightbox-spinner 0.8s linear infinite | 0,8 detik | linear | Terverifikasi |
| 3 | theme-fade 500ms ease (view transition) | 0,5 detik | ease | Terverifikasi |
| 4 | theme-knob (dark-mode switch) 250ms cubic-bezier(0.65,0,0.35,1) | 0,25 detik | cubic-bezier(0.65,0,0.35,1) | Terverifikasi |
| 5 | .waitlist-container fixed bawah, opacity 1.5s | 1,5 detik | ease (default, tidak dinyatakan) | Terverifikasi |
| 6 | .home__aside position:sticky (panel kiri tetap terlihat saat scroll) | position:sticky (terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 7 | 0 <video> di HTML mentah | 0 <video> di HTML mentah | 0 <video> di HTML mentah | Terverifikasi |
| 8 | Gambar galeri muncul saat scroll (tanpa durasi terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 9 | Varian B (konten berubah antar load, tanpa durasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | Gambar pending saat first load (tanpa durasi) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=7, B=3, X=0. Filled: 14/20.

## §9 Media
- Video: 0 di HTML mentah; 0 di listing. Iframe: 0. Gambar mentah: 45 `<img>` (dibangun sebagai panel berlabel).

## §10 Testimoni
- Nama SAJA (7 tertangkap): Jared Goeller (Co-founder, Maximus), Bryce Edwards, Alexander Jay, Patrick Tobler (Founder, NMKR), José Rodriguez (Founder, Creations), João Bernardo, Andrew Tiburca. Slide 5 dan 8 TIDAK tertangkap — tidak dikarang. Teks kutipan tidak terverifikasi — panel catatan "quote text not verified".

## §11 Harga
- Varian A (build): From $3,000/m, From $6,000/m, From $12,000/m. Varian B (§12 saja): Sprint $1K/week, Monthly $3K/month.

## §12 Catatan dan perbedaan
- **Varian B (dicatat LENGKAP di sini saja, TIDAK dibangun di HTML):** intro "Folio System West is an independent design studio helping early-stage startups craft premium, investor-ready product experiences."; "Sprint - $1K / week"; "Monthly - $3K / month"; "Start with a sprint, and your $1K counts toward your first month."; "Book a Call"; "Send Email". Ringkasan Varian B: studio independen membantu startup tahap awal membuat pengalaman produk premium yang siap investor, bekerja dalam sprint mingguan atau bulanan untuk dukungan berkelanjutan, setiap proyek mencakup design system komprehensif yang dapat dipakai tim klien atau AI agent, update setiap 2 hari kerja.
- **Galeri Varian B (31 alt text, dalam urutan listing; 1–2 SEEN di screenshot atas, 3–31 listing-only; dicatat di sini saja):** 1 "Music project manager app showing a projects list grouped by status"; 2 "Collaborator chat widget with song tabs and a shared mix file"; 3 "Close-up of the projects list with the collaborator chat button"; 4 "Music project manager inbox with mentions, comments and a track feedback thread"; 5–6 "Song detail page with waveform comments, tasks and collaborators" (dua gambar); 7 "Three screens of an AI agent task app: active tasks, an agent prompt sheet and a voice assistant view"; 8 "Auto repair shop job board with job cards by stage and a technician schedule timeline"; 9 "Job board timeline components: vehicle job bars, a waiting for parts state and the current time marker"; 10 "Close-up of the repair shop schedule timeline with vehicle jobs by technician"; 11 "Workflow automation builder with trigger, condition and action steps for job cards"; 12 "Three screens of a music discovery app: discover, save playlist and playlists"; 13 "Playlist folder icon holding album artwork"; 14 "Hand holding a phone showing the music discovery screen"; 15 "PineConnector dashboard showing webhook connections and recent trading signals"; 16 "Three screens of an AI music creation app: start recording, recording in progress and pick your sound"; 17 "Recording controls with a timer and record button"; 18 "Hand holding a phone showing the voice recording screen"; 19 "Allagi music website with an album player and track carousel"; 20 "Allagi music website on mobile playing Moving On, with an Open in Spotify button"; 21 "Allagi music website on a tablet"; 22 "Meal planning app home screen in three color themes, with nutrition score and daily meals"; 23 "Meal planning app nutrition score with carbs, protein and fat"; 24 "Meal schedule with breakfast and snack entries and bottom navigation"; 25 "Meal planning app landing page with hero headline and phone mockup"; 26 "Bible reading app on a foldable phone showing Matthew chapter 1 across two pages"; 27 "Three screens of a video journal app: welcome, camera capture and video trim"; 28 "Video trim timeline with clip handles"; 29 "Camera capture controls with zoom, record and video mode buttons"; 30 "Family stories app onboarding and phone verification screens"; 31 "Men's health website hero with a vitals chart and AI assistant panel".
- **Redirect:** https://foliosystemwest.example redirect ke apex https://foliosystemwest.example (www dihapus). Tab title homepage: "Folio System West™ — Design Studio".
- **Raw HTML (terminal):** 0 H1, 0 H2, 0 H3 di HTML mentah; 0 tag `<video>`; 0 `<iframe>`; 45 `<img>`; 0 literal "USD".
- **Perubahan konten antar load:** homepage menampilkan dua varian dalam satu sesi (Varian A dulu, lalu Varian B setelah mengunjungi lima sub-halaman 404, terkonfirmasi tidak berubah pada reload berikutnya) — copy dan harga di atas bersifat load-dependent, bukan satu halaman stabil. Menunggu verifikasi Moy.
- **Nama testimoni slide 5 dan 8** tidak tertangkap karena carousel berputar otomatis dan kontrolnya tidak diklik — tidak dikarang.
- **§8A counts:** V=7, B=3, X=0. Filled: 14/20.
