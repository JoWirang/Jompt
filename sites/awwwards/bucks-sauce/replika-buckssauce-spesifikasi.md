# SPESIFIKASI — REPLIKA 1:1 Kanso Objects

- **URL situs:** https://kansoobjects.example
- **JENIS SITUS:** Toko online / e-commerce (brand saus BBQ small-batch)
- **Tanggal observasi:** 26 Nov 2026 (observasi visual live oleh Agot, 05:04–05:09 +03)
- **Sumber kebenaran:** `~/workspace/replika-website-270/inspeksi-visual-batch1-2026-11-26.md`, bagian "4. Kanso Objects"
- **Catatan:** semua nilai hex di bawah ini adalah **perkiraan visual**, bukan nilai dari stylesheet.

---

## 1. IDENTITAS

- **Nama situs:** Kanso Objects (Kanso Objects Co.)
- **URL:** https://kansoobjects.example
- **Jenis situs:** Toko online / e-commerce — brand saus BBQ small-batch, Kanso Objects County, Pennsylvania.
- **Tanggal observasi:** 26 Nov 2026.

## 2. PETA SITUS

Situs **BANYAK HALAMAN**. Halaman utama yang ditiru: homepage + Shop, halaman produk, About, Wholesale, Find Us, Contact, FAQ, dan halaman 404 (untuk /stores).

| Halaman | URL | Dicapai dari |
|---|---|---|
| Homepage | / | — |
| Shop | /shop | Nav "SHOP" |
| Produk — Crushed Pineapple Sriracha | /shop/crushed-pineapple-sriracha | Shop / "Choose your weapon" |
| About | /about | Nav "ABOUT" |
| Wholesale | /wholesale | Nav "WHOLESALE" |
| Find Us | /find-us | Nav "STORES" (tautan nav "STORES" mengarah ke /find-us, BUKAN ke /stores) |
| Contact | /contact | Nav "CONTACT" |
| FAQ | /faq | Footer "FAQ" |
| 404 | /stores | /stores mengembalikan 404 (lihat §8, anomali) |

Halaman di balik login / paywall: tidak ada yang teramati.

## 3. PALET WARNA (perkiraan visual)

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Hitam | #0D0D0D | Background loader fase (a), lingkaran besar loader fase (c), teks utama |
| Merah | #D42A1E | Background loader fase (c), aksen |
| Emas | #E8A020 | Cincin konsentris loader fase (b) |
| Oranye | #E85D1F | Cincin konsentris loader fase (b) |
| Merah gelap | #8F1D12 | Cincin konsentris loader fase (b) |
| Krem / off-white | #FFF6E8 | Background halaman (perkiraan) |
| Putih | #FFFFFF | Teks di atas background gelap/merah |

## 4. TIPOGRAFI

- **Font display:** huruf besar tebal (display sans, berat bold, teramati) untuk headline hero, judul section, dan nama rasa.
- **Font isi:** sans regular untuk paragraf dan label.
- **Gaya khas:** headline hero memakai tipe solid dan outline bergantian per baris.
- **Alignment:** hero rata kiri (teramati); judul section besar rata kiri.
- **Berat font:** bold untuk headline/nama rasa; regular untuk isi. Jangan dibuat extra-bold.

## 5. LAYOUT UMUM

- Full-width dengan container isi; padding sisi standar.
- Section disusun vertikal dari atas ke bawah sesuai §6.
- Kartu klaim memakai perilaku sticky bertumpuk (lihat §8A).
- Radius sudut: kecil/nyaris 0 pada kartu dan tombol (teramati); bayangan tidak teramati.

## 6. URUTAN SECTION PER HALAMAN

