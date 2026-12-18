# Spesifikasi Replika 1:1 — Solstice Roasters Prime

- **URL situs:** https://solsticeroastersprime.example
- **Jenis situs:** Toko online / e-commerce (barang kulit mewah, Shopify, EUR)
- **Tanggal observasi:** Kamis, 26 November 2026, 10:02–10:07 UTC (13:02–13:07 +03), observasi visual live desktop (1919×998)
- **Catatan:** nilai hex adalah perkiraan visual dari screenshot, bukan nilai dari stylesheet.
- **Sumber observasi:** `~/workspace/replika-website-270/inspeksi-visual-batch29-2026-11-26.md`, section "Solstice Roasters Prime"

## §1 IDENTITAS

- **Nama situs:** Solstice Roasters Prime
- **URL:** https://solsticeroastersprime.example
- **Jenis situs:** Toko online / e-commerce barang kulit mewah (tas tangan kulit, pouch, dompet, charm, strap), dibangun di Shopify, mata uang EUR (locale browser US menampilkan $).
- **Judul halaman homepage:** "Solstice Roasters Prime | Site officiel | Solstice Roasters Prime"
- **Tanggal observasi:** Kamis, 26 November 2026, 10:02–10:07 UTC.
- **Bahasa situs:** Prancis (homepage dan halaman produk), dengan pop-up negara dan cookie banner berbahasa Inggris.
- **Sifat konten:** Statis dengan harga live per locale; tidak ada mode gelap/terang yang teramati.

## §2 PETA SITUS

Situs BANYAK HALAMAN. Halaman utama yang direplikasi: homepage, La Maison, Contact, halaman produk Billy M, halaman 404 branded, dan halaman error polos (Shopify) untuk /contact.

| Halaman | URL asli | Dicapai dari | Status |
|---|---|---|---|
| Homepage | https://solsticeroastersprime.example | root | Live |
| La Maison (padanan /about) | /pages/la-maison | Footer "LA MAISON — La Maison" | Live |
| Contact (padanan /contact) | /pages/contact | Footer "SERVICE — Nous contacter" | Live |
| Produk Billy M | /products/sac-billy-m-agneau-noir | — (URL langsung) | Live |
| 404 branded | /pricing, /about, /blog, /careers | URL langsung (semuanya 404) | 404 branded |
| Error polos Shopify | /contact (URL pendek) | URL langsung | 404 polos |
| Nos boutiques | (footer "Nos boutiques") | Footer "LA MAISON — Nos boutiques" | Tidak dibuka — tidak direplikasi sebagai halaman |

- `/pricing`, `/about`, `/blog`, `/careers` semuanya mengembalikan 404 branded yang sama, tanpa redirect.
- `/contact` (URL pendek) mengembalikan halaman error Shopify yang lebih polos — berbeda dari 404 branded.
- Tidak ada padanan blog/journal dan tidak ada padanan careers yang ditemukan di mana pun.
- "Compte", "Rechercher", "Favoris", "Panier" tidak diklik — tidak direplikasi sebagai halaman.

## §3 PALET WARNA

Semua hex adalah perkiraan visual dari screenshot.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Putih / off-white | #FFFFFF / #FAF8F5 | Latar halaman, latar pop-up dan banner |
| Hitam / near-black | #111111 | Teks utama, logo, tombol gelap |
| Abu-abu gelap | #555555 | Teks sekunder, catatan kecil |
| Abu-abu muda (garis) | #DDDDDD | Garis pemisah, border field |
| Krem / beige muda | #F3EFE8 | Blok foto pengganti, latar section |
| Cokelat kulit (aksen) | #8A6D4B | Aksen label produk, blok gambar tas |

## §4 TIPOGRAFI

- **Font display (judul):** serif elegan (perkiraan visual: serif klasik ala Didot/Playfair — tidak terverifikasi dari stylesheet), berat regular/medium, huruf besar untuk heading section ("NOS SACS", "LA MAISON Solstice Roasters Prime").
- **Font isi:** sans-serif bersih (perkiraan visual: grotesque/Helvetica-like), berat regular, ukuran relatif kecil–sedang.
- **Font label/tombol:** sans-serif, huruf kapital semua untuk tombol ("AJOUTER AU PANIER", "ENVOYER LE MESSAGE", "DÉCOUVRIR").
- **Alignment:** judul hero rata kiri (teramati); heading section rata kiri; footer rata kiri; teks newsletter rata kiri.
- **Line-height:** normal–longgar (tidak tercatat angkanya).

