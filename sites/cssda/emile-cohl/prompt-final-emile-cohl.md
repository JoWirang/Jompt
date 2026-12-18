# Prompt Final — Vespera East - Virtual Tour (batch 250, #1247)

Situs: https://vesperaeast.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## Ringkasan
- Homepage: https://vesperaeast.example → https://vesperaeast.example (redirect ke host www). Judul tab: "École de dessin Émile Vespera East Lyon: cours de dessin et d'animation 2D / 3D".
- Tidak ada sign-in wall, modal, pop-up, bot check, atau CAPTCHA. Dialog cookie muncul TERLAMBAT — heading "Salut c'est nous... les Cookies !", body "Les cookies nous permettent de vous offrir la meilleure expérience possible sur notre site. Pour en savoir plus, vous pouvez consulter notre politique de cookies.", tombol "Accepter", "Refuser", "Personnaliser"; fixed kiri bawah selama scroll. Tombol bundar biru kecil kiri bawah terlihat bahkan saat dialog belum terbuka. Widget chat "J'aide à trouver l'info ?" fixed kanan bawah, juga terlambat.
- Header TIDAK fixed. Home bekerja; reload bekerja (hanya varian timing — dialog dan widget kembali terlambat muncul). Scrolling 10 langkah ~0,7 layar ke footer.
- H1 halaman: "La grande école du dessin" — SEEN. H1 dialog "Salut c'est nous... les Cookies !" adalah heading DIALOG, bukan H1 halaman (index.html punya 1 H1).
- 7 formasi, TANPA harga. TANPA nama testimoni.
- Footer beranda: "Ecole Vespera East Lyon", "1, rue de la Martinière - 69001 Lyon", "04 78 29 83 01"; "Ecole Vespera East Angoulême", "9 rue du Nil - 16000 Angoulême", "05 45 91 72 72"; "Copyright © Ecole Vespera East 2026". TANPA email di footer.
- KETIDAKSESUAIAN: footer halaman 404/contact memberi alamat/telepon BERBEDA — "1 rue Félix Rollet", "69003 Lyon", "+33 (0)4 72 12 01 01" dan "50 rue du Gond", "16000 Angoulême", "+33 (0)5 54 72 00 01" — footer tiap halaman dibangun dari listing halaman itu sendiri.
- 0 `<video>` beranda; 1 iframe awal, 2 iframe YouTube kemudian (slide 1–2 carousel hero) — lazy-loaded; dibangun sebagai panel berlabel.
- Carousel hero 7 slide (1/7–7/7), konten berganti antar observasi; area kanan hero blank hitam di beberapa screenshot; area proyek mahasiswa blank hitam di satu screenshot; 1 gambar tidak tersedia 619×20 di area berita; gambar pending di footer/kanan atas.
- /pricing /about /blog /careers: 404 (H1 "4 0 4" SEEN sebagai "404" besar, "Désolé, nous n'avons pas trouvé ce que vous cherchiez.", breadcrumb "ECOLE Vespera East > ERREURR 404: PAGE INTROUVABLE" — dieja dengan R ganda seperti terdaftar).
- /contact → /contactez-nous/: H1 "Contactez-nous" SEEN, diterbitkan 20 November 2026, penerimaan "du lundi au vendredi 9h à 12h30 et 13h30 à 17h", Lyon "1 rue Félix Rollet – 69003 Lyon", "+33 (0)4 72 12 01 01", Angoulême "50 rue du Gond – 16000 Angoulême", "+33 (0)5 54 72 00 01"; 2 iframe kontak yang disematkan di bawah atas. TANPA string email di atas.

## Struktur halaman
- `index.html` — beranda (header tidak fixed + carousel hero 7 slide + H1 "La grande école du dessin" + seksi formasi (7 H3) + virtual tour + proyek mahasiswa + berita + footer kampus Lyon/Angoulême + dialog cookie fixed + tombol bundar biru + widget chat fixed; 0 video, 2 panel iframe YouTube berlabel).
- `pricing.html` — 404 (H1 "4 0 4" + "Désolé, nous n'avons pas trouvé ce que vous cherchiez." + breadcrumb "ECOLE Vespera East > ERREURR 404: PAGE INTROUVABLE" + footer alamat Félix Rollet/Gond).
- `about.html` — 404, identik dengan /pricing (H1 "4 0 4").
- `blog.html` — 404, identik dengan /pricing (H1 "4 0 4").
- `contact.html` — /contactez-nous/: H1 "Contactez-nous" + diterbitkan 20 November 2026 + jam penerimaan + dua kampus (Félix Rollet/Gond) + 2 panel iframe kontak berlabel; TANPA string email di atas.
- `careers.html` — 404, identik dengan /pricing (H1 "4 0 4").
- `style.css` — gaya (header tidak fixed; dialog cookie fixed; widget chat fixed).
- `script.js` — catatan (toggle dialog cookie).

## Homepage
- Header (tidak fixed) dengan "Vous êtes ?", logo "EEC / école émile Vespera East", "Français", "Recherche", "Contact", nav "L'école", "Nos Formations", "Projets d'étudiants", "Ressources & métiers", "Actualités", "International", "Salons & JPO", "Admission" + carousel hero 7 slide (1/7–7/7, panah kiri/kanan) + H2 "Showreel des projets de diplômes." (sebagian SEEN) + panel video + H1 "La grande école du dessin" + H2 "Découvrir nos formations" / "Découvrir l'école" / "Voir les actus" + H2 "Nos formations" dengan 7 H3 formasi + H2 "Visite virtuelle" + H2 "Les projets étudiants" dengan 6 H3 proyek + H2 "Toutes les actus" dengan 10 H2 berita + H2 "Le talent, ça s'apprend" + footer H3 "Nos formations" / "Suivez-nous" / "Nos partenaires" + dialog cookie fixed + tombol bundar biru + widget chat fixed.
- 7 formasi tanpa harga; tidak ada testimoni. Footer beranda tanpa email. 0 video, 2 panel iframe YouTube berlabel.