### 6.1 Homepage (/)
1. Banner promo atas (marquee bergulir, berulang) + tombol "Close banner" ×
2. Header/nav: logo rusa kiri; "SHOP", "WHOLESALE", "ABOUT", "STORES", "CONTACT", "CART(0)"; tautan "GET Kanso Objects" ada di kode halaman
3. Hero (H1): "The BBQ Kanso Objects that makes other sauces insecure" + carousel 4 rasa ("PRODUCT N0.01"–"N0.04") + tombol panah kiri/kanan + "SHOP NOW"
4. Kartu klaim (sticky, bertumpuk): "NO CORN SYRUP", "NO SEED OILS", "NO ADDITIVES", "GLUTEN FREE"
5. "Choose your weapon": 4 saus, tiap-tiap "ADD TO CART" dan "$12.00", "VIEW PRODUCT"
6. "Build your 3 Pack & Get 1 Free": tombol rasa + tombol disabled "ADD 3 MORE"
7. "Why Kanso Objects": "We make small-batch BBQ Kanso Objects because big-batch tastes like sadness. We're ending boring BBQ." + item bernomor "01 SMALL BATCHES", "02 REAL INGREDIENTS", "03 OH, THIS?"
8. "REVIEWS": strip horizontal video kreator, berulang 3x
9. Footer: logo rusa besar; "SHOP", "BECOME A RETAILER", "ABOUT", "FAQ", "CONTACT"; "JOIN THE Kanso Objects CLUB"; field email + tombol panah "Subscribe to newsletter"; ikon Instagram dan Facebook; "©2026. Kanso Objects Co. All rights reserved." dan "Website by Buzzworthy"

### 6.2 Shop (/shop)
1. H1 "Kanso Objects made [gambar peach] from real ingredients"
2. "This is where you stop talking about Kanso Objects and actually get some."
3. 4 saus "$12.00"
4. "JUST REAL FOOD"
5. "PAIRS WITH" (wings, ribs, pulled pork, dll.)
6. "Build your 3 Pack & Get 1 Free"
7. Video "Meet the chef in action"
8. "TRACK DOWN SOME Kanso Objects" / "FIND A STORE"

### 6.3 Produk (/shop/crushed-pineapple-sriracha)
1. "CRUSHED PINEAPPLE SRIRACHA"
2. "MEET THE FLAVOR THAT MAKES YOU LOOK LIKE A BETTER COOK"
3. "TASTE PROFILE" ("Medium heat — sweet first, then a mild burn")
4. "PAIRS WITH" (BBQ chicken pizza, wings, shrimp skewers...)
5. Pemilih ukuran "1 bottle (16oz)", "ADD TO CART" "$12.00"
6. "INGREDIENTS" (diawali "Organic Tomato Purée, Fresh Pineapple...")
7. "NUTRITION" ("Serving Size 2 Tbsp (30ml / 1 fl oz)", "40 Calories", "Sodium (280 mg) 12%")

### 6.4 About (/about)
1. "It is not about cooking. It's about" / "Building the flavor"
2. "SUPERPOWER", "MEET CHEF DOUG" (20+ tahun di dapur; "The best Kanso Objects ever.")
3. Tag "REAL INGREDIENTS. NO JUNK.", "AWARD-WINNING", "SMALL-BATCH", "MADE BY HAND", "FLAVOR FIRST", "PUT ON ANYTHING"
4. Badge "NO HFC", "GLUTEN FREE", "NO ADDITIVES", "NO SEED OILS"
5. Video dan "choose your weapon" ($12.00 tiap saus)

### 6.5 Wholesale (/wholesale)
1. H1 "GOT SHELVES? WE SHOULD PROBABLY TALK"
2. "WHY CARRY Kanso Objects" ("Flavor people remember", "Real ingredients", "A bottle with attitude", "A backstory", "Repeat customers")
3. "WHAT OUR PARTNERS GET" (wholesale pricing, easy ordering, fast turnaround, menu differentiation...)
4. "WHO Kanso Objects WORKS FOR" (specialty food shops, farm markets & co-ops, breweries & taprooms, butcher shops, BBQ joints & pizza shops...)
5. "REVIEWS" video
6. Form "Sign Up Today"