## §5 LAYOUT UMUM

- Full-width dengan container konten; header tiga kolom (MENU kiri, logo tengah, ikon kanan).
- Top banner satu baris di atas header, di semua halaman.
- Hero carousel full-width.
- Section homepage berurutan dari atas ke bawah (lihat §6).
- Footer multi-kolom (SERVICE, LA MAISON, LÉGAL, NOUS SUIVRE) + baris copyright + pemilih delivery.
- Radius sudut: kecil/0 pada tombol dan field (tampilan tajam, minimal).
- Bayangan: tidak ada bayangan menonjol yang teramati.
- Pop-up negara dan cookie banner menutupi halaman di setiap halaman (lihat §8).

## §6 URUTAN SECTION PER HALAMAN

### Homepage
1. Top banner
2. Header (MENU, logo, Compte / Rechercher / Favoris / Panier)
3. Hero carousel (6 slide)
4. (b) "Trouvez votre prochain compagnon" + link "Découvrir nos sacs"
5. (c) "L'esprit libre..." (terpotong) + tombol "Découvrir"
6. (d) "NOS SACS" dan "NOS ACCESSOIRES" (link gambar)
7. (e) "Allons plus loin ensemble..." (terpotong) + tombol "Découvrir nos boutiques"
8. (f) Strip reassurance (4 item)
9. (g) Newsletter "Avant-Première"
10. Footer
11. Overlay: pop-up negara + cookie banner (di setiap halaman)

### La Maison (/pages/la-maison)
1. Top banner, header, footer (sama seperti homepage)
2. H1 "La Maison", H2 "LA MAISON Solstice Roasters Prime", teks pembuka "La Maison Solstice Roasters Prime est créée en 2002..."
3. H2 "Les copines d'abord !" — konten di bawah fold tidak tercatat

### Contact (/pages/contact)
1. Top banner, header, footer (sama seperti homepage)
2. H1 "Contactez-nous", info "SERVICE CLIENT / Ouvert du lundi au vendredi de 9h30 à 18h"
3. Form kontak (lihat §7)
4. Heading FAQ "Questions fréquentes", link "Consulter notre FAQ"

### Produk Billy M
1. Top banner, header, footer (sama seperti homepage)
2. H1 "Billy M", "Sac souple en cuir", warna "Agneau Noir", harga live "$920"
3. Tombol "AJOUTER AU PANIER", estimasi pengiriman
4. Accordion: "Description", "Matière et entretien", "Détails signature", "Livraison et retour"
5. Link "Voir toutes les couleurs", kontrol video (panel berlabel), produk terkait (daftar katalog)

### 404 branded (/pricing, /about, /blog, /careers)
1. Top banner, header, footer (sama seperti homepage)
2. H1 "Houston, nous avons un problème !", teks "Nous ne parvenons pas à trouver la page que vous recherchez.", link "Revenir à l'accueil"

### Error polos Shopify (/contact URL pendek)
1. Judul "404 Page introuvable", teks "Un problème est survenu. Que s’est-il passé? 404 Page introuvable. Que puis-je faire? Retourner à la page précédente." — tanpa header/footer situs yang lengkap.

## §7 PER SECTION

### Top banner (semua halaman)
- Teks persis: "Une petite attention sera ajoutée à votre panier dès 250 € d’achat, dans la limite des stocks disponibles."

### Header
- Kiri: "MENU" (collapsed disclosure; isinya tidak terlihat / tidak bisa dibuka saat pop-up ada).
- Tengah: logo "Solstice Roasters Prime".
- Kanan: ikon/link "Compte", "Rechercher", "Favoris", "Panier".
- Tidak ada item menu verbatim yang bisa diverifikasi — jangan dikarang.

### Hero carousel (homepage)
- Carousel 6 slide; counter terlihat "1/6" lalu "2/6".
- Slide 1 — H1: "Laissez-vous séduire par Hubert", tombol "Découvrir". Tidak ada subtext di bawah H1 yang terlihat di teks halaman.
- Slide 2 — heading "Idées cadeaux", link "Découvrir nos idées cadeaux".
- Slide 3–6 — tidak tercatat (judul tidak teramati).
- Foto hero diganti blok berlabel CSS di replika (bukan foto asli).

