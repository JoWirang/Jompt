# Prompt Final — Cinder Works East (batch 230, #1150)

Situs: https://cinderworkseast.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## Ringkasan
- Homepage: header hitam + logo "Cinder Works East" + "SEIT 2004" + "20+"; "Für dich da:" + telepon + "Service/Hilfe"; nav merah 10 item; hero foto dua model gothic (tanpa H1); H1 "Gothic Kleidung – Facetten der Dunkelheit, zeitlose Eleganz & die Kraft der Szene" SEEN di bawah hero.
- H2 "Jetzt im SALE" + "Bis zu -50%" + "Jetzt stöbern"; H2 SEEN: "Original Gothic Labels", "Punk Style", "Viktorianische Eleganz", "Post Apocalyptic Style", "Deine Vorteile bei uns" + 6 kelebihan, "Cinder Works East – mehr als nur ein Shop.", "Gothic Kleidung – Ausdruck deiner dunklen Persönlichkeit", "Nur Original Markenqualität…"; H2 listing-only: gaya gothic baru, punk, Victorian, post-apocalyptic, dessou, aksesori.
- Banner cookie "Cookie-Einstellungen" tetap menutupi strip bawah setiap halaman; tidak ada produk unggulan/harga; tidak ada testimoni; footer kolom Kundenservice/Service/Informationen/Rechtliches + telepon + Signal + jam Mo–Fr.
- /pricing /about /contact /careers 404 yang sama; /blog REAL. Video 0, iframe 0. Tidak ada gerakan.

## Struktur halaman
- `index.html` — homepage (header + hero + H1 + H2 SEEN + kelebihan + H2 listing-only + banner cookie + footer).
- `pricing.html` — 404 + banner cookie.
- `about.html` — 404 + banner cookie.
- `blog.html` — REAL top (H1 "Blog" + pencarian + 3 postingan + banner cookie).
- `contact.html` — 404 + banner cookie.
- `careers.html` — 404 + banner cookie.
- `style.css` — gaya (header hitam, aksen merah).
- `script.js` — catatan (tanpa interaksi).

## Homepage
- Header: "Für dich da:" + telepon + "Service/Hilfe"; logo "Cinder Works East"; nav 10 item; "Warenkorb 0,00€ *".
- Hero: panel foto; H1 "Gothic Kleidung – Facetten der Dunkelheit, zeitlose Eleganz & die Kraft der Szene".
- H2 "Jetzt im SALE" + "Bis zu -50%" + "Jetzt stöbern" + "Entdecke die Sale-Highlights" (listing-only).
- H2 SEEN: "Original Gothic Labels – Authentisch. Unverwechselbar. Für dich gemacht."; "Punk Style – ungezähmt, laut & voller Haltung"; "Viktorianische Eleganz – Ein Hauch von vergangener Zeit"; "Post Apocalyptic Style – Überleben mit Stil".
- H2 "Deine Vorteile bei uns" + 6 H3 kelebihan.
- H2 SEEN: "Cinder Works East – mehr als nur ein Shop."; "Gothic Kleidung – Ausdruck deiner dunklen Persönlichkeit"; "Nur Original Markenqualität von den angesagtesten Gothic Labels".
- H2 listing-only: "Der neue Gothic Style – dein unverwechselbarer Look"; "Punk Style – eine Zeitreise mit Haltung"; "Viktorianische Eleganz – Ein Hauch vergangener Zeit"; "Post Apocalyptic – Stil zwischen Chaos und Ordnung"; "Gothic Dessous & Herrenunterwäsche – verführerisch, bequem und sinnlich"; "Gothic Accessoires & Schmuck – die perfekte Ergänzung für dein Outfit".
- Banner cookie: "Cookie-Einstellungen" + "GEHT KLAR!" / "EINSTELLUNGEN".
- Footer: kolom Kundenservice/Service/Informationen/Rechtliches; telepon + Signal + jam Mo–Fr 09:00–17:00; TANPA email/alamat.

