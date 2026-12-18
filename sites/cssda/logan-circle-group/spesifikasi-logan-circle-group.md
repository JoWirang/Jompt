# Spesifikasi — Solstice Works Prime (batch 253, #1263)

Situs: https://solsticeworksprime.example → https://solsticeworksprime.example Observasi visual 30 Nov 2026; inspeksi terminal 30 Nov 2026 (OK, https://solsticeworksprime.example).

## §1 Ringkasan
- Agensi konsultan + kreatif politik Amerika ("The Agency That Fights for American Families"). SEMUA path di-redirect dari solsticeworksprime.example ke solsticeworksprime.example.
- Splash/loader fullscreen di SETIAP load halaman dan navigasi ("DO NOT TRACK" TIDAK menutupnya — label berubah jadi "TRACKING OFF", splash tetap ada). H1 beranda frasa akhirnya BEROTASI (Veterans / The American Dream / America First; judul tab "American Families").
- Beranda: hero + carousel cases drag horizontal (14 H2, hanya "Fathers Wanted" terlihat di layar) + capabilities (6 layanan) + creed + CTA footer. /pricing, /about, /blog, /careers adalah 404 ("No way through."). /contact halaman nyata (formulir + reCAPTCHA).
- Tidak ada harga, tidak ada alamat pos, tidak ada testimoni. Footer: tel "202.656.1494", email "hello@solsticeworksprime.example", copyright "© Solstice Works Prime LLC — ALL RIGHTS RESERVED."

## §2 Struktur halaman
- `index.html` — beranda (panel splash + header + menu inline + hero H1 berputar + cases carousel + capabilities + creed + footer CTA).
- `pricing.html`, `about.html`, `blog.html`, `careers.html` — halaman 404 identik (panel splash + header + H1 "No way through." + "The page you're looking for moved or doesn't exist." + "Back Home"; TANPA footer).
- `contact.html` — H1 "Tailored service, wherever you're located." + 2 kalimat + tel + email + panel foto malam DC/Capitol + formulir (Name*, Email*, Organization*, Role*, Message*, "SEND MESSAGE") + panel iframe reCAPTCHA + footer.
- Navigasi header: logo "Solstice Works Prime" (kiri atas), hamburger "Toggle Menu" (kanan atas). Menu inline: HOME, CASES, CAPABILITIES, CREED, CONTACT.

## §3 Homepage
- Splash: latar off-white pucat, logo "Solstice Works Prime" hitam besar di tengah, teks "THIS SITE USES SOUND AND COOKIES TO ENHANCE YOUR EXPERIENCE" + kontrol "LEARN MORE" dan "DO NOT TRACK".
- Hero: H1 "The Agency That Fights for Veterans" (load pertama) — frasa akhir berputar: "The Agency That Fights for The American Dream", "The Agency That Fights for America First". Judul tab memakai "American Families". Grafik lingkaran tumpang-tindih besar di belakang hero. Baris: "Hands-on consulting and bespoke creative solutions for a better America."
- Heading SEEN: H1 (3 varian frasa); H2 "Fathers Wanted" (di atas foto pria dengan anjing di carousel cases); H2 "One message away from delivering your best campaign yet." (footer CTA).
- Heading listing-only (carousel cases, masing-masing diulang 4× di listing, tidak terlihat di layar): H2 "Defend American Education", "Dinner Table Economics", "The Right Fight For Our Future", "Stop Washington's War On Natural Gas", "Protecting Parents' Rights", "Empowering Teachers", "Saving The Senate", "Stand With Us Against Antisemitism", "Stopping the MTA Bailout", "Protect Our Children", "Defend the Second Amendment", "Fight Back Against Cancel Culture", "Let Kids Be Kids".
- Teks display (level tidak terkonfirmasi): "With a wide range of expertise, we turn your challenges into triumphs." dan "Fueled by a commitment to serve American Families."
- Kapabilitas: "General Consulting", "Digital Strategy", "Direct Mail & Text Messaging", "Event Management", "Video Production", "Crisis Management".
- Creed: tautan/tombol "OUR CREED"; kolase foto + pill "SCROLL"; carousel cases pill "DRAG"; footer pill "LET'S TALK".
- Footer: tautan HOME, CASES, CAPABILITIES, CREED, CONTACT + ikon sosial (X, Instagram, LinkedIn); tel "202.656.1494"; email "hello@solsticeworksprime.example"; copyright "© Solstice Works Prime LLC — ALL RIGHTS RESERVED."; alamat pos TIDAK ADA.
- Pengikut kursor bundar kecil terlihat di screenshot dengan pill konteks ("DRAG", "SCROLL", "LET'S TALK") — mengikuti posisi kursor/scroll, bukan tetap di satu tempat.

