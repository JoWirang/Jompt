# Spesifikasi Replika 1:1 — Bramble & Oak Digital — https://site.example

Gabungan No. 304 (DPS batch 21, Landbook). Diobservasi live 27 Nov 2026. Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (Women). Tidak ada form yang diisi, tidak ada login. Cookie modal muncul saat reload dan dibiarkan terlihat, tidak diterima/ditutup; modal memblokir hover WOMEN dan MEN.

## 1. Identitas

- Nama situs: Bramble & Oak Digital
- URL: https://site.example
- Jenis: toko fashion e-commerce (pakaian wanita/pria), homepage pendek + halaman kedua Women.
- Bahasa: Inggris.
- Tidak ada login gate, tidak ada age gate. Cookie modal ada (tengah, muncul saat reload).

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Hitam, putih, dan cokelat-abu redup (muted grey-brown).
- Wordmark "Bramble & Oak Digital" serif elegan dengan "EST. IN NORDHAVEN" di bawah; teks lain sans kecil polos.
- Tidak ada nama font yang dicatat dalam observasi browser; tidak ada kode hex yang dicatat.

## 3. Header dan navigasi

- Top bar: "25% BLACK WEEK SPECIAL" (dengan chevron).
- Header: "Bramble & Oak Digital" serif dengan "EST. IN NORDHAVEN" di bawah; "WOMEN" / "MEN" di kiri, pill "Search" dan ikon help/account/wishlist/cart di kanan.
- Hover WOMEN dan MEN 2×: terblokir cookie modal (dilaporkan "covered"), tidak ada yang teramati.

## 4. Hero

- Layar split: kiri, wanita berjaket krem berbulu di atas sofa cokelat; kanan, grup tujuh pria bermantel redup dengan latar abu-abu.
- Tombol outline di bawah: "Women" / "Men".
- Hero slide berubah saat scroll (slide kedua: panel abu-abu dengan "B & O" dan crest asosiasi sepak bola, kaki di atas karpet hijau).
- Homepage pendek — hero plus footer saja.

## 5. Isi homepage

- Hero plus footer saja (tidak ada bagian lain).

## 6. Footer

- "SUBSCRIBE TO THE NEWSLETTER AND STAY UP TO DATE" / "NEWSLETTER REGISTRATION".
- "CONTACT" / "Phone" / "00800 0000 0000" / "Mo-Sa 8:00 to 20:00" / "Write to us" / "To the contact form" / "REGISTER RETURN" / "WITHDRAW ORDER".
- "CUSTOMER SERVICE" / "FAQ" / "Shipping information" / "Sustainability Report" / "Track parcel".
- "OUR SERVICES" / "Gift voucher" / "Newsletter" / "Repairments & Replacements" / "Storefinder".
- "MY ACCOUNT" / "Profile & Preferences" / "Profile" / "Orders & Returns".
- "COMPANY" / "Bramble & Oak Digital" / "Career" / "Sustainability" / "Press".
- Impact-certified badge: "Part of a global movement working to benefit people and the planet."
- "© 2026 Bramble & Oak Digital All rights reserved".
- "Change country/language".

## 7. Halaman kedua — Women (https://site.example)

- Nav baris kedua: "New in" (dengan "…" overflow), "Clothing", "Shoes", "Bags", "Accessories", "Sustainability", "Black Week", "Christmas".
- Hero: latar hitam dengan lettering blok putih staggered "25% BLACK WEEK SPECIAL" dan "Shop now →".
- Di bawah: "DISCOVER OUR GIFT HIGHLIGHTS FOR CHRISTMAS."
- "OUR MOST POPULAR CATEGORIES" / "Discover popular seasonal pieces".
- Tiles: "Bramble & Oak Digital | SOFTCELL™ Discover now" dan "NEW BODYWEAR Discover now".
- Tidak ada cookie modal di tab ini.

## 8. Animasi

- Hero slide berubah (split fashion ke panel abu-abu "B & O" + crest, kaki di karpet hijau) — terlihat saat scroll; pemicu (otomatis/rotasi) tidak dipastikan.
- Hover WOMEN/MEN: terblokir cookie modal, tidak teramati.
- Chevron top bar "25% BLACK WEEK SPECIAL": tidak diuji.
- Cookie modal muncul saat reload dan halaman meredup — kemunculan modal, bukan animasi yang didokumentasikan.
- Tidak ada durasi animasi yang terukur — semua durasi "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Hero slide change (fashion split to a grey panel with "B & O" and a football-association crest, feet on green carpet) | During scrolling / automatic rotation — trigger not established | Terverifikasi | tidak tercatat |
| 2 | WOMEN / MEN hover menus | Hover 2x each, header | BELUM TERAMATI (hover blocked by cookie overlay) | tidak tercatat |
| 3 | Top bar "25% BLACK WEEK SPECIAL" chevron (expandable promo) | Click/hover | BELUM TERAMATI (not tested) | tidak tercatat |
| 4 | Cookie modal fade-in and page dimming | Reload | BELUM TERAMATI (modal appearance; cookie modal is never replicated in the build) | tidak tercatat |

Terdokumentasi: 1 animasi. Belum teramati: 3 animasi.

## 9. Alur

Homepage: top bar — header — hero split — footer. Halaman kedua Women dibuka dari tombol "Women" di hero; berisi hero "25% BLACK WEEK SPECIAL" — "DISCOVER OUR GIFT HIGHLIGHTS FOR CHRISTMAS." — "OUR MOST POPULAR CATEGORIES".

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Semua foto diganti placeholder berlabel (bukan foto asli).
- Interval pergantian slide hero di build adalah placeholder implementasi (durasi asli "tidak tercatat"; pemicu pergantian tidak dipastikan).
- Cookie modal tidak direplika di build.
- Tidak ada marquee atau counter yang direplika (tidak ada yang teramati).

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Cookie modal muncul saat reload (tidak ada di load pertama). Teks modal verbatim: "Cookies: We need your consent" / "In order to make our online services more engaging, we use cookie-based tools with your consent (which can be withdrawn at any time) to recognize your browser. This allows us to display personalized product suggestions on our website and partner sites (like large ad networks) and tailor newsletter content (via email and mail), possibly by merging your usage behavior and guest purchases with your customer account. In addition, we use methods in which encrypted contact information (email addresses) is transmitted to advertising partners in order to optimize the attribution of advertising interactions to a user and the measurement of our ads' performance. Additionally, we track the use of our online services (potentially through video recordings of browser window content) and analyze this for statistical purposes, improving our website and understanding your response to product suggestions, including calculating compensation for our advertising partners. Our personalisation tools also include providing a size advisor feature. Below, you can select specific categories of cookie-based tools or review details about these categories and each individual tool beforehand." / "We also use cookies essential for seamless navigation on the website without your consent (essential cookies). You can find details in our privacy information." / "Privacy Policy" / "Imprint" / "More Information" / toggles "Analytics" / "Marketing" / "Personalisation" (all off) / tombol "Save Settings" / "Accept All". Modal ini TIDAK direplika di build. Modal meredupkan seluruh halaman dan memblokir hover WOMEN dan MEN; scrolling tetap bekerja.
- Homepage pendek: hero plus footer saja.
- "Repairments & Replacements" adalah teks footer verbatim.
