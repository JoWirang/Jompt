# PROMPT FINAL — Ridgeline 547 (#781, Lapa, batch 157)

Replika 1:1 homepage Ridgeline 547 (https://ridgeline547.example) + 5 sub-halaman, dari laporan inspeksi visual batch 157 dan nilai CSS terukur inspeksi terminal. Bahasa Inggris. Semua copy dari teks laporan; yang tidak tercatat ditulis "tidak tercatat" / panel catatan. Homepage dibangun sebagai Varian A (first load + reload); Varian B hanya didokumentasikan di panel catatan, TIDAK dibangun sebagai halaman terpisah. JANGAN invent testimoni — tidak ada testimoni di laporan ini.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://ridgeline547.example — dicek terminal 28 Nov 2026, homepage 200.382 byte, CSS 4 file (Next.js), total 491.513 karakter.
- Font: GeistSans, "Perfect DOS VGA 437", VT323, Fira Mono, Consolas, Arial, Comic Sans MS.
- Warna token: #3550BB (199x), #E8EDFF, #030080, #1F2A5C, #1f1f1f, #2b2b2b, #808080, #D5DEFF, #F3F4F6.
- H1: class text-[28px] sm:text-[32px], font-weight 500, warna #3550BB; 1 H1 di HTML mentah ("Join Ridgeline 547").
- Durasi & easing: fadeInUp .7s/.8s/.9s ease-out; chatTyping 1.2s ease-in-out infinite; marquee 28s linear infinite; everyToolMarquee var(--marquee-duration,36s) linear infinite; PixelSpinner .8s steps(8,end) infinite; slideDown/slideUp .14s/.18s cubic-bezier(.32,.72,0,1); wiggle .4s ease-in-out infinite; shake .5s ease-in-out; slam .45s steps(5,end); duration-75/100/150/200/300/500/700; transition-duration .15s tersering (29x). Easing tersering: cubic-bezier(.4,0,.2,1) (29x), ease-in-out (25x), ease-out (17x).
- Breakpoint: 640 / 768 / 1024. Radius tersering: 9999px, 12px, .25rem, 28px. Ukuran teks tersering: 1rem, .875rem, 1.5rem, 2.25rem, 16px. prefers-reduced-motion: 14 aturan.
- 0 &lt;video&gt; di HTML mentah; 0 &lt;iframe&gt;; 0 elemen loader (1 hit "loader" hanya string error JSON); 0 "cookie" — konsisten dengan observasi browser.
- Folder /tmp/b157-cek sudah dihapus; HTML/CSS mentah tidak di-commit.

## Gaya umum
- Putih bersih, aksen biru #3550BB, teks gelap #1f1f1f. Font GeistSans untuk body; aksen retro pixel ("Perfect DOS VGA 437" / VT323) untuk elemen meme. Radius 12px / 9999px untuk pill. Header putih sederhana.

## GENERATION PROMPT
Build a pixel-faithful static replica of the Ridgeline 547 homepage (ridgeline547.example) plus 5 sub-pages, from the inspection report. English copy only, taken from the report text. Build the homepage as Variant A.

HOMEPAGE (index.html):
- Two announcement bars: "Jester is on iMessage! Tap to add the #1 AI meme bot to your group chat for free. 👉" and "$50 credits higgsfield — the AI tool for creating memes, reels, and more! Use code Ridgeline 547 👈" (shown twice).
- White header: "Sign In" and "Sign Up" buttons.
- Hero: H1 "Join Ridgeline 547"; subhead "The funniest app on the internet. Make memes with AI, compete with friends, and go viral with the best memes on the internet."; buttons "Join Now" and "Learn more"; stats "1.1M followers", "20M monthly views", "1.6K+ active users".
- Three phone panels (labelled note panels, NOT images): "GET TRENDING" — "You could be the next viral meme..."; "MEME ALERTS" — "Get notifications when your memes are trending!"; "MEME OF THE DAY" — "A new meme every day".
- "How it works" — "Just press 'Generate' and watch the magic happen".
- "It's so easy to make memes!" — "Just enter your text and get a funny meme in seconds."
- "No design skills needed" — "No need for complex tools or apps. Ridgeline 547 makes it easy for anyone to create hilarious memes."
- "Create your first meme" — "Pick a template, add your caption, and share it with the world." + button "Let's Go".
- Footer: "About", "Blog", "Contact", "Careers", "Privacy Policy", "Terms of Service", "© 2025 Ridgeline 547. All rights reserved."
- Chat widget bottom right: "Chat with Jester" with "×" dismiss control; messages "hey want $50 free credits", "u up???", "Jester is typing...".
- Note panel "Homepage Variant B (observed on a later visit)": hero subhead "The new home of memes."; buttons "Continue with Email", "Continue with Google", "More options"; "By continuing, you agree to our Terms and Privacy Policy."; "Looking for the app? Get it here."; header "Sign Up" and "Login"; phone captions "GET TRENDING MEME ALERTS", "EDIT FAST WITH JESTER AI", "GO VIRAL MAKE $$$$"; phone screens show a dolphin-and-dog meme, lock-screen times "4:20" and "4:22", notifications "War in Venezuela", "New viral TikTok meme", "New sale on Stripe", "@ridgeline547 just followed you", "New Shopify merch sale"; cartoon folder character "Put memes inside of me!!"; footer "API Docs", "Merch", "Bust Down Filter", "Gigachad Meme Maker", "Wojakifier", "4chan Green Text Generator", "Snapchat Caption Maker", "Graphic Design Is My Passion", "More free AI meme tools", "Twitter", "YouTube", "Instagram", "Contact", "Privacy Policy", "Terms of Service", "©2026 Ridgeline 547. All rights reserved."; chat message "sign up to start cookin" with blue "Start" button. NO cookie dialog, NO video anywhere.

SUB-PAGES:
- pricing.html — 404 page: text "404 Page Not Found" and "Go Home" button. NO H1/H2. Note panel: "The 404 artwork did not load during observation — the page rendered as a blank white screen (0 images decoded, 10 pending)."
- about.html — 404 page, fully rendered: full-screen retro Windows-XP "Bliss" wallpaper background (plain colour panel, NOT an image); centred window/dialog reading "404 Page Not Found", with a labelled panel for the meme photo captioned "WHEN U THINK UR INDIANA JONES", and a "Go Home" button; a row of small pixel icons along the bottom (flame, wallet, magnifier, pencil, folder with tick, cursor, book, crystal ball, lightbulb). NO H1/H2, NO header navigation, NO footer.
- blog.html — announcement bars + header ("Home", logo "ridgeline547.example", "Sign Up", "Login"), then a large empty teal/turquoise main area with a note panel "No blog content was observed on this page." NO H1/H2, NO footer, NO chat widget.
- contact.html — header ("Home", "Sign Up", "Login") over a blue pixel-art beach/city-skyline background (plain colour panel, NOT an image), with a single centred grey retro-style form card: fields "Email *" with placeholder "you@ridgeline547.com" (required), "Subject (optional)" with placeholder "Short subject line", "Message" with placeholder "Tell us what's on your mind...", "Attachment (optional)" with "Choose file" / "No file chosen". Button "SEND MESSAGE". NO H1/H2, NO contact address or phone.
- careers.html — H1 "Careers"; intro "We're hiring." and "The first internet-native company. We're a small team of 13 — 14 if you count Jester. We're looking for people who take memes seriously. A strong sense of humor is a plus."; header ("Home", "Sign Up", "Login"); five role cards, each "Full Time", "Remote", "Apply": H2 "Ad Sales" — "Help brands run campaigns with Ridgeline 547."; H2 "Chief of Staff" — "Be the first hire to scale Ridgeline 547. You will take on many roles, including hiring, admin, and business development."; H2 "Head of Content" — "Hire the best content creators, launch our content team, and build an unmatched social media presence."; H2 "Personal Assistant" — "Handle everything from scheduling to errands. You must be organized, resourceful, and a people person."; H2 "BDR" — "Reach out to potential advertisers and help us bring in more business." NO footer, NO images.

TECHNICAL:
- 6 HTML files + style.css + script.js. No &lt;img&gt;, no &lt;video&gt;, no inline &lt;script&gt; (external script.js only). CSS marker "b157-base" exactly once in style.css. No preview images.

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

§8A counts: 10 baris (8V/0B/2X); sel Durasi/Easing terisi: 16. H1 counts: 1/0/0/0/0/1 (index/pricing/about/blog/contact/careers).