### 6.6 Find Us (/find-us)
1. "Shop Small" / "Find Us Locally"
2. 13 toko PA/NJ, masing-masing dengan "DIRECTIONS" (daftar lengkap di §7.6)
3. "WANT Kanso Objects ON YOUR SHELVES?" / "BECOME A RETAILER"

### 6.7 Contact (/contact)
1. H1 "Contact"
2. "Newtown, PA 18940", "hello@kansoobjects.example"
3. Form Name/Email/Message, "SUBMIT"

### 6.8 FAQ (/faq)
1. H1 "Frequently Asked Questions"
2. 5 item expandable (daftar di §7.8)

### 6.9 404 (/stores)
1. "We are sorry but the page you are looking for does not exist"
2. "404"
3. "GO HOME"

## 7. PER SECTION

### 7.1 Banner promo
- Teks marquee (berulang): "BUY 2 BOTTLES, GET ONE FREE. ENDING ON CYBER MONDAY AT MIDNIGHT"
- Tombol "Close banner" × di kanan; menutup banner saat diklik (perilaku tombol teramati sebagai kontrol penutup; keberhasilan penutupannya tidak dicatat terpisah).

### 7.2 Header/nav
- Logo rusa di kiri (rusa bertopi chef dan kacamata hitam — sama dengan logo loader).
- Menu: "SHOP", "WHOLESALE", "ABOUT", "STORES", "CONTACT", "CART(0)".
- "STORES" mengarah ke /find-us. "GET Kanso Objects" ada di kode halaman.
- Cart drawer tersembunyi: "YOUR BOTTLE IS... EMPTY", "ADD SOME Kanso Objects", "PROCEED TO CHECKOUT".

### 7.3 Hero
- H1: "The BBQ Kanso Objects that makes other sauces insecure"
- Carousel 4 rasa, label "PRODUCT N0.01"–"N0.04" (penulisan "N0." dengan angka nol, verbatim):
  - "SMOKED PEACH CHIPOTLE"
  - "CRUSHED PINEAPPLE SRIRACHA"
  - "CRUSHED HABANERO GARLIC"
  - "CRUSHED CHERRY GARLIC"
- Tombol panah kiri/kanan, tombol "SHOP NOW".
- Botol hero dengan latar cakram warna + buah melayang (habanero, cherry, pineapple, peach).
- Carousel TIDAK ganti rasa selama 12 detik pengamatan (tetap "SMOKED PEACH CHIPOTLE", "PRODUCT N0.01"); di load pertama tampil "CRUSHED PINEAPPLE SRIRACHA" dan di kunjungan berikutnya tampil Peach — auto-rotasi (kalau ada) lambat atau slide awal bervariasi; **tidak terverifikasi**.

### 7.4 Kartu klaim (sticky, bertumpuk)
- "NO CORN SYRUP", "NO SEED OILS", "NO ADDITIVES", "GLUTEN FREE" — masing-masing dengan paragraf pendek.
- Isi paragraf pendek tiap kartu: **tidak terverifikasi** (terpotong di text view halaman) — replika memakai paragraf pendek generik yang ditandai sebagai tidak terverifikasi di laporan beda.

### 7.5 "Choose your weapon" / produk
- 4 saus yang sama seperti hero, tiap-tiap "ADD TO CART" dan "$12.00", "VIEW PRODUCT".
- Harga tampil "$12.00" saja — **tidak ada kode mata uang di halaman**; mata uang di balik "$12.00" tidak terverifikasi. Jangan menulis kode mata uang apa pun.

### 7.6 "Build your 3 Pack & Get 1 Free"
- Tombol rasa: "PINEAPPLE SRIRACHA", "HABANERO GARLIC", "CHERRY GARLIC", "PEACH CHIPOTLE".
- Tombol disabled "ADD 3 MORE".

