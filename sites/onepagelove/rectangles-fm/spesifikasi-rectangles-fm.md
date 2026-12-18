# Spesifikasi — beaconlabs736.example (batch 206, #1027)

Situs: https://beaconlabs736.example — livestream dan komunitas desain ("Design's Group Chat").
Sumber: laporan inspeksi visual batch 206 (`inspeksi-visual-batch206-2026-11-28.md`, bagian #1027).

## §1 Ringkasan
Homepage berlatar hitam: nav "Beacon Labs 736", H1 "Where designers get unstuck", tombol "Watch the livestream" dan "Join the community", label "THE LATEST EPISODE" dan "TUNE IN THURSDAYS AT 8AM PT", panel sponsor Probelab, seksi livestream, newsletter, takeaways, komunitas, catatan dari Chris, dan footer lengkap. Semua sub-halaman adalah 404 Sitebuilder yang sama. Tidak ada harga atau produk.

## §2 Struktur halaman
- `index.html` — homepage lengkap.
- `pricing.html`, `about.html`, `blog.html`, `contact.html`, `careers.html` — halaman 404 Sitebuilder yang sama: H1 "Page not found", teks "This page doesn’t exist or has moved.", tautan "Back to home", latar putih.
- Header: wordmark "Beacon Labs 736", nav Livestream / Newsletter / Takeaways / Community / From Chris, tombol menu.
- Footer: kolom Listen / Social / Resources / Company, "© Beacon Labs 736 2026. All Rights Reserved.", "Site By Arlo", wordmark besar "Beacon Labs 736®".

## §3 Homepage — hero dan livestream
- H1: "Where designers get unstuck".
- Tombol: "Watch the livestream", "Join the community".
- Label: "THE LATEST EPISODE", "TUNE IN THURSDAYS AT 8AM PT".
- Sponsor: "TOGETHER WITH", "Probelab", "The all-in-one UX research platform", "Try Probelab free", label "Sponsored".
- H2 "THE Beacon Labs 736 LIVESTREAM" + label "LIVE"; nomor episode "01", "02", "03" (listing-only).
- H2 "Why designers tune in"; H3 (listing-only): "Tune in live, every Thursday", "Meet the guests who build the world's best products", "Real design talk, zero corporate fluff".
- Tamu livestream: "Dale Brixton" (jelas terbaca); nama tamu lain tidak terbaca lengkap di screenshot dan tidak dibangun sebagai nama ("TOMAS G…" dan "Ben" dicatat tanpa nama keluarga); kartu "AND MANY MORE".

## §4 Homepage — newsletter dan takeaways
- H2 "LATEST NEWSLETTERS" — kartu SEEN:
  - "VEX ARDEN + MARANZA = ?" / "MARANZA DROPPED THEIR FIRST EV" / "26th Feb 2026".
  - "4 LESSONS FROM TUNEFY RECAP" / "227 MILLION PEOPLE USED RECAP" / "11th December 2025" / "Written by Christian Noor".
  - "THE BIGGEST DESIGN LAYOFFS" / "10,000+ DESIGNERS LOST THEIR JOBS IN 2025" / "17th November 2025".
  - Judul lain hanya listing: "Framewise's next move", "Designing at the speed of AI", "The future of design leadership".
- H2 "Takeaways" — kartu SEEN + penulis: "Expectations for the best designers" — HARLAN TEAGUE; "Measuring the ROI of design" — RHYS SCOBIE; "Writing engaging case studies" — ANYA BOGDAN. Isi kartu diringkas, tidak dikutip.
- Kartu newsletter beige fixed kanan-bawah: "Get design takeaways in your inbox", "Your email address", "Count me in", "No spam. Unsubscribe anytime."

## §5 Homepage — komunitas, Chris, footer
- H2 "FROM OUR COMMUNITY" — nama saja: Nicole, Eugenia, Nick, Franco, Samantha, Cristina, Nicholas, Noman, Meng-Chieh. Teks kutipan tidak diverifikasi dan tidak dibangun.
- H2 "JOIN THE Beacon Labs 736 COMMUNITY".
- H2 "A NOTE FROM CHRIS" — H3 "Chris" (founder Beacon Labs 736); email hello@beaconlabs736.example (di seksi ini, bukan di footer).
- Footer tanpa email/alamat/telepon (tautan "Blog", "About", "Contact" di footer mengarah ke URL yang semuanya 404).

## §6 Sub-halaman (semua 404 Sitebuilder)
- H1: "Page not found".
- Teks: "This page doesn’t exist or has moved."
- Tautan: "Back to home".
- Judul tab: "Page Not Found | Sitebuilder".

## §7 Warna dan tipografi (terukur dari terminal)
- Latar hitam; teks terang; kartu newsletter beige; label "LIVE" merah.
- Font: generic grotesque, display and mono faces.
- Breakpoint terukur: 810px, 1200px, 1920px, 2560px.
- Smooth scroll: smooth-scroll library (smoothscroll.css, 513 byte, library).

## §8 Animasi — ringkasan
Situs Sitebuilder, animasi JS-driven (tidak ada @beaconlabs736 atau deklarasi transition di CSS). Panel livestream bergeser horizontal saat seksi pinned selama scroll vertikal; kartu newsletter menumpuk dan miring sedikit saat dilewati scroll; kartu takeaway tumpang tindih dan meluncur masuk; kartu newsletter mengambang tetap terlihat saat scroll. Tidak ada video autoplay.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Panel livestream geser horizontal (seksi pinned) | terikat posisi scroll (durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 2 | Kartu newsletter menumpuk/miring saat scroll | terikat posisi scroll (durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 3 | Kartu takeaway meluncur masuk | tidak tercatat (durasi tidak diukur; muncul saat scroll) | tidak tercatat | Terverifikasi |
| 4 | Kartu newsletter mengambang (fixed kanan-bawah) | panel fixed kanan-bawah (tetap terlihat saat scroll) | tidak berlaku (tidak ada gerakan) | Terverifikasi |
| 5 | smooth-scroll library smooth scroll | smooth-scroll library smooth scroll (mekanisme JS-driven; durasi tidak dinyatakan) | tidak tercatat | Terverifikasi |
| 6 | Animasi Sitebuilder (JS-driven) | tidak ada @beaconlabs736 di CSS (Sitebuilder JS-driven) | tidak ada @beaconlabs736 di CSS (Sitebuilder JS-driven) | Terverifikasi |
| 7 | Reload memulihkan posisi scroll (dekat "A NOTE FROM CHRIS") | tidak tercatat (durasi tidak berlaku) | tidak tercatat | Terverifikasi |
| 8 | Gambar pending lalu ter-decode (11 pending → 12 decoded) | tidak tercatat (loading, bukan animasi; durasi tidak diukur) | tidak tercatat | Terverifikasi |
| 9 | Label "LIVE" di livestream | tidak tercatat (label statis, bukan animasi) | tidak tercatat | Terverifikasi |
| 10 | Tidak ada video autoplay / media bergerak lain | tidak ada video autoplay atau media bergerak lain (terverifikasi) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=10, B=0, X=0. Filled: 9/20.

## §9 Media
- Video: 0 di listing homepage (panel livestream adalah gambar diam).
- Iframe: 0 di listing.
- Gambar: 95 `<img>` di HTML mentah — tidak dibangun (0 elemen img di build).

## §10 Responsif
Grid kartu 3 kolom menjadi 1 kolom di bawah 810px; kolom footer 4 menjadi 2. Breakpoint terukur: 810px, 1200px, 1920px, 2560px.

## §11 Catatan teknis
- Terminal OK (Sitebuilder): homepage 416.566 byte; CSS eksternal hanya smoothscroll.css 513 byte + 8 blok inline style (total CSS 169.069 karakter). Tidak ada @beaconlabs736 dan tidak ada deklarasi transition di CSS — animasi Sitebuilder JS-driven.
- Raw: H1 sama dengan browser; 0 `<video>`; 0 `<iframe>`; 0 literal "USD".

## §12 Perbedaan dan yang menunggu Moy
- Raw vs browser: tidak ada perbedaan H1, video, atau harga yang tercatat.
- Nama tamu livestream selain Dale Brixton tidak terbaca lengkap — tidak dibangun sebagai nama.
- Transisi Sitebuilder (`transition:{"bounce":0.1/0.2}`, `duration:0.4/800`) ada di JS minified tetapi tidak dapat dikaitkan ke elemen bernama — tidak dipakai sebagai nilai §8A.
