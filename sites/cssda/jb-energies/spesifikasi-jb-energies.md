# Spesifikasi — Bramble Labs Systems (batch 245, #1222)

Situs: https://bramblelabssystems.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (DIBLOKIR — curl kosong rc=52 dua kali, BELUM TERAMATI, tanpa bypass).

## §1 Ringkasan
- Homepage: https://bramblelabssystems.example — judul "Bramble Labs Systems | Solar Modules, OEM & Energy Systems".
- Bot check SEEN pada pemuatan pertama beranda: judul tab "Robot Challenge Screen", URL redirect ke https://bramblelabssystems.example string persis SEEN: "Checking the site connection security" dan "This page requires cookies to be enabled in your browser settings." CAPTCHA teks berjudul "Robot Challenge" / "Human Verification" dengan "Type the characters you see in the image" lalu muncul di /.well-known/captcha/. Ia dibersihkan oleh bot-challenge specialist (hanya field CAPTCHA dan CONTINUE); pekerja tidak mengklik tautan, tombol, formulir, banner, video, sign-in, atau panel situs apa pun sendiri.
- Tidak ada banner cookie, modal, pop-up, atau sign-in wall yang SEEN di beranda yang termuat atau di atas sub-halaman mana pun.
- Fixed: TIDAK ADA yang SEEN fixed. Header situs (logo, SOLUTIONS / TECHNOLOGY / OEM / SUSTAINABILITY / ABOUT, EN, CONTACT US) SEEN di atas, lalu ter-scroll; tidak ada sticky header, tombol chat, atau kontrol back-to-top yang SEEN bertahan di screenshot selama scroll.
- H1: teks persis "Shaping energy futures" — SEEN (ditampilkan kapital sebagai "SHAPING ENERGY FUTURES").
- Ringkasan: hero dan seksi berikut menampilkan Bramble Labs Systems sebagai perusahaan yang merekayasa dan memproduksi modul surya dan sistem energi lengkap dalam skala besar untuk rumah, bisnis, dan infrastruktur, menekankan bankability, presisi, dan nilai jangka panjang; "connected approach" yang menghubungkan material, teknologi, dan sistem; serta solusi per skala, jangkauan global, dan pekerjaan proyek. Tidak ada harga yang diberikan.
- Heading dalam urutan: H1 "Shaping energy futures" (SEEN); H2 "Bramble Labs Systems is building the future of energy" (SEEN); H2 "The Connected Approach" (SEEN); H2 "From silicon to systems" (SEEN); H3 "Silicon" (SEEN); H3 "Cells", "Modules", "Systems" (tahap value-chain, listing-only); H2 "Built for Every Scale" (SEEN); H3 "Energy for every need" (SEEN); H3 "Residential" (SEEN); H3 "Commercial & Industrial" (SEEN); H3 "Utility-Scale" (SEEN); H3 "Asset Care" (SEEN); H2 "Global Impact" (SEEN); H3 "Our impact is everywhere energy matters." (SEEN); H2 "Powering what matters" (SEEN); H3 "The 2.4 GW Power Portfolio" (SEEN); H3 "Jinko Solar", "Tata Power", "India Green" (SEEN sebagai teks kartu kecil); H2 "Let's power what's next" (SEEN); heading footer "Global Offices", "Our Offices", "Follow Us", "Sales & Partnerships", "Careers", "General Inquiries", "Corporate Office", "Jaipur Office", "New Delhi Office" (SEEN).
- Produk/layanan unggulan: "Residential", "Commercial & Industrial", "Utility-Scale", "Asset Care"; tahap value-chain "Silicon", "Cells", "Modules", "Systems"; tautan footer/layanan "Solar Modules", "Solar Systems", "Batteries", "Inverters", "Solar Solutions", "Solar Panels". Harga: tidak ada — tidak ada harga yang SEEN atau listing-only di mana pun di beranda.
- Testimoni: tidak ada — tidak ada bagian testimoni dan tidak ada nama testimoni yang SEEN atau listing-only.
- Footer: "Corporate Office" — "Bramble Labs Systems Pvt. Ltd." — "1st Floor, HIG-3C, Sector-1, Mansarovar, Jaipur, Rajasthan 302020, India"; "Jaipur Office" — "Bramble Labs Systems Pvt. Ltd." — "B-2, Govind Marg, Sethi Colony, Jaipur, Rajasthan 302004, India"; "New Delhi Office" — "Bramble Labs Systems Pvt. Ltd." — "A-51, Sector 16, Noida, Uttar Pradesh 201301, India"; "Sales & Partnerships" — "hello@bramblelabssystems.example"; "Careers" — "hello@bramblelabssystems.example"; "General Inquiries" — "hello@bramblelabssystems.example"; "© 2026 Bramble Labs Systems. All rights reserved." Global Offices: "Jaipur", "New Delhi", "Mumbai", "Surat", "Chennai", "Bengaluru", "Hyderabad", "Pune", "Ahmedabad", "Kolkata". Footer juga "Follow Us" (LinkedIn, Instagram, Facebook, YouTube, X) dan "Privacy Policy", "Terms of Use", "Cookie Policy", "Sitemap", "Site Directory".
- Jumlah video dan iframe dari listing halaman: 0 video, 0 iframe (tidak ada elemen video atau iframe di listing beranda, ref 1–118).
- Kelima sub-halaman menampilkan 404 top yang sama (H1 "Find Your Next Step" SEEN + eyebrow "PAGE NOT FOUND" + kontrol teal "Explore the Site Directory").

