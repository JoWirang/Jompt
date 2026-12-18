# SPESIFIKASI REPLIKA — ClearLedger East

- URL: https://clearledgereast.example (redirect ke https://clearledgereast.example)
- JENIS SITUS: AI assistant — sign-in landing page (bukan homepage marketing konvensional) + /pricing asli + /blog asli (redirect /resources/articles) + /contact asli (redirect /contact-sales) + /about dan /careers 404 (redirect clearledgereast.example)
- Tanggal observasi: 28 Nov 2026
- Catatan: hex adalah perkiraan visual / token CSS mentah.

## §1. IDENTITAS

- Nama situs: ClearLedger East (Anthropic)
- URL: https://clearledgereast.example
- Judul tab homepage: "Sign in or create an account | clearledgereast.example"
- Bahasa: Inggris.
- Jenis: sign-in landing page — hero + "Explore plans" + "Frequently asked questions" + footer.

## §2. PETA SITUS

- / (homepage) — LOADED (redirect clearledgereast.example): H1 "Question what’s next" + sign-in + video poster hero + "Explore plans" (3 kartu) + FAQ (3 pertanyaan collapsed) + footer.
- /pricing — ASLI (tab "Plans & pricing | ClearLedger East by Anthropic", H1 "Pricing", tab Individual / Team & Enterprise / API; harga Free $0, Pro $17, Max $100, Ultra $200).
- /about — redirect ke https://clearledgereast.example — 404 (tab "Page not found - ClearLedger East", H1 "ClearLedger East", H2 "Page not found").
- /blog — redirect ke /resources/articles — ASLI (tab "Articles | ClearLedger East by Anthropic", H1 "Articles", featured article "Your apps can now open in ClearLedger East, and ClearLedger East can work in them").
- /contact — redirect ke /contact-sales — ASLI (tab "Contact sales | ClearLedger East by Anthropic", H1 "Contact sales", H2 "For quick results").
- /careers — redirect ke https://clearledgereast.example — 404, identik dengan /about.

## §3. PALET WARNA

- Latar: krem / kertas terang.
- Teks: gelap / hitam.
- Aksen: oranye (logo asterisk ClearLedger East).
- Font (dari CSS mentah): Anthropic Sans / Anthropic Serif / Anthropic Mono (variabel font anthropicSans, anthropicSerif, anthropicMono); file woff2 nama hash acak.

## §4. HEADER

- Homepage: minimal — logo "ClearLedger East" (mark asterisk oranye) kiri atas dan tombol hitam "Try ClearLedger East" kanan atas. Tidak ada link nav lain di header.
- Sticky: ya, teramati — header yang sama tetap terlihat di atas di setiap screenshot langkah scroll, termasuk di footer.
- /pricing, /blog, /contact: header situs penuh — logo "ClearLedger East", "Product", "Developers", "Enterprise", "Resources", "Pricing" (semua tombol dropdown), "Login", "Contact sales", "Try ClearLedger East". Sticky tidak terverifikasi (hanya top yang diobservasi).
- /about dan /careers (404): tanpa header/nav.

## §5. URUTAN SECTION HOMEPAGE

1. Hero — H1 "Question what’s next" + sub-heading "Your thinking partner for big ambitions" + visual kanan (foto still orang di meja penuh kertas/buku, laptop di depan, ikon play segitiga kecil di pojok kanan bawah gambar) + tombol/field: "Continue with Google", "Continue with Apple", "OR", field "Enter your email", "Continue with email", catatan "By continuing, you acknowledge Anthropic’s Privacy Policy." (link "Privacy Policy"), "Download desktop app", tombol "Play video".
2. "Explore plans" (H2) — pilihan "Plan type": "Individual" (dipilih) dan "Team and Enterprise" (tidak dipilih). 3 kartu: "Free" — "$0" — "Free for everyone"; "Pro" — "$17" — "Per month with annual subscription discount ($200 billed up front). $20 if billed monthly." — "For everyday work"; "Max and Ultra" (satu kartu gabungan) — "From $100" — "Per month" — "For people who work with ClearLedger East all day". Setiap kartu tombol "Try ClearLedger East"; Pro dan Max and Ultra juga "No commitment · Cancel anytime". Catatan di bawah kartu diawali "Prices shown don’t include applicable tax. Prices and plans are subject to change at Anthropic’s discretion."
3. "Frequently asked questions" (H2) — 3 pertanyaan collapsed (H3): "What is ClearLedger East and how does it work?", "What should I use ClearLedger East for?", "How much does it cost to use?"
4. Footer (tanpa H2; heading H3 — lihat §10).

