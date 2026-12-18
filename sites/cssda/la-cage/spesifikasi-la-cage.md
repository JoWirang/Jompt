# Spesifikasi — Velora 31 (batch 232, #1158)

Situs: https://velora31.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Situs berbahasa Prancis. Banner cookie putih tetap kanan bawah "NOUS RESPECTONS VOTRE VIE PRIVÉE" + "PERSONNALISER" / "TOUT REJETER" / "ACCEPTER TOUT" di sebagian besar halaman (tidak ditutup; menutupi sebagian kartu penawaran + area heading "TON PARTY DES FÊTES"; TIDAK terlihat di tampilan atas setelah reload homepage dan di /contact).
- Header hitam tetap "Velora 31 / BRASSERIE SPORTIVE" + nav "MENU" / "RESTAURANTS" / "OFFRES ET PROMOTIONS" / "CARTES-CADEAUX" / "HORAIRE DES SPORTS" + "COMMANDER" / "RÉSERVER" + "EN".
- H1 SEEN "FAN DE SPORT, BIÈRE, BOUFFE DEPUIS 1984" (listing sentence case — build bentuk SEEN); H2 "Ambiance légendaire" SEEN; H2 "OFFRES EXCLUSIVES AUX MEMBRES" SEEN + 10 H3 penawaran (5 SEEN, 5 listing-only) — harga "$" apa adanya; H2 "TON PARTY DES FÊTES, À Velora 31!" SEEN; H2 "DÉCOUVRE NOS NOUVEAUTÉS" SEEN + 9 item menu musim dingin tanpa harga; H2 "5 BUTS, 8 AILES !" SEEN (penawaran bersyarat, syarat diringkas); H2 "NOUVEAU PAYS, NOUVEAU CONCEPT" SEEN (London, UK); H2 "CE QUI SE PASSE DANS L'VESTIAIRE..." SEEN; H2 "OFFRIR L'EXPÉRIENCE Velora 31" SEEN + "ACHETER MA CARTE-CADEAU" + kartu "$25"; H2 "ON TE VEUT DANS L'ÉQUIPE" listing-only; H2 "METS-Y DE Velora 31" listing-only (area hitam kosong besar di atas footer); H3 "SÉLECTIONNER UN RESTAURANT" listing-only + "Adresse, code postal ou ville" + "UTILISER MA POSITION".
- TANPA testimoni. Footer MERAH TANPA email/telepon/alamat (kolom "Velora 31" / "VIENS NOUS PARLER" + sosial Instagram/Facebook/TikTok/Youtube/LinkedIn + "DEVIENS MEMBRE CLUBCAGE" + "Apple Store" / "Google Play Store" + "MEMBRE DU GROUPE GRANDIO" + tautan kebijakan).
- 0 video, 1 iframe reCAPTCHA (panel). TIDAK ada gerakan yang jelas (karusel penawaran punya kontrol "Précédent" / "Suivant" — durasi tidak terukur); gambar penawaran pending di scroll awal (8 pending, lalu 0).
- /pricing /about /contact /careers 404 yang sama (H1 "ON NE TROUVE PAS TA PAGE!" + H5 "OOPS" + tombol merah "RETOUR"); /blog → /dans-lvestiaire REAL (H1 "Bienvenue dans l'vestiaire" + H5 "FIL D'ACTUALITÉ" + filter + 4 artikel + paginasi "1, 2, …, 9").