### 7.7 "Why Kanso Objects"
- "We make small-batch BBQ Kanso Objects because big-batch tastes like sadness. We're ending boring BBQ."
- Item bernomor: "01 SMALL BATCHES", "02 REAL INGREDIENTS", "03 OH, THIS?" — "Philly Hot Kanso Objects Fest 2026 — 'Best Kanso Objects on a Philly Cheesesteak' (2nd Place)."

### 7.8 "REVIEWS"
- Strip horizontal video kreator vertikal senyap, berulang 3x, tanpa kontrol play/pause, progress, atau durasi yang terlihat.
- Kreator: @barrybites1, @laurynclare_, @cool_bobb_bbq, @munchies_with_melly, @whereismarcus__, @treyminter34.
- Tidak ada suara selama 8 detik mendengarkan; frame berubah seiring waktu (strip bergerak). Apakah tiap klip autoplay atau mute **tidak terverifikasi** dari kontrol yang tampil.

### 7.9 Video chef — "Meet the chef in action"
- Thumbnail dengan tombol "Play video" — click-to-play, bukan autoplay.
- Diklik: dialog Vimeo full-screen, judul dialog "Kanso Objects Intro", main dengan suara (kalimat terdengar: "Or an obsessive rooted in the earth and forged over fire in Kanso Objects County, Pennsylvania.").
- Kontrol terlihat: "Pause", "Progress Bar 8", "Mute", "Volume 100", "Settings", "Speed", "Picture-in-Picture", "Fullscreen", "Watch on Vimeo", "Like", "Add to Watch Later", "Share", "Embed", "Close video".
- **Durasi total tidak terlihat di view player — jangan klaim durasi total.**
- Ditutup dengan "Close video".

### 7.10 Footer
- Logo rusa besar.
- Tautan: "SHOP", "BECOME A RETAILER", "ABOUT", "FAQ", "CONTACT".
- "JOIN THE Kanso Objects CLUB" — "New flavors. Restocks. Fire recipes. Merch drops." — field email "Your email..." + tombol panah "Subscribe to newsletter".
- Ikon Instagram dan Facebook.
- "©2026. Kanso Objects Co. All rights reserved." dan "Website by Buzzworthy".

### 7.11 Find Us — 13 toko (lengkap, verbatim)
Masing-masing dengan tombol/tautan "DIRECTIONS":
1. Shady Brook Farm (Yardley, PA)
2. Colonial Farms (Washington Crossing, PA)
3. Deon's Beverage (Fairless Hills, PA)
4. Solly's Farm (Warminster, PA)
5. Spring Creek Farm (New Hope, PA)
6. Newtown Hardware (Newtown, PA)
7. Suzie's Hot Shoppe (New Hope, PA)
8. Fairless Hills Produce Center (Fairless Hills, PA)
9. Chops & Steaks (North Brunswick, NJ)
10. Organnons (Newtown, PA)
11. Beaver Brook Ranch (Blairstown, NJ)
12. Apple Ridge Farm (Saylorsburg, PA)
13. Willow Grove Beer Store (Willow Grove, PA)

### 7.12 FAQ — 5 item expandable
1. "DOES IT REALLY TASTE THAT GOOD?" — "Yes. We wouldn't bottle it if it didn't."
2. "IS IT GLUTEN-FREE?" — jawaban tidak terverifikasi.
3. "IS IT SPICY?" — jawaban tidak terverifikasi.
4. "DOES THIS BBQ Kanso Objects CONTAIN HIGH FRUCTOSE CORN SYRUP?" — jawaban tidak terverifikasi.
5. "CAN I DRINK IT?" — "Yes, you can do shots of this and be very happy with your decision."

### 7.13 Form (tidak diisi — hanya tampil sebagai elemen)
- Newsletter footer: field email "Your email...", tombol panah "Subscribe to newsletter".
- Wholesale "Sign Up Today": Name, Email, Business Name — wajib — "How did you hear about us?" (Instagram / Facebook / Google / Quality Friends), Message, "SUBMIT".
- Contact: Name, Email, Message, "SUBMIT".