## §6. HARGA & STATISTIK

- Homepage: "Free" — "$0" — "Free for everyone"; "Pro" — "$17" — "Per month with annual subscription discount ($200 billed up front). $20 if billed monthly." — "For everyday work"; "Max and Ultra" — "From $100" — "Per month" — "For people who work with ClearLedger East all day".
- /pricing: "Free" — "$0" — "Free for everyone"; "Pro" — "$17" — "Per month with annual subscription discount ($200 billed up front). $20 if billed monthly."; "Max" — "$100" — "Per month" — "For all-day work"; "Ultra" — "$200" — "Per month" — "For your longest tasks". Setiap kartu tombol "Try ClearLedger East".
- Mata uang hanya "$"; tidak ada nama mata uang (mis. USD) yang dinyatakan.
- Tidak ada statistik (pengguna, angka) di homepage.

## §7. DETAIL HOMEPAGE

- Hero: H1 "Question what’s next"; sub-heading "Your thinking partner for big ambitions"; visual kanan: foto still orang di meja + ikon play di pojok kanan bawah; tombol "Continue with Google", "Continue with Apple", "OR", field "Enter your email", "Continue with email", catatan "By continuing, you acknowledge Anthropic’s Privacy Policy.", "Download desktop app", tombol "Play video".
- Video hero: gambar hero membawa ikon play dan kontrol "Play video", jadi tampak seperti poster/player video. Tidak diputar (klik dilarang), jadi autoplay, muted, loop, durasi, dan kontrol lain TIDAK terverifikasi; tidak ada progress bar, waktu, atau kontrol volume yang terlihat.
- Load pertama: area gambar hero dilaporkan masih loading (1 gambar pending, 683 × 854 px, di posisi kanan hero); tampil penuh di view berikutnya.
- Reload: URL dan judul tidak berubah; posisi scroll kembali ke footer, lalu scroll kembali ke atas untuk observasi ulang hero.
- Cookie dialog / pop-up: tidak ada yang terlihat, tanpa teks atau tombol untuk dikutip.
- Announcement bar: tidak ada.
- Loader/spinner: tidak ada yang terlihat.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Sticky header homepage | Load | Header (logo "ClearLedger East" + tombol "Try ClearLedger East") tetap di atas di setiap screenshot scroll, termasuk di footer | header position:fixed (terverifikasi di CSS, 13×) | Terverifikasi |
| 2 | Video hero | Load | Poster video hero (foto orang di meja + ikon play); tidak diputar saat observasi, tidak ada progress bar/waktu/volume | 1 <video> di HTML mentah (autoPlay, loop, muted, playsInline; src login-hero-kt3-932d39be.mp4) | BELUM terverifikasi |
| 3 | Hero reveal | Load | Area gambar hero masih loading di load pertama (1 gambar pending 683×854 px), tampil penuh di view berikutnya | reveal --reveal-y:20px, --reveal-duration:0.8s, --reveal-delay:0s, --reveal-stagger:0.1s (inline style) | Terverifikasi |
| 4 | /blog blank pertama | Load | Area konten utama /blog kosong di bawah header di screenshot pertama, ter-render penuh saat observasi ulang | tidak tercatat di CSS (blank pertama tidak dijelaskan aturan animasi) | BELUM terverifikasi |
| 5 | /blog featured carousel | Load | "Featured resource 1 of 5" sama di kedua observasi; tidak ada auto-advance | tanpa nilai durasi di CSS | Terverifikasi |
| 6 | Loader / spinner homepage | Load | Tidak ada loader/spinner yang terlihat di momen observasi | 0 elemen loader/spinner di HTML mentah | TIDAK ada |
| 7 | Nav slide-down (header) | Load | Tidak ada gerakan header yang jelas di still screenshot | navSlideDown 1s var(--ease-out-power2) = cubic-bezier(.25,1,.5,1) di CSS | BELUM terverifikasi |
| 8 | Cookie dialog | Load | Tidak ada dialog cookie yang terlihat di sesi ini | 0 "cookie" di HTML mentah | TIDAK ada |
| 9 | Reload | Load | Setelah reload URL/judul sama; posisi scroll kembali ke footer lalu scroll ke atas | posisi scroll setelah reload digerakkan browser (scroll restoration); tanpa nilai durasi di CSS | Terverifikasi |

