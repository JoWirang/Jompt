# Spesifikasi — Bramble Labs One (batch 232, #1157)

Situs: https://bramblelabsone.example (homepage redirect ke https://bramblelabsone.example). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: TIDAK ada panel pemblokir. Homepage redirect ke https://bramblelabsone.example judul tab "Bramble Labs One — Fire. Flavor. Local."
- TIDAK ada bar pengumuman dan TIDAK ada header/nav konvensional di atas — hero coklat gelap polos dengan badge "Bramble Labs One" + H1 "Bramble Labs One" SEEN + tombol "RESERVE A TABLE" / "SEE THE MENU" (hero foto TIDAK terlihat — latar coklat polos, 1 gambar pending saat pemuatan pertama).
- Nav hanya di footer: Home, Menu, Events, Gift Cards, Contact.
- H2 "Simple ideas. Done right." SEEN + 3 H3 ("Fresh, never frozen." / "Local when we can." / "Cooked over fire."); H2 "Built to be shared. Enjoyed often." SEEN; H2 "In their words" SEEN + 3 nama testimoni saja (Rowan H., Jules H., Casey C. — teks TIDAK dikutip); H2 "Something for everyone" SEEN + Dinner/Brunch/Special events.
- Menu adalah GAMBAR (bukan teks) — nama + harga angka polos TANPA simbol mata uang; steak "MP"; Mains 8 oz Filet MP / 12 oz Ribeye MP / 10 oz Sirloin MP / Pan-Fried Pork Chops 29 / Bramble Labs One Salmon 31 / Char Grilled Chx & Grits 21 / Bramble Labs One Veggie Platter 16 + "Sub chx for shrimp +3"; Shareables Pork Belly Bites 12 / Pimento Cheese Dip 9 / Daily Spud 12 / Fire Cracker Shrimp 16; Salads Cobb Salad/House Salad/Spring Salad 10 + "ADD STEAK +8, CHICKEN +6, SHRIMP +6, OR SALMON +10"; Handhelds House Burger 16 / Southern Burger 17 / Hot Ember Chx Sammie 16 / Bramble Labs One Steak Hoagie 18 / Bramble Labs One Chx Hoagie 18 / Wicked Garden Burger 16; Sides semua 4; Kids semua 5; tombol "DOWNLOAD FULL MENU (PDF)".
- H3 "Ridgeback Cattle Co." listing-only; H2 "Questions?" SEEN (FAQ, jawaban diringkas); H2 "Find us" SEEN; H2 "Get a little taste in your inbox." SEEN.
- Footer: telepon 555-017-3300 + alamat "88 Ember Lane, Suite A, Ashford Ridge" + jam Mon–Thu 4pm–10pm / Fri–Sat 11am–11pm / Sun 11am–9pm + "© 2025 Bramble Labs One. All rights reserved." + "Coral Fin Digital", TANPA email.
- 0 video, 1 iframe map embed "Bramble Labs One location" (panel). TIDAK ada gerakan.
- Kelima sub-halaman di bramblelabsone.example adalah 404 polos yang sama TANPA H1 (hanya "HTTP Status: 404 (not found)", tanpa header situs).

## §2 Struktur halaman
- `index.html` — homepage (hero coklat gelap + H1 "Bramble Labs One" + tombol + H2 "Simple ideas. Done right." + H2 "Built to be shared. Enjoyed often." + H2 "In their words" + H2 "Something for everyone" + menu gambar + H3 "Ridgeback Cattle Co." + H2 "Questions?" + H2 "Find us" + peta + H2 "Get a little taste in your inbox." + footer).
- `pricing.html` — 404 polos (TANPA H1, tanpa header/footer situs).
- `about.html` — 404 polos yang sama.
- `blog.html` — 404 polos yang sama.
- `contact.html` — 404 polos yang sama.
- `careers.html` — 404 polos yang sama.
- `style.css` — gaya (krem, coklat gelap, aksen karat).
- `script.js` — catatan (tanpa interaksi).

