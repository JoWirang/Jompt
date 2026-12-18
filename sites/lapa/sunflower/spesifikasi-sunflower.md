# SPESIFIKASI REPLIKA — Beacon Labs 766 (#784, Lapa, batch 157)

## 1. IDENTITAS
- Situs: Beacon Labs 766 — https://beaconlabs766.example
- Nomor: #784 (fase 2 Lapa)
- Folder: `lapa/Beacon Labs 766/`
- Judul tab homepage: "Beacon Labs 766. An inbox that works, for you."

## 2. RINGKASAN
Beacon Labs 766 adalah waitlist satu halaman untuk produk inbox yang belum rilis — situs Framer scroll-driven dengan 6 H1 dan 0 H2 di homepage, animasi fade/rotasi 3D, latar berubah krem → biru gelap → hitam. Dua form waitlist email. TIDAK ADA harga, statistik, cookie dialog, atau video yang terlihat. Kelima sub-halaman (/pricing, /about, /blog, /contact, /careers) semuanya 404 Framer generik yang identik.

## 3. STRUKTUR NAVIGASI
- Top bar: logo/wordmark "Beacon Labs 766" kiri; tombol "Join waitlist" kanan. Link "Sign in" dan "Sign up" ada di struktur halaman tapi TIDAK terlihat di screenshot — dicatat, tidak dibangun sebagai link terlihat.

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS inline Framer): #2060df, #9ba1a5, #7d6161, #f7ecd2, #f5e7c6, #050505, #030408, #f5f5f5, #5e5e5e; latar: krem pucat → biru malam → hitam.
- Font (terminal): "Albra Book Light", "Albra Book Regular", "Geist", "Geist Mono", Inter.
- Ukuran teks tersering (terminal, style blocks): 16px, 12px (sebagian besar ukuran ada di inline style). Breakpoint Framer: 810 / 1200. prefers-reduced-motion: 0 aturan.
- Transisi (terminal): transition:opacity 120ms ease (di style blocks).

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 "An inbox that works, for you."; "Your inbox, 1 second smarter."; field email placeholder "Enter your email" + tombol "Get early access"; mock-up phone 3D di tengah.
2. Beacon Labs 766 3D besar di tengah latar krem; H1 "Email used to be fast. Then it got heavy."
3. Manifesto: H1 "More speed. Less noise. No clutter."; gambar kecil kiri + heading "Beacon Labs 766".
4. Section biru gelap malam: H1 "Inbox zero is not the goal. Freedom is."
5. Section pucat: H1 "We're building something better."
6. Section hitam penutup: H1 "A quiet revolution starts with your inbox."
7. Footer: blok waitlist kedua "Be first in line.", field email "Enter your email" + "Get early access", "© 2026 Beacon Labs 766 Inc." kanan bawah, wordmark "Beacon Labs 766" sangat besar terpotong di bawah. Link "Terms of Service" dan "Privacy Policy" ada di struktur halaman tapi TIDAK terlihat di viewport footer akhir.

## 6. HARGA & STATISTIK
- TIDAK ADA harga dan TIDAK ADA statistik yang ditampilkan.
- TIDAK ADA kode mata uang.