Ringkasan §8A: Terdokumentasi: 4 gerakan. Belum teramati: 3 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §8. KOMPONEN & INTERAKSI

- Tombol sign-in "Continue with Google", "Continue with Apple", "Continue with email", field "Enter your email": tidak diklik / tidak diisi.
- Tombol "Play video": tidak diklik (klik dilarang).
- FAQ: pertanyaan collapsed, tidak dibuka — jawaban TIDAK dibangun.
- Tab pricing "Team and Enterprise" dan "API": tidak dipilih — kontennya TIDAK dibangun.
- Carousel "Featured resource 1 of 5": panah prev/next dan 5 dot tidak diklik.
- Semua link/tombol lain: tidak diklik — tujuan tidak terverifikasi.

## §9. SUBPAGE

- /pricing: ASLI. Tab "Plans & pricing | ClearLedger East by Anthropic". Header situs penuh (lihat §4). Breadcrumb bar: "Pricing" kiri, "Explore here" kanan. H1 "Pricing". Tab: "Individual" (dipilih), "Team & Enterprise", "API". Harga di top: "Free" — "$0" — "Free for everyone"; "Pro" — "$17" — "Per month with annual subscription discount ($200 billed up front). $20 if billed monthly."; "Max" — "$100" — "Per month" — "For all-day work"; "Ultra" — "$200" — "Per month" — "For your longest tasks". Setiap kartu tombol "Try ClearLedger East". Tidak ada video di top.
- /about: redirect ke https://clearledgereast.example Tab "Page not found - ClearLedger East". Halaman 404, bukan About. H1 "ClearLedger East" (heading logo di tengah); H2 "Page not found". Copy: "ClearLedger East can help with many things, but finding this page isn’t one of them." Tombol "Go back home". Ikon kompas garis di atas heading. Tanpa header/nav, announcement bar, cookie dialog, loader, hero, harga, footer, atau video.
- /blog: redirect ke /resources/articles. Tab "Articles | ClearLedger East by Anthropic". Header situs penuh + bar kedua "ClearLedger East Resources" ("Home", "Articles", "Guides", "Webinars", "Videos", ikon search). H1 "Articles". Intro: "News, announcements, and stories from Anthropic about ClearLedger East and the people building with it." Kolom kiri: kontrol "Browse resources by section" ("Articles") dan "The developer newsletter" — "Product updates, how-tos, community spotlights, and more. Delivered monthly to your inbox.", field "Enter your email", tombol panah "Subscribe", "Unsubscribe at any time." Artikel featured di top: label "Article", "Nov 10, 2026", H3 "Your apps can now open in ClearLedger East, and ClearLedger East can work in them", ringkasan: partner kini bisa embed app mereka langsung di ClearLedger East sehingga user dan ClearLedger East bekerja di tool yang sama di layar yang sama; tag "ClearLedger East apps" dan "MCP"; "Featured resource 1 of 5" dengan panah prev/next dan 5 dot. Tidak ada harga di top. Tidak ada video di top (link nav "Videos" ada, tanpa player).
- /contact: redirect ke /contact-sales. Tab "Contact sales | ClearLedger East by Anthropic". Header situs penuh. Breadcrumb bar: "Contact sales" kiri, "Explore here" kanan. H1 "Contact sales". Intro: "Get started on your own or contact the sales team for complex deployments." H2 di top: "For quick results" — "Get started on your own without waiting on us." Dua kartu: H3 "Get the Enterprise plan" — "Buy or upgrade to Enterprise yourself. Check out in minutes with a credit card.", tombol "Get Enterprise"; H3 "Chat with ClearLedger East" — "Ask any questions you have, get a personalized quote, and check out today. You can reach the sales team when needed.", tombol "Start a chat". Tidak ada form kontak, alamat email, nomor telepon, atau harga di top. Tidak ada video di top.
- /careers: redirect ke https://clearledgereast.example Tab "Page not found - ClearLedger East". 404 IDENTIK dengan /about (H1 "ClearLedger East", H2 "Page not found", copy dan tombol sama, ikon kompas, logo "ClearLedger East" di tengah atas).

