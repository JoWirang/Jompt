# Spesifikasi — Clearway 140 (batch 208, #1037)

Situs: https://clearway140.example — Clipboard History Manager for Mac (Framer).
Sumber: laporan inspeksi visual batch 208 (`inspeksi-visual-batch208-2026-11-28.md`, bagian #1037).

## §1 Ringkasan
Homepage: redirect ke clearway140.example; hero bukit biru-hijau + logo Apple; dua H1 listing-only (dibangun sebagai teks biasa); H2 "Your clipboard, wherever you need it"; testimoni nama saja (Evan, Antal Balazs); fitur (OCR, multi-clip, shortcut, reminder, quick paste, library); H2 "Built for everything you copy"; harga "$15" (dicoret "$29"); FAQ (hanya heading); produk lain Woday, Screen Movie, Cooldock; H2 "Featured on"; footer tanpa kontak. /contact halaman nyata (H1 "Contact me", area bawah kosong). /pricing, /about, /blog, /careers 404 (tanpa H1).

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `contact.html` — halaman nyata: H1 "Contact me"; area di bawah H1 kosong putih (iframe di listing dilaporkan unavailable); footer terlihat di bawah area kosong. Judul tab "Contact — Clearway 140 — Clipboard History Manager for Mac".
- `pricing.html`, `about.html`, `blog.html`, `careers.html` — halaman 404 yang sama: TANPA H1, "404", "Page not found", "Back to home" (listing-only). Judul tab "Page not found — Clearway 140 — Clipboard History Manager for Mac".
- Judul tab homepage: "Clearway 140 — Clipboard History Manager for Mac".
- Homepage redirect: clearway140.example → clearway140.example.
- Tidak ada panel pemblokir (modal, pop-up, cookie banner, sign-in wall) di halaman mana pun.

## §3 Homepage — top dan hero
- Hero: gradien biru di atas bukit hijau, logo Apple di tengah. Copy: "One-time purchase", "Free trial • No account needed", "Clearway 140, now on iPhone and iPad", "macOS 15+ • Apple Silicon and Intel". Tautan navigasi tidak terlihat di screenshot pertama (listing-only).
- Panel gambar jendela Mail: "Clearway 140 v1.2 is now available" + teks gaya email — isi gambar, bukan copy halaman.
- H1 listing-only (dibangun sebagai teks biasa + panel catatan): "Clipboard history" (tidak pernah SEEN sebagai teks; screenshot atas blank biru) dan "Copy once. Reuse anytime." (kata yang sama muncul sebagai teks footer SEEN).
- Ringkasan hero (diringkas): Clearway 140 mengingat teks, kode, tautan, gambar dan screenshot untuk ditempel lagi nanti.
- Copy SEEN: "Text, code, links, images — even entire websites", tombol "Download for macOS".

## §4 Homepage — fitur dan testimoni
- H2 "Your clipboard, wherever you need it" — H3 "Smarter, Faster, and Connected Across Your Mac", H3 "Clearway 140, now on iPhone and iPad", H3 "One Beautiful Place for Every Copy and Screenshot".
- Testimoni: H2 "What people say" listing-only (teks biasa + panel catatan); nama saja: Evan (H5), Antal Balazs (H5) + panel "quote text not verified".
- H3 "Reuse Anything, Anytime, Anywhere"; H3 "Screenshot & Image OCR", "Multi-Clip Copy", "Inline Shortcuts", "Clip Reminders", "Quick Paste Anywhere", "Your Clipboard Library", "Your Last 10 Clips, Always at Your Fingertips"; H4 "Custom Categories", "Find by App or Type".
- H2 "Built for everything you copy" — H3 "Designers", "Developers", "Content and Marketing".
- Scroll sempat kembali ke hero setelah seksi ini; footer tercapai setelah rangkaian scroll lanjutan. Area kosong besar antar-seksi (jeda scroll-reveal, bukan kegagalan terkonfirmasi).

## §5 Homepage — harga, FAQ, produk lain, footer
- H2 "One price. Lifetime access." — "Pay once. Own it forever."; "$15" harga saat ini dengan "$29" dicoret (opsi 1-device). Opsi 2-device dan 3-device terdaftar tapi harganya TIDAK terlihat — tidak dibangun.
- H2 "Frequently Asked Questions" — pertanyaan TIDAK tercatat di laporan, jadi tidak ada pertanyaan yang dibangun.
- Produk lain H3: "Woday", "Screen Movie", "Cooldock", masing-masing "Download for macOS", tanpa harga. 2 iframe berlabel "Youtube Video" (panel berlabel; satu tampil kotak hitam di samping Cooldock).
- H2 "Featured on" — nama tidak tercatat di laporan.
- Footer: H6 "Menu", "Navigation", "More products"; "Copy once." / "Reuse anytime."; "© 2026 clearway140.example - All rights reserved"; "Built with 💙 by Solt Wagner". Tautan: Home, Features, FAQ, Pricing, Updates, Contact, Roadmap, Privacy policy, Terms of service, Customer portal; More products: Woday.app, Yee.Site, Screen Movie, Cooldock, Macapp.Supply, Runey.app, Revone.app, Icoon.co, Selected.site, Supaframe.io, Frameblox.com.
- Badge "W. Honors" tetap di tepi kanan.
- Tidak ada email, alamat, atau nomor telepon di footer.

## §6 Sub-halaman
- /contact — lihat §2.
- /pricing, /about, /blog, /careers — 404 (lihat §2).

## §7 Warna dan tipografi (terukur dari terminal)
- Latar #f6f7f9; kartu putih; teks #171717; aksen biru.
- Font: "Inter" / "Inter Display" (body) + "Instrument Serif" + "Fragment Mono".
- Radius tersering: 30px (18×), 12px, 20px, 10px, 100px.
- Breakpoint terukur: 810px, 1200px.

## §8 Animasi — ringkasan
Gambar hero bukit bergeser sedikit antar screenshot; jendela Mail di dalamnya berubah isi. Beberapa heading tampak blur saat masuk tampilan lalu tajam di screenshot berikutnya (blur/fade-in reveal saat scroll). Tidak ada video yang diputar.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Indie deals shine (indie-deals-shine) | 1 detik | ease-out | Terverifikasi |
| 2 | Teks melingkar berputar (circularTextRotateCW) | 20 detik | linear infinite | Terverifikasi |
| 3 | Blur/fade-in reveal saat scroll | tidak tercatat (durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 4 | Hero bukit bergeser / jendela Mail berubah isi | tidak tercatat (durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 5 | Transisi transform 0,3 detik | 0,3 detik | ease-out | Terverifikasi |
| 6 | Transisi color 0,25 detik | 0,25 detik | ease | Terverifikasi |
| 7 | Transisi transform 0,25 detik | 0,25 detik | ease | Terverifikasi |
| 8 | Scroll kembali ke hero (anomali) | tidak tercatat (perilaku scroll; durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 9 | Area kosong antar-seksi | tidak tercatat (bukan elemen berwaktu) | tidak tercatat | Terverifikasi |
| 10 | 10 <video> di HTML mentah | 10 <video> di HTML mentah (loop, preload) | tidak berlaku (video, bukan animasi CSS) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 12/20.

## §9 Media
- Video: 0 di listing homepage; 0 SEEN (tidak diputar).
- Iframe: 2 di listing, keduanya berlabel "Youtube Video" — dibangun sebagai panel berlabel, bukan iframe.
- Gambar: 89 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build).

## §10 Responsif
Grid kartu 1 kolom HP / 2 kolom 810px / 3 kolom 1200px. Breakpoint terukur: 810px, 1200px.

## §11 Catatan teknis
- Terminal OK-PARTIAL: homepage 828.331 byte; CSS hanya inline `<style>` (9 blok, total 199.222 karakter), 0 file CSS eksternal. Href "cssdesignawards" di HTML adalah tautan badge, bukan file CSS.
- Raw: 8 `<h1>` (termasuk "Tasks, Notes & Calendar. One beautiful Mac app." dan "Your smart second Dock" ×2 untuk produk lain); 10 `<video>`; 89 `<img>`; 2 `<iframe>`; 0 literal "USD".

## §12 Perbedaan dan yang menunggu Moy
- Raw vs browser: H1 mentah ada 8 (browser hanya mencatat 2 H1 listing-only di homepage Clearway 140); H1 "Tasks, Notes & Calendar. One beautiful Mac app." dan "Your smart second Dock" adalah H1 produk lain di HTML mentah, tidak tercatat di laporan browser — tidak dibangun sebagai H1.
- Raw 10 `<video>` vs 0 di listing (tidak dibangun; video = panel berlabel bila ada).
- Raw 2 `<iframe>` sama dengan listing (keduanya "Youtube Video").
- Harga 2-device dan 3-device tidak terlihat — tidak dibangun.
- Pertanyaan FAQ tidak tercatat di laporan — tidak dibangun.
- Keyframes circularTextRotateCCW terdefinisi tapi tidak dipakai deklarasi animation (hanya CW yang dipakai, 20 detik).
