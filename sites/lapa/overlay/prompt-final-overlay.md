# PROMPT FINAL — Kestrel Works 41 (#757, Lapa, batch 152)

Replika 1:1 situs Kestrel Works 41 (https://kestrelworks41.example) — homepage 16 section + footer + 4 sub-halaman 404 identik + /careers nyata. Tulis SEMUA copy dari spesifikasi `spesifikasi-overlay.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Header: logo "Kestrel Works 41" + nav "Careers" saja + tombol pill hitam "Get in touch"; TIDAK sticky.
- Hero: H1 "Looks you'll love. Effortlessly applied."; "Precision robotics. Beautifully consistent results."; field "Email address" + tombol "Subscribe"; "Unsubscribe anytime. Privacy policy"; gambar hero sebagai panel berlabel (wanita mata tertutup, wajah disinari cahaya berwarna).
- Kartu fitur (H3): "Full-stack innovation" — "Custom hardware + AI-powered software"; "Daily ritual reimagined" — "Save time, unlock pro-level results"; "Merging beauty + tech" — "Premium industrial design meets personalization"; "Safe & effortless" — "Designed for the face, built with care".
- "Look your best every day" (H3): "The daily ritual of applying makeup has remained a manual process for centuries, until now".
- "Automate your daily application" (H3): "As AI moves from pixels to atoms, a new era of consumer robotics is beginning".
- "Frontier technology for your daily life" (H3): "We are creating a beauty filter and self-expression engine for the real world".
- "How it works" (H3): "Kestrel Works 41 is an intelligent, personalized makeup experience".
- "The perfect look, every single time" (H2): item bernomor "01" "Flawless by design"; "02" "Perfect for everyday"; "03" "Personalised for you"; "04" "Made for on-the-go".
- "Your favourites, flawlessly replicated" (H2): "Save your looks", "Recall your saved looks, instantly"; "Replicate a look from a photo. Our AI finds the exact shades."
- "A vision for beauty that works as hard as you do" (H2): "You don't need to be a professional makeup artist to look like one". Panel video berlabel (video ada di HTML mentah, tidak terlihat bermain di browser).
- "A look for every face, every day." (H2): pemilih look "Natural", "Glam", "Evening", "Bold", "Dewy", "Romantic", "Classic", "Soft", "Fresh", "Night Out", "Elegant", "Radiant".
- "Beauty beyond the mirror" (H2): "Kestrel Works 41 is the first step toward a world where beauty is effortless and inclusive"; "More than a product, it's a movement"; "Join the movement"; "Get the latest updates".
- "Precision, designed with you in mind" (H2): "The applicator", "The Kestrel Works 41 app"; langkah "Scan your face" / "Choose your look" / "Apply with ease".
- "See it in action" (H2): "Book a demo", "See it in action", "Watch the film", "Discover the technology".
- "We believe in the power of everyday beauty" (H2): nama press saja — "Vanity Fair", "Vogue", "The Cut", "Women's Wear Daily", "Dazed" (quote text not verified).
- "A look for every face, every day." (H2, kedua) / "Kestrel Works 41 is an intelligent, personalized makeup experience" (H2) / "Kestrel Works 41 in action": H2 "Each look is calibrated to your unique facial geometry, skin tone, and vibe using cutting-edge computer vision and precision robotics".
- "Want to follow our journey?" (H3) / "Let's stay in touch" (H2): field email + "Subscribe"; "Unsubscribe anytime. Privacy policy".
- Footer: kata besar "Kestrel Works 41" (H2); "Interested in working with us?"; "hello@kestrelworks41.example"; "Kestrel Works 41 Robots, Inc. ⓒ 2026"; "Privacy" / "Terms" / "Cookie Preferences".

## SUB-HALAMAN
- pricing.html, about.html, blog.html, contact.html: SEMUA 404 identik. Halaman putih, H1 "404", teks persis "This is not the page you are looking for", link "return home" (ke index.html). Header "Careers" + "Get in touch"; footer seperti homepage.
- careers.html: halaman nyata. H1 "Join us in building a machine that feels magical". "Based in Oakland, CA"; "We're building a beauty device that unlocks the magic of makeup for everyone." Role (H3, semua "Oakland, CA • In office", tombol "View open role"): "Head of Engineering", "Mechanical Engineer (Contract)", "Mechanical Engineer", "Robotics Systems Engineer".

## ATURAN
- 0 video, 0 gambar, 0 inline script. 1 <video> di HTML mentah TIDAK dibangun sebagai video (panel berlabel saja).
- JANGAN membangun H1 di halaman tanpa H1 live — semua halaman di batch ini punya H1 (404: "404").
- JANGAN mengarang testimoni atau teks press — nama press saja.
- TIDAK ADA harga di situs ini; tidak ada mata uang.
- Form subscribe presentasional saja (tidak ada pengiriman).

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 (.h1) | tidak ada aturan transition/animation pada .h1 di CSS | tidak tercatat | terverifikasi |
| 2 | Transisi umum (all) | all .3s | tidak tercatat | tidak terverifikasi |
| 3 | Tinggi elemen (height) | .5s | cubic-bezier(.075, .82, .165, 1) | tidak terverifikasi |
| 4 | Transform | .2s | linear | tidak terverifikasi |
| 5 | Spinner (spin) | .8s linear infinite | linear | tidak terverifikasi |
| 6 | Loading Splide (splide-loading) | 1s linear infinite | linear | tidak terverifikasi |
| 7 | Video (vision block) | 1 <video> di HTML mentah (muted, autoplay, loop, preload metadata); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 8 | Header (tidak sticky) | tidak tercatat (header tidak sticky, terverifikasi observasi) | tidak tercatat | terverifikasi |
| 9 | Loader | 0 "loader" di HTML mentah | tidak tercatat | tidak terverifikasi |
| 10 | Gambar pending (logo, section) | gambar pending teramati di browser (logo dan section images; tampil kemudian) | tidak tercatat | terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://kestrelworks41.example — dicek terminal 28 Nov 2026, homepage 150.977 byte, CSS 3 file (webflow 96.964 + splide 5.002 + lenis 326 karakter), total 102.292 karakter (Webflow).
- Font: "Certeau Pro" + "Ppeditorialold" + "Roboto Flex" + "Geist Mono".
- Warna token: #fbf9fb (latar), #ece9f6 (panel), #f3f3f3, #fafafa, #2e2f53 (teks), #3898ec (link), #5d6c7b, #c8c8c8 (border).
- Durasi & easing: transition all .3s; background-color .1s, color .1s; height .5s cubic-bezier(.075, .82, .165, 1); transform .2s linear; spin .8s linear infinite; splide-loading 1s linear infinite. Easing tersering: cubic-bezier(.075, .82, .165, 1) (1×).
- Breakpoint: max-width 479px, 767px, 991px; min-width 768px; container .w-container max-width 940px. H1 .h1 letter-spacing -.135rem; font-size tidak dinyatakan eksplisit di class .h1 (aturan h1 default Webflow 38px ada di CSS). Radius: 50% (3×). prefers-reduced-motion: 0 aturan.
- H1 di HTML mentah: 1 tag H1 "Looks you'll love. Effortlessly applied." class .h1.
- 1 elemen <video> di HTML mentah (overlay-application-gradient.mp4; muted, playsinline, autoplay, loop, preload metadata, di vision-block) TIDAK dibangun sebagai video — browser tidak melihat video player atau pesan error.
- 0 "loader" di HTML mentah; 2 "cookie" di HTML mentah (dialog tidak pernah tampil di browser).
- Meta description: "At Kestrel Works 41 we're using precision robotics and computer vision technology to build beauty automation. Subscribe for updates and early access."
- Folder cek sudah dihapus; HTML/CSS mentah tidak di-commit.