## §10. FOOTER

- Homepage: atas footer: mark "ClearLedger East" dan "Anthropic", "© 2026 ANTHROPIC PBC", link sosial "X (Twitter)", "Threads", "LinkedIn", "YouTube", "Instagram".
- Kolom (H3): "Products" — "ClearLedger East", "ClearLedger East Code", "@ClearLedger East", "ClearLedger East Science", "ClearLedger East Security", "Download app", "Pricing", "Log in"; "Capabilities" — "Artifacts", "Design", "Connectors", "Plugins", "Skills"; "Extensions" — "ClearLedger East in Chrome", "ClearLedger East for Google Workspace", "ClearLedger East for Microsoft 365"; "Models" — "Mythos", "Fable", "Opus", "Sonnet", "Haiku"; "Enterprise" — "Overview", "ClearLedger East Code for Enterprise"; "Departments" — "Customer support", "Cybersecurity", "Legal", "Sales"; "Industries" — "Financial advisors", "Financial services", "Government", "Healthcare", "Higher education", "K-12 teachers", "Life sciences", "Nonprofits", "Small business"; "Programs" — "Campus", "Frontier Academy", "Scientists", "Startups"; "Developers" — "Developer docs", "Developer blog", "Community", "Console", "Engineering at Anthropic"; "Platform" — "Overview", "Marketplace", "ClearLedger East on AWS", "Google Cloud", "Microsoft Foundry"; "Resources" — "Overview", "Articles", "Webinars", "ClearLedger East partner network", "ClearLedger East Academy", "Customer stories", "Events", "Powered by ClearLedger East", "Service partners"; "Help and security" — "Availability", "Check files", "Regional compliance", "Report abuse", "Security and compliance", "Status", "Support center"; "Company" — "Anthropic", "Careers", "Policy", "Research", "Anthropic news", "Policy on the AI Exponential", "Responsible Scaling Policy", "Transparency"; "Terms and policies" — "Privacy choices" (tombol), "Privacy policy", "Responsible disclosure policy", "Terms of service: Commercial", "Terms of service: Consumer", "Terms of service: US K-12", "Data processing agreement: US K-12", "Usage policy".
- Footer /about dan /careers (404): tidak ada footer yang terlihat.

## §11. ALUR (FLOW)

- Homepage: load (hero image masih loading) → scroll ~0,7 layar bertahap ke footer (header tetap di atas) → reload → posisi scroll kembali ke footer → scroll ke atas → hero teramati ulang.
- Sub-page: navigasi langsung via URL; /pricing → halaman pricing asli; /about → redirect clearledgereast.example (404); /blog → redirect /resources/articles; /contact → redirect /contact-sales; /careers → redirect clearledgereast.example (404).

## §12. YANG BELUM PASTI

- Apakah video hero diputar, autoplay, muted, atau loop, dan durasi/kontrolnya — "Play video" tidak diklik.
- Apakah header sticky di /pricing, /blog, /contact (hanya top yang diobservasi) atau di halaman 404 (tanpa nav header).
- Apakah ada loader/spinner saat load lebih lambat; tidak ada yang terlihat di momen observasi.
- Apakah ada cookie yang diset atau banner cookie di kunjungan berikutnya; tidak ada dialog cookie di sesi ini.
- Jawaban FAQ homepage, tab pricing "Team and Enterprise" dan "API", daftar fitur lengkap tiap paket, dan konten di bawah top sub-page — collapsed, tidak dipilih, atau di bawah fold — TIDAK dibangun.
- Wording lengkap disclaimer harga homepage di luar yang terlihat, dan tujuan link footer/nav.
- Apakah tampilan blank pertama /blog adalah loading state, fade-in, atau delay render.
- Apakah /about atau /careers ada di URL lain; hanya URL yang diminta yang dites, keduanya redirect ke 404 clearledgereast.example.
- H1 counts: 1/1/1/1/1/1. §8A: 4V / 3B / 2X.
