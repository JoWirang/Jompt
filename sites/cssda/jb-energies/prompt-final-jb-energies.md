# Prompt Final — Bramble Labs Systems (batch 245, #1222)

Situs: https://bramblelabssystems.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (DIBLOKIR — curl kosong rc=52 dua kali, BELUM TERAMATI).

## Ringkasan
- Homepage: https://bramblelabssystems.example — judul "Bramble Labs Systems | Solar Modules, OEM & Energy Systems".
- Bot check SEEN pada pemuatan pertama ("Robot Challenge Screen", "Checking the site connection security") — dibersihkan oleh bot-challenge specialist; tidak ada banner cookie, modal, pop-up, atau sign-in wall yang SEEN setelahnya.
- Header TIDAK fixed (ter-scroll); tidak ada elemen fixed lain yang SEEN.
- H1: "Shaping energy futures" (SEEN, ditampilkan kapital "SHAPING ENERGY FUTURES").
- Heading: H2 "Bramble Labs Systems is building the future of energy"; H2 "The Connected Approach"; H2 "From silicon to systems"; H3 "Silicon" (SEEN) + "Cells", "Modules", "Systems" (listing-only); H2 "Built for Every Scale"; H3 "Energy for every need"; H3 "Residential", "Commercial & Industrial", "Utility-Scale", "Asset Care"; H2 "Global Impact"; H3 "Our impact is everywhere energy matters."; H2 "Powering what matters"; H3 "The 2.4 GW Power Portfolio" + "Jinko Solar", "Tata Power", "India Green"; H2 "Let's power what's next".
- Produk/layanan: "Residential", "Commercial & Industrial", "Utility-Scale", "Asset Care"; value-chain "Silicon", "Cells", "Modules", "Systems"; layanan "Solar Modules", "Solar Systems", "Batteries", "Inverters", "Solar Solutions", "Solar Panels".
- Harga: tidak ada. Testimoni: tidak ada.
- Footer: tiga kantor (Corporate, Jaipur, New Delhi) + hello@bramblelabssystems.example, hello@bramblelabssystems.example, hello@bramblelabssystems.example + "© 2026 Bramble Labs Systems. All rights reserved." + 10 kota Global Offices.
- Video/iframe: 0 video, 0 iframe di listing.
- Kelima sub-halaman: 404 top yang sama (H1 "Find Your Next Step" SEEN + "PAGE NOT FOUND" + "Explore the Site Directory").

## Struktur halaman
- `index.html` — beranda (header tidak-fixed + hero + Connected Approach + value-chain pinned + Built for Every Scale + Global Impact + Powering what matters + footer).
- `pricing.html` — halaman 404 (H1 "Find Your Next Step" + "PAGE NOT FOUND" + "Explore the Site Directory").
- `about.html` — halaman 404 (sama seperti /pricing).
- `blog.html` — halaman 404 (sama seperti /pricing).
- `contact.html` — halaman 404 (sama seperti /pricing; judul tab anomali — lihat §12 spesifikasi).
- `careers.html` — halaman 404 (sama seperti /pricing).
- `style.css` — gaya (header tidak-fixed; hero terang; aksen teal).
- `script.js` — catatan.

## Homepage
- Header tidak-fixed (logo "JB" + "Bramble Labs Systems" + nav + "EN" + pill "CONTACT US →") + hero (foto matahari di atas panel surya + label "SOLAR POWER" / "ENERGY SYSTEMS" + baris statistik + panel catatan bot check) + H1 "Shaping energy futures" + "Bramble Labs Systems is building the future of energy" (H2 + ringkasan) + "The Connected Approach" (H2) + "From silicon to systems" (H2 + value-chain pinned: "Silicon" SEEN, "Cells"/"Modules"/"Systems" listing-only) + "Built for Every Scale" (H2 + "Energy for every need" + 4 skala) + "Global Impact" (H2 + "Our impact is everywhere energy matters.") + "Powering what matters" (H2 + "The 2.4 GW Power Portfolio" + 3 kartu) + "Let's power what's next" (H2) + footer (3 kantor + 3 email + © + 10 kota + Follow Us + tautan legal).
- Ringkasan: merekayasa dan memproduksi modul surya dan sistem energi lengkap dalam skala besar — dibangun sebagai ringkasan ("Ringkasan laporan: ...").

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: masing-masing halaman 404 yang sama (H1 "Find Your Next Step" + eyebrow "PAGE NOT FOUND" + teks tidak ditemukan + kontrol "Explore the Site Directory" + panel catatan).

## Media dan animasi — ringkasan
- Video: 0 di listing; mentah tidak dapat diambil (terminal diblokir). Iframe: 0 di listing; mentah tidak dapat diambil.
- Gerakan: seksi value-chain pinned maju mengikuti scroll (tahap "Silicon" lanjut ke "System Engineering"); tidak ada durasi yang teramati.
- Loading: gambar "Commercial & Industrial" dan "Asset Care" blok biru pucat; hero pending; /pricing pertama kali putih kosong.

## Warna dan tipografi (terukur dari terminal)
- Terminal DIBLOKIR — tidak ada nilai CSS yang terukur. Build memakai tema terang dengan header putih dan aksen teal, sesuai deskripsi observasi.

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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://bramblelabssystems.example — dicek terminal 29 Nov 2026, homepage TIDAK dapat diambil: curl kosong rc=52 pada percobaan pertama dan pada 1 retry dengan Referer — BELUM TERAMATI, tanpa bypass.
- Font: tidak tercatat (terminal diblokir).
- Warna token: tidak tercatat (terminal diblokir).
- Elemen utama: tidak tercatat (terminal diblokir). H1 mentah, video mentah, iframe mentah, dan jumlah `<img>` mentah tidak tercatat.
- Durasi & easing: tidak tercatat (terminal diblokir).
- Layout & mobile: tidak tercatat (terminal diblokir).
- Yang BELUM TERAMATI: seluruh nilai CSS — homepage tidak dapat diambil (curl kosong rc=52, dua kali).
