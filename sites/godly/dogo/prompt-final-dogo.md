# PROMPT FINAL — Lumen Craft Two (#695, Godly, batch 139)

Replika 1:1 situs Lumen Craft Two (https://lumencrafttwo.example) — homepage + 5 sub-halaman. Tulis SEMUA copy dari spesifikasi `spesifikasi-dogo.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Header (TIDAK sticky): logo hijau "Lumen Craft Two" dengan paw; link "Trainers", "Breeds", "Blog", "Help"; tombol kuning "Start now".
- Hero: H1 persis "Raise a well-behaved and happy dog"; copy "Unleash your dog's potential with Lumen Craft Two's tailored training programs, crafted by certified experts."; tombol kuning "Start training"; badge App Store dan Google Play (panel berlabel); foto besar wanita dengan anjing + dua mock-up ponsel (panel berlabel); "4.8" dengan "100,000+ Positive reviews".
- "As featured in" — "TODAY", "MARS Petcare", "BUSINESS INSIDER", "Michelson Found Animals", "Leap".
- H2 "Our dog training courses" — "Find out why thousands of dog owners choose Lumen Craft Two for their training needs." 6 kartu kursus: "New Puppy Course", "Basic Obedience Course", "Stay Home Alone Course", "Potty Training Course", "Leash Training Course", "Clicker Training Course". Tombol "Explore our training programs".
- H2 "Discover your dog's unique personality!" — "Take the quiz to find out what makes your dog tick and receive a personalized training plan just for them." Tombol "Take the quiz".
- H2 "Why Lumen Craft Two?" — "More than 5 million dog owners worldwide trust Lumen Craft Two for training, care, and companionship." Statistik: "5M+ Downloads", "4.8 App rating", "3.5k Lessons", "300+ Breeds", "160+ Countries".
- H2 "Train your dog with the clicker" — "The clicker is the best tool to teach your dog new tricks. Try it now — it's free!" Tombol "Try the clicker".
- H2 "Learn from experts, train with confidence" — "Access professional training from certified trainers, covering behavior, obedience, and care — all in one place." Kartu: "Dog health issues and prevention" ("Vet advice", "Expert-led lessons") dan "Train your dog with our experts" ("Proven methods", "Fun and engaging lessons").
- H2 "Your new best friend is waiting" — "Take the first step towards a well-behaved and happy dog today." Tombol "Start now". Teks "Available on App Store and Google Play" dan "Download the app now".
- H2 "Proven Results" — "Lumen Craft Two trainers have already helped many happy dog parents. Here's what they think." 3 testimoni persis (Chloe, Sarah, Emma) dengan judul "Barking No More!", "Walking Without Pulling", "From Chaos to Calm".
- H2 "Frequently asked questions" — 6 pertanyaan saja, tanpa jawaban (tidak diperluas): "What is Lumen Craft Two?", "How does Lumen Craft Two work?", "Is Lumen Craft Two suitable for all dog breeds?", "Can I use Lumen Craft Two for puppy training?", "How much does Lumen Craft Two cost?", "Can I cancel my subscription anytime?"
- H2 "Ready to transform your dog's behavior?" — "Join over 5 million happy dog owners and start your journey today." Tombol "Start training now" + badge App Store dan Google Play.
- Footer: heading besar "Raise a good dog"; logo "Lumen Craft Two"; sosial Facebook, Instagram, LinkedIn, Mail; kolom "Info": "Trainers", "Breeds", "Dog blog", "Affiliate program", "Dog products"; kolom "Company": "About us", "Help", "Terms of service", "Privacy Policy", "Imprint", "EU project"; copyright "© Lumen Craft Two App GmbH2025. All rights reserved." (tanpa spasi sebelum "2025", apa adanya).
- Badge reCAPTCHA kecil di pojok kanan bawah setiap halaman (panel kecil berlabel, teks tidak terbaca).
- TIDAK ada harga di mana pun; TIDAK ada video; TIDAK ada cookie dialog; TIDAK ada loader.

## SUB-HALAMAN
- pricing.html, contact.html, careers.html: halaman 404 yang IDENTIK — H1 "Page Not Found"; copy "The page you are looking for does not exist, or it has been moved. Please try searching using the form below."; kotak pencarian + tombol "SEARCH". Header situs di atas. Tanpa footer (tidak terverifikasi di 404).
- about.html (/about-us/): H1 "About us"; sub-heading "Vision: To create a strong bond between you and your best friend."; paragraf pembuka dari ringkasan observasi (Lumen Craft Two berawal dari ide aplikasi membantu pemilik anjing; didirikan 2015 oleh CEO Rytis; kantor Berlin dan Vilnius; tim 35+ spesialis); heading "Our Story" di bawah. Header situs di atas. Tanpa footer.
- blog.html (/our-blog/): H1 "Learn how to be the best dog trainer for your dog!"; 6 artikel, masing-masing bertanggal "January 30, 2026": "Where can i adopt a dog?", "How much is an ultrasound for a dog?", "Why do dogs like sticks?", "How to calm a dog during a storm?", "Short message for my dog who passed away?", "Why does my puppy bite so much?". Header situs di atas. Tanpa footer.

## ATURAN
- 0 video, 0 gambar, 0 inline script. Foto hero, mock-up ponsel, dan badge toko aplikasi dibangun sebagai panel berlabel.
- JANGAN mengarang jawaban FAQ (tidak diperluas).
- JANGAN mengarang harga (tidak ada harga di mana pun).
- JANGAN membangun H1 kedua "Our courses" — heading kursus dibangun sebagai H2 sesuai observasi browser.
- Copyright ditulis persis "© Lumen Craft Two App GmbH2025" (tanpa spasi).

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | H1 hero | H1 "Raise a well-behaved and happy dog" di HTML mentah; xx-large clamp(2.65rem → 3.5rem) | tidak tercatat | terverifikasi |
| 2 | Header tidak sticky | header tidak sticky (terverifikasi observasi); tidak ada position:sticky/fixed terukur di CSS inline | tidak tercatat | terverifikasi |
| 3 | Transisi tombol | transform .1s ease; transform .3s + box-shadow .3s; opacity .2s ease | ease | terverifikasi |
| 4 | Animasi lightbox | lightbox-zoom-in .4s; turn-on-visibility .25s/.35s/.4s ada di CSS | tidak tercatat | terverifikasi |
| 5 | Video | 0 <video> di HTML mentah; tidak ada video terlihat | tidak tercatat | terverifikasi |
| 6 | Loader/spinner | 0 loader/spinner di CSS inline | tidak tercatat | terverifikasi |
| 7 | Cookie dialog | 1 "cookie" di HTML mentah; tidak ada dialog terlihat | tidak tercatat | terverifikasi |
| 8 | Font | Montserrat Alternates / Noto Sans (preset WordPress) | tidak tercatat | terverifikasi |
| 9 | Breakpoint layout | 600/680/781/782/900/960 px di CSS inline | tidak tercatat | terverifikasi |
| 10 | H1 kedua "Our courses" | H1 kedua "Our courses" di HTML mentah (BERBEDA dari observasi browser) | tidak tercatat | terverifikasi |
| 11 | Scroll halaman | konten bergerak dengan scroll (terverifikasi observasi); tidak ada animasi lain | tidak tercatat | terverifikasi |
| 12 | FAQ accordion / carousel | tidak tercatat | tidak tercatat | tidak terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Homepage: 160,483 byte (curl); situs WordPress; 0 file CSS eksternal; 29 tag <style> inline, total 77,999 karakter.
- 0 elemen <video> di HTML mentah. Cookie: 1 "cookie" di HTML mentah.
- H1 di HTML mentah: `<h1 class="wp-block-heading has-text-align-center has-xx-large-font-size">Raise a well-behaved and happy dog</h1>` — cocok dengan observasi browser. Ukuran H1: preset xx-large = clamp(2.65rem, 2.65rem + ((1vw - 0.2rem) * 1.417), 3.5rem) — 42,4px sampai 56px.
- H1 kedua di HTML mentah: `<h1 class="wp-block-heading has-text-align-center has-xx-large-font-size">Our courses</h1>` — BERBEDA dari observasi browser (H2 "Our dog training courses"); build mengikuti browser.
- Font (preset WordPress): Montserrat Alternates (heading), Montserrat Alternates SemiBold, Noto Sans, Noto Sans Medium (body).
- Transisi: opacity .2s ease; transform .1s ease; transform .3s + box-shadow .3s. Tombol "Start now": border-radius 99px, padding 8px 16px.
- Animasi (hanya lightbox WordPress): lightbox-zoom-in .4s, lightbox-zoom-out .4s, show-content-image .4s, turn-on-visibility .25s/.35s/.4s, turn-off-visibility .25s/.35s/.4s. Keyframes: lightbox-zoom-in, lightbox-zoom-out, show-content-image, turn-off-visibility, turn-on-visibility. Easing: ease (2×).
- Breakpoint: 600 / 680 / 781 / 782 / 900 / 960 px.
- Radius: 9999px (5×), 4px, 12px.
- Ukuran font preset: normal 16px, huge 42px, small 1rem, medium 1.2rem, large clamp(1.5rem … 2rem), x-large clamp(2rem … 2.65rem), xx-large clamp(2.65rem … 3.5rem).
- Warna di CSS inline sebagian besar generik WordPress: #EBEBEF (8×), #37505d (6×), #466577 (4×), #1C2930 (4×), #f0f0f0, #1ea0c3, #0757fe, #0a7aff, #1e1f26, #02e49b, #5865f2, #e94c89. Warna hijau/kuning merek Lumen Craft Two tidak ditemukan di CSS inline.
- Loader/spinner: 0 "loader", 0 "spinner" di CSS inline.
- Folder /tmp/dogo-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