### Section (b) — Temukan pendamping
- Heading: "Trouvez votre prochain compagnon"
- Link: "Découvrir nos sacs"

### Section (c)
- Heading (terpotong di tampilan): "L'esprit libre..."
- Tombol: "Découvrir"

### Section (d) — Kategori
- "NOS SACS" dan "NOS ACCESSOIRES" (link gambar).
- Tidak ada harga yang ditampilkan di homepage — teks homepage tidak berisi nama produk atau harga.

### Section (e)
- Heading (terpotong di tampilan): "Allons plus loin ensemble..."
- Tombol: "Découvrir nos boutiques"

### Section (f) — Strip reassurance
- "Paiement sécurisé / dans votre devise locale"
- "Paiement via Klarna / disponible"
- "Retours étendus / jusqu'au 03 janvier 2027"
- "Emballage cadeau / pour toute commande"

### Section (g) — Newsletter
- Heading: "Avant-Première"
- Teks: "Inspirations, nouveautés et accès privilégié aux pré-lancements en ligne." / "Découvrez chaque collection en avant-première."
- Field: "E-mail", tombol: "S’inscrire"
- Catatan: "Votre email sert uniquement à la newsletter." / "Vous pouvez vous désinscrire à tout moment."
- Form newsletter TIDAK diisi saat observasi; di replika submit hanya menampilkan pesan konfirmasi statis.

### Footer (berurutan)
- "SERVICE — Livraison, Suivi de commande, Effectuer un retour, Entretien et conseils, FAQ, Nous contacter"
- "LA MAISON — La Maison, Yes Future!, Cœur de forêt, Matières et entretien, Nos boutiques, Questions fréquentes"
- "LÉGAL — Conditions générales de vente, Politique de cookies, Politique de confidentialité, Mentions légales"
- "NOUS SUIVRE — Facebook, Instagram, Pinterest, TikTok"
- "Copyright 2026"
- Tombol pemilih delivery: "États-Unis (US) - United States Dollar ($)"
- TIDAK ada alamat email atau nomor telepon di header, body homepage, atau footer seperti yang teramati.

### Pop-up negara (dialog, di setiap halaman)
- "Are you in the United States?"
- "Discover a new shopping experience"
- Poin: "Pay in USD" (literal situs), "Free shipping on all orders above $600 USD" (literal situs), "Pay by credit card, PayPal, or in 3 or 4 installments with Klarna", "Customs duties included"
- Field: "Country: United States (USD $)" (literal situs), "Language: English"
- Tombol: "Shop now"
- Tidak ada kontrol close (×) yang terlihat. Pop-up TIDAK hilang saat "Shop now" diklik dua kali maupun saat Escape ditekan dalam sesi observasi.

### Cookie banner (bawah, di setiap halaman)
- Teks persis: "Solstice Roasters Prime uses cookies, including third-party cookies, for operational purposes, statistical analyses, personalizing your experience, to offer you targeted advertising content, and to analyze this content. You can accept these cookies by clicking on 'Allow all' or click on 'Cookie settings' to manage your preferences or consult our Cookie Policy for more information."
- Tombol: "Cookies Settings", "Allow all", dan link "Reject All" di kiri bawah.
- TIDAK diklik saat observasi.

### La Maison (/pages/la-maison)
- Judul halaman: "Découvrez l'histoire de la Maison – Solstice Roasters Prime"
- H1: "La Maison"
- H2: "LA MAISON Solstice Roasters Prime"
- Teks pembuka: "La Maison Solstice Roasters Prime est créée en 2002..."
- H2: "Les copines d'abord !"
- Konten di bawah fold tidak tercatat — jangan dikarang.

### Contact (/pages/contact)
- Judul halaman: "Contactez notre service client – Solstice Roasters Prime"
- H1: "Contactez-nous"
- "SERVICE CLIENT / Ouvert du lundi au vendredi de 9h30 à 18h"
- Form kontak (TIDAK diisi): "Nom*" (wajib), "Prénom*" (wajib), "Adresse e-mail*" (wajib), "Téléphone • optionnel", "Numéro de commande • optionnel", "Objet de votre demande*" (dropdown: "Mon compte, Commande eshop, Livraison, Échange, retour et remboursement, Service après-vente & entretien, La Maison Solstice Roasters Prime, Partenariat presse & influence, Carrières, Partenariat commercial, Informations sur les produits, Demande de renseignements"), "Message*" (wajib), tombol "ENVOYER LE MESSAGE".
- Catatan consent: "En envoyant ce message, vous acceptez d’être contacté par Solstice Roasters Prime…" dengan link "la Politique de confidentialité".
- Heading FAQ: "Questions fréquentes", link: "Consulter notre FAQ".
- TIDAK ada alamat email atau nomor telepon di halaman kontak seperti yang teramati.
- Form di replika: submit hanya menampilkan pesan konfirmasi statis.

