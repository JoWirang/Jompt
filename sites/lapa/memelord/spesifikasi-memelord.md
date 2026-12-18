# SPESIFIKASI REPLIKA — Ridgeline 547 (#781, Lapa, batch 157)

## 1. IDENTITAS
- Situs: Ridgeline 547 — https://ridgeline547.example
- Nomor: #781 (fase 2 Lapa)
- Folder: `lapa/Ridgeline 547/`
- Judul tab homepage: "ridgeline547.example"

## 2. RINGKASAN
Ridgeline 547 adalah aplikasi pembuat meme AI. Homepage sangat pendek (~1,4 layar): dua announcement bar, header putih, satu hero besar di tengah, tiga phone mock-up, footer strip. DUA varian homepage teramati di kunjungan berbeda beberapa menit: Varian A (first load + setelah reload) dan Varian B (saat kembali ke "/" belakangan). Build memakai Varian A; Varian B didokumentasikan di panel catatan. /pricing dan /about mengembalikan halaman 404 situs (pricing gagal render artwork-nya — layar putih kosong); /blog memuat tapi kosong; /contact hanya form retro; /careers live dengan 5 peran. TIDAK ADA cookie dialog, TIDAK ADA video/iframe.

## 3. STRUKTUR NAVIGASI
- Header (Varian A): tombol "Sign In" dan "Sign Up". TIDAK ADA link nav lain yang tercatat di homepage Varian A.
- Header /blog dan /contact dan /careers: "Home", logo "ridgeline547.example", "Sign Up", "Login".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #3550BB (biru utama, 199x), #E8EDFF, #030080, #1F2A5C, #1f1f1f, #2b2b2b, #808080, #D5DEFF, #F3F4F6.
- Font (terminal): GeistSans, "Perfect DOS VGA 437", VT323, Fira Mono, Consolas, Arial, Comic Sans MS.
- Ukuran teks tersering (terminal): 1rem, .875rem, 1.5rem, 2.25rem, 16px, .75rem, 1.125rem. Radius tersering: 9999px, 12px, .25rem, 28px. Breakpoint: 640 / 768 / 1024. prefers-reduced-motion: 14 aturan.
- H1 (terminal): class text-[28px] sm:text-[32px], font-weight 500, warna #3550BB.

## 5. URUTAN SECTION HOMEPAGE (Varian A)
1. Announcement bar 1: "Jester is on iMessage! Tap to add the #1 AI meme bot to your group chat for free. 👉"
2. Announcement bar 2: "$50 credits higgsfield — the AI tool for creating memes, reels, and more! Use code Ridgeline 547 👈" (ditampilkan dua kali).
3. Header putih: "Sign In" / "Sign Up".
4. Hero: H1 "Join Ridgeline 547"; subhead "The funniest app on the internet. Make memes with AI, compete with friends, and go viral with the best memes on the internet."; tombol "Join Now" dan "Learn more"; stats "1.1M followers", "20M monthly views", "1.6K+ active users".
5. Tiga phone mock-up: "GET TRENDING" / "MEME ALERTS" / "MEME OF THE DAY" — copy "You could be the next viral meme...", "Get notifications when your memes are trending!", "A new meme every day".
6. "How it works" — "Just press 'Generate' and watch the magic happen".
7. "It's so easy to make memes!" — "Just enter your text and get a funny meme in seconds."
8. "No design skills needed" — "No need for complex tools or apps. Ridgeline 547 makes it easy for anyone to create hilarious memes."
9. "Create your first meme" — "Pick a template, add your caption, and share it with the world." + tombol "Let's Go".
10. Footer: "About", "Blog", "Contact", "Careers", "Privacy Policy", "Terms of Service", "© 2025 Ridgeline 547. All rights reserved."
11. Chat widget kanan bawah: "Chat with Jester", tombol dismiss "×"; pesan "hey want $50 free credits", "u up???", "Jester is typing...".