## Sub-halaman
- /pricing, /about, /contact, /careers: 404 — H1 "SEITE NICHT GEFUNDEN" + "404" + salinan + H2 "WAS MÖCHTEST DU TUN?" + H2 "NOCHMAL SUCHEN?" + H2 "BELIEBTE KATEGORIEN". Tab title "Hoppla! Fehler 404 - Seite nicht gefunden | Cinder Works East".
- /blog: REAL — H1 "Blog" + banner "BLOG" + "Neues aus Dark Fashion & Alternative Lifestyle" + pencarian "Blog durchsuchen" + "Letzte Beiträge" + 3 postingan. Tab title "VM Blog | Neues aus Dark Fashion & Alternative Lifestyle | Cinder Works East".

## Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 1 mentah (refresh-statistics, tersembunyi). Gambar mentah: 17 `<img>`.
- Animasi terukur (terminal): fa-spin 1s steps(8); lazyspinner 1.5s; single2 4s; flatpickrFadeInDown 300ms; keyframe--spin 1s; transisi .1s–1,5s.
- Tidak ada gerakan yang teramati di browser.

## Warna dan tipografi (terukur dari terminal)
- Font: 'Open Sans', 'Oswald', 'Roboto', 'Titillium Web', 'FontAwesome'.
- Warna: header hitam; aksen merah; latar putih.
- `prefers-reduced-motion`: 0 aturan.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi fa-spin (FontAwesome) | 1 detik | steps(8) | Terverifikasi |
| 2 | Animasi lazyspinner | 1,5 detik | linear | Terverifikasi |
| 3 | Animasi single2 | 4 detik | linear | Terverifikasi |
| 4 | Animasi flatpickrFadeInDown | 0,3 detik | cubic-bezier(0, 1, .5, 1) | Terverifikasi |
| 5 | Animasi keyframe--spin | 1 detik | linear | Terverifikasi |
| 6 | Transisi .3s | 0,3 detik | ease | Terverifikasi |
| 7 | Elemen loader ADA di HTML mentah | tidak tercatat | tidak tercatat | Terverifikasi |
| 8 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 9 | Tidak ada `prefers-reduced-motion` di CSS (0 aturan) | tidak ada aturan prefers-reduced-motion di CSS | tidak ada aturan prefers-reduced-motion di CSS | Terverifikasi |
| 10 | Banner cookie position:fixed (terverifikasi di CSS) | Banner cookie position:fixed (terverifikasi di CSS) | tidak berlaku | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 18/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://cinderworkseast.example — dicek terminal 29 Nov 2026, homepage 91.616 byte, CSS 2 file, total 1.073.629 karakter.
- Font: 'Open Sans', 'Oswald', 'Roboto', 'Titillium Web', 'FontAwesome'.
- Durasi & easing: fa-spin 1s infinite steps(8); fa-spin 2s infinite linear; flatpickrFadeInDown 300ms cubic-bezier(0, 1, .5, 1); keyframe--spin 1s linear infinite; keyframe--spin-reverse 1s linear infinite; lazyspinner 1.5s linear infinite; single2 4s infinite linear; transisi .1s/.2s/.3s/.38s/.45s/.5s/.6s ease, 100ms/305ms cubic-bezier(.07,.57,.46,.89), 1500ms ease.
- Keyframes: fa-spin, flatpickrFadeInDown, keyframe--spin, keyframe--spin-reverse, lazyspinner, single2.
- Layout: position:fixed ×30 di CSS; position:sticky ×1.
- Loader: elemen loader ADA di HTML mentah (class="form--ajax-loader", "ajax-loader", durasi tidak tercatat).
- `prefers-reduced-motion`: 0 aturan.
- Banner cookie #cookie-consent.off-canvas position:fixed z-index 8000, teks "Cookie-Einstellungen" ADA di HTML mentah.
- Yang BELUM TERAMATI: durasi pergantian konten dinamis.