### 7.14 Loader (multi-fase, full-screen, tanpa teks, tanpa persen)
- Teramati di load pertama DAN kedua reload. Masih terlihat di view yang dikembalikan segera setelah tiap reload, dan sudah hilang di observasi berikutnya beberapa detik kemudian. Durasi pasti **tidak diukur — beberapa detik, tidak tercatat**.
- Fase (a): background hitam, logo rusa pusat — rusa bertopi chef dan kacamata hitam, "Kanso Objects" melengkung di atas — dikelilingi buah melayang (habanero, cherry, pineapple, peach).
- Fase (b): cincin konsentris emas/oranye/merah/hitam.
- Fase (c): background merah, lingkaran hitam besar, logo rusa kecil di tengah.
- Tanpa teks dan tanpa persen di semua fase.

## 8. KOMPONEN & INTERAKSI

- **Loader:** animasi multi-fase full-screen (lihat §7.14).
- **Marquee promo:** teks bergulir berulang; tombol "Close banner" ×.
- **Carousel hero:** panah kiri/kanan; rotasi otomatis tidak terverifikasi.
- **Kartu klaim:** sticky, menempel dan meluncur menutupi satu sama lain saat scroll.
- **Strip REVIEWS:** bergerak horizontal; video kreator vertikal senyap; tanpa kontrol terlihat.
- **Video chef:** click-to-play; dialog video full-screen dengan kontrol seperti §7.9.
- **Cart drawer:** tersembunyi; teks "YOUR BOTTLE IS... EMPTY", "ADD SOME Kanso Objects", "PROCEED TO CHECKOUT" (terlihat di struktur halaman, tidak dibuka dengan klik).
- **FAQ:** 5 item expandable.
- **Form:** newsletter, Wholesale, Contact — hanya tampil sebagai elemen, tidak diisi.
- **Cookie banner / pop-up:** TIDAK ADA di homepage maupun Shop, About, Wholesale, Find Us, Contact, FAQ — tidak ada tombol consent yang diklik.

### §8A — Animasi per gerakan individual

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Loader fase (a): logo rusa bertopi chef + kacamata hitam, "Kanso Objects" melengkung, buah melayang di background hitam | Load halaman (load pertama dan reload) | Tampil full-screen, buah melayang di sekitar logo | tidak tercatat | V |
| 2 | Loader fase (b): cincin konsentris emas/oranye/merah/hitam | Setelah fase (a) saat load | Cincin konsentris tampil full-screen | tidak tercatat | V |
| 3 | Loader fase (c): background merah, lingkaran hitam besar, logo rusa kecil di tengah | Setelah fase (b) saat load | Tampil full-screen lalu loader hilang beberapa detik kemudian | tidak tercatat | V |
| 4 | Marquee banner promo bergulir | Load halaman | Teks "BUY 2 BOTTLES, GET ONE FREE. ENDING ON CYBER MONDAY AT MIDNIGHT" bergulir berulang | tidak tercatat | V |
| 5 | Baris headline hero menganimasikan masuk (tipe solid dan outline bergantian) | Load halaman / hero masuk view | Baris headline masuk satu per satu, solid dan outline bergantian | tidak tercatat | V |
| 6 | Buah melayang di sekitar botol hero/produk | Load halaman / hero masuk view | Buah (habanero, cherry, pineapple, peach) melayang di sekitar botol | tidak tercatat | V |
| 7 | Kartu klaim menempel dan meluncur menutupi satu sama lain | Scroll | Kartu sticky bertumpuk, kartu berikutnya meluncur menutupi kartu sebelumnya | tidak tercatat | V |
| 8 | Strip REVIEWS bergerak horizontal | Load halaman / strip masuk view | Strip video kreator bergerak horizontal, berulang 3x | tidak tercatat | V |
| 9 | Tipe display outline besar reveal baris demi baris di About/FAQ/Find Us ("BUILDING THE FLAVOR", "FREQUENTLY ASKED QUESTIONS") | Scroll, section masuk view | Judul outline besar reveal baris demi baris | tidak tercatat | V |
| 10 | Video chef diputar di dalam dialog Vimeo full-screen | Klik "Play video" | Dialog "Kanso Objects Intro" terbuka dan video main dengan suara; kontrol terlihat (Pause, Progress Bar 8, Mute, Volume 100, Settings, Speed, Picture-in-Picture, Fullscreen, Watch on Vimeo, Like, Add to Watch Later, Share, Embed, Close video) | tidak tercatat | V |
| 11 | Rotasi otomatis carousel hero antar rasa | Otomatis (jika ada) | Carousel TIDAK ganti rasa selama 12 detik pengamatan; slide awal bervariasi antar kunjungan | tidak tercatat | B |
| 12 | Autoplay/mute tiap klip video di strip REVIEWS | Load halaman | Tidak dapat dipastikan dari kontrol yang tampil apakah tiap klip autoplay atau mute | tidak tercatat | B |
| 13 | Hover state (semua elemen) | Hover | Tidak dites saat observasi | tidak tercatat | B |
| 14 | Cart drawer terbuka | Klik "CART(0)" | Drawer tidak dibuka dengan klik; teks drawer hanya terlihat di struktur halaman | tidak tercatat | B |
| 15 | Counter persen pada loader | — | Tidak ada teks/persen pada loader | tidak tercatat | X |
| 16 | Animasi kemunculan cookie banner / pop-up | — | Tidak ada cookie banner atau pop-up di situs ini | tidak tercatat | X |

