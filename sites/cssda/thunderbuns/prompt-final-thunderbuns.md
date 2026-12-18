# Prompt Final — Harbor Craft North (batch 250, #1250)

Situs: https://harborcraftnorth.example Observasi visual 29 Nov 2026; inspeksi terminal 29 Nov 2026 (OK).

## Ringkasan
- Dialog cookie "FANCY A COOKIE?" — teks "We only use what's needed to make the website work. With your consent, we also load our live chat, which places a cookie to remember your conversation, and use Google Analytics to see how the website is used." + tautan "Privacy Policy" + "DECLINE"/"ACCEPT"; muncul setelah splash pembuka, fixed kanan bawah selama scrolling, menutupi konten sisi kanan (akhir H1, kartu penghargaan/menu keempat, sebagian heading franchise, sebagian footer).
- Splash pembuka di setiap pemuatan: pola petir lime di atas video dengan logo "THUNDER BUNS" di tengah. Fixed: ticker atas mengulang "ORDER Harbor Craft North ONLINE - ORDER Harbor Craft North ONLINE - …". Header TIDAK fixed.
- H1 "BURGERS THAT HIT LIKE LIGHTNING." SEEN (huruf terakhir sebagian tertutup dialog cookie). Hero video layar penuh hijau gelap; frame berubah antar capture.
- Menu: "THE BACON BUN", "THE TRUFFLE BUN", "THE THUNDER BUN", "THE CLASSIC BUN" — TANPA harga. Area menu berlabel "Testimonial slider" di listing tetapi konten terlihatnya adalah item menu — JANGAN membangun konten testimoni.
- Kartu penghargaan: H3 "WINNER THUISBEZORGD.NL AWARD 2025 "BEST NATIONAL CHAIN"" listing-only; H2 "BEST NATIONAL CHAIN" SEEN; H3 kartu video "BIG GROOVE", "GTA VI", "DELIVERY GRANNY", "VAN BARNEVELD" listing-only (judul video, BUKAN nama orang).
- Copy "WHO ARE WE?": smashburger, lebih dari 1.000.000 dipesan, delivery di 30 kota, daftar panjang kota Belanda Aachen–Zwolle + "ORDER ONLINE". Franchise H2 "OR OPEN YOUR OWN Harbor Craft North" + "LEARN MORE".
- TANPA nama testimoni. Footer: TANPA pos/tel/email; tautan Instagram/Facebook/TikTok, "ALL RIGHTS RESERVED TO Harbor Craft North™", "Privacy Policy", "Cookie settings", "CREDITS".
- 0 video/iframe berlabel di listing — hero + kartu penghargaan berperilaku seperti video yang diputar (frame berubah, kontrol "Sound") — bangun sebagai panel video berlabel, TANPA elemen `<video>`.
- /pricing /about /blog /contact /careers: semuanya 404 identik (H1 "WELL, DAMN, PAGE NOT FOUND" SEEN + tombol pink "BACK TO HOME" + foto burger besar dengan "4" lime besar; nav "OUR STORY", "OUR MENU", "ORDER ONLINE", "WORK WITH US", "YOUR OWN BUNS", "FAQ & REVIEWS", "CONTACT").

