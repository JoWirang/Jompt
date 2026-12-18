# Spesifikasi — Type & Grid West (batch 228, #1139)

Situs: https://typegridwest.example (redirect ke https://typegridwest.example). Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026.

## §1 Ringkasan
- Homepage: ENTRY GATE sepenuh halaman — setelah loading, hanya medan partikel gelap + 2 tombol tengah "Enter with sound" + "Without sound". Isi di balik gate TIDAK PERNAH terlihat (tombol tidak diklik sesuai aturan observasi); scroll MACET; `main` kosong di listing; TIDAK ADA footer, produk, harga, testimoni, atau detail kontak yang tercapai.
- Loading: bar kemajuan + persentase naik (49%, 57%, 78%, 100%); setelah 100%, judul tengah kadang masih terlihat lalu pudar hingga hanya 2 tombol masuk yang tersisa di atas medan partikel.
- Judul tengah "Type & Grid West" (teks besar, BUKAN heading di listing) + H1 "Mix the unexpected." (terlihat saat 100% awal, lalu pudar; tetap ada di listing teks). H2 "LOADING" listing-only — yang DILIHAT adalah counter "100 LOADED" / "100 % loaded" + persentase.
- Statistik kanan bawah (redup): "Depth 4,000 m", "Particles 409,600", "Motif Jellyfish × Beautiful flower".
- Teks listing-only (TIDAK terlihat di screenshot, kemungkinan tersembunyi di balik gate): "About", "Services", "Works", "Contact", "Motion on", "Sound off", "春 夏 秋 冬", "10 m", "トップ", tautan "お問い合わせフォームへ移動".
- /pricing, /about, /blog, /contact, /careers: 404 Vercel yang sama (H1 "This page doesn’t exist" + "It may have been moved, removed, or never existed." + "404 NOT_FOUND" + Request ID per-kunjungan).
- Redirect ke www. di semua halaman. Tab title: homepage "Type & Grid West | Mix the unexpected."; 404 "404: NOT_FOUND".
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah.
- Kandidat wholesale-replacement (gate tidak pernah dilewati + semua sub-halaman 404).

## §2 Struktur halaman
- `index.html` — entry gate (medan partikel + loader + judul + 2 tombol + statistik + panel catatan).
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — 404 Vercel yang sama (H1 "This page doesn’t exist").
- `style.css`, `script.js` — gaya + catatan (tanpa interaksi).