## §2 Struktur halaman
- `index.html` — beranda (header tidak-fixed + hero + Connected Approach + value-chain pinned + Built for Every Scale + Global Impact + Powering what matters + Let's power what's next + footer).
- `pricing.html` — halaman 404 (H1 "Find Your Next Step" SEEN + eyebrow "PAGE NOT FOUND" + "Explore the Site Directory").
- `about.html` — halaman 404 (sama seperti /pricing).
- `blog.html` — halaman 404 (sama seperti /pricing).
- `contact.html` — halaman 404 (sama seperti /pricing; judul tab anomali — lihat §12).
- `careers.html` — halaman 404 (sama seperti /pricing).
- `style.css` — gaya (header tidak-fixed; hero terang; aksen teal).
- `script.js` — catatan.

## §3 Homepage
- Atas seperti SEEN: header putih dengan logo "JB" dan "Bramble Labs Systems", navigasi "SOLUTIONS", "TECHNOLOGY", "OEM", "SUSTAINABILITY", "ABOUT", "EN" dengan ikon globe, dan pill "CONTACT US →". Di bawahnya, foto hero full-width matahari di atas panel surya, dengan label "SOLAR POWER" / "ENERGY SYSTEMS" dan baris statistik di kakinya.
- H1: "Shaping energy futures" (SEEN, ditampilkan kapital "SHAPING ENERGY FUTURES").
- Ringkasan: merekayasa dan memproduksi modul surya dan sistem energi lengkap dalam skala besar untuk rumah, bisnis, dan infrastruktur (lihat §1).
- Heading dalam urutan halaman (SEEN kecuali dicatat listing-only): H1 "Shaping energy futures"; H2 "Bramble Labs Systems is building the future of energy"; H2 "The Connected Approach"; H2 "From silicon to systems"; H3 "Silicon"; H3 "Cells", "Modules", "Systems" (listing-only); H2 "Built for Every Scale"; H3 "Energy for every need"; H3 "Residential"; H3 "Commercial & Industrial"; H3 "Utility-Scale"; H3 "Asset Care"; H2 "Global Impact"; H3 "Our impact is everywhere energy matters."; H2 "Powering what matters"; H3 "The 2.4 GW Power Portfolio"; H3 "Jinko Solar", "Tata Power", "India Green"; H2 "Let's power what's next".
- Produk/layanan: "Residential", "Commercial & Industrial", "Utility-Scale", "Asset Care"; value-chain "Silicon", "Cells", "Modules", "Systems"; layanan footer "Solar Modules", "Solar Systems", "Batteries", "Inverters", "Solar Solutions", "Solar Panels".
- Harga: tidak ada. Testimoni: tidak ada.
- Footer: tiga kantor (Corporate, Jaipur, New Delhi) + email hello@bramblelabssystems.example, hello@bramblelabssystems.example, hello@bramblelabssystems.example + "© 2026 Bramble Labs Systems. All rights reserved." + 10 kota Global Offices + "Follow Us" + tautan legal.
- Area kosong: gambar besar "Commercial & Industrial" (1724×978) dan "Asset Care" (1029×579) dilaporkan pending / loading belum selesai saat sampling dan SEEN sebagai blok kosong biru pucat besar selama beberapa langkah scroll; gambar hero juga dilaporkan pending pada pemuatan pertama dan lagi saat sampling setelah reload, meskipun tampil di screenshot setelah Home dan setelah reload.

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: kelima path menampilkan 404 top yang sama, bukan konten yang dimaksud. H1 di masing-masing: "Find Your Next Step" — SEEN. Eyebrow SEEN: "PAGE NOT FOUND". Fakta kunci di atas masing-masing: teks menyatakan alamat yang diminta tidak dapat ditemukan dan mengarahkan pengunjung menjelajahi halaman produk, perusahaan, dan dukungan melalui site directory, dengan kontrol teal "Explore the Site Directory"; header situs normal (Bramble Labs Systems, SOLUTIONS / TECHNOLOGY / OEM / SUSTAINABILITY / ABOUT, EN, CONTACT US) ditampilkan di atasnya. Tidak ada informasi pricing, perusahaan, blog, formulir kontak, atau careers di atas halaman mana pun.
- /pricing pertama kali gagal termuat sebagai halaman putih kosong (0 referensi halaman, tanpa konten, judul beranda); satu retry dengan reload lalu merender halaman 404.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; HTML mentah tidak dapat diambil (terminal diblokir). Iframe: 0 di listing; HTML mentah tidak dapat diambil. Gambar: jumlah `<img>` mentah tidak tercatat (terminal diblokir).
- Gerakan: tidak ada video autoplay, carousel auto-play, atau animasi terjadwal yang dapat diamati dari screenshot diam. Scrolling memajukan seksi value-chain yang pinned (tahap "Silicon" lanjut ke "System Engineering") dan mengungkapkan seksi-seksi berurutan.
- Loading: gambar "Commercial & Industrial" dan "Asset Care" pending / blok biru pucat; hero pending pada pemuatan pertama dan setelah reload; /pricing pertama kali putih kosong. Varian reload: tidak ada perubahan konten; hanya keadaan loading gambar yang berbeda (3 gambar pending saat sampling setelah reload, vs 3 ter-decode setelah Home).

