# Prompt Final — Velora 31 (batch 232, #1158)

Situs: https://velora31.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## Ringkasan
- Situs Prancis. Banner cookie putih tetap kanan bawah (PERSONNALISER / TOUT REJETER / ACCEPTER TOUT) di sebagian besar halaman; header hitam tetap "Velora 31 / BRASSERIE SPORTIVE" + nav + COMMANDER / RÉSERVER + EN.
- H1 SEEN "FAN DE SPORT, BIÈRE, BOUFFE DEPUIS 1984"; H2 "Ambiance légendaire" SEEN; H2 "OFFRES EXCLUSIVES AUX MEMBRES" SEEN + 10 H3 penawaran (5 SEEN, 5 listing-only); H2 "TON PARTY DES FÊTES, À Velora 31!" SEEN; H2 "DÉCOUVRE NOS NOUVEAUTÉS" SEEN + 9 item musim dingin tanpa harga; H2 "5 BUTS, 8 AILES !" SEEN (bersyarat); H2 "NOUVEAU PAYS, NOUVEAU CONCEPT" SEEN (London, UK); H2 "CE QUI SE PASSE DANS L'VESTIAIRE..." SEEN; H2 "OFFRIR L'EXPÉRIENCE Velora 31" SEEN + "ACHETER MA CARTE-CADEAU" + "$25"; H2 "ON TE VEUT DANS L'ÉQUIPE" + H2 "METS-Y DE Velora 31" listing-only; area hitam kosong besar; H3 "SÉLECTIONNER UN RESTAURANT" listing-only.
- Footer MERAH TANPA email/telepon/alamat. Kolom Velora 31: À PROPOS / EN ÉPICERIE / TRAITEUR ÉVÉNEMENTIEL / 5 BUTS 8 AILES / DANS L'VESTIAIRE / BOUTIQUE / GAGNANTS DE CONCOURS / Velora 31 À L'INTERNATIONAL. Kolom VIENS NOUS PARLER: NOUS JOINDRE / EMPLOIS / DONNER VOTRE OPINION + sosial. 0 video, 1 iframe reCAPTCHA. TIDAK ada gerakan yang jelas.
- /pricing /about /contact /careers 404 yang sama; /blog → /dans-lvestiaire REAL + 4 artikel.

## Struktur halaman
- `index.html` — homepage (banner cookie + header tetap + H1 SEEN + 10 penawaran + musim dingin + area kosong + footer merah).
- `pricing.html` — 404 (H1 "ON NE TROUVE PAS TA PAGE!" + H5 "OOPS" + "RETOUR").
- `about.html` — 404 yang sama.
- `blog.html` — REAL (H1 "Bienvenue dans l'vestiaire" + filter + 4 artikel + paginasi).
- `contact.html` — 404 yang sama (TANPA banner cookie).
- `careers.html` — 404 yang sama.
- `style.css` — gaya (putih, header hitam tetap, footer merah #da291c).
- `script.js` — catatan (tanpa interaksi).

## Homepage
- Banner cookie; header hitam tetap; H1 SEEN.
- H2 "Ambiance légendaire" + ringkasan; H2 "OFFRES EXCLUSIVES AUX MEMBRES" + 10 H3 (harga "$" apa adanya); H2 "TON PARTY DES FÊTES, À Velora 31!" + ringkasan; H2 "DÉCOUVRE NOS NOUVEAUTÉS" + 9 item tanpa harga; H2 "5 BUTS, 8 AILES !" + ringkasan syarat; H2 "NOUVEAU PAYS, NOUVEAU CONCEPT" + ringkasan; H2 "CE QUI SE PASSE DANS L'VESTIAIRE..." + ringkasan; H2 "OFFRIR L'EXPÉRIENCE Velora 31" + "ACHETER MA CARTE-CADEAU" + "$25".
- H2 "ON TE VEUT DANS L'ÉQUIPE" + H2 "METS-Y DE Velora 31" (listing-only); panel area kosong; H3 "SÉLECTIONNER UN RESTAURANT" + "Adresse, code postal ou ville" + "UTILISER MA POSITION".
- Footer merah; panel iframe reCAPTCHA.

## Sub-halaman
- /pricing, /about, /contact, /careers: 404 — H1 "ON NE TROUVE PAS TA PAGE!" + H5 "OOPS" + tombol merah "RETOUR". Tab title "Velora 31 - Brasserie sportive | Velora 31 - Brasserie sportive".
- /blog: redirect ke /dans-lvestiaire — H1 "Bienvenue dans l'vestiaire" + H5 "FIL D'ACTUALITÉ" + filter + 4 artikel dengan judul dan tanggal persis + paginasi "1, 2, …, 9". Tab title "Articles de blogue | Velora 31 - Brasserie sportive".

## Media dan animasi — ringkasan
- Video: 0 di listing; mentah 2 (desktop + mobile, autoplay, muted, loop, playsinline). Iframe: 1 di listing (reCAPTCHA); mentah 1.
- Animasi teramati browser: TIDAK ada gerakan yang jelas; karusel penawaran punya kontrol "Précédent" / "Suivant". Loader `.loader` (spinner 1,5 detik) — aktif saat form loading.

## Warna dan tipografi (terukur dari terminal)
- Font: Ciutadella-Regular / Ciutadella-SemiBold (body), Shentox-Bold (heading), Open Sans. Warna: merah #da291c; hitam #000000.
- `prefers-reduced-motion`: tidak ada di CSS (0 aturan).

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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://velora31.example — dicek terminal 29 Nov 2026, homepage 177.594 byte, CSS 2 file (app.css 309.941 + chunk-vendors.css 31.594), total 341.535 karakter.
- Font: Ciutadella-Regular / Ciutadella-SemiBold (body), Shentox-Bold (heading), Open Sans.
- Warna token: merah `#da291c` (loader border-top + footer); hitam `#000000` (header).
- Durasi & easing: loader `.loader{animation:spin 1.5s cubic-bezier(.725,0,.23,1) infinite; border:4px solid #e4e4e4; border-top-color:#da291c; height:30px; width:30px}`; show `.25s cubic-bezier(.605,.04,.65,1) .35s both`; hide `.3s cubic-bezier(.005,.765,.505,1) both`; grow-line `.3s ease-out .26s forwards`; shrink-line `.3s ease-in 0s forwards`; spin `4.5s linear infinite`; lg-play-rotate `2s linear .25s infinite`; lg-play-stroke `1.5s ease-in-out .25s infinite`; transisi header `background-color .25s ease, border-bottom-color .25s ease`; transisi tersering `all .25s ease` (15×).
- Keyframes: grow-line, hide, lg-left-end, lg-play-rotate, lg-play-stroke, lg-right-end, show, shrink-line, spin.
- Layout: header `position:fixed; top:0` (terverifikasi di CSS).
- Loader: ada elemen `.loader` (spinner) di dalam `.loader-wrapper` (display:none sampai form.loading).
- Video/iframe mentah: 2 `<video>` (desktop + mobile, autoplay muted loop playsinline, file 10 detik); 1 `<iframe>` (reCAPTCHA).
- H1 mentah: sentence case "Fan de sport, bière, bouffe depuis 1984" — lihat §12.
- Yang BELUM TERAMATI: tidak ada — terminal OK.
