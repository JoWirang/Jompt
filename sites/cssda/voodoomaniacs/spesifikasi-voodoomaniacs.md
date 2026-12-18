# Spesifikasi — Cinder Works East (batch 230, #1150)

Situs: https://cinderworkseast.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Header hitam: logo "Cinder Works East" (mark "V" bersayap kelelawar), "SEIT 2004", badge merah "20+"; bar atas kanan "Für dich da:" + "+49 5731 866930" + "+49 151 64 888 900" + "Service/Hilfe"; pencarian "Wonach suchst du?" + "Suche"; "Wunschzettel" / "Mein Konto" / "Warenkorb 0,00€ *"; nav merah "FRAUEN" / "MÄNNER" / "ACCESSOIRES" / "DESSOUS" / "SCHMUCK" / "WOHNEN" / "MARKEN" / "STYLES" / "NEU" / "SALE %".
- Hero: foto dua model memakai mantel gothic hitam panjang, latar hutan/kabut dan reruntuhan. Tidak ada H1, sub-copy, atau tombol CTA yang terlihat di viewport hero; H1 berada di bawah hero. Banner cookie menutupi bagian bawah hero.
- H1 "Gothic Kleidung – Facetten der Dunkelheit, zeitlose Eleganz & die Kraft der Szene" SEEN di bawah hero (teks yang sama terulang sebagai H2 di listing — dibangun sekali sebagai H1, duplikat dicatat di §12; pengantar H1 diringkas: pakaian gothic sebagai ekspresi kepribadian gelap, keanggunan abadi, dan identitas scene).
- H2 "Jetzt im SALE" (listing-only) + "Bis zu -50%" + "Jetzt stöbern" + "Entdecke die Sale-Highlights"; H2 "Original Gothic Labels – Authentisch. Unverwechselbar. Für dich gemacht." SEEN; H2 "Punk Style – ungezähmt, laut & voller Haltung" SEEN; H2 "Viktorianische Eleganz – Ein Hauch von vergangener Zeit" SEEN; H2 "Post Apocalyptic Style – Überleben mit Stil" SEEN.
- H2 "Deine Vorteile bei uns" SEEN + 6 H3: "Top Preise", "Riesige Auswahl", "Persönliche Beratung", "Original Markenqualität", "Versand aus Deutschland", "20 Jahre Gothic Lifestyle".
- H2 "Cinder Works East – mehr als nur ein Shop." SEEN (ringkasan: destinasi gaya hidup gothic lama sejak 2004, layanan personal, ragam pilihan); H2 "Gothic Kleidung – Ausdruck deiner dunklen Persönlichkeit" SEEN; H2 "Nur Original Markenqualität von den angesagtesten Gothic Labels" SEEN (sebagian; ringkasan: pakaian gothic sebagai ekspresi personal; toko hanya menjual barang bermerek asli dari label gothic terkenal).
- H2 listing-only: "Der neue Gothic Style – dein unverwechselbarer Look", "Punk Style – eine Zeitreise mit Haltung", "Viktorianische Eleganz – Ein Hauch vergangener Zeit", "Post Apocalyptic – Stil zwischen Chaos und Ordnung", "Gothic Dessous & Herrenunterwäsche – verführerisch, bequem und sinnlich", "Gothic Accessoires & Schmuck – die perfekte Ergänzung für dein Outfit".
- Tidak ada produk unggulan/harga (hanya "Warenkorb 0,00€ *", "Bis zu -50%", "* Alle Preise inkl. Mehrwertsteuer zzgl. Versandkosten"); tidak ada testimoni.
- Footer: kolom "Kundenservice" ("Fragen zu einem Artikel oder deiner Bestellung?", "Schreib uns einfach per", "E-Mail an Cinder Works East senden", "oder Signal.", "Oder ruf uns an:", "05731 - 866930", "Mo–Fr, 09:00–17:00 Uhr"), "Service" ("Kontakt", "Hilfe-FAQ", "Größeninformationen", "Gutscheine"), "Informationen" ("Über uns", "Zahlung", "Versand", "Lieferzeiten"), "Rechtliches" ("AGB", "Widerrufsrecht", "Impressum", "Datenschutz", "Echtheit Kundenbewertungen", "Vertrag widerrufen"), "Zahlungsarten", "Versandarten", "Sicherheit & Vertrauen"; telepon +49 5731 866930 / 05731 - 866930, Signal +49 151 64 888 900; TANPA email/alamat yang terlihat; "Cinder Works East – seit 2004".
- Banner cookie tetap "Cookie-Einstellungen" (GEHT KLAR! / EINSTELLUNGEN) menutupi strip bawah setiap halaman, tidak pernah ditutup.
- /pricing /about /contact /careers 404 yang sama (H1 "SEITE NICHT GEFUNDEN" + "404" + salinan + H2 "WAS MÖCHTEST DU TUN?" + opsi + H2 "NOCHMAL SUCHEN?" + H2 "BELIEBTE KATEGORIEN"). /blog REAL (H1 "Blog", banner "BLOG" + "Neues aus Dark Fashion & Alternative Lifestyle", pencarian "Blog durchsuchen" + "Suchen", "Letzte Beiträge", 3 postingan pertama dengan tanggal 18 JUL / 05 JUL / 28 JUN).
- Video 0, iframe 0. Tidak ada gerakan.