### Produk Billy M (/products/sac-billy-m-agneau-noir)
- Judul halaman: "Sac Billy M Agneau Noir – Solstice Roasters Prime"
- H1: "Billy M"
- "Sac souple en cuir", warna "Agneau Noir"
- Harga live (locale US): "$920"
- Tombol: "AJOUTER AU PANIER"
- "Livraison estimée entre le mer. 2 décembre - jeu. 3 décembre"
- Accordion: "Description", "Matière et entretien", "Détails signature", "Livraison et retour" — isi accordion tidak tercatat verbatim; di replika accordion menampilkan judul saja + catatan "isi tidak tercatat".
- Link: "Voir toutes les couleurs"
- Kontrol video: tombol "Charger la vidéo: Sac Billy M Agneau Noir" dengan label "Lire la vidéo" — TIDAK diklik/diputar, jadi autoplay dan durasi tidak terverifikasi; replika memakai panel berlabel, BUKAN elemen video.

### 404 branded
- Judul: "404 Page introuvable – Solstice Roasters Prime"
- H1: "Houston, nous avons un problème !"
- Teks: "Nous ne parvenons pas à trouver la page que vous recherchez."
- Link: "Revenir à l'accueil"

### Error polos Shopify (/contact URL pendek)
- Judul: "404 Page introuvable"
- Teks: "Un problème est survenu. Que s’est-il passé? 404 Page introuvable. Que puis-je faire? Retourner à la page précédente."

## §8 KOMPONEN & INTERAKSI

- **Carousel hero:** maju otomatis; counter "1/6" → "2/6"; slide 1–2 tercatat, slide 3–6 tidak tercatat.
- **Menu "MENU":** collapsed disclosure; isi tidak terlihat dan tidak bisa dibuka saat pop-up ada (overlay menghalangi).
- **Pop-up negara:** dialog di setiap halaman; tidak ada tombol close; "Shop now" diklik dua kali dan Escape dicoba — pop-up TIDAK hilang dalam sesi observasi.
- **Cookie banner:** bawah halaman, tiga kontrol ("Cookies Settings", "Allow all", "Reject All"); tidak diklik saat observasi.
- **Accordion produk:** empat accordion di halaman Billy M; isi tidak tercatat verbatim.
- **Form newsletter:** field "E-mail" + "S’inscrire"; tidak diisi.
- **Form kontak:** 8 field + dropdown subject + tombol "ENVOYER LE MESSAGE"; tidak diisi.
- **Pemilih delivery footer:** "États-Unis (US) - United States Dollar ($)".
- **Video produk:** hanya kontrol "Charger la vidéo" / "Lire la vidéo"; tidak diputar.
- **Loader:** TIDAK ada yang teramati.
- **Hover/scroll:** tidak terverifikasi (overlay pop-up menghalangi pengujian scroll/hover di belakangnya, dan tidak ada hover yang dilakukan).