## §6 Warna dan tipografi (terukur dari terminal)
- Terminal DIBLOKIR — tidak ada nilai CSS yang terukur. Build memakai tema terang dengan header putih dan aksen teal (kontrol "Explore the Site Directory"), sesuai deskripsi observasi.
- Font: tidak tercatat (terminal diblokir).

## §7 Animasi — ringkasan
- Animasi terukur (CSS): tidak ada — terminal diblokir, BELUM TERAMATI.
- Gerakan teramati di browser: seksi value-chain yang pinned maju mengikuti scroll (tahap "Silicon" lanjut ke "System Engineering"); tidak ada durasi yang teramati.
- Keyframes: tidak tercatat (terminal diblokir).
- prefers-reduced-motion: tidak tercatat (terminal diblokir).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Header tidak-fixed (teramati di browser) | tidak tercatat (header tidak fixed teramati di browser; tidak ada aturan position di CSS — terminal diblokir) | tidak tercatat | Belum terverifikasi |
| 2 | Seksi value-chain pinned (terikat posisi scroll) | tidak berlaku (terikat posisi scroll, teramati di browser) | tidak berlaku (terikat posisi scroll) | Terverifikasi |
| 3 | Gambar hero pending saat pemuatan | tidak tercatat (gambar pending lalu tampil; durasi tidak tercatat) | tidak tercatat | Belum terverifikasi |
| 4 | Gambar "Commercial & Industrial" / "Asset Care" pending | tidak tercatat (loading progresif tanpa durasi tercatat) | tidak tercatat | Belum terverifikasi |
| 5 | 0 `<video>` di listing | tidak tercatat (0 video di listing, terverifikasi di listing; HTML mentah tidak dapat diambil — terminal diblokir) | tidak tercatat | Belum terverifikasi |
| 6 | 0 `<iframe>` di listing | tidak tercatat (hitungan iframe bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 7 | prefers-reduced-motion di CSS | tidak tercatat (tidak ada CSS yang dapat diambil — terminal diblokir, BELUM TERAMATI) | tidak tercatat | Belum terverifikasi |
| 8 | Bot check / CAPTCHA (Robot Challenge) | tidak tercatat (panel bot check bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 9 | Halaman 404 (5 sub-halaman) | tidak tercatat (halaman 404 bukan elemen timing) | tidak tercatat | Belum terverifikasi |
| 10 | Tidak ada animasi lain yang teramati | tidak berlaku (tidak ada animasi lain yang teramati, teramati di browser) | tidak berlaku (tidak ada gerakan lain) | Terverifikasi |

§8A counts: V=2, B=8, X=0. Filled: 4/20.

## §9 Media
- Video: 0 di listing; HTML mentah tidak dapat diambil (terminal diblokir). Iframe: 0 di listing; HTML mentah tidak dapat diambil. Gambar: jumlah mentah tidak tercatat (terminal diblokir).
- Area kosong: gambar "Commercial & Industrial" dan "Asset Care" blok biru pucat; hero pending; /pricing pertama kali putih kosong.

## §10 Testimoni
- Tidak ada testimoni dan tidak ada nama testimoni yang diamati.

## §11 Harga
- Tidak ada harga yang SEEN atau listing-only di mana pun di beranda.

## §12 Perbedaan dan catatan
- Terminal DIBLOKIR: curl homepage kosong rc=52 pada dua percobaan (percobaan kedua dengan Referer) — BELUM TERAMATI, tanpa bypass. Semua nilai CSS, H1 mentah, video/iframe mentah, dan jumlah `<img>` mentah tidak tercatat.
- Bot check: beranda awalnya diblokir bot check otomatis / CAPTCHA teks ("Robot Challenge Screen", "Checking the site connection security") — dibersihkan oleh bot-challenge specialist; observasi beranda dilakukan setelahnya.
- Anomali judul /contact: judul tab "Bramble Labs Systems | Solar Modules, OEM & Energy Systems" di dua tampilan, meski konten 404 — tidak dapat diselesaikan hanya dengan observasi, menunggu Moy.
- Angka persis di baris statistik hero tidak terbaca jelas di screenshot dan tidak dilaporkan — tidak dibangun.
- /pricing pertama kali termuat putih kosong (judul beranda), retry dengan reload merender halaman 404.