## §2 Struktur halaman
- `index.html` — homepage (header + hero + H1 + H2 SEEN + kelebihan + H2 listing-only + banner cookie + footer).
- `pricing.html` — 404 + banner cookie.
- `about.html` — 404 + banner cookie.
- `blog.html` — REAL top (H1 "Blog" + pencarian + 3 postingan + banner cookie).
- `contact.html` — 404 + banner cookie.
- `careers.html` — 404 + banner cookie.
- `style.css` — gaya (header hitam, aksen merah).
- `script.js` — catatan (tanpa interaksi).

## §3 Homepage
- Header: "Für dich da:" + telepon + "Service/Hilfe"; logo "Cinder Works East" + "SEIT 2004" + "20+"; pencarian; "Wunschzettel" / "Mein Konto" / "Warenkorb 0,00€ *"; nav 10 item.
- Hero: panel foto (dua model bermantel hitam panjang, hutan/kabut, reruntuhan); tanpa H1/sub-copy/CTA.
- H1: "Gothic Kleidung – Facetten der Dunkelheit, zeitlose Eleganz & die Kraft der Szene".
- H2 "Jetzt im SALE" + "Bis zu -50%" + "Jetzt stöbern" + "Entdecke die Sale-Highlights" (listing-only).
- H2 "Original Gothic Labels – Authentisch. Unverwechselbar. Für dich gemacht." SEEN.
- H2 "Punk Style – ungezähmt, laut & voller Haltung" SEEN.
- H2 "Viktorianische Eleganz – Ein Hauch von vergangener Zeit" SEEN.
- H2 "Post Apocalyptic Style – Überleben mit Stil" SEEN.
- H2 "Deine Vorteile bei uns" SEEN + 6 H3 kelebihan.
- H2 "Cinder Works East – mehr als nur ein Shop." SEEN.
- H2 "Gothic Kleidung – Ausdruck deiner dunklen Persönlichkeit" SEEN.
- H2 "Nur Original Markenqualität von den angesagtesten Gothic Labels" SEEN (sebagian).
- H2 listing-only: "Der neue Gothic Style – dein unverwechselbarer Look", "Punk Style – eine Zeitreise mit Haltung", "Viktorianische Eleganz – Ein Hauch vergangener Zeit", "Post Apocalyptic – Stil zwischen Chaos und Ordnung", "Gothic Dessous & Herrenunterwäsche – verführerisch, bequem und sinnlich", "Gothic Accessoires & Schmuck – die perfekte Ergänzung für dein Outfit".
- Banner cookie: "Cookie-Einstellungen" + "GEHT KLAR!" / "EINSTELLUNGEN".
- Footer: kolom Kundenservice/Service/Informationen/Rechtliches + Zahlungsarten/Versandarten/Sicherheit & Vertrauen; telepon + Signal + jam Mo–Fr 09:00–17:00; TANPA email/alamat; "Cinder Works East – seit 2004".