## Struktur halaman
- `index.html` — beranda (splash pembuka + ticker fixed + header + hero video layar penuh hijau gelap + H1 "BURGERS THAT HIT LIKE LIGHTNING." + H2 "WHO ARE WE? WHAT DO WE DO? WHERE ARE WE?" + seksi penghargaan (H2 "BEST NATIONAL CHAIN" + 4 kartu video) + H2 "WHAT'S ON THE TABLE?" (4 menu) + H2 "WHERE DO WE DELIVER?" + H2 "FOLLOW US" + H2 "OR OPEN YOUR OWN Harbor Craft North" + footer + dialog cookie fixed; 0 video/iframe berlabel di listing).
- `pricing.html` — 404 identik (H1 "WELL, DAMN, PAGE NOT FOUND" + tombol pink "BACK TO HOME" + foto burger besar dengan "4" lime besar; nav "OUR STORY", "OUR MENU", "ORDER ONLINE", "WORK WITH US", "YOUR OWN BUNS", "FAQ & REVIEWS", "CONTACT").
- `about.html` — 404 identik (H1 "WELL, DAMN, PAGE NOT FOUND").
- `blog.html` — 404 identik (H1 "WELL, DAMN, PAGE NOT FOUND").
- `contact.html` — 404 identik (H1 "WELL, DAMN, PAGE NOT FOUND").
- `careers.html` — 404 identik (H1 "WELL, DAMN, PAGE NOT FOUND").
- `style.css` — gaya (ticker fixed; header fixed; dialog cookie fixed).
- `script.js` — catatan (tombol dialog cookie).

## Homepage
- Splash pembuka (pola petir lime + logo "THUNDER BUNS") + ticker fixed "ORDER Harbor Craft North ONLINE - …" + header (logo, bendera Union Jack, "ORDER", "MENU" lime) + panel video hero berlabel + H1 "BURGERS THAT HIT LIKE LIGHTNING." + H2 "WHO ARE WE? WHAT DO WE DO? WHERE ARE WE?" + ringkasan copy + daftar kota Aachen–Zwolle + H3 "WINNER THUISBEZORGD.NL AWARD 2025 "BEST NATIONAL CHAIN"" + H2 "BEST NATIONAL CHAIN" + 4 kartu video ("BIG GROOVE" / "GTA VI" / "DELIVERY GRANNY" / "VAN BARNEVELD") + H2 "WHAT'S ON THE TABLE?" + 4 H3 menu + catatan "Testimonial slider" + H2 "WHERE DO WE DELIVER?" + H2 "FOLLOW US" + H2 "OR OPEN YOUR OWN Harbor Craft North" + "LEARN MORE" + footer + dialog cookie fixed.
- Menu tanpa harga; tidak ada testimoni. Footer tanpa pos/tel/email. 0 video/iframe berlabel di listing.

## Sub-halaman
- /pricing, /about, /blog, /contact, /careers: masing-masing 404 identik (splash + ticker + header + nav "OUR STORY" / "OUR MENU" / "ORDER ONLINE" / "WORK WITH US" / "YOUR OWN BUNS" / "FAQ & REVIEWS" / "CONTACT" + H1 "WELL, DAMN, PAGE NOT FOUND" + tombol pink "BACK TO HOME" + panel foto burger dengan "4" lime besar + footer + dialog cookie).

## Media dan animasi — ringkasan
- Video: 0 berlabel di listing; 0 di HTML mentah (hero video di-load JS — tidak ada `<video>`/mp4 di HTML mentah). Iframe: 0 di listing; 0 di HTML mentah. Gambar: 16 `<img>` di HTML mentah.
- Gerakan: splash pembuka memudar/menampilkan halaman di setiap pemuatan; hero video berubah frame antar capture; ticker berulang di atas; kartu penghargaan menampilkan still video yang berbeda; tidak ada durasi yang diukur/diestimasi.
- Loading: tidak ada kegagalan yang teramati di beranda; dialog cookie menutupi konten sisi kanan secara persisten.