## §3 Homepage
- Latar gelap hampir hitam / biru-hijau sangat gelap (#02060c), dipenuhi partikel putih kecil seperti bintang/salju di seluruh layar (bergerak/berkelip perlahan).
- TIDAK ADA header, logo kecil, menu navigasi, atau footer yang terlihat di screenshot.
- Tengah layar: judul besar "Type & Grid West" (teks, bukan heading) + H1 "Mix the unexpected." di bawahnya (terlihat saat 100% awal, lalu pudar).
- 2 tombol pil tengah: "Enter with sound" (latar cerah) + "Without sound" (latar gelap, garis tipis).
- Kanan bawah: teks statistik kecil redup "Depth 4,000 m", "Particles 409,600", "Motif Jellyfish × Beautiful flower". Bawah: garis kemajuan tipis.
- Loader: counter "100 LOADED" / "100 % loaded" + persentase (49% → 100%).
- TIDAK ADA copy paragraf, produk, harga, testimoni, atau footer di balik gate yang dapat dibaca.
- Gambar: 0 decoded, 0 pending, 0 unavailable di semua tampilan homepage.

## §4 Sub-halaman
- /pricing, /about, /blog, /contact, /careers: 404 Vercel — di tengah layar putih: "404", H1 "This page doesn’t exist", teks "It may have been moved, removed, or never existed.", "404 NOT_FOUND", dan satu Request ID (per-kunjungan — TIDAK dibangun, dicatat di §12). TIDAK ADA heading, copy, produk, harga, form, atau detail kontak yang sebenarnya di atas sub-halaman mana pun. Tab title "404: NOT_FOUND" di kelimanya.

## §5 Media dan animasi — ringkasan
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah. Gambar mentah: 1 `<img>`.
- Animasi terukur (terminal): 1 @typegridwest (dive-drop); dive-drop 2.4s cubic-bezier(.65,0,.35,1) infinite; transisi opacity .9s; color .22s; transform .24s; opacity .7s .15s + visibility 0s linear .9s; opacity .7s + transform 1.2s cubic-bezier(.22,1,.36,1); opacity .6s; opacity .7s.
- Loader ADA di HTML mentah (.loader, .loader__count, .loader__enter, .loader__choices, .loader__stats, .loader__motif, .loader__name, .loader__rule, .loader__trouble).
- Gerakan teramati (browser): partikel putih bergerak/berkelip perlahan di seluruh latar; persentase loading naik ~49% ke 100%; judul tengah "Type & Grid West" / "Mix the unexpected." terlihat lalu pudar setelah loading selesai; durasi tidak diukur di browser.

## §6 Warna dan tipografi (terukur dari terminal)
- Font: "Zen Kaku Gothic New", "Hiragino Sans", "Yu Gothic", sans-serif.
- Warna: latar gelap #02060c / #03060b / #03090f / #04070c / #0a2236 / #0b2530 / #0b3441; teks #efeae4; aksen pink #ff8fa8 / #ff9dbf / #ffadc0; biru-hijau #2c7f8e.
- `prefers-reduced-motion: reduce` ADA di CSS (5 aturan).
- Breakpoint: width<=640px; width<=760px / aspect-ratio<=9/10; hover:none + pointer:coarse.

## §7 Animasi — ringkasan
- Keyframes: dive-drop (1).
- Deklarasi animation: dive-drop 2.4s cubic-bezier(.65,0,.35,1) infinite.
- Transisi: opacity .9s; color .22s; transform .24s; opacity .7s .15s, visibility 0s linear .9s; opacity .7s, transform 1.2s cubic-bezier(.22,1,.36,1); opacity .6s; opacity .7s.
- Loader: ADA (.loader + sub-class loader__*).
- Gate: position:fixed (10 aturan position:fixed di CSS).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Animasi dive-drop (2.4s cubic-bezier(.65,0,.35,1) infinite) | 2,4 detik | cubic-bezier(.65,0,.35,1) | Terverifikasi |
| 2 | Transisi opacity .9s | 0,9 detik | ease (default CSS) | Terverifikasi |
| 3 | Transisi opacity .7s + transform 1.2s cubic-bezier(.22,1,.36,1) | 0,7 detik / 1,2 detik | cubic-bezier(.22,1,.36,1) | Terverifikasi |
| 4 | Transisi color .22s | 0,22 detik | ease (default CSS) | Terverifikasi |
| 5 | Transisi transform .24s | 0,24 detik | ease (default CSS) | Terverifikasi |
| 6 | Loader ADA di HTML mentah (.loader, .loader__count, .loader__enter) | tidak tercatat | tidak tercatat | Terverifikasi |
| 7 | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | 0 `<video>` di HTML mentah | Terverifikasi |
| 8 | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | 0 `<iframe>` di HTML mentah | Terverifikasi |
| 9 | 1 `<img>` di HTML mentah | 1 `<img>` di HTML mentah | 1 `<img>` di HTML mentah | Terverifikasi |
| 10 | `prefers-reduced-motion` ADA di CSS (5 aturan) | ADA (5 aturan) | ADA (5 aturan) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 14/20.

## §9 Media
- Video: 0 di listing; 0 mentah. Iframe: 0 di listing; 0 mentah. Gambar mentah: 1 `<img>`.

## §10 Testimoni
- TIDAK ADA testimoni — tidak ada bagian testimoni dan tidak ada nama pemberi testimoni yang terlihat.

## §11 Harga
- TIDAK ADA harga yang teramati — isi di balik gate tidak pernah terlihat; tidak ada produk, harga, tombol "buy", atau tabel harga.

## §12 Catatan dan perbedaan
- **Raw HTML (terminal):** homepage 30.889 byte; H1 ×1 ("Type & Grid West: Mix the unexpected." — mentah menggabungkan judul brand + tagline; browser melihat "Type & Grid West" sebagai teks generik + H1 "Mix the unexpected."); H2 ×7; H3 ×2 — H2/H3 mentah berisi konten berbahasa Jepang di balik gate (mis. "きれいなだけでは終わらない。見た瞬間、触れた瞬間に何か残る。そんなWebをつくっています。", "企画・デザインから開発、公開後の運用まで。", "Works", "TO PLACE", "すべての作品", "Our Sites 運営サイト", "Thank you.") yang TIDAK PERNAH terlihat di browser — TIDAK dibangun; menunggu verifikasi Moy. Statistik "Depth 4,000 m", "Particles 409,600", "Motif Jellyfish × Beautiful flower" dan counter "100 LOADED" TIDAK ADA di HTML mentah (dirender JS) — dibangun sesuai yang DILIHAT di browser. 0 `<video>`; 0 `<iframe>`; 1 `<img>`; title mentah "Type & Grid West | Mix the unexpected." (cocok dengan tab title browser).
- **Request ID Vercel (per-kunjungan, TIDAK dibangun):** /pricing, /about, /blog, /contact, /careers masing-masing membawa Request ID berbeda yang berubah tiap kunjungan.
- **Tab title:** homepage "Type & Grid West | Mix the unexpected."; 404 "404: NOT_FOUND".
- **Redirect:** ke www. di semua halaman.
- **Kandidat wholesale-replacement:** ganti seluruh build bila observasi live berhasil melewati gate di kemudian hari.
- **§8A counts:** V=10, B=0, X=0. Filled: 14/20.