## §3 Homepage
- TIDAK ada bar pengumuman; TIDAK ada header/nav konvensional di atas.
- Hero: latar coklat gelap polos; badge "Bramble Labs One"; H1 "Bramble Labs One" SEEN; tombol "RESERVE A TABLE" dan "SEE THE MENU".
- Panel catatan: foto hero TIDAK terlihat; 1 gambar pending saat pemuatan pertama.
- H2 "Simple ideas. Done right." SEEN + 3 H3.
- H2 "Built to be shared. Enjoyed often." SEEN + ringkasan.
- H2 "In their words" SEEN + 3 nama testimoni saja (teks tidak dikutip).
- H2 "Something for everyone" SEEN + Dinner / Brunch / Special events.
- Menu (gambar): Mains, Shareables, Salads, Handhelds, Sides (semua 4), Kids (semua 5) + "DOWNLOAD FULL MENU (PDF)".
- H3 "Ridgeback Cattle Co." listing-only.
- H2 "Questions?" SEEN (FAQ, jawaban diringkas); H2 "Find us" SEEN + panel peta; H2 "Get a little taste in your inbox." SEEN + ringkasan.
- Footer: nav (Home, Menu, Events, Gift Cards, Contact) + telepon + alamat + jam + © 2025 + Coral Fin Digital; TANPA email.

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: 404 polos yang sama — hanya teks "HTTP Status: 404 (not found)", TANPA H1, tanpa header situs. Tab title "Not Found" untuk kelimanya.
- Homepage redirect ke bramblelabsone.example; sub-halaman TIDAK redirect.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; mentah 0. Iframe: 1 di listing (map embed "Bramble Labs One location"); mentah 1.
- Animasi teramati browser: TIDAK ada gerakan yang teramati di homepage.
- Loader: tidak ada elemen loader di HTML mentah (0 "loader" di HTML mentah); `.8s linear infinite spin` hanya `.w-lightbox-spinner` (lightbox, bukan loader halaman).
- PageDown tidak digunakan; aksi scroll bekerja.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: display serif (serif, heading) + Inter (body) + Lato — di site builder CSS.
- Warna token: hero/heading coklat gelap; latar krem; aksen karat (tombol).
- `prefers-reduced-motion`: tidak ada di CSS (0 aturan).

## §7 Animasi — ringkasan
- Keyframes: hanya spin (`.w-lightbox-spinner{animation:.8s linear infinite spin}`).
- Transisi: `background .15s, transform .15s`; `all .3s`; `transform .6s`; `background .2s`; `background-color .1s, color .1s` — tanpa kata kunci easing (default CSS: ease).
- Header: TIDAK ada elemen `<nav>`/header sama sekali di HTML mentah (nav hanya di footer); posisi fixed di CSS hanya aturan generik lightbox site builder.
- Loader: tidak ada elemen loader di HTML mentah.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Hero statis | tidak ada gerakan teramati | tidak ada gerakan teramati | Terverifikasi |
| 2 | Transisi tombol | 0,15 detik | ease (default CSS) | Terverifikasi |
| 3 | Transisi umum | 0,3 detik | ease (default CSS) | Terverifikasi |
| 4 | Transisi transform | 0,6 detik | ease (default CSS) | Terverifikasi |
| 5 | Spinner lightbox | 0,8 detik | linear | Terverifikasi |
| 6 | Hanya 1 `@bramblelabsone` di CSS (spin) | Hanya 1 `@bramblelabsone` di CSS (spin) | Hanya 1 `@bramblelabsone` di CSS (spin) | Terverifikasi |
| 7 | Elemen loader | tidak ada elemen loader di HTML mentah | tidak ada elemen loader di HTML mentah | Terverifikasi |
| 8 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 9 | Tidak ada `prefers-reduced-motion` di CSS (0 aturan) | tidak ada prefers-reduced-motion di CSS | tidak ada prefers-reduced-motion di CSS | Terverifikasi |
| 10 | Tidak ada header di HTML mentah (nav hanya di footer) | tidak ada header di HTML mentah (nav hanya di footer) | tidak ada header di HTML mentah (nav hanya di footer) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 16/20.

## §9 Media
- Video: 0 di listing; mentah 0. Iframe: 1 di listing ("Bramble Labs One location", map embed); mentah 1. Gambar mentah: tidak dihitung.

## §10 Testimoni
- H2 "In their words" SEEN + 3 nama testimoni saja: Rowan H., Jules H., Casey C. Teks kutipan TIDAK dikutip — dibangun nama saja + panel "quote text not verified".

## §11 Harga
- Menu adalah gambar — harga berupa angka polos TANPA simbol mata uang: Mains 29/31/21/16 + steak MP; Shareables 12/9/12/16; Salads 10; Handhelds 16/17/16/18/18/16; Sides semua 4; Kids semua 5.

## §12 Catatan dan perbedaan
- **Raw HTML (terminal):** homepage mentah 26.839 byte (site builder, data-wf-domain bramblelabsone.example); CSS 1 file 39.906 karakter.
- **Raw vs browser — video/iframe:** video 0 = 0; iframe 1 = 1 (map embed "Bramble Labs One location").
- **Raw vs browser — H1:** H1 mentah "Fire. Flavor. Local." vs H1 listing browser "Bramble Labs One" (badge/logo) — build memakai H1 listing browser; H1 mentah dicatat di sini.
- **Varian:** foto hero TIDAK terlihat (latar coklat polos) pada pemuatan pertama; 1 gambar pending.
- **Tab title:** homepage "Bramble Labs One — Fire. Flavor. Local."; kelima sub-halaman "Not Found".
- **Redirect:** homepage redirect ke https://bramblelabsone.example sub-halaman TIDAK redirect.
- **§8A counts:** V=10, B=0, X=0. Filled: 16/20.