## Warna dan tipografi (terukur dari terminal)
- Font: Satoshi, Anton, Bowlby One, Haffer, Haffer Mono.
- Warna: token warna spesifik tidak dicatat dari CSS inline (176.681 karakter).

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Ticker atas mengulang "ORDER Harbor Craft North ONLINE" tetap di atas (teramati, tanpa aturan CSS) | tidak tercatat (tetap di atas saat scroll — teramati langsung, aturan position ticker tidak teridentifikasi di CSS) | tidak tercatat | Belum terverifikasi |
| 2 | Header fixed (position:fixed di CSS) tetapi tidak terlihat di tengah scroll (teramati) | tidak berlaku (position:fixed, terverifikasi di CSS — tetapi tidak terlihat di tengah scroll, teramati langsung) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 3 | Splash pembuka (pola petir lime + logo) memudar/menampilkan halaman di setiap pemuatan | tidak tercatat (splash menghilang — durasi tidak tercatat) | tidak tercatat | Belum terverifikasi |
| 4 | Hero video layar penuh (frame berubah antar capture) | tidak tercatat (frame berubah antar capture — durasi tidak tercatat) | tidak tercatat | Belum terverifikasi |
| 5 | Animasi chat-facade-in .35s | 0,35 detik (animation:chat-facade-in .35s cubic-bezier(.34,1.56,.64,1) backwards, terverifikasi di CSS) | cubic-bezier(.34,1.56,.64,1) | Terverifikasi |
| 6 | Animasi store-locator-shimmer 1.6s infinite | 1,6 detik (animation:store-locator-shimmer 1.6s ease-in-out infinite, terverifikasi di CSS) | ease-in-out | Terverifikasi |
| 7 | Animasi chat-facade-wait 1s infinite alternate | 1 detik (animation:chat-facade-wait 1s ease-in-out infinite alternate, terverifikasi di CSS) | ease-in-out | Terverifikasi |
| 8 | Animasi form-error-in .35s | 0,35 detik (animation:form-error-in .35s cubic-bezier(.625,.05,0,1), terverifikasi di CSS) | cubic-bezier(.625,.05,0,1) | Terverifikasi |
| 9 | 0 `<video>` di HTML mentah (hero video di-load JS) | tidak berlaku (0 `<video>` di HTML mentah — hero video di-load JS, terverifikasi) | tidak berlaku (tidak ada video mentah) | Terverifikasi |
| 10 | prefers-reduced-motion di CSS | ADA (11 penyebutan di CSS) | tidak berlaku (aturan motion terkurangi ada) | Terverifikasi |

§8A counts: V=7, B=3, X=0. Filled: 14/20.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://harborcraftnorth.example — dicek terminal 29 Nov 2026, homepage 374.184 byte, CSS 0 file eksternal + 1 blok inline `<style>` 176.681 karakter.
- Font: Satoshi, Anton, Bowlby One, Haffer, Haffer Mono.
- Elemen utama: header `header{position:fixed;top:0;left:0;z-index:1030;pointer-events:none}` — FIXED di CSS mentah (browser mengamati header utama tidak terlihat di tengah scroll, ticker tetap di atas — §12); H1 mentah ×1 sentence case ("Burgers that hit like lightning." — listing ALL-CAPS, §12); H2 mentah ×7; H3 mentah ×9; video mentah 0; iframe mentah 0; img mentah 16; literal "USD" ×0.
- Durasi & easing: chat-facade-in .35s cubic-bezier(.34,1.56,.64,1) backwards; chat-facade-wait 1s ease-in-out infinite alternate; chat-icon-in .25s 50ms cubic-bezier(.33,1,.68,1) both; chat-icon-out .25s cubic-bezier(.33,1,.68,1) both; checkbox-jump .4s cubic-bezier(.35,1.5,.6,1); form-error-in .35s cubic-bezier(.625,.05,0,1); form-error-out .25s ease forwards; store-locator-marker-float .8s ease-in-out .4s infinite alternate (+ varian shadow); store-locator-pin .8s ease-in-out infinite alternate (+ shadow); store-locator-shimmer 1.6s ease-in-out infinite; transisi tersering cubic-bezier(.625,.05,0,1) ×26, cubic-bezier(.33,1,.68,1) ×18.
- Yang BELUM TERAMATI: durasi splash pembuka; durasi hero video; aturan position ticker (ticker marquee-advanced digerakkan JS, tanpa animasi CSS; teks "ORDER Harbor Craft North ONLINE" TIDAK ada di HTML mentah); durasi animasi lain yang tidak ada di CSS yang diambil.
