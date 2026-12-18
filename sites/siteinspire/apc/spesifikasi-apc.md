# Spesifikasi — Harbor Craft 12 (#935, SiteInspire)

- Situs: Harbor Craft 12 — https://harborcraft12.example
- Redirect: homepage https://harborcraft12.example → https://harborcraft12.example /pricing, /about, /blog, /careers tanpa redirect (live 404); /contact https://harborcraft12.example → https://harborcraft12.example (live)
- Judul tab: homepage "Harbor Craft 12 Paris | Boutique officielle | Harbor Craft 12"; /pricing, /about, /blog, /careers "404 Page introuvable | Harbor Craft 12"; /contact "Contact | Harbor Craft 12"
- H1 per halaman: homepage 1, /pricing 1, /about 1, /blog 1, /contact 0, /careers 1
- Video per halaman (browser): semua halaman 0
- Iframe per halaman (browser): semua halaman 0
- Gambar per halaman (browser): homepage 3 decoded di load pertama, 9 decoded di footer, 0 unavailable di setiap tampilan; satu state pending transien di homepage: 24 decoded + 2 pending pada satu langkah scroll (dua tile produk paling kanan, 304 × 440 px), lalu 27 decoded + 0 pending di langkah berikutnya; sub-halaman masing-masing 2 decoded, 0 pending, 0 unavailable

## Inspeksi terminal
DIBLOKIR — curl homepage CDN provider 403, dua percobaan ("Verifying your connection...", 9.132 byte lalu 5.019 byte). §8A dari observasi browser. Hitungan mentah `<video>`/`<img>`/`<h1>`/`<iframe>` BELUM TERAMATI; tidak ada bypass.

## Halaman utama (index.html)
- H1: "Harbor Craft 12 Paris Boutique en ligne Harbor Craft 12 : mode française pour femme et homme." — teks/alt tautan logo; di screenshot hanya "Harbor Craft 12" yang terlihat sebagai logo.
- H2: enam tile produk — "Pull en laine" ×3 (230€, 230€, 195€) + "Pull en cachemire" ×3 (425€, 400€, 400€). TIDAK ADA H3. Label section lain — "la sélection cadeaux", "les quilts", "harbor craft 12 golf", "harbor craft 12 magazine", "harbor craft 12 moorfield", "denim", "Harbor Craft 12 Tempo", "sacs", "boutiques" — adalah tautan/teks biasa, bukan heading.
- Promo bar atas, berputar: "Profitez de -20 % dès 2 articles achetés*" dan, di tampilan berikutnya, "Surplus jusqu'à -50 % Femme | Homme" (interval tidak diketahui — tidak ada timing yang diinventarisasi).
- Navigasi utama: "cadeaux", "surplus", "Harbor Craft 12 Tempo", "denim", "sacs", "femme", "homme", "lifestyle", "l'univers Harbor Craft 12"; navigasi sekunder: "Recherche", "Connexion", "Panier".
- Label hero/seleksi: "la sélection cadeaux — femme", "la sélection cadeaux — homme", "sac grace".
- Service strip: "paiement" / "100% sécurisé"; "retour" / "offert"; "livraison offerte" / "dès 250€"; "une question ?" / "nous contacter".
- Footer: heading "NEWSLETTER", "BESOIN D'AIDE ?", "INFORMATIONS", "Harbor Craft 12"; tautan "faq", "livraison", "retours", "suivre votre colis", "demander un retour", "guide d'entretien", "nous contacter", "nos boutiques", "cgv", "politique de confidentialité", "programme fidélité cgu", "accessibilité", "la marque", "le magazine", "nous rejoindre", "nos engagements", "programme de collecte", "index égalité professionnelle", "traçabilité", "harborcraft12.example". Baris footer: "© copyright 2026". Selektor negara/bahasa "France" dan "Français". Sosial: "Nous suivre sur Instagram", "Nous suivre sur TikTok", "Nous suivre sur YouTube", "Nous suivre sur Facebook". Field newsletter "Email" + tombol "S'abonner". TIDAK ADA kontak footer (email, alamat pos, telepon) di homepage.
- Copy newsletter terpotong di tampilan halaman dan sebagian tertutup pop-up; diringkas: mengundang pendaftaran untuk informasi koleksi dan penawaran. Tidak dikutip penuh.
- Pop-up hadir sepanjang kunjungan, tidak didismiss: di load pertama penawaran newsletter dengan "-10%" dan tombol "S'abonner"; setelah satu reload menjadi pop-up geo-redirect: "It seems you're in [flag] the United States. Redirect to Redirect US Canada?" dengan tombol "Yes, please" dan "No, thanks". Pop-up meredupkan halaman dan menutupi tengah setiap screenshot, termasuk di sub-halaman.
- TIDAK ADA cookie banner di homepage (sebelum atau sesudah reload) atau di sub-halaman mana pun; "politique de confidentialité" hanya muncul sebagai tautan footer.
- TIDAK ADA testimoni.
- Gerakan: tidak ada durasi yang diukur. Promo bar berubah antara dua pesan (banner berputar). Baris produk punya kontrol carousel "Précédent" / "Suivant". Gambar dimuat progresif saat scroll. TIDAK ADA video autoplay atau animasi jelas lainnya. Pop-up berubah dari penawaran newsletter sebelum reload menjadi penawaran geo-redirect setelah reload.

