# Spesifikasi — Bramble Labs Digital (batch 246, #1228)

Situs: https://bramblelabsdigital.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK — Gatsby).

## §1 Ringkasan
- Homepage: https://bramblelabsdigital.example — judul tab "Bramble Labs Digital Firm | Bramble Labs Digital". Tidak ada redirect.
- Panel pemblokir SEEN di beranda: banner/modal cookie — dialog di tengah berjudul "Consent Desk banner" dengan heading "You control your data" dan string persis singkat "Decline all", "Accept all" dan "Show details", plus toggle "Necessary" bertanda "Always Active". Ia pertama muncul setelah sekitar empat sampai lima langkah scroll 0,7 layar, lalu tetap fixed di tengah, meredupkan halaman di belakangnya dan menutupi tengah area footer. Ia tidak ditutup, sesuai instruksi. Ia muncul lagi segera setelah reload.
- Tidak ada sign-in wall, pop-up atau modal lain, dan tidak ada bot check yang SEEN di keenam halaman.
- Yang tetap menempel saat scrolling: navigasi atas (tautan "Expertise", "People", "Career", "Contact", "Regulatory", putih samar di kanan atas) tetap di atas di setiap screenshot beranda; label vertikal "Scroll" di kiri bawah juga tetap; setelah muncul, modal cookie tetap fixed di tengah.
- Scrolling bekerja: tujuh langkah 0,7 layar menggerakkan halaman melewati hero, seksi people, expertise, values dan career ke area footer. Home bekerja: tekan Home sekali kembali ke atas (foto hero lalu terlihat lagi). Reload bekerja: halaman di-reload sekali ke URL dan judul yang sama.
- H1: teks persis "In good company" — listing-only di paling atas (tidak terlihat di screenshot atas), SEEN setelah scroll 0,7 layar pertama, sebagai heading serif gelap besar di kiri.
- Sub-copy, DIRINGKAS: copy di samping H1 menampilkan firma sebagai firma hukum komersial Kestland independen terkemuka yang bekerja secara global, dengan pendekatan personal dan berpusat pada klien, dan menjelaskan klien, keahlian, dan reputasinya.
- Heading dalam urutan halaman (level, SEEN vs listing-only): H1 "In good company" — SEEN (setelah scroll pertama); H2 "Our people" — listing-only (tidak pernah terlihat di screenshot mana pun; area seksinya tetap abu-abu kosong); H2 "Expertise" — SEEN; H2 "Our values" — listing-only (teks headingnya tidak pernah terlihat; hanya teks bodinya yang berawal "When you are in, you are in" yang SEEN); H2 "Career" — SEEN, dengan baris "A different kind of law firm." dan tautan "Read more"; H2 "Bramble Labs Digital Firm" (brand footer) — listing-only; H3 "Contact details" — SEEN sebagian di tepi footer; H3 "Stay in touch" — listing-only. H3 lain di listing berasal dari dialog cookie (mis. "Consent Desk", "You control your data", "Necessary", "Functional", "Statistics", "Marketing", "About cookies", "About the service").
- Produk/layanan unggulan, nama persis: ini firma hukum, bukan toko. Area keahlian SEEN sebagai daftar adalah "Shipping", "Offshore and Energy", "Corporate and Commercial", "Dispute Resolution" dan "International Sanctions". Harga: tidak ada — tidak ada harga yang diamati di beranda maupun sub-halaman mana pun.
- NAMA testimoni saja: tidak ada — tidak ada testimoni yang diamati, sehingga tidak ada teks testimoni yang dikutip.
- Detail kontak footer sebagai string persis (listing-only, karena modal cookie menutupi footer secara visual saat tercapai): "Harbour Row 24, 2., KS-1260 Varnholm K", "Reg. no. 00 00 05 48", "T +00 55 01 19 00", "E hello@bramblelabsdigital.example", "Bramble Labs Digital Firm", dengan tautan footer "Privacy policy", "Legal notices", "Cookie preferences" dan "Consent Desk", dan tautan sosial bernama LinkedIn, Instagram dan Facebook.
- Jumlah video dan iframe dari listing halaman: beranda — 0 video, 0 iframe.
- Gerakan/animasi yang diamati, TANPA menebak durasi: tidak ada gerakan video atau carousel yang diamati. Foto hero dimuat terlambat (abu-abu kosong di awal, terlihat setelah scrolling/Home/reload), dan beberapa gambar dan heading seksi tetap abu-abu kosong saat scrolling, konsisten dengan pemuatan lambat dan/atau perilaku scroll-reveal, tapi tidak ada durasi yang diukur atau diperkirakan. Label "Scroll" tidak terlihat bergerak.
- Kegagalan pemuatan / area kosong: saat pertama dimuat 0 gambar ter-decode dan 1 pending (hero); selama scrolling 1–4 gambar dilaporkan pending pada satu waktu, termasuk area potret (560 × 818) di seksi people dan area gambar besar (704 × 654 dan 1036 × 986) di seksi expertise/values, yang tetap abu-abu kosong. Hanya satu gambar (foto rak buku) yang dilaporkan ter-decode selama scroll. Tidak ada pesan error gambar yang terlihat.
- Varian setelah reload: URL dan judul yang sama; modal cookie langsung ada di atas (sebelumnya baru muncul setelah beberapa langkah scroll); foto hero waterfront kini ter-decode dan terlihat di belakang modal, padahal saat pertama dimuat hero abu-abu kosong; navigasi, logo dan layout lainnya sama.