## 6. HARGA & STATISTIK
- TIDAK ADA harga/plan di situs yang teramati. Angka yang ada: "1.1M followers", "20M monthly views", "1.6K+ active users" (Varian A); "$50 credits higgsfield" (announcement bar, kredit promo, bukan harga).
- TIDAK ADA kode mata uang.

## 7. DETAIL HOMEPAGE
- H1: "Join Ridgeline 547" (level 1; 1x di HTML mentah). TIDAK ADA H2 yang terdeteksi.
- Varian B (teramati saat kembali ke "/" pukul 11:59, setelah Varian A stabil di 11:57–11:58): hero subhead "The new home of memes."; tombol "Continue with Email", "Continue with Google", "More options"; teks "By continuing, you agree to our Terms and Privacy Policy." dan "Looking for the app? Get it here."; header "Sign Up" dan "Login"; caption phone "GET TRENDING MEME ALERTS", "EDIT FAST WITH JESTER AI", "GO VIRAL MAKE $$$$"; layar phone menampilkan meme lumba-lumba-dan-anjing, jam lock-screen "4:20" dan "4:22", notifikasi "War in Venezuela", "New viral TikTok meme", "New sale on Stripe", "@ridgeline547 just followed you", "New Shopify merch sale"; karakter folder kartun di kiri bawah berkata "Put memes inside of me!!"; announcement bar "Jester is on iMessage! Link your number and chat from Messages" dan "get $50 in credits to use with higgsfield now"; footer "API Docs", "Merch", "Bust Down Filter", "Gigachad Meme Maker", "Wojakifier", "4chan Green Text Generator", "Snapchat Caption Maker", "Graphic Design Is My Passion", "More free AI meme tools", "Twitter", "YouTube", "Instagram", "Contact", "Privacy Policy", "Terms of Service", "©2026 Ridgeline 547. All rights reserved."; pesan chat widget "sign up to start cookin" + tombol biru "Start". Varian B TIDAK dibangun sebagai halaman terpisah — didokumentasikan di panel catatan homepage.
- Chat widget: satu-satunya teks dinamis yang teramati; TIDAK ADA carousel, video autoplay, atau animasi lain di tampilan still.
- Loading: load pertama 1 dari 18 gambar ter-decode, 17 pending; setelah reload semua 19 gambar ter-decode dan halaman render penuh. TIDAK ADA loading spinner atau error di homepage.
- Video: TIDAK ADA video / iframe. Cookie dialog: TIDAK ADA di semua 6 halaman.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 (fade-in) | animation fadeInUp .7s/.8s/.9s ease-out ada di CSS | ease-out | terverifikasi |
| 2 | Jester chat typing | animation chatTyping 1.2s ease-in-out infinite ada di CSS | ease-in-out | terverifikasi |
| 3 | Marquee tools | animation marquee 28s linear infinite; everyToolMarquee var(--marquee-duration,36s) linear infinite ada di CSS | linear | terverifikasi |
| 4 | Pixel spinner | animation PixelSpinner .8s steps(8,end) infinite ada di CSS; spinner tidak teramati di browser | steps(8,end) | terverifikasi |
| 5 | Slide panel | animation slideDown/slideUp .14s/.18s cubic-bezier(.32,.72,0,1) ada di CSS | cubic-bezier(.32,.72,0,1) | terverifikasi |
| 6 | Wiggle / shake | animation wiggle .4s ease-in-out infinite; shake .5s ease-in-out ada di CSS | ease-in-out | terverifikasi |
| 7 | Tombol / hover | duration-75/100/150/200/300/500/700 ada di CSS; transition-duration .15s tersering (29x) | tidak tercatat | terverifikasi |
| 8 | Video | 0 <video> di HTML mentah | tidak tercatat | tidak terverifikasi |
| 9 | Loader | 0 elemen loader di HTML mentah (1 hit "loader" hanya string error JSON) | tidak tercatat | tidak terverifikasi |
| 10 | Gambar pending | 17 gambar pending saat load pertama, ter-decode setelah reload (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Chat widget "Chat with Jester" dengan tombol dismiss "×" (tidak dipakai saat observasi).
- Tiga phone mock-up sebagai panel berlabel (bukan gambar).
- Panel catatan Varian B di homepage.

## 9. SUBPAGE
- /pricing — 404. Teks halaman "404 Page Not Found" dan "Go Home". TIDAK ADA H1/H2. Saat observasi, halaman render sebagai layar putih kosong — 0 gambar ter-decode, 10 pending — artwork 404 tidak termuat (kegagalan render spesifik kunjungan ini). Dibangun sebagai halaman 404 + panel catatan kegagalan render.
- /about — 404, render penuh (10 gambar ter-decode). Latar wallpaper retro Windows-XP "Bliss" full-screen. Jendela/dialog di tengah: "404 Page Not Found", foto meme pria bertopi ala Indiana Jones dengan caption "WHEN U THINK UR INDIANA JONES", tombol "Go Home". Baris ikon pixel kecil di bawah (flame, wallet, magnifier, pencil, folder with tick, cursor, book, crystal ball, lightbulb). TIDAK ADA H1/H2, TIDAK ADA header/footer.
- /blog — TIDAK ADA H1/H2, TIDAK ADA konten blog. Announcement bar + header ("Home", logo "ridgeline547.example", "Sign Up", "Login"), lalu area utama teal/turquoise besar yang kosong. TIDAK ADA footer, TIDAK ADA chat widget.
- /contact — TIDAK ADA H1/H2. Header ("Home", "Sign Up", "Login") di atas latar pixel-art pantai/kota biru, satu kartu form retro abu-abu di tengah. Field: "Email *" placeholder "you@ridgeline547.com" (wajib), "Subject (optional)" placeholder "Short subject line", "Message" placeholder "Tell us what's on your mind...", "Attachment (optional)" "Choose file" / "No file chosen". Tombol "SEND MESSAGE". TIDAK ADA alamat, nomor telepon, atau copy lain.
- /careers — H1 "Careers". H2: "Ad Sales", "Chief of Staff", "Head of Content", "Personal Assistant", "BDR". Intro: "We're hiring." dan "The first internet-native company. We're a small team of 13 — 14 if you count Jester. We're looking for people who take memes seriously. A strong sense of humor is a plus." 5 kartu peran, masing-masing "Full Time", "Remote", "Apply": "Ad Sales" — "Help brands run campaigns with Ridgeline 547."; "Chief of Staff" — "Be the first hire to scale Ridgeline 547. You will take on many roles, including hiring, admin, and business development."; "Head of Content" — "Hire the best content creators, launch our content team, and build an unmatched social media presence."; "Personal Assistant" — "Handle everything from scheduling to errands. You must be organized, resourceful, and a people person."; "BDR" — "Reach out to potential advertisers and help us bring in more business." TIDAK ADA footer; 0 gambar.

## 10. FOOTER
- Varian A: "About", "Blog", "Contact", "Careers", "Privacy Policy", "Terms of Service", "© 2025 Ridgeline 547. All rights reserved."

## 11. ALUR PENGGUNA
- Hero → phone mock-up → How it works → Create your first meme → footer. /pricing dan /about → 404; /blog → kosong; /contact → form; /careers → 5 peran.

## 12. YANG BELUM PASTI
- Homepage menyajikan DUA varian berbeda dalam kunjungan berjarak menit — copy homepage tidak boleh dianggap tetap dari satu load. Build memakai Varian A (first load + reload); Varian B hanya di panel catatan.
- 1 H1 di HTML mentah ("Join Ridgeline 547"); observasi browser 1 H1 — konsisten.
- 0 <video> / 0 <iframe> di HTML mentah; 0 "cookie" di HTML mentah.
- H1 counts: 1/0/0/0/0/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (8V/0B/2X); sel Durasi/Easing terisi: 16.
