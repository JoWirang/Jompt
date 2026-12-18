# Spesifikasi — Kestrel Works 89 (Batch 195)

## Informasi situs
- Nomor: #973
- Situs: Kestrel Works 89 — kestrelworks89.example (situs bahasa Italia)
- Sumber: SiteInspire
- Judul tab: "Homepage - Kestrel Works 89".
- Lingkungan observasi: Environment 1.
- Homepage TANPA H1 dan TANPA H2. 0 video dan 0 iframe di browser. Tanpa harga. Tanpa testimoni.

## Struktur halaman
- index.html: homepage, tanpa H1 dan tanpa H2. Judul bagian besar (Greta, Fiammetta, Raggi, Rametto, Cabochon Duo, Rituali, Piombo, Lanterna, Villa Toscana, Villa K, NAVIGA PER TIPOLOGIA) adalah link/teks, BUKAN heading — dibangun sebagai teks biasa.
- pricing.html / about.html / blog.html / careers.html: semuanya 404 yang sama (H2 "PAGE NOT FOUND", H1 "404", "Something went wrong.", "Please, reload your page.", tombol merah "VAI ALLA HOME PAGE", angka "404" pucat yang sangat besar).
- contact.html: redirect ke /contatti/ (H1 "Contattaci", H2 "Scrivici il messaggio", label form "Nome"/"Cognome"/"Email"/"Telefono"/"Oggetto", "Seleziona un argomento" + opsi Informazioni Generali / Prodotti e servizi / Servizio Clienti / Manutenzione / Professionisti e Progetti / Ufficio Stampa / Altro).
- Jumlah H1 per halaman: index 0, pricing 1, about 1, blog 1, contact 1, careers 1.

## Isi homepage
- Country bar atas: "Scegli il paese o il territorio in cui ti trovi per vedere i contenuti locali." + "United States | it" + "CONTINUE".
- Copy: "L'ESSENZA DELLA LUCE", "Un nuovo design che diventa forma", "La vita oltre la forma: da una nuvola di petali", "Villa Toscana", "Villa K", "La nostra storia: l'azienda senza fabbrica".
- Ringkasan copy (paragraf panjang diringkas, bukan dikutip penuh): Greta terinspirasi telur burung unta; Fiammetta terinspirasi nyala api; Villa Toscana = interior dan eksterior yang dijalani dengan kebebasan total; "azienda senza fabbrica" = perusahaan tanpa pabrik.
- Desainer yang disebut: Renzo & Livia Colomba, Donata e Massimo Fusco, Atelier Oa, Philippe Stern, Marc Sandler, Patrizia Urbina, Ilaria Morelli, Luca Nicchio.
- Judul bagian dirender huruf demi huruf saat scroll; tanpa durasi terukur.
- Footer (hanya dari listing, tidak pernah terlihat visual): H4 "Iscriviti alla newsletter", H3 "Customer Care" (Guida alle fonti luminose, Avvisi, FAQ), H3 "Risorse utili" (Store Locator, Cataloghi, Press Area, My Kestrel Works 89), H3 "Kestrel Works 89" (Azienda, Sostenibilità, Designer, Contatti, Lavora con noi, Privacy Policy, Cookie Policy, Whistleblowing, Cookies Preferences). "© Kestrel Works 89 S.p.A. All rights reserved - Kestrel Works 89 S.p.A. Via dei Lumi 1 - 00000 Borgo Luce (XX)". Tanpa email dan tanpa telepon.
- Cookie banner hitam fixed di bawah: teks Italia yang panjang diringkas di build; toggle "Necessari" (checked, disabled), "Funzionalità", "Esperienza", "Misurazione", "Marketing"; tombol "Scopri di più", "Rifiuta tutto", "Accetta tutto". Banner menutupi sepertiga bawah saat scroll.
- /contact: tanpa cookie banner di tampilan atas; teks persetujuan privasi diringkas.

## §8A — Durasi dan easing animasi (10 baris; filled 7/20)
| # | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Video | 0 video teramati di browser (teramati) | tidak tercatat | Terverifikasi |
| 2 | Gambar | tidak tercatat (jumlah `<img>` mentah) | tidak tercatat | Terverifikasi |
| 3 | H1 | tidak tercatat (jumlah H1 mentah) | tidak tercatat | Terverifikasi |
| 4 | Iframe | tidak tercatat (jumlah iframe mentah) | tidak tercatat | Terverifikasi |
| 5 | Cookie banner | tidak tercatat (banner cookie fixed di bawah, menutupi sepertiga bawah, teramati) | tidak tercatat | Terverifikasi |
| 6 | Country bar | tidak tercatat (country bar di atas, teramati) | tidak tercatat | Terverifikasi |
| 7 | Slideshow fade (CSS) | 30 detik ease-in infinite; transition opacity 2 detik (terukur di CSS) | ease-in (slideshow__fade); ease (transition opacity) (terukur di CSS) | Terverifikasi |
| 8 | Animasi fade + pulse (CSS) | fadeInUpShort 1 detik; blockFadeIn 1,5 detik; blockPulse 1,5 detik (terukur di CSS) | ease (blockPulse, terukur di CSS) | Terverifikasi |
| 9 | Transition (CSS) | 0,3 detik (terukur di CSS, transition tersering) | ease-in-out (terukur di CSS, tersering) | Terverifikasi |
| 10 | Judul huruf demi huruf | tidak tercatat (judul huruf demi huruf, delay per huruf tidak tercatat di CSS, teramati) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (10V/0B/0X); filled 7/20.

## §12 — Catatan dan perbedaan
- Raw HTML vs browser (menunggu keputusan Moy): 1 `<video>` di HTML mentah (controls playsinline autoplay muted) vs 0 video di listing browser; 19 `<img>` mentah vs 0 gambar yang terlihat di browser; 0 `<h1>` di keduanya; 1 `<iframe>` mentah vs 0 iframe di browser.
- Footer tidak pernah terlihat visual (tertutup banner cookie) — hanya dari page listing; dicatat di build.
- Teks cookie banner yang panjang dan teks persetujuan privasi diringkas di build, bukan dikutip penuh.
- Judul bagian dirender huruf demi huruf (a letter-splitting script); delay per huruf tidak tercatat di CSS.
- Literal "USD" muncul 1 kali di HTML mentah (hanya di konfigurasi JSON, bukan teks terlihat) — tidak dibangun di build.
- Tidak ada testimoni di situs ini; tidak ada panel testimoni yang dibangun.