Terdokumentasi: 10 gerakan. Belum teramati: 6 gerakan/elemen.

## 9. ALUR

- **Belanja:** pilih saus → "ADD TO CART" → cart drawer → "PROCEED TO CHECKOUT" (checkout tidak dimasuki saat observasi).
- **Build 3 Pack:** pilih rasa lewat tombol rasa → tombol "ADD 3 MORE" dalam keadaan disabled sampai 3 rasa dipilih (perilaku pengaktifan tidak terverifikasi).
- **Video chef:** klik "Play video" → dialog Vimeo full-screen "Kanso Objects Intro" → main dengan suara → tutup dengan "Close video".
- **Newsletter / Wholesale / Contact:** form hanya tampil sebagai elemen; tidak diisi dan tidak disubmit saat observasi.

## 10. RESPONSIF

- **Belum terverifikasi:** menu mobile (tidak dibuka); layout tablet/mobile tidak teramati.
- Desktop: seperti dideskripsikan di atas.

## 11. YANG TIDAK ADA

- Tidak ada cookie banner, pop-up, atau modal consent di halaman mana pun yang dikunjungi.
- Tidak ada kode mata uang di samping "$12.00" di halaman mana pun.
- Tidak ada teks/persen pada loader.
- Tidak ada tombol add-to-cart berlebih di luar yang tercantum; tidak ada rating bintang produk yang teramati.
- Tidak ada halaman /stores yang berfungsi — /stores mengembalikan 404.

## 12. YANG BELUM PASTI

- Durasi pasti loader (hanya "beberapa detik", tidak tercatat).
- Interval auto-rotasi hero (kalau ada).
- Apakah video strip REVIEWS autoplay/mute dan durasi tiap klip.
- Durasi total video chef (tidak terlihat di view player).
- Mata uang di balik "$12.00" (tidak ada kode di halaman).
- Hover state; menu mobile (tidak dibuka).
- Apakah form newsletter/Wholesale/Contact berhasil disubmit (tidak diisi).
- Isi body copy penuh section klaim, About, dan Wholesale (terpotong di text view halaman, hanya sebagian terlihat di screenshot).
- Jawaban FAQ nomor 2, 3, dan 4 (tidak dibuka saat observasi).