## Sub-halaman
- /pricing, /about, /blog, /careers: masing-masing 404 (H1 "4 0 4" + "Désolé, nous n'avons pas trouvé ce que vous cherchiez." + breadcrumb "ECOLE Vespera East > ERREURR 404: PAGE INTROUVABLE" + footer alamat Félix Rollet/Gond + dialog cookie + widget chat).
- /contact: H1 "Contactez-nous" + diterbitkan 20 November 2026 + penerimaan "du lundi au vendredi 9h à 12h30 et 13h30 à 17h" + Lyon "1 rue Félix Rollet – 69003 Lyon", "+33 (0)4 72 12 01 01" + Angoulême "50 rue du Gond – 16000 Angoulême", "+33 (0)5 54 72 00 01" + 2 panel iframe kontak berlabel + catatan tanpa email.

## Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 1 awal / 2 kemudian di listing (2 embed YouTube); 16 mentah (termasuk GTM noscript). Gambar: 111 `<img>` mentah; 1 tidak tersedia (619×20), 2 pending di listing.
- Gerakan: carousel hero berganti konten antar observasi; carousel proyek/berita berpanah; tidak ada durasi yang dinyatakan/diestimasi.
- Loading: area kanan hero blank hitam di beberapa screenshot; area proyek mahasiswa blank hitam di satu screenshot; 1 gambar tidak tersedia; 2 gambar pending.

## Warna dan tipografi (terukur dari terminal)
- Font: Aleo (serif), Avenir Book, Avenir Next Bold, AvenirNextLTPro-Regular, Lato.
- Warna: token warna spesifik tidak dicatat dari CSS bundle legacy yang diminifikasi (1.243.866 karakter, mayoritas library: iziModal, Plyr, Swiper, Font Awesome, Bootstrap).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Dialog cookie fixed kiri bawah (teramati, tanpa aturan CSS) | tidak tercatat (tetap terlihat saat scroll — teramati langsung, aturan position dialog tidak teridentifikasi di CSS) | tidak tercatat | Belum terverifikasi |
| 2 | Header TIDAK fixed (teramati langsung, tanpa aturan position di CSS) | tidak berlaku (header tidak fixed, terverifikasi) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 3 | Carousel hero auto-advance 7 detik per slide | 7 detik (data-autoplay="7000", terverifikasi di HTML mentah) | ease-out (transition-timing-function Swiper, terverifikasi di CSS) | Terverifikasi |
| 4 | Animasi spinLoading 1s infinite | 1 detik (animation:spinLoading 1s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 5 | Animasi swiper-preloader-spin 1s infinite | 1 detik (animation:swiper-preloader-spin 1s steps(12,end) infinite, terverifikasi di CSS) | steps(12,end) | Terverifikasi |
| 6 | Animasi fa-spin 2s infinite | 2 detik (animation:fa-spin 2s linear infinite, terverifikasi di CSS) | linear | Terverifikasi |
| 7 | Animasi iziM-revealIn 1.2s | 1,2 detik (animation:iziM-revealIn 1.2s cubic-bezier(.7,0,.3,1), terverifikasi di CSS) | cubic-bezier(.7,0,.3,1) | Terverifikasi |
| 8 | Transisi umum 350ms | 0,35 detik (transition:all 350ms cubic-bezier(.19,1,.22,1), terverifikasi di CSS) | cubic-bezier(.19,1,.22,1) | Terverifikasi |
| 9 | 0 `<video>` di listing dan di HTML mentah | tidak berlaku (0 video di listing dan 0 di HTML mentah, terverifikasi) | tidak berlaku (tidak ada video) | Terverifikasi |
| 10 | prefers-reduced-motion di CSS | ADA (17 penyebutan di CSS) | tidak berlaku (aturan motion terkurangi ada) | Terverifikasi |

§8A counts: V=9, B=1, X=0. Filled: 18/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vesperaeast.example — dicek terminal 29 Nov 2026, homepage 260.909 byte, CSS 1 file (legacy.css, 1.243.866 karakter) + 7 blok inline `<style>` 5.630 karakter.
- Font: Aleo (serif), Avenir Book, Avenir Next Bold, AvenirNextLTPro-Regular, Lato.
- Elemen utama: carousel hero `.slider-intro` dengan `data-autoplay="7000"` (7 detik per slide), Swiper; header hanya class "header" tanpa aturan position; dialog cookie hanya 3 penyebutan "cookie" di HTML mentah (di-render JS); H1 mentah ×1 ("La grande école du dessin"); H2 mentah ×22; H3 mentah ×15; video mentah 0; iframe mentah 16 (GTM noscript + 2 embed YouTube 4hvdVmRqlLA, RyMnnxSJ1N0); img mentah 111; literal "USD" ×0.
- Durasi & easing: transisi umum 350ms cubic-bezier(.19,1,.22,1); Swiper transition-timing-function ease-out; animasi spinLoading 1s linear infinite; swiper-preloader-spin 1s steps(12,end) infinite; fa-spin 2s linear infinite; iziM-revealIn 1.2s cubic-bezier(.7,0,.3,1); plyr-fade-in .3s ease; plyr-popup .2s ease; lang-popin-in .35s ease-out; transisi `transition:all .15s ease-in-out` di `.slider-intro`; easing tersering `ease` (×3.033).
- Yang BELUM TERAMATI: aturan position dialog cookie (dialog di-render JS, tidak ada di HTML mentah); durasi transisi slide carousel selain easing ease-out; durasi animasi lain yang tidak ada di CSS yang diambil.
