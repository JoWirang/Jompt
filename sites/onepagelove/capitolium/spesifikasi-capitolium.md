# Spesifikasi — Threadline Co (batch 214, #1067)

Situs: https://threadlineco.example — kolaborasi TéFéCé × Stade Toulousain (OnePageLove).
Sumber: laporan inspeksi visual batch 214 (`inspeksi-visual-batch214-2026-11-29.md`, bagian #1067).

## §1 Ringkasan
Situs gate-blocked — KANDIDAT WHOLESALE REPLACEMENT (seperti Hem/Tom Dixon). Env 1: homepage hanya viewport abu-abu gelap kosong, gate "Entrer" hanya listing-only. Env 2: entry screen TERENDER (foto udara Place du Capitole, crest kedua klub, huruf emas "Threadline Co", script "Qui se Ressemble, Rassemble", swoosh Nike emas, tombol "ENTRER", panel cookie "Gestion des Cookies"). Scroll 18 langkah tidak pernah melewati gate — semua seksi di bawahnya tidak pernah terlihat. Kelima sub-halaman bukan 404 melainkan error XML AccessDenied. Tanpa harga, testimoni, email, alamat atau telepon yang terverifikasi.

## §2 Struktur halaman
- `index.html` — entry screen (Env 2) + konten listing-only sebagai teks biasa + panel cookie.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman error XML AccessDenied yang sama: latar putih, teks XML, TANPA H1/H2.
- Judul tab: homepage "Threadline Co | TéFéCé x Stade Toulousain" (SEEN); sub-halaman "threadlineco.example<path>" (tab list), page view blank.

## §3 Homepage — entry screen (Env 2, SEEN)
- Foto udara penuh layar Toulouse / Place du Capitole dengan atap genteng merah (panel berlabel).
- Crest bundar Toulouse FC + shield Stade Toulousain di atas huruf emas besar "Threadline Co".
- H1 (sebagian SEEN): "Threadline Co | TÉFÉCÉ X STADE TOULOUSAIN" — hanya "Threadline Co" SEEN sebagai teks; "TÉFÉCÉ X STADE TOULOUSAIN" hanya sebagai crest, bukan teks. H1 dibangun sebagai "Threadline Co" + panel catatan.
- Script SEEN: "Qui se Ressemble, Rassemble". Swoosh Nike emas. Tombol SEEN "ENTRER" (listing: "Entrer").
- Panel cookie SEEN, tidak di-dismiss: putih, kiri bawah, judul "Gestion des Cookies", teks "Nous utilisons les cookies pour améliorer votre expérience sur notre site. Votre consentement peut être retiré à tout moment." + "Pour modifier vos préférences par la suite, cliquez sur le lien 'Préférences de cookies' situé dans le pied de page.", tombol "Non merci", "Je choisis", "OK pour moi", "Consentements certifiés par axeptio", logo "BOUTIQUE OFFICIELLE". Ikon kecil preferensi cookie SEEN di kiri bawah sebelum panel muncul. Teks consent-dialog yang lebih panjang di listing hanya listing-only.
- Env 1: semua screenshot homepage hanya viewport abu-abu gelap kosong (1.919 × 998 px); gate tidak terlihat; reload tetap abu-abu.

## §4 Homepage — di bawah gate (semua listing-only, BUKAN heading)
- Tagline listing-only: "PLUS QU'UN MAILLOT, LE SYMBOLE DE NOTRE CITÉ." (H1 di listing Env 1, H2 di listing Env 2) — dibangun sebagai teks biasa, BUKAN heading.
- Navigasi: "Genèse", "Collection", "Médias", "Boutiques", "Boutique Toulouse FC", "Boutique Stade Toulousain".
- Bab: "LES ARCADES" (Chapitre I), "SALLE DU CONSEIL" (Chapitre II), "SALLE DES ILLUSTRES" (Chapitre III) — dengan H3 listing-only per bab; di listing Env 2 ketiganya muncul sebagai teks biasa berulang, bukan heading.
- Ringkasan bab (diringkas, bukan dikutip): Bab I arcades Capitole sebagai tempat pertemuan bersejarah awal Toulouse FC; Bab II ruang dewan dan Capitouls dengan identitas merah-hitam Stade Toulousain; Bab III gelar dari ruang ganti ke balkon Capitole, dua klub bertemu di Place du Capitole.
- Koleksi: "DÉCOUVREZ" / "TOUTE LA COLLECTION"; produk "MAILLOT TOULOUSE FOOTBALL CLUB" dan "MAILLOT STADE TOULOUSAIN" — TANPA harga.
- Weekend: "LE WEEK-END" / "TOULOUSAIN" / "RENDEZ-VOUS" / "LE WEEK-END" / "TOULOUSAIN" / "AU STADIUM"; skor "TOULOUSE FC 2 / AS MONACO 2", "STADE TOULOUSAIN 24 / ASM CLERMONT AUVERGNE 27".
- Nama pemain listing-only: Charlie Cresswell, Emersonn, Romain Ntamack, Thomas Ramos, Rasmus Nicolaisen.
- Media: "MÉDIAS"; "Voir le film", "Voir Le maillot".
- Footer listing-only: "TOULOUSE FOOTBALL CLUB" / "QUI SE RESSEMBLE," / "STADE TOULOUSAIN" / "RASSEMBLE"; "Découvrir la boutique", "Billetterie", "Site officiel", "Soutenez le TéFéCé", "Soutenez le Stade Toulousain", "Mentions légales".
- Tanpa testimoni, tanpa email/alamat/telepon.

## §5 Sub-halaman
- Kelima sub-halaman mengembalikan hasil yang sama di kedua environment: bukan halaman nyata dan bukan 404 — halaman error XML putih dengan teks persis SEEN: "This XML file does not appear to have any style information associated with it. The document tree is shown below." + "<Error> <Code>AccessDenied</Code> <Message>Access Denied</Message> </Error>". Tanpa H1/H2, tanpa copy lain.

## §6 Media dan animasi — ringkasan
- Video: 0 di listing homepage; 8 tag `<video>` di HTML mentah (hero autoplay loop muted, modal, blok) — dibangun sebagai panel berlabel.
- Iframe: 4 di listing, semua berjudul "Publication Instagram" — dibangun sebagai panel, BUKAN iframe.
- Gambar: 19 di listing homepage; 86 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build).
- Animasi: tidak ada gerakan teramati di entry screen yang dirender (foto diam); satu-satunya perubahan adalah loading/fading-in (screenshot pertama abu-abu, foto lalu muncul; setelah reload lagi abu-abu dengan hanya huruf emas sebagian "CA" terlihat). Durasi tidak dinyatakan.