## §8A TABEL ANIMASI / GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Carousel hero homepage maju otomatis | Otomatis saat halaman dimuat | Slide dan counter berubah: slide "1/6", H1 "Laissez-vous séduire par Hubert", pada 10:03, menjadi slide "2/6", citra "Idées cadeaux", pada 10:04–10:05 | tidak tercatat | V |
| 2 | Pop-up negara muncul saat halaman dimuat | Load halaman | Dialog "Are you in the United States?" tampil menutupi halaman di setiap halaman, dengan overlay yang meredupkan konten di belakangnya | tidak tercatat | V |
| 3 | Cookie banner muncul saat halaman dimuat | Load halaman | Banner muncul di bawah halaman di setiap halaman | tidak tercatat | V |
| 4 | Navigasi manual carousel hero (panah/dot) | Klik pengguna | Kontrol navigasi manual tidak terverifikasi; hanya counter "1/6" dan "2/6" yang terlihat | tidak tercatat | B |
| 5 | Menu "MENU" membuka panel navigasi | Klik "MENU" | Isi menu tidak terlihat dan tidak bisa dibuka saat pop-up ada; perilaku buka/tutup tidak terverifikasi | 200ms ease-in-out (menu-drawer-nav-open, --drawer-animation-speed: 0.2s) | B |
| 6 | Accordion produk membuka/menutup | Klik judul accordion | Accordion "Description", "Matière et entretien", "Détails signature", "Livraison et retour" ada di halaman Billy M, tetapi tidak diklik; isi dan perilaku buka/tutup tidak terverifikasi | tidak tercatat | B |
| 7 | Video produk diputar (autoplay) | Load halaman / klik "Lire la vidéo" | Kontrol video "Charger la vidéo: Sac Billy M Agneau Noir" ada, tetapi TIDAK diklik/diputar; autoplay dan durasi tidak terverifikasi | tidak tercatat | B |
| 8 | Efek reveal saat scroll | Scroll halaman | Tidak terverifikasi; overlay pop-up menghalangi pengujian scroll di belakangnya | tidak tercatat | B |
| 9 | Efek hover (tautan, tombol, kartu) | Hover | Tidak terverifikasi; tidak ada hover yang dilakukan | tidak tercatat | B |
| 10 | Umpan balik submit form newsletter | Submit form | Form tidak diisi saat observasi; pesan sukses/error tidak terverifikasi | tidak tercatat | B |
| 11 | Umpan balik submit form kontak | Submit form | Form tidak diisi saat observasi; pesan sukses/error tidak terverifikasi | tidak tercatat | B |
| 12 | Marquee / ticker berjalan | — | Tidak ada marquee yang teramati di halaman mana pun | tidak tercatat | X |
| 13 | Animated counter / angka menghitung naik | — | Tidak ada animated counter yang teramati di halaman mana pun | tidak tercatat | X |
| 14 | Loader / preloader | — | Tidak ada loader yang teramati; halaman langsung dimuat ke konten dengan pop-up negara sudah ada | tidak tercatat | X |

Ringkasan §8A: Total: 14 gerakan. Terverifikasi (V): 3 gerakan. Belum teramati (B): 8 gerakan. Tidak ada di situs (X): 3 gerakan.

## §9 ALUR

1. **Kunjungan homepage:** top banner → header → hero carousel (otomatis) → section b–g → newsletter → footer; pop-up negara + cookie banner menutupi halaman sejak load.
2. **Navigasi footer:** SERVICE / LA MAISON / LÉGAL / NOUS SUIVRE → halaman terkait (hanya La Maison dan Contact yang terverifikasi live; "Nos boutiques" tidak dibuka).
3. **Halaman produk Billy M:** H1 → harga live "$920" → "AJOUTER AU PANIER" → estimasi pengiriman → accordion → "Voir toutes les couleurs" → kontrol video (tidak diputar).
4. **Form kontak:** isi Nom* → Prénom* → Adresse e-mail* → Téléphone (opsional) → Numéro de commande (opsional) → Objet de votre demande* → Message* → "ENVOYER LE MESSAGE" (tidak diisi/dikirim saat observasi).
5. **Form newsletter:** isi "E-mail" → "S’inscrire" (tidak diisi saat observasi).
6. **URL pendek yang tidak ada:** /pricing, /about, /blog, /careers → 404 branded; /contact (URL pendek) → halaman error Shopify polos.

## §10 RESPONSIF

- Observasi hanya viewport desktop 1919×998.
- Layout mobile dan tablet BELUM terverifikasi — jangan ditebak; replika memakai CSS responsif generik (kolom footer menumpuk di layar sempit) sebagai pilihan replika, bukan sebagai fakta teramati.
- Perilaku header saat scroll tidak terverifikasi.

## §11 YANG TIDAK ADA

- Tidak ada loader / preloader.
- Tidak ada marquee, animated counter, atau elemen bergerak lain selain carousel hero.
- Tidak ada <video> di homepage; di halaman produk hanya ada kontrol video yang tidak diputar.
- Tidak ada halaman pricing/plan, billing toggle, free plan, atau trial (toko e-commerce, bukan SaaS).
- Tidak ada padanan blog/journal; tidak ada padanan careers; tidak ada daftar pekerjaan atau gaji di mana pun.
- Tidak ada alamat email atau nomor telepon di header, body homepage, footer, atau halaman kontak seperti yang teramati.
- Tidak ada nama produk atau harga di homepage.
- Tidak ada tombol close (×) pada pop-up negara.
- Tidak ada harga sale/diskon yang teramati di mana pun.