## §4 Sub-halaman
- /pricing, /about, /blog, /careers: halaman 404 yang sama — H1 "No way through.", "The page you're looking for moved or doesn't exist.", "Back Home". Tidak ada konten pricing/about/blog/careers. Halaman 404 tidak menampilkan footer di viewport; hanya header, H1, kalimat penjelasan, dan "Back Home".
- /contact: halaman nyata — H1 "Tailored service, wherever you're located.", "We meet you where you are and operate as a united team from day one.", "Let's make great things happen — together.", tel 202.656.1494, email hello@solsticeworksprime.example, formulir (label "Name*", "Email*", "Organization*", "Role*", "Message*"; tombol "SEND MESSAGE"; iframe reCAPTCHA di listing — tidak ada checkbox yang terlihat), foto malam DC/Capitol full-bleed, footer yang sama dengan beranda. Sebuah "95" yang menyimpang muncul di listing halaman ini tetapi tidak terlihat di layar — tidak dibangun.
- Judul tab: beranda "Solstice Works Prime | The Agency That Fights for American Families"; /pricing, /about, /blog, /careers "Solstice Works Prime | Page Not Found"; /contact "Contact Us | Solstice Works Prime".

## §5 Media dan animasi — ringkasan
- Video: 2 `<video>` di HTML mentah (loader video autoplay loop muted + logo video, keduanya Vimeo progressive); 0 video yang terlihat diputar sebagai konten di listing browser. Iframe: 0 di beranda; 1 di /contact (reCAPTCHA, listing saja). Gambar: 68 `<img>` di HTML mentah.
- Gerakan: splash/loader di setiap load (durasi bervariasi ~15 detik s.d. ~1 menit, tidak di-stopwatch); frasa H1 berputar (interval tidak di-timing); carousel cases drag horizontal (bergerak saat scroll, tanpa auto-advance); transisi halaman — bar vertikal pucat/putih menyapu layar saat navigasi, sebagian menutupi teks halaman baru; scroll-triggered reveal (bagian fade/muncul saat di-scroll). Tidak ada counter beranimasi. Tidak ada marquee.
- Kegagalan: load pertama beranda — screenshot pertama seluruhnya putih kosong sebelum splash logo muncul. Satu layar beranda saat scrolling sebagian besar kosong berlatar pucat dengan hanya grafik lingkaran + teks "Hands-on consulting…" — pita kosong besar, bukan gambar gagal.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "PP Mori" + "Soehne Breit Kraftig".
- Warna token: --color-background #eeede7; --color-black #121212; --color-white #fff; --color-highlight #de204e; --color-black-hover #302f29.
- Ukuran teks tersering di CSS: 4rem (6×), 3.2rem (6×), 2.4rem (6×), 1.4rem (6×), 5.6rem (3×).

## §7 Animasi — ringkasan
- Keyframes: grain (animation: grain 4s steps(10) infinite).
- Easing: --ease-out-cubic cubic-bezier(0.215,0.61,0.355,1) (dominan); --ease-in-out-quart cubic-bezier(0.77,0,0.175,1); --ease-out-quart cubic-bezier(0.165,0.84,0.44,1).
- Transisi: transition-duration 1.2s (37×); transform .8s ease-out-cubic; opacity .4s/.6s/.8s ease-out-cubic; max-height 1s .1s ease-out-cubic.
- Header: aturan position:fixed ada di CSS; observasi browser: header hilang saat scroll ke bawah, muncul lagi saat scroll ke atas (tidak persistently fixed).
- prefers-reduced-motion TIDAK ADA (0 penyebutan).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header (sembunyi saat scroll ke bawah, muncul saat scroll ke atas, teramati di browser; position:fixed + transition transform .8s ease-out-cubic di CSS) | 0,8 detik (transition: transform .8s var(--ease-out-cubic)) | ease-out-cubic (cubic-bezier(0.215,0.61,0.355,1)) | Terverifikasi |
| 2 | Splash/loader fullscreen (hilang setelah tunggu ~15 detik s.d. ~1 menit, bervariasi antar halaman, tidak di-stopwatch) | ~15 detik s.d. ~1 menit (teramati, tidak di-stopwatch) | tidak tercatat | Terverifikasi |
| 3 | Frasa berputar H1 (Veterans → The American Dream → America First; interval tidak di-timing) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Carousel cases drag horizontal (bergerak mengikuti scroll halaman, tanpa auto-advance) | tidak berlaku (terikat posisi scroll) | tidak berlaku (terikat posisi scroll) | Terverifikasi |
| 5 | Transisi halaman (bar vertikal pucat/putih menyapu layar saat navigasi, teramati di browser; transition transform 1.2s ease-out-cubic di CSS) | 1,2 detik (transition-duration: 1.2s, 37× di CSS) | ease-out-cubic (cubic-bezier(0.215,0.61,0.355,1)) | Terverifikasi |
| 6 | Animasi grain (terverifikasi di CSS) | 4 detik (animation: grain 4s steps(10) infinite) | steps(10) | Terverifikasi |
| 7 | Scroll-triggered reveal (teramati di browser; transform translateY(3em) + transition-duration 1.2s di CSS) | 1,2 detik (transition-duration: 1.2s; transition-property: transform) | ease-out-cubic (cubic-bezier(0.215,0.61,0.355,1)) | Terverifikasi |
| 8 | 2 `<video>` di HTML mentah (autoplay, loop, muted, terverifikasi) | tidak berlaku (video autoplay loop muted, terverifikasi di HTML mentah) | tidak berlaku (tidak ada gerakan video yang di-timing) | Terverifikasi |
| 9 | 0 `<iframe>` di HTML mentah | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS (TIDAK ADA — 0 penyebutan, terverifikasi) | tidak berlaku (tidak ada aturan prefers-reduced-motion di CSS, terverifikasi) | tidak berlaku (tidak ada animasi yang diredam) | Terverifikasi |