## §7 Warna dan tipografi (terukur dari terminal)
- Font: "gin", serif; Edwardian Script; Times.
- Transisi tersering di CSS: opacity .3s ease; transform/clip-path .6s cubic-bezier(.22,.31,0,1); transform .4s cubic-bezier(.76,0,.24,1).
- Breakpoint: max-width 960px (94×), min-width 1512px (44×), min-width 961px (22×).
- `prefers-reduced-motion: reduce` tidak ada di CSS.

## §8 Animasi — ringkasan
Transisi .3s/.4s/.5s/.6s terukur di CSS; tanpa @threadlineco; 8 video mentah; gate fixed menutupi viewport (scroll terkunci); fade-in load tanpa durasi terukur; marquee listing-only tanpa gerakan terkonfirmasi.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Transisi tersering (opacity .3s ease) | 0,3 detik | ease | Terverifikasi |
| 2 | Clip-path / transform (.6s cubic-bezier(.22,.31,0,1)) | 0,6 detik | cubic-bezier(.22,.31,0,1) | Terverifikasi |
| 3 | Transform (.4s cubic-bezier(.76,0,.24,1)) | 0,4 detik | cubic-bezier(.76,0,.24,1) | Terverifikasi |
| 4 | Transform .5s cubic-bezier(.22,.31,0,1) / opacity .2s ease | 0,5 detik | cubic-bezier(.22,.31,0,1) | Terverifikasi |
| 5 | Transform / opacity .6s cubic-bezier(.165,.84,.44,1) | 0,6 detik | cubic-bezier(.165,.84,.44,1) | Terverifikasi |
| 6 | Tidak ada @threadlineco di CSS | tidak ada @threadlineco di CSS | tidak ada @threadlineco di CSS | Terverifikasi |
| 7 | 8 <video> di HTML mentah (hero autoplay loop muted) | 8 <video> di HTML mentah | 8 <video> di HTML mentah | Terverifikasi |
| 8 | Entry gate fixed menutupi viewport (scroll terkunci, teramati di kedua environment) | gate fixed menutupi viewport (scroll terkunci, teramati) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 9 | Fade-in foto entry saat load (durasi tidak terukur) | tidak tercatat | tidak tercatat | BELUM TERAMATI |
| 10 | Marquee-style headings listing-only (gerakan tidak terkonfirmasi di still) | tidak tercatat | tidak tercatat | BELUM TERAMATI |

§8A counts: V=8, B=2, X=0. Filled: 16/20.

## §9 Media
- Video: 0 di listing; 8 tag `<video>` di HTML mentah — dibangun sebagai panel berlabel (0 elemen video di build).
- Iframe: 4 di listing ("Publication Instagram") — dibangun sebagai panel, BUKAN iframe.
- Gambar: 86 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build).

## §10 Responsif
Breakpoint CSS: max-width 960px, min-width 961px, min-width 1512px, max-width 768px.

## §11 Catatan teknis
- Terminal OK: homepage 1.470.913 byte; situs Nuxt; CSS entry.B5avIKxF.css 16.171 byte + typekit.css 1.201 byte + inline `<style>` 108.030 karakter (total ~125.403 karakter).
- Raw: 8 tag `<video>`; 4 `<iframe>`; 86 `<img>`; 0 literal "USD".
- Keyframes mentah: tidak ada. Aturan `transition-duration`: tidak ada.
- H1 mentah "Threadline Co | TéFéCé x Stade Toulousain" — Env 2 hanya "Threadline Co" SEEN sebagai teks; build mengikuti Env 2.

## §12 Perbedaan dan yang menunggu Moy
- **KANDIDAT WHOLESALE REPLACEMENT:** gate "Entrer" tidak pernah diklik, sehingga tidak satu pun seksi homepage di bawah gate yang pernah terlihat di kedua environment; build entry screen + konten listing-only sebagai teks biasa. Jika observasi live penuh berhasil, situs harus dibangun ulang secara penuh.
- Semua heading/bab/produk/skor/nama pemain di bawah gate listing-only — dibangun sebagai teks biasa + panel catatan, BUKAN heading.
- Produk tanpa harga di listing — tidak ada harga yang dibangun.
- Sub-halaman bukan 404 melainkan error XML AccessDenied — dibangun apa adanya.
- 4 iframe "Publication Instagram" listing-only — dibangun sebagai panel, BUKAN iframe.
- Teks consent-dialog panjang di listing ("Plateforme de Gestion du Consentement : Personnalisez vos Options" dst) listing-only, tidak SEEN — tidak dibangun.