## §12 YANG BELUM PASTI

- **Item menu header "MENU":** isi menu tidak tercatat — tidak ada item menu verbatim yang bisa diverifikasi.
- **Slide carousel 3–6:** judul tidak tercatat; hanya slide 1 ("Laissez-vous séduire par Hubert") dan slide 2 ("Idées cadeaux") yang tercatat.
- **Judul section (c) dan (e):** terpotong di tampilan — "L'esprit libre..." dan "Allons plus loin ensemble...".
- **Durasi carousel otomatis:** tidak tercatat (perubahan slide teramati antara 10:03 dan 10:04–10:05).
- **Isi accordion Billy M:** tidak tercatat verbatim.
- **Konten di bawah fold /pages/la-maison dan /pages/contact:** tidak tercatat di luar yang dikutip di §7.
- **Halaman "Nos boutiques":** tidak dibuka; isi tidak tercatat.
- **"Compte", "Rechercher", "Favoris", "Panier":** tidak diklik; alur akun, pencarian, favorit, dan keranjang/checkout tidak terverifikasi.
- **Pemutaran/durasi video Billy M:** tidak terverifikasi (kontrol tidak diklik).
- **Layout mobile/tablet:** tidak terverifikasi.
- **Literal "USD" di situs asli (didokumentasikan di sini, BUKAN di build):** situs menulis literal "USD" di pop-up negara — "Pay in USD", "Free shipping on all orders above $600 USD", field "Country: United States (USD $)" — dan di halaman produk — "Livraison à domicile offerte dès $600 USD". Di build, semua itu ditulis tanpa kata "USD" berdiri sendiri (mis. "Pay in $", "Free shipping on all orders above $600", "Country: United States ($)"), mengikuti aturan proyek (penanganan kelas-Kontu). Label pemilih footer "États-Unis (US) - United States Dollar ($)" dipertahankan apa adanya di build karena itu bukan kata "USD" berdiri sendiri, melainkan bagian dari label pemilih.
- **Harga katalog (EUR, lewat API perusahaan — suplemen; harga live menang bila ada selisih):** Sac Billy M Agneau Noir €660.00; Sac Bobi S Chèvre Noir €480.00; Sac Bobi Chèvre Carmin €710.00; Sac Andy Buffle Noir Brass €780.00; Sac Lulu M Agneau Bubble Burgundy €720.00; Sac Pepito M Chèvre Carmin €940.00; Sac Cabas Léon M Croûte Velours Caramel €590.00; Lino banane Croûte Velours Noir €380.00; Popoche XS €140.00; Popoche M Chèvre Noir €180.00; Porte-monnaie Henri Buffle Avocat €180.00; Charms Michel Multimat Lion €60.00; Charms Michel Multimat Bleu €75.00; Bandoulière chaine Chèvre Noir €140.00 — semuanya in stock; TIDAK ada harga sale. Angka katalog EUR: €60.00, €75.00, €140.00, €160.00, €180.00, €380.00, €480.00, €540.00, €570.00, €590.00, €660.00, €670.00, €690.00, €710.00, €720.00, €730.00, €740.00, €780.00, €800.00, €840.00, €940.00.
- **Konflik katalog Billy M:** harga Billy M di daftar produk Poppy (480.00 EUR) bertentangan dengan bukti katalognya sendiri (€660.00) dan halaman live ($920) — dipakai €660.00 katalog dan $920 live; JANGAN pakai 480.00 EUR untuk Billy M.
- **Harga live yang menang:** halaman Billy M di locale US browser menampilkan "$920" (katalog €660.00 — produk yang sama, locale/mata uang berbeda; pemilih footer situs diatur ke "États-Unis (US) - United States Dollar ($)").
- **Angka uang lain:** top banner "250 €"; "Livraison offerte à partir de $1,000"; "Livraison à domicile offerte dès $600. Frais de douanes inclus pour toute commande aux USA." (literal situs "$600 USD" — ditulis "$600" di build); Klarna "in 3 or 4 installments" (tanpa jumlah).