## Sub-halaman
- /pricing (pricing.html): 404. H1 "404". Intro copy, sebagian tertutup pop-up geo dan terpotong di tampilan halaman: "Nous n'avons pas pu trouver la page que vous recherchiez. Veuillez utiliser la navigation ou le bout" [sic — terpotong di tampilan]. Tautan "EXPLORER NOS PRODUITS". Service strip dan footer mengikuti di bawah. Area utama abu-abu besar yang sebagian besar kosong di belakang pop-up.
- /about (about.html): 404, template sama seperti /pricing: H1 "404", intro copy yang sama, tautan "EXPLORER NOS PRODUITS".
- /blog (blog.html): 404, template sama seperti /pricing: H1 "404", intro copy yang sama, tautan "EXPLORER NOS PRODUITS".
- /contact (contact.html): live di /pages/contact. Heading terlihat: "CONTACT" (ditampilkan sebagai teks halaman; TIDAK ADA elemen heading yang terdaftar untuknya di tampilan halaman — dibangun sebagai teks biasa, BUKAN H1). Intro: "Contactez-nous en renseignant le formulaire ci-dessous." Field/label form: "Prénom", "Nom de famille", "E-mail", "Ville", "Sélectionner un sujet", "Message", dan kontrol submit ditampilkan sebagai "Soumettre" di screenshot ("Next" di tampilan halaman). Informasi kontak: "hello@harborcraft12.example" dan "+00 (0)0 00 55 50 10", dengan jam buka dimulai "Lundi - Jeudi : 9h30 - 12h30 et 14h - 18h" dan "Vendredi : …" (terpotong di tampilan; tidak dilengkapi di sini). TIDAK ADA alamat pos.
- /careers (careers.html): 404, template sama seperti /pricing: H1 "404", intro copy yang sama, tautan "EXPLORER NOS PRODUITS".

### §8A DURASI & EASING (ANIMASI TERUKUR)

| No | Elemen | Durasi | Easing | Status |
|---|---|---|---|---|
| 1 | Promo bar berputar (2 pesan, interval tidak diketahui) | tidak tercatat (promo bar berputar, interval tidak diketahui) | tidak tercatat | Terverifikasi |
| 2 | 0 video di semua halaman (browser) | 0 video di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 3 | 0 iframe di semua halaman (browser) | 0 iframe di semua halaman (teramati) | tidak tercatat | Terverifikasi |
| 4 | 1 gambar pending sesaat di homepage | tidak tercatat (2 gambar pending sesaat, lalu decoded) | tidak tercatat | Terverifikasi |
| 5 | Gambar dimuat progresif saat scroll | tidak tercatat (gambar dimuat progresif saat scroll, durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 6 | Pop-up berubah setelah reload (newsletter → geo-redirect) | tidak tercatat (pop-up berubah setelah reload, durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 7 | Tidak ada gerakan/animasi teramati (selain promo bar) | tidak ada gerakan teramati (terverifikasi) | tidak tercatat | Terverifikasi |
| 8 | Terminal diblokir (CDN provider 403) | terminal diblokir | tidak tercatat | BELUM TERAMATI |
| 9 | Area utama 404 kosong abu-abu besar | tidak tercatat (area utama 404 kosong, bukan fakta timing) | tidak tercatat | Terverifikasi |
| 10 | Kontrol carousel "Précédent"/"Suivant" (tanpa gerakan terukur) | tidak tercatat (kontrol carousel tanpa gerakan terukur) | tidak tercatat | Terverifikasi |

§8A counts: 10 baris (9V/1B/0X); sel Durasi/Easing terisi: 2/20.

## §12 Catatan lain
- Situs ini adalah boutique e-commerce Prancis ("Boutique officielle"), bukan situs agensi/portofolio — path /pricing, /about, /blog, dan /careers yang dipakai di sini bukan rute situs; hanya /contact yang menuju halaman asli.
- Harga dalam euro ditulis apa adanya (230€, 230€, 195€, 425€, 400€, 400€, "dès 250€").
- Hitungan mentah `<video>`/`<img>`/`<h1>`/`<iframe>` BELUM TERAMATI (terminal diblokir).