## §4 Sub-halaman
- /pricing, /about, /contact, /careers: 404 yang sama — H1 "SEITE NICHT GEFUNDEN", "404", salinan "Die Seite, die du suchst, existiert nicht mehr oder wurde verschoben.", "Vielleicht liegt es an einem alten Link oder einem Tippfehler.", "Aber keine Panik – wir helfen dir weiter.", H2 "WAS MÖCHTEST DU TUN?" ("ZUR STARTSEITE", "SUCHE NUTZEN", "AKTUELLE SALE", "NEUHEITEN"), H2 "NOCHMAL SUCHEN?", H2 "BELIEBTE KATEGORIEN". Banner cookie juga muncul. Tab title "Hoppla! Fehler 404 - Seite nicht gefunden | Cinder Works East".
- /blog: REAL — H1 "Blog", banner "BLOG" + "Neues aus Dark Fashion & Alternative Lifestyle", kolom pencarian "Blog durchsuchen" + tombol "Suchen", "Letzte Beiträge", 3 postingan pertama: "Was ist Goth? Bedeutung, Kleidung & Szene – Cinder Works East erklärt" (18 JUL), "Gothic Schmuck und seine Bedeutung – von der Szene für die Szene" (05 JUL), "Goth Kleidung Frauen – Der komplette Guide für deinen dunklen Look" (28 JUN). Banner cookie juga muncul. Tab title "VM Blog | Neues aus Dark Fashion & Alternative Lifestyle | Cinder Works East".

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 1 mentah (refresh-statistics, tersembunyi). Gambar mentah: 17 `<img>`.
- Animasi terukur (terminal): fa-spin 1s steps(8); fa-spin 2s linear; flatpickrFadeInDown 300ms; keyframe--spin 1s linear infinite; keyframe--spin-reverse 1s linear infinite; lazyspinner 1.5s linear infinite; single2 4s infinite linear.
- Tidak ada gerakan yang teramati di browser.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: 'Open Sans', 'Oswald', 'Roboto', 'Titillium Web', 'FontAwesome'.
- Warna: header hitam; aksen merah; latar putih.
- `prefers-reduced-motion`: 0 aturan.

## §7 Animasi — ringkasan
- Keyframes: fa-spin, flatpickrFadeInDown, keyframe--spin, keyframe--spin-reverse, lazyspinner, single2.
- Durasi terukur: fa-spin 1s; fa-spin 2s; flatpickrFadeInDown 300ms; keyframe--spin 1s; keyframe--spin-reverse 1s; lazyspinner 1.5s; single2 4s.
- Transisi: .1s/.2s/.3s/.38s/.45s/.5s/.6s ease; 100ms/305ms cubic-bezier(.07,.57,.46,.89); 1500ms ease.
- Loader: elemen loader ADA di HTML mentah (class="form--ajax-loader", "ajax-loader", durasi tidak tercatat).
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

## §9 Media
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 1 mentah (refresh-statistics, tersembunyi). Gambar mentah: 17 `<img>`.

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada produk unggulan/harga (hanya "Warenkorb 0,00€ *", "Bis zu -50%", "* Alle Preise inkl. Mehrwertsteuer zzgl. Versandkosten").

## §12 Catatan dan perbedaan
- **Raw HTML (terminal):** homepage 91.616 byte; H1 ×1 "Cinder Works East - Gothic Kleidung in allen Facetten seit 2004" (BERBEDA dari H1 browser "Gothic Kleidung – Facetten der Dunkelheit, zeitlose Eleganz & die Kraft der Szene" — build memakai listing browser); H2 ×7; 0 `<video>`; 1 `<iframe>` mentah (refresh-statistics, tersembunyi) vs 0 di listing; 17 `<img>`; title mentah "Cinder Works East - Gothic Kleidung in allen Facetten seit 2004" (BERBEDA dari tab title browser "Gothic Kleidung & Styles Shop | Cinder Works East seit 2004" — build memakai tab title browser). CSS 2 file (1.073.629 karakter).
- **H1 mentah vs browser:** lihat di atas.
- **Duplikat H2:** teks H1 yang sama muncul sekali lagi sebagai H2 di listing — dibangun sekali sebagai H1.
- **Tab title:** homepage "Gothic Kleidung & Styles Shop | Cinder Works East seit 2004"; /pricing, /about, /contact, /careers "Hoppla! Fehler 404 - Seite nicht gefunden | Cinder Works East"; /blog "VM Blog | Neues aus Dark Fashion & Alternative Lifestyle | Cinder Works East".
- **§8A counts:** V=10, B=0, X=0. Filled: 18/20.