§8A counts: V=8, B=2, X=0. Filled: 15/20.

## §9 Media
- Video: 2 `<video>` di HTML mentah (loader + logo, autoplay loop muted, Vimeo); 0 video konten yang terlihat di listing browser. Iframe: 0 di beranda; 1 di /contact (reCAPTCHA, listing saja); 0 `<iframe>` di HTML mentah. Gambar: 68 `<img>` di HTML mentah.
- Video loader/logo dibangun sebagai panel splash berlabel (bukan `<video>`); iframe reCAPTCHA dibangun sebagai panel berlabel.

## §10 Testimoni
- Tidak ada testimoni yang terlihat di halaman mana pun. Teks "In Their Own Words" hanya ada di listing halaman — tidak ada bagian testimoni, nama, atau kutipan yang terlihat di layar.

## §11 Harga
- Tidak ada harga di mana pun. /pricing adalah 404.
- Literal "USD" ×0 di HTML mentah.

## §12 Perbedaan dan catatan
- Domain: https://solsticeworksprime.example di-redirect ke https://solsticeworksprime.example untuk semua path — build memakai judul dan konten dari solsticeworksprime.example.
- Raw vs browser — H1: HTML mentah memuat daftar 9 frasa rotasi (American Families, Conservative Values, America First, Our Constitutional Rights, Liberty, The American Dream, Veterans, Hard-working Americans, A Safer America); browser melihat 3 varian (Veterans, The American Dream, America First). Build memakai "Veterans" (load pertama) + panel catatan daftar lengkap — menunggu Moy.
- Raw vs browser — video: mentah 2 `<video>` (loader + logo) vs listing 0 video konten — build memakai panel splash berlabel; menunggu Moy.
- "In Their Own Words" hanya ada di listing — tidak ada bagian testimoni yang dibangun.
- "95" yang menyimpang di listing /contact tidak terlihat di layar — tidak dibangun.
- Menekan Home di bawah beranda TIDAK mengembalikan ke atas — halaman tetap di footer; scroll manual mengembalikan ke atas.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://solsticeworksprime.example — dicek terminal 30 Nov 2026, homepage 97.303 byte, CSS 1 file, total 89.067 karakter (bundle.ea4ceea.css).
- Font: "PP Mori" + "Soehne Breit Kraftig".
- Warna token: --color-background #eeede7; --color-black #121212; --color-white #fff; --color-highlight #de204e.
- Durasi & easing: grain 4s steps(10) infinite; transition-duration 1.2s (37×); transform .8s ease-out-cubic; opacity .4s/.6s/.8s ease-out-cubic; max-height 1s .1s ease-out-cubic; --ease-out-cubic cubic-bezier(0.215,0.61,0.355,1); --ease-in-out-quart cubic-bezier(0.77,0,0.175,1).
- Layout & mobile: aturan position:fixed ada di CSS (beberapa elemen fullscreen); header observasi browser tidak persistently fixed; font-size tersering 4rem / 3.2rem / 2.4rem / 1.4rem.
- Yang BELUM TERAMATI: durasi pasti splash/loader (bervariasi, tidak di-stopwatch); interval rotasi frasa H1; 0 `<iframe>` di HTML mentah (reCAPTCHA di-inject JS).