## 7. DETAIL HOMEPAGE
- H1 (6, observasi browser): "An inbox that works, for you."; "Email used to be fast. Then it got heavy."; "More speed. Less noise. No clutter."; "Inbox zero is not the goal. Freedom is."; "We're building something better."; "A quiet revolution starts with your inbox." TIDAK ADA H2.
- Manifesto (prose panjang diringkas, bukan dikutip penuh): email digambarkan menjadi berat, lambat, dan berantakan; Beacon Labs 766 menjanjikan inbox yang lebih cepat dan tenang, diposisikan sebagai alternatif yang lebih tenang dan akan datang, bukan alat mengejar inbox zero.
- Animasi: saat load pertama halaman hampir kosong krem pucat, teks hero dan phone hanya samar lalu fade-in; mock-up phone mula-mula slab putih kosong, lalu profil samping, lalu tampak depan (rotasi 3D terkait load/scroll); Beacon Labs 766 tumbuh/berputar saat di-scroll ke tampilan; section fade dan slide-in; latar berubah krem → biru gelap → hitam; scroll terasa pinned/scroll-driven (tiap langkah 0,7 layar maju satu scene, bukan scroll bebas).
- Cookie dialog: TIDAK ADA. Video/iframe: TIDAK ADA yang terlihat. Elemen Cloudflare Turnstile ("Cloudflare", "Verifying you are human…", "This site is protected by Cloudflare") ada di struktur halaman, tapi TIDAK ADA dialog/challenge verifikasi yang terlihat di screenshot — TIDAK dibangun sebagai konten terlihat; dicatat di §12.
- Loading: load pertama 2 gambar HTML pending/tidak lengkap; di tampilan berikutnya 2 gambar ter-decode, 0 tidak tersedia. Hero awalnya render dengan layar phone putih kosong dan headline nyaris tak terbaca saat fade-in berlangsung.
- Gagal: tab pertama tidak responsif setelah scroll ke-5 (sekitar section "We're building something better.") — scroll tidak mengembalikan tampilan, baca berulang gagal, tunggu 10 detik tidak pulih, reload tidak bisa dikirim di tab itu. Tab baru dibuka di URL yang sama (sebagai reload tunggal) dan berhasil; scroll dari atas mencapai footer tanpa kegagalan lebih lanjut.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero fade-in | fade-in teramati di browser; tidak tercatat di CSS (Framer JS-driven) | tidak tercatat | terverifikasi |
| 2 | Phone 3D rotation | ponsel berputar 3D saat load/scroll (terverifikasi observasi); durasi tidak tercatat di CSS (Framer JS-driven) | tidak tercatat | terverifikasi |
| 3 | Beacon Labs 766 grow/turn | Beacon Labs 766 tumbuh/berputar saat di-scroll ke tampilan (terverifikasi observasi); durasi tidak tercatat di CSS (Framer JS-driven) | tidak tercatat | terverifikasi |
| 4 | Section fade/slide | section fade dan slide-in saat scroll (terverifikasi observasi); durasi tidak tercatat di CSS (Framer JS-driven) | tidak tercatat | terverifikasi |
| 5 | Scroll-driven / pinned | scroll terasa pinned; tiap 0,7 layar maju satu scene (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 6 | Transisi opacity | transition:opacity 120ms ease ada di CSS inline | ease | terverifikasi |
| 7 | Video | 4 <video> di HTML mentah (loop, muted, playsinline, preload none); tidak ada video teramati di browser | tidak tercatat | tidak terverifikasi |
| 8 | Loader | 0 elemen loader di HTML mentah | tidak tercatat | tidak terverifikasi |
| 9 | Gambar pending | 2 gambar pending saat load pertama, ter-decode kemudian; tidak ada yang gagal (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 10 | Tab tidak responsif | tab pertama tidak responsif setelah scroll ke-5; tab baru (reload) berhasil sampai footer (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Dua form waitlist email (hero + footer) — field tidak diisi saat observasi.
- Phone 3D sebagai panel berlabel (bukan gambar/video).
- Beacon Labs 766 3D sebagai panel berlabel.
- TIDAK ADA cookie dialog, TIDAK ADA video.

## 9. SUBPAGE
- /pricing — 404 Framer generik. H1 "Page not found". Teks "This page doesn't exist or has moved." + tombol/link "Back to home". Halaman putih polos, logo Framer hitam kecil, pesan di tengah viewport. TIDAK ADA H2, header, footer, navigasi, harga, gambar, video, atau cookie dialog. Judul tab "Page Not Found | Framer".
- /about — 404 identik dengan /pricing. H1 "Page not found". TIDAK ADA konten about.
- /blog — 404 identik dengan /pricing. H1 "Page not found". TIDAK ADA konten blog.
- /contact — 404 identik dengan /pricing. H1 "Page not found". TIDAK ADA detail kontak atau form.
- /careers — 404 identik dengan /pricing. H1 "Page not found". TIDAK ADA konten careers.

## 10. FOOTER
- Lihat §5 dan §7.

## 11. ALUR PENGGUNA
- Hero waitlist → Beacon Labs 766 → manifesto → section biru → section pucat → section hitam → footer waitlist. /pricing, /about, /blog, /contact, /careers → 404 Framer.

## 12. YANG BELUM PASTI
- 13 tag H1 di HTML mentah (varian responsif Framer ×3) dengan varian copy BERBEDA dari observasi browser: "Email used to be a tool. Now it's a trap disguised as productivity.", "More speed, more features, more noise.", "Inbox zero was a lie.", "We're building Beacon Labs 766 for people who still believe focus is worth protecting." — build memakai 6 H1 observasi browser; varian mentah hanya dicatat di sini.
- 4 &lt;video&gt; di HTML mentah (2 file unik, loop, muted, playsinline, preload none); TIDAK ADA video teramati di browser — TIDAK dibangun sebagai video.
- 1 &lt;iframe&gt; = GTM noscript tersembunyi (bukan konten). Elemen Cloudflare Turnstile ada di struktur halaman (5x "turnstile" di HTML mentah) tapi TIDAK ADA challenge terlihat — TIDAK dibangun.
- 0 "loader"; 0 "cookie" di HTML mentah.
- H1 counts: 6/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (8V/0B/2X); sel Durasi/Easing terisi: 6.