## §2 Struktur halaman
- `index.html` — homepage (banner cookie + header hitam tetap + H1 SEEN + H2 "Ambiance légendaire" + 10 penawaran + H2 "TON PARTY DES FÊTES, À Velora 31!" + 9 item musim dingin + H2 "5 BUTS, 8 AILES !" + H2 "NOUVEAU PAYS, NOUVEAU CONCEPT" + H2 "CE QUI SE PASSE DANS L'VESTIAIRE..." + H2 "OFFRIR L'EXPÉRIENCE Velora 31" + H2 "ON TE VEUT DANS L'ÉQUIPE" + H2 "METS-Y DE Velora 31" + area kosong + H3 "SÉLECTIONNER UN RESTAURANT" + footer merah).
- `pricing.html` — 404 (H1 "ON NE TROUVE PAS TA PAGE!" + H5 "OOPS" + "RETOUR").
- `about.html` — 404 yang sama.
- `blog.html` — REAL (H1 "Bienvenue dans l'vestiaire" + H5 "FIL D'ACTUALITÉ" + filter + 4 artikel + paginasi).
- `contact.html` — 404 yang sama (TANPA banner cookie).
- `careers.html` — 404 yang sama.
- `style.css` — gaya (putih, header hitam tetap, footer merah #da291c).
- `script.js` — catatan (tanpa interaksi).

## §3 Homepage
- Banner cookie putih tetap kanan bawah (PERSONNALISER / TOUT REJETER / ACCEPTER TOUT) — tidak ditutup.
- Header hitam tetap: "Velora 31" + nav + COMMANDER / RÉSERVER + EN.
- H1 "FAN DE SPORT, BIÈRE, BOUFFE DEPUIS 1984" SEEN.
- H2 "Ambiance légendaire" SEEN + ringkasan.
- H2 "OFFRES EXCLUSIVES AUX MEMBRES" SEEN + 10 H3 (5 SEEN: "2 STEAKS Frites À 29,99$*", "1$ L'AILE", "WEEK-END BRUNCH", "DÉJEUNER À 2,99 $*", "SOIRÉES MUSICALES"; 5 listing-only: "TIRAGE D'UN VOYAGE AU MATCH DES ÉTOILES", "LE MENU GOURMAND À 19,99 $*", "SURPRISE GOURMANDE À 14,99 $*", "DÉCOUVRE LE MENU 2 POUR 40 $*", "LES MARDIS DEVIENNENT GOURMANDS").
- H2 "TON PARTY DES FÊTES, À Velora 31!" SEEN + ringkasan.
- H2 "DÉCOUVRE NOS NOUVEAUTÉS" SEEN + "LE MENU D'HIVER EST ARRIVÉ" + 9 item (BRISKET FUMÉ, PIZZA DUO, POUTINE DU NORD, LES AILES EN SAUCE BBQ OU BUFFALO, GRATIN DE FRUITS DE MER, COCKTAILS SIGNATURES, POTAGE DE LA SEMAINE, DESSERTS, BOÎTE GOURMANDE).
- H2 "5 BUTS, 8 AILES !" SEEN + ringkasan syarat.
- H2 "NOUVEAU PAYS, NOUVEAU CONCEPT" SEEN + ringkasan (London, UK).
- H2 "CE QUI SE PASSE DANS L'VESTIAIRE..." SEEN + ringkasan.
- H2 "OFFRIR L'EXPÉRIENCE Velora 31" SEEN + "ACHETER MA CARTE-CADEAU" + kartu "$25".
- H2 "ON TE VEUT DANS L'ÉQUIPE" listing-only + ringkasan; H2 "METS-Y DE Velora 31" listing-only.
- Panel area kosong hitam besar di atas footer.
- H3 "SÉLECTIONNER UN RESTAURANT" listing-only + "Adresse, code postal ou ville" + "UTILISER MA POSITION".
- Footer merah: kolom Velora 31 (À PROPOS / EN ÉPICERIE / TRAITEUR ÉVÉNEMENTIEL / 5 BUTS 8 AILES / DANS L'VESTIAIRE / BOUTIQUE / GAGNANTS DE CONCOURS / Velora 31 À L'INTERNATIONAL) / VIENS NOUS PARLER (NOUS JOINDRE / EMPLOIS / DONNER VOTRE OPINION) + sosial + DEVIENS MEMBRE CLUBCAGE + Apple Store / Google Play Store + MEMBRE DU GROUPE GRANDIO; TANPA email/telepon/alamat.
- Panel iframe reCAPTCHA.

## §4 Sub-halaman
- /pricing, /about, /contact, /careers: 404 yang sama — H1 "ON NE TROUVE PAS TA PAGE!" + H5 "OOPS" + tombol merah "RETOUR". Tab title "Velora 31 - Brasserie sportive | Velora 31 - Brasserie sportive".
- /blog: redirect ke /dans-lvestiaire — H1 "Bienvenue dans l'vestiaire" + H5 "FIL D'ACTUALITÉ" + filter TOUT/CONCOURS/PROMOS/NOUVEAUTÉS/Velora 31 À L'INTERNATIONAL/RECETTES/NOURRITURE/SPORTS + 4 artikel dengan judul dan tanggal persis (20 Nov 2026 / 19 Nov 2026 / 03 Nov 2026 / 21 Sept 2026) + paginasi "1, 2, …, 9". Tab title "Articles de blogue | Velora 31 - Brasserie sportive".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; mentah 2 (desktop + mobile, autoplay, muted, loop, playsinline — file Loop-WEB_2880x1620_10s.mp4 / Loop-WEB_1080x1920_10s.mp4). Iframe: 1 di listing (reCAPTCHA); mentah 1.
- Animasi teramati browser: TIDAK ada gerakan yang jelas; karusel penawaran punya kontrol "Précédent" / "Suivant" (durasi tidak terukur); gambar penawaran pending di scroll awal (8 pending, lalu 0).
- Loader: ada elemen `.loader` (spinner, lihat §7) — aktif saat form loading.
- PageDown tidak digunakan (aksi scroll).

## §6 Warna dan tipografi (terukur dari terminal)
- Font: Ciutadella-Regular / Ciutadella-SemiBold (body), Shentox-Bold (heading), Open Sans.
- Warna token: merah `#da291c` (loader border-top + footer); hitam `#000000` (header).
- `prefers-reduced-motion`: tidak ada di CSS (0 aturan).

## §7 Animasi — ringkasan
- Keyframes: grow-line, hide, lg-left-end, lg-play-rotate, lg-play-stroke, lg-right-end, show, shrink-line, spin.
- Loader: `.loader{animation:spin 1.5s cubic-bezier(.725,0,.23,1) infinite; border:4px solid #e4e4e4; border-top-color:#da291c; height:30px; width:30px}` di dalam `.loader-wrapper` (display:none sampai form.loading).
- Animasi lain: show `.25s cubic-bezier(.605,.04,.65,1) .35s both`; hide `.3s cubic-bezier(.005,.765,.505,1) both`; grow-line `.3s ease-out .26s forwards`; shrink-line `.3s ease-in 0s forwards`; spin `4.5s linear infinite`; lg-play-rotate `2s linear .25s infinite`; lg-play-stroke `1.5s ease-in-out .25s infinite`.
- Transisi: `all .25s ease` (15×, tersering); `all .25s ease-in-out` (12×); `all .2s ease-in-out` (9×); `opacity .12s ease-in`; `height .5s ease-in-out`; `all .3s ease`; `all .7s ease`.
- Header: `header{border-bottom:1px solid #0000; padding:23px 0; position:fixed; top:0; transition:background-color .25s ease,border-bottom-color .25s ease; width:100%; z-index:99}` — fixed terverifikasi.
- Cookie banner: teks "NOUS RESPECTONS VOTRE VIE PRIVÉE" TIDAK ada di HTML mentah (JS-rendered consent manager).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Loader `.loader` | 1,5 detik | cubic-bezier(.725,0,.23,1) | Terverifikasi |
| 2 | Animasi show | 0,25 detik | cubic-bezier(.605,.04,.65,1) | Terverifikasi |
| 3 | Animasi grow-line | 0,3 detik | ease-out | Terverifikasi |
| 4 | Animasi spin | 4,5 detik | linear | Terverifikasi |
| 5 | Transisi header | 0,25 detik | ease | Terverifikasi |
| 6 | Transisi umum | 0,25 detik | ease | Terverifikasi |
| 7 | 2 `<video>` di HTML mentah (desktop + mobile, autoplay, muted, loop, playsinline) | 2 `<video>` di HTML mentah (desktop + mobile, autoplay, muted, loop, playsinline) | 2 `<video>` di HTML mentah (desktop + mobile, autoplay, muted, loop, playsinline) | Terverifikasi |
| 8 | 1 `<iframe>` di HTML mentah (reCAPTCHA) | 1 `<iframe>` di HTML mentah (reCAPTCHA) | 1 `<iframe>` di HTML mentah (reCAPTCHA) | Terverifikasi |
| 9 | Tidak ada `prefers-reduced-motion` di CSS (0 aturan) | tidak ada prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | Terverifikasi |
| 10 | Header position:fixed top:0 (terverifikasi di CSS) | position:fixed | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 18/20.

## §9 Media
- Video: 0 di listing; mentah 2 (desktop + mobile, autoplay, muted, loop, playsinline). Iframe: 1 di listing (reCAPTCHA); mentah 1. Gambar mentah: tidak dihitung.

## §10 Testimoni
- Tidak ada bagian testimoni di homepage; tidak ada nama testimoni.

## §11 Harga
- Penawaran (harga "$" apa adanya): "2 STEAKS Frites À 29,99$*", "1$ L'AILE", "DÉJEUNER À 2,99 $*", "LE MENU GOURMAND À 19,99 $*", "SURPRISE GOURMANDE À 14,99 $*", "DÉCOUVRE LE MENU 2 POUR 40 $*"; kartu "$25". 9 item menu musim dingin TANPA harga.

## §12 Catatan dan perbedaan
- **Raw HTML (terminal):** homepage mentah 177.594 byte; CSS 2 file (app.css 309.941 + chunk-vendors.css 31.594), total 341.535 karakter.
- **Raw vs browser — video/iframe:** video mentah 2 (desktop + mobile, autoplay muted loop playsinline, file 10 detik) vs listing 0 — panel video tidak dibangun di homepage karena listing browser 0 video; video mentah dicatat di sini. Iframe 1 = 1 (reCAPTCHA).
- **Raw vs browser — H1:** H1 mentah sentence case "Fan de sport, bière, bouffe depuis 1984" (dengan `<span>`) vs listing browser SEEN all-caps (CSS uppercase) — build memakai bentuk SEEN.
- **Varian:** setelah reload, banner cookie tidak terlihat + heading penawaran tidak ada di listing segera setelah reload (97 vs 135 referensi); bagian penawaran tidak di-scroll ulang.
- **Tab title:** homepage "Velora 31 - Brasserie sportive"; /pricing, /about, /contact, /careers "Velora 31 - Brasserie sportive | Velora 31 - Brasserie sportive"; /blog "Articles de blogue | Velora 31 - Brasserie sportive".
- **Redirect:** /blog → /dans-lvestiaire.
- **§8A counts:** V=10, B=0, X=0. Filled: 18/20.