## §2 Struktur halaman
- `index.html` — beranda (navigasi fixed + hero abu-abu pucat + H1 "In good company" + Our people + Expertise + Our values + Career + footer + modal cookie).
- `pricing.html` — halaman 404 polos (H1 "404 - Page not found" SEEN; judul tab kosong).
- `about.html` — H1 "Regulatory" listing-only + firma Kestish LLP + pengacara disertifikasi Kestish Justice Department + bagian dari Kestish Bar and Law Society + terdaftar di Kestish Supervisory Board (URL akhir /about/).
- `blog.html` — halaman 404 polos (H1 "404 - Page not found" SEEN; judul tab kosong).
- `contact.html` — halaman 404 polos (H1 "404 - Page not found" SEEN; judul tab kosong).
- `careers.html` — halaman 404 polos (H1 "404 - Page not found" SEEN; judul tab kosong).
- `style.css` — gaya (navigasi fixed; hero abu-abu; modal cookie fixed di tengah).
- `script.js` — catatan.

## §3 Homepage
- Bagian atas seperti SEEN: hero abu-abu pucat fullscreen dengan logo segel bundar di tengah bertuliskan "Bramble Labs Digital FIRM", "H", "INTERNATIONAL COMMERCIAL LAWYERS", navigasi kanan atas putih samar, dan label vertikal "Scroll" di kiri bawah. Saat pertama dimuat foto hero belum ter-render (abu-abu kosong, gambar dilaporkan pending); setelah Home/reload foto waterfront gedung kaca modern SEEN di belakang modal cookie.
- H1: "In good company" (SEEN setelah scroll pertama; listing-only di paling atas).
- Ringkasan: firma hukum komersial Kestland independen terkemuka yang bekerja secara global, dengan pendekatan personal dan berpusat pada klien (lihat §1).
- Heading dalam urutan halaman (SEEN kecuali dicatat listing-only): H1 "In good company"; H2 "Our people" (listing-only, area abu-abu kosong); H2 "Expertise"; H2 "Our values" (listing-only; teks bodi "When you are in, you are in" SEEN); H2 "Career" + "A different kind of law firm." + "Read more"; H2 "Bramble Labs Digital Firm" (brand footer, listing-only); H3 "Contact details" (SEEN sebagian); H3 "Stay in touch" (listing-only).
- Produk/layanan: "Shipping", "Offshore and Energy", "Corporate and Commercial", "Dispute Resolution", "International Sanctions" (SEEN); tidak ada harga.
- Footer (listing-only): "Harbour Row 24, 2., KS-1260 Varnholm K"; "Reg. no. 00 00 05 48"; "T +00 55 01 19 00"; "E hello@bramblelabsdigital.example"; "Bramble Labs Digital Firm"; "Privacy policy", "Legal notices", "Cookie preferences", "Consent Desk"; LinkedIn, Instagram, Facebook.
- Modal cookie: "Consent Desk banner" + "You control your data" + "Decline all" / "Accept all" / "Show details" + "Necessary" — "Always Active" (SEEN; tidak pernah ditutup).
- Varian setelah reload: modal cookie langsung ada di atas; foto hero waterfront kini ter-decode dan terlihat di belakang modal; navigasi, logo dan layout lainnya sama.

## §4 Sub-halaman
- /pricing: H1 SEEN "404 - Page not found" di halaman putih polos; tidak ada konten, navigasi atau footer lain yang terlihat. Tidak ada fakta pricing di URL ini.
- /about (URL akhir https://bramblelabsdigital.example): H1 "Regulatory" — listing-only, tidak SEEN di screenshot atas. Atas seperti SEEN adalah hero abu-abu yang sama dengan logo segel di tengah, navigasi kanan atas dan label "Scroll". Fakta kunci di atas, listing-only: firma digambarkan sebagai Kestish limited liability partnership (LLP), pengacaranya disertifikasi oleh Kestish Justice Department, firma bagian dari Kestish Bar and Law Society, dan terdaftar di Kestish Supervisory Board; halaman juga menyebut aturan Kestish Bar and Law Society tentang konflik kepentingan.
- /blog: H1 SEEN "404 - Page not found" di halaman putih polos; tidak ada konten lain yang terlihat.
- /contact: H1 SEEN "404 - Page not found" di halaman putih polos; tidak ada konten lain yang terlihat.
- /careers: H1 SEEN "404 - Page not found" di halaman putih polos; tidak ada konten lain yang terlihat. Untuk setiap halaman 404, jumlah video 0 dan iframe 0 dari listing halaman; /about juga 0 video dan 0 iframe.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 9 `<img>` di HTML mentah.
- Gerakan: tidak ada gerakan video atau carousel yang diamati. Foto hero dimuat terlambat; beberapa gambar dan heading seksi tetap abu-abu kosong saat scrolling (pemuatan lambat dan/atau scroll-reveal), tapi tidak ada durasi yang diukur atau diperkirakan. Label "Scroll" tidak terlihat bergerak.
- Loading: saat pertama dimuat 0 gambar ter-decode dan 1 pending (hero); selama scrolling 1–4 gambar dilaporkan pending, termasuk area potret (560 × 818) dan area gambar besar (704 × 654 dan 1036 × 986) yang tetap abu-abu kosong; hanya satu gambar (foto rak buku) yang dilaporkan ter-decode selama scroll.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: a book serif (serif) + a humanist sans (sans) + a second sans + an old-style serif fallback (font-family:a book serif,serif; font-family:Open sans,sans-serif).
- Warna token: teks utama #262523; putih hsla(0,0%,100%,.2) untuk navigasi (blur 30px); abu #e8e8e6 (latar).
- Elemen utama: `.navigation` position:fixed, height 88px; `.navigation__inner { max-width:1280px }`; `.navigation--top { transition:opacity 3s ease-in-out }`; `.navigation__bar { position:absolute; bottom:0; height:3rem }`.

## §7 Animasi — ringkasan
- Animasi terukur (CSS): indication 3s infinite (indikasi "Scroll"); keyframes hide, indication, show.
- Transisi: .2s ease-in; height .4s ease-in-out; left .8s ease-in-out; opacity .25s linear; opacity 3s ease-in-out; top .4s ease-in-out; transform .2s ease-in-out; transform .3s ease-in-out, background-color .3s ease-in-out, backdrop-filter .3s ease-in-out; transform .8s ease-in-out.
- Easing tersering: ease-in-out ×18; ease-in ×4.
- prefers-reduced-motion: TIDAK ADA (0 penyebutan di CSS).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Navigasi fixed (.navigation) | tidak berlaku (position:fixed, terverifikasi di CSS) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 2 | Modal cookie fixed di tengah (teramati di browser) | tidak tercatat (modal cookie fixed di tengah teramati di browser; tidak ada aturan position modal di CSS yang diambil) | tidak tercatat | Belum terverifikasi |
| 3 | Indikasi "Scroll" (indication 3s infinite) | 3 detik (animation:indication 3s infinite, terverifikasi di CSS) | tidak tercatat | Terverifikasi |
| 4 | Transisi opacity 3s ease-in-out (navigation--top) | 3 detik (transition:opacity 3s ease-in-out, terverifikasi di CSS) | ease-in-out | Terverifikasi |
| 5 | Transisi left .8s ease-in-out | 0,8 detik (transition:left .8s ease-in-out, terverifikasi di CSS) | ease-in-out | Terverifikasi |
| 6 | Transisi transform .3s ease-in-out | 0,3 detik (transition:transform .3s ease-in-out, terverifikasi di CSS) | ease-in-out | Terverifikasi |
| 7 | Transisi opacity .25s linear | 0,25 detik (transition:opacity .25s linear, terverifikasi di CSS) | linear | Terverifikasi |
| 8 | 0 `<video>` di listing dan di HTML mentah | tidak berlaku (0 video di listing dan 0 di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | 0 `<iframe>` di listing | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 10 | prefers-reduced-motion di CSS | TIDAK ADA (0 penyebutan di CSS) | tidak berlaku (tidak ada aturan motion terkurangi) | Terverifikasi |

§8A counts: V=8, B=2, X=0. Filled: 15/20.

## §9 Media
- Video: 0 di listing; 0 di HTML mentah. Iframe: 0 di listing; 0 di HTML mentah. Gambar: 9 `<img>` di HTML mentah.
- Area kosong: hero abu-abu kosong saat pertama dimuat; area potret (560 × 818) dan area gambar besar (704 × 654 dan 1036 × 986) tetap abu-abu kosong selama scroll.

## §10 Testimoni
- Tidak ada — tidak ada testimoni yang diamati, sehingga tidak ada teks testimoni yang dikutip.

## §11 Harga
- Tidak ada harga yang diamati di beranda maupun sub-halaman mana pun.
- Tidak ada literal "USD" di HTML mentah (0 penyebutan).

## §12 Perbedaan dan catatan
- Raw vs browser — H1: mentah ×1 ("In good company"), listing ×1 — sama.
- Raw vs browser — video: mentah 0, listing 0 — sama.
- Raw vs browser — iframe: mentah 0, listing 0 — sama.
- Footer tidak dapat diamati sepenuhnya secara visual: modal cookie menutupi tengah halaman saat footer tercapai, sehingga detail kontak footer dilaporkan dari listing halaman saja.
- Beberapa gambar dan heading beranda ("Our people" dan "Our values", dan gambar expertise) tidak pernah ter-render secara visual selama scroll; mereka tetap abu-abu kosong dengan gambar dilaporkan pending.
- /pricing, /blog, /contact dan /careers adalah halaman 404 polos dengan judul tab kosong.
- Di /about, H1 "Regulatory" dan teks bodinya listing-only (hanya hero/logo/navigasi yang terlihat di screenshot atas).
