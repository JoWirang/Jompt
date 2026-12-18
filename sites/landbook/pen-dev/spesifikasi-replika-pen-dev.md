# SPESIFIKASI REPLIKA — PulseGrid Systems

- URL: https://pulsegridsystems.example (redirect ke https://pulsegridsystems.example)
- Jenis situs: SaaS / web app — design canvas agentic (Corvid dan ChatLoom Design Canvas)
- Tanggal observasi: 27 Nov 2026 (08:39–08:46 +03), viewport desktop 1919×998; homepage discroll penuh lalu direload sekali; kelima path dibuka di tab terpisah — observasi visual live desktop via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: PulseGrid Systems
- URL: https://pulsegridsystems.example → https://pulsegridsystems.example
- Jenis situs: SaaS / web app — design canvas agentic ("Corvid and ChatLoom Design Canvas")
- Bahasa: Inggris
- Tanggal observasi: 27 Nov 2026 (08:39–08:46 +03), viewport desktop 1919×998

## §2. PETA SITUS

| Halaman | URL diminta | Status observasi |
|---|---|---|
| Homepage | / | Termuat |
| Pricing | /pricing | Termuat (harga ANNUAL — toggle "Annual Save 20%" terpilih) |
| About | /about | 404 (template 404 bersama /blog, /contact) |
| Blog | /blog | 404 (template 404 bersama) |
| Contact | /contact | 404 (template 404 bersama; TIDAK ADA form/email) |
| Careers | /careers | Termuat (satu role) |

- /about, /blog, /contact memakai SATU 404.html bersama (logo PulseGrid Systems, ikon kompas, "Page not found").
- /pricing dan /careers memuat penuh dengan announcement bar + nav lengkap terlihat di posisi 0.

## §3. DESAIN GLOBAL

- Mode terang sepanjang observasi; latar halaman abu-abu muda (#F5F5F5 perkiraan visual).
- Tipografi: sans-serif grotesque; H1 hitam dengan baris kedua abu-abu; H2 besar tebal.
- Layout: container tengah, section lebar; footer dengan wordmark "PulseGrid Systems" sangat besar.
- TIDAK ADA loader, dialog cookie, atau popup.

## §4. HEADER / NAVIGASI — HOMEPAGE (UNIK)

- Di posisi 0 (scroll 0) homepage: TIDAK ADA announcement bar dan TIDAK ADA nav lengkap. Hanya tombol hamburger "Open menu" dan switch dark-mode di kanan atas, dengan logo nib silver/chrome di tengah di atas headline.
- Setelah scroll ~1 viewport: muncul announcement bar hitam "PulseGrid is now PulseGrid Systems" (tombol "×" di kanan, TIDAK diklik) dan di bawahnya nav putih: logo "PulseGrid Systems" di kiri; "Downloads", "Pricing", "Docs" di tengah; ikon X dan Discord, "Sign in", tombol pill hitam "Download" di kanan; switch dark-mode paling kanan.
- Announcement bar + nav lalu MENEMPEL di atas viewport sampai footer. Apakah CSS sticky atau fixed TIDAK terverifikasi.
- Setelah reload, browser mengembalikan posisi scroll ke footer; tekan Home kembali ke atas dan header lengkap hilang lagi — konsisten: header lengkap hanya muncul setelah scroll di homepage.
- Di /pricing dan /careers, announcement bar + nav lengkap terlihat di posisi 0 dan menempel saat scroll.
- Isi menu hamburger TIDAK terverifikasi (tidak diklik). Dark mode TIDAK terverifikasi (switch tidak diklik).

## §5. HOMEPAGE — HERO

- Gambar nib silver/chrome di tengah, berlabel di page sebagai iframe "Spin the PulseGrid Systems nib" / "Animated chrome nib".
- H1: "PulseGrid Systems is an agentic canvas for building bold ideas." — baris pertama hitam, baris kedua ("for building bold ideas.") abu-abu.
- Prompt field: label "Describe your design or enter a website URL" (wajib); tombol "Create" (ditampilkan disabled di page text). Placeholder/contoh teks di dalam field beranimasi mengetik dan terpotong di kedua screenshot: load pertama "Ask PulseGrid Systems to design a w", setelah reload "Ask PulseGrid Systems to design a website for a co". Kalimat contoh lengkap TIDAK terverifikasi — JANGAN ditulis lengkap di replika.
- Di bawah field: tombol pill hitam "Download", lalu tautan "Try web version for free".
- Mock-up kanvas/app besar ("Website story" iframe), kepala "meet.draft — Auto-saved", traffic-light dots, "Goodies" dan "Share" di kanan atas, toolbar kiri, panel properti kanan: "Frame", "Create Component", "Context", "Alignment", "Position" X 320 / Y 140 / R 0°, "Layout", "Dimensions" W 800 / H 600, "Fill Width", "Fill Height", "Clip Content" (dicentang), "Appearance", "Fill" #FFFFFF, "Stroke", "Effects", "Code" / "HTML + Utility CSS", "Export" 1x / PNG. Di tengah ada board "Landing page", "Mobile", "Showcase", "Wide hero". Chip prompt agen: "Add a pink glow to the landing", "Lift the mobile off the canvas", "Make the wide hero mono", "Glow the showcase frame". Field prompt agen: "Design anything...". Label agen dengan kursor berwarna: "Echo · Corvid Verse 5", "Flare · Twinstar 3 Pro", "Onyx · Loom 5.6 Sol". Nama agen/model lain di page text: "Drift · Corvid Grand 5", "Nova · Kaito K3".
- Daftar tab "Choose a story" di bawah mock-up: "Website" (terpilih), "Mobile App", "Socials & Marketing". Dua tab yang tidak terpilih TIDAK diklik — isinya TIDAK terverifikasi.

## §6. HOMEPAGE — URUTAN SECTION

1. Hero (di atas).
2. "Never start from scratch." (H2) — "Try importing any website or app as editable layers", text field dengan teks sama, tombol "Import" (ditampilkan disabled di page text), video "PulseGrid Systems import demo", tombol "Play the video with sound". Video TIDAK diputar.
3. "Made in PulseGrid Systems, yours to take." (H2) — region "Goodies playground — drag or use arrow keys to explore". Tile/kartu yang terlihat, sesuai urutan di page text: "Tennis sign-up screen", "Cycling navigation with a live distance counter", "Animated ferrofluid orb", "Travel website hero", "Voice assistant with a live transcript", "Play the PulseGrid Systems shaders video with sound", "Fashion app interface", "Tokyo clock with a sweeping second hand", "Glass typography experiment", "Sleep app waitlist page", "Air purifier with a live air quality gauge", "Animated iridescent shock wave", "Animated glass app icon", "Platform departure board with a live counter", "Heroes website hero", "Live surface roughness measurement", "An architectural model building layer by layer", "Trail tracking sign-in design", "Fasting log and activity dashboard", "Blue butterfly". Playground TIDAK di-drag — tile di luar viewport TIDAK terverifikasi.
4. "Design with Corvid, ChatLoom and any other model." (H2) — nama model/provider: "Corvid", "Loom Labs", "Gryph", "Qiro", "Twinstar", "Kaito", "Deepline", "Minimo". Teks: "Use with ChatLoom or Corvid subscription, add API keys or connect via MCP, WebMCP or CLI." / "Design with agents directly on the canvas." / "Refine manually or fire up agents." Sub-fitur (iframe): "Vibe Shaders." — "Create stunning visual effects with shaders."; "AI Pen." — "Draw icons and illustrations with agents."; "Design via MCP in addition to the on-canvas agent. Connect Corvid Code, Loom Coder, Hermit, Zerograv, Caret IDE or any ag…" (terpotong di page text); "You can also design headlessly with PulseGrid Systems CLI."
5. "All features" — H2 "The design features you expect.", subheading "Feel like at home." Kartu fitur (heading + 1–2 baris teks):
   - "Buttery smooth performance" — "Thousands of layers stay smooth as you pan, zoom, and edit powered by a custom WebGL pipeline." Gauge "120 FPS" terlihat di screenshot kartu ini.
   - "Pen tool" — "Draw paths, edit curves, and paste SVG code straight into your designs with ease."
   - "Shaders" — "Visual effects powered by real-time shaders gradients and textures at your fingertips."
   - "Framekit import" — "Import .fig files with layouts, styles and images." / "Or just copy/paste from Framekit directly."
   - "Built-in browser" — "Open any page inside the app and import it straight onto the canvas."
   - "Browser extension" — "Copy any webpage in your browser." / "Paste to the canvas as editable layers."
   - "HTML import" — "Import any webpage as editable layers" / "via built-in browser."
   - "Components" — "Create reusable symbols with overrides" / "and combine them in complex layouts."
   - "Gradients" — "Edit linear, radial, angular and mesh gradients" / "right on the canvas."
   - "Variables" — "Name your colors, spacing and type once" / "and reuse them everywhere."
   - "HTML export" — "Directly export any frame as HTML" / "and CSS/Utility CSS in 1-click."
   - "UI Libraries" — "Share component sets across files and keep" / "every project in sync."
   - "Component Slots" — "Reserve space inside a component for content" / "each instance fills in."
   - "Familiar shortcuts" — "The shortcuts you know from Framekit and Drafty work the same way here."
   - "Scale" — "Resize a group, its text, strokes, radii and effects" / "all scale along with it."
   - "Measurements" — "Hover to read exact distances between any two layers on the canvas."
   - "Flex layout" — "Fill container, hug content, position absolutely," / "align to edges."
   - "Effects" — "Background blur, drop shadow and layer blur, stacked in any order."
   - "Export 1x, 2x, 3x…" — "Export any frame as PDF, PNG, JPEG or WEBP" / "at the exact size you need."
   - "Built-in design skills" — "Elevate your work with built-in industry standard design skills."
   - "Snapping" — "Layers snap to edges, centers and equal spacing while you drag them."
   - "Pixel grid" — "Design your icons and logos precisely. Snap" / "to pixels and half-pixels when drawing."
   - "Layers panel" — "Reorder, hide, group, rename, and select any layer with full control."
   - "Slides and Presentation mode" — "Build great looking slidedecks, organize them" / "in Slides view, and present like a pro."
   - "Share by link" — "Send a link and anyone can open the latest version in their browser."
   - "Open design format .pgrid" — "It's just a JSON file that allows agents to work with" / "it natively. Schema fully opened." Tautan: "See docs".
   - "Masking" — "Use any shape as a mask for the layers below it."
   - "Vectorize image" — "Turn any bitmap into editable vector paths."
   - "Remove background" — "Lift the subject out of any image as a layer."
   - "Image crop" — "Crop and reframe images right on the canvas."
   - Kartu terakhir: "This list goes on and on and on…"
6. "Killer performance. 10000 photos, 10GB of content, 60fps, no problem." (H2) — video "Incredible performance: 10000 photos, 10GB of content, 60fps". Video TIDAK diputar; durasi dan isi TIDAK terverifikasi.
7. Final CTA: gambar nib, H2 "Start building your ideas today.", teks "Design with agents, refine every detail on canvas," / "and ship it back to code.", tautan/tombol "Download PulseGrid Systems".
8. Footer (lihat §9).

## §7. HARGA & STATISTIK

- Statistik homepage: "10000 photos, 10GB of content, 60fps" (heading/durasi video performance); "120 FPS" (gauge di kartu "Buttery smooth performance"); ukuran export "1x, 2x, 3x…". TIDAK ADA jumlah pengguna, testimoni, atau logo pelanggan.
- /pricing — HARGA ANNUAL (toggle "Annual Save 20%" terpilih secara default; toggle "Monthly" TIDAK diklik, jadi harga bulanan TIDAK terverifikasi dan TIDAK dibangun):
  - Free — "For exploring PulseGrid Systems and personal work" — "$0" — tombol "Download for free". Penggunaan: "Unlimited" MCP tool calls saat mendesain; "25" Image and SVG generations / month. Termasuk: "5 days / month designing with an agent for free", "Limited usage of hosted AI models", "Connect your own agent subscription or API key", "Full editor, local .pgrid files", "Components, variables, themes, scripts, shaders", "Imports and exports incl. HTML/code", "CLI and headless editor", "1 agent at a time", "Stockfield images", "Sharing, snapshots, versions, comments, download", "Personal and shared workspaces", "Personal developer keys".
  - Pro (kartu gelap) — "For people shipping every day" — "$16" "/ user / month" — tombol "Get Pro". Penggunaan: "Unlimited" MCP tool calls saat mendesain; "350" Image and SVG generations / month. "Everything in Free, with": "Design with agents every day", "Included credits for hosted AI models", "Build and prototype faster with up to 3 agents working in parallel", "Organization developer keys for CLI and CI/CD", "Member and role management", "Centralized billing", "Usage tracking".
  - Ultra — "For product teams collaborating" — "$48" "/ user / month" — tombol "Get Ultra". Penggunaan: "Unlimited" MCP tool calls saat mendesain; "750" Image and SVG generations / month. "Everything in Pro, with": "Extended usage with more credits for hosted AI models", "Explore more ideas at the same time with up to 6 agents working in parallel", "One shared pool of usage for your whole team", "Team workspaces with member roles".
  - Enterprise — "Reach out to us to learn about our enterprise offering." / "Unlimited MCP tool calls" / "Custom pricing" — tautan "Contact us". TIDAK ADA harga numerik enterprise.
- /pricing — H2 "Frequently asked questions", 8 pertanyaan collapsed (TIDAK diklik; jawaban lengkap TIDAK terverifikasi, hanya awal yang terpotong di page text): "What counts as a day designing with an agent?", "Can I use Corvid Code, Loom Coder, Caret IDE, or another agent?", "What are hosted AI models?", "How do model credits work?", "What does running agents in parallel mean?", "Can I add users to Pro?", "What does Ultra add?", "What is the difference between Ultra and Enterprise?" — replika menampilkan pertanyaan + catatan "jawaban tidak terverifikasi".

## §8. SUBPAGE

### /about, /blog, /contact — 404 (SATU template bersama)
- URL tetap seperti diminta; judul tab "PulseGrid Systems – Design on canvas. Land in code." TIDAK ADA redirect.
- Latar putih, logo "PulseGrid Systems" di kiri atas saja — TIDAK ADA announcement bar, navigasi, atau footer. Ikon kompas di tengah dalam kotak membulat. H1: "Page not found". Teks: "We looked everywhere, but this page seems to have wandered off the canvas. Let's get you back on track." Tombol: pill hitam "Take Me Home" (ikon home) dan pill putih "Go Back" (panah kiri). TIDAK ADA angka "404" di mana pun di halaman.
- /contact: TIDAK ADA form kontak, alamat email, atau detail kontak lain.

### /careers — termuat
- URL https://pulsegridsystems.example judul tab "Careers – PulseGrid Systems". Announcement bar + nav lengkap terlihat di posisi 0 dan menempel saat scroll.
- H1: "Careers at PulseGrid Systems". Subheading: "Help build the canvas where design, code, and AI agents work together."
- Video "PulseGrid Systems import demo" di bawah heading, frame diam lima layar aplikasi kopi, kontrol play dan waktu "0:00" di screenshot. Video TIDAK diputar; durasi dan isi TIDAK terverifikasi.
- H2 "What we're building": "PulseGrid Systems is a design editor for building software with AI. Work with agents on a canvas, refine the details by hand, and turn designs into code. Design files live alongside your code, so design becomes part of how you build and ship." / "We're bringing that experience to the desktop, the browser, your editor, and the command line. There's a lot to connect: a fast canvas, thoughtful interactions, reliable agent tools, and the services that make it all work."
- H2 "Open roles": satu role saja yang terlihat — "Generalist Engineer" — "Remote (PT to CET timezones only) or San Francisco, California". TIDAK ADA gaji dan TIDAK ADA role lain.
- Footer sama seperti homepage, termasuk "© 2026 PulseGrid Labs Inc."

## §9. FOOTER (homepage; identik di /pricing dan /careers)

- Wordmark "PulseGrid Systems" sangat besar di seluruh footer.
- Kiri: "Built different." / "Designed to ship."
- Kanan: tautan "Backed by Northfield Sprint".
- Logo "PulseGrid Systems".
- Navigasi footer: "Changelog", "FAQ", "Compare", "Follow us on X", "Join Discord", "PulseGrid Systems on OpenExt", "Add to Caret IDE", "Add to CodePad", "Sub-processors", "Privacy policy", "Terms of use", "EULA".
- Copyright: "© 2026 PulseGrid Labs Inc."
- TIDAK ADA alamat email, nomor telepon, atau alamat pos di footer atau di mana pun yang terlihat.

## §10. KOMPONEN & INTERAKSI

- Header homepage: tersembunyi di posisi 0, muncul setelah scroll, lalu menempel (lihat §4).
- Hero prompt placeholder mengetik/berotasi (terpotong; kalimat lengkap TIDAK terverifikasi).
- Tab "Choose a story": "Website" terpilih; "Mobile App" dan "Socials & Marketing" TIDAK diklik.
- Video: "PulseGrid Systems import demo" (homepage + /careers), "PulseGrid Systems shaders video" (tile Goodies), "Incredible performance" (section performance) — TIDAK ADA yang diputar; semua diganti panel berlabel di replika.
- FAQ /pricing: 8 pertanyaan collapsed, jawaban TIDAK terverifikasi.
- TIDAK ADA loader, dialog cookie, form yang diisi, atau sign-in.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Header homepage muncul setelah scroll ~1 viewport | Scroll | Di posisi 0 hanya tombol hamburger + switch dark-mode; setelah scroll ~1 viewport muncul announcement bar + nav lengkap | Tidak ditiming | Terverifikasi |
| 2 | Announcement bar + nav menempel setelah scroll | Scroll | Tetap di atas viewport sampai footer setelah muncul | Tidak ditiming | Terverifikasi |
| 3 | Placeholder hero mengetik / berotasi | Otomatis | Teks placeholder berbeda antara load pertama ("Ask PulseGrid Systems to design a w") dan setelah reload ("Ask PulseGrid Systems to design a website for a co"), terpotong di tepi field | caret blink 1 detik ease-in-out, delay 0,5 detik, infinite (.g-caret.blink, CSS); teks ketik digerakkan JS — durasi ketik tidak ada di CSS | Terverifikasi |
| 4 | Nib chrome beranimasi ("Animated chrome nib") | Otomatis | Iframe berlabel "Animated chrome nib" / "Spin the PulseGrid Systems nib"; gerakan TIDAK terukur di screenshot diam | nib-float 6 detik ease-in-out infinite alternate (CSS) | BELUM terverifikasi |
| 5 | Tile playground "Animated …" bergerak | Otomatis | Beberapa tile berlabel "Animated …"; gerakan TIDAK terukur di screenshot diam | animasi Goodies (g-*) di CSS: g-build/g-halo-reveal 0,65 detik, g-fast-grow 0,2 detik, g-fast-pulse 0,85 detik, g-settle/g-wipe/g-roll 1,1 detik, g-reading 3 detik, g-sweep 60 detik; pemetaan per tile tidak dapat dipastikan dari CSS | BELUM terverifikasi |
| 6 | Video import demo / shaders / performance bergerak | Play | Dua video ada di halaman; TIDAK diputar saat observasi, isi dan durasi TIDAK terverifikasi | 3 <video> di HTML mentah; video performance autoplay+muted+loop+playsInline terverifikasi; video import demo muted+loop+playsInline tanpa autoplay di markup | BELUM terverifikasi |
| 7 | Loader / spinner saat load | Load | Tidak ada loader atau spinner | Tidak ada | TIDAK ada |
| 8 | Dialog cookie / popup persetujuan | Load | Tidak ada dialog cookie, banner, atau popup | Tidak ada | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 3 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §11. ALUR

- Hero: ketik prompt → "Create" (disabled di page text) / "Download" / "Try web version for free". TIDAK diuji sampai submit.
- "Never start from scratch.": ketik URL/aplikasi → "Import" (disabled di page text). TIDAK diuji.
- Footer /pricing: "Download for free" / "Get Pro" / "Get Ultra" / "Contact us" — TIDAK diuji.

## §12. YANG TIDAK ADA

- TIDAK ADA halaman about/blog/contact mandiri (ketiganya 404).
- TIDAK ADA dialog cookie, loader, alamat email/telepon/pos di halaman mana pun.
- TIDAK ADA harga bulanan (hanya harga annual yang terverifikasi di /pricing).
- TIDAK ADA angka "404" di halaman 404.

## §13. YANG BELUM PASTI

- Harga bulanan /pricing (toggle "Monthly" TIDAK diklik).
- Jawaban lengkap 8 FAQ /pricing (accordion TIDAK diklik; jawaban terpotong di page text).
- Isi tab "Mobile App" dan "Socials & Marketing" (TIDAK diklik).
- Isi/durasi video import-demo, shaders, dan performance (TIDAK diputar).
- Tile "Goodies playground" di luar viewport (playground TIDAK di-drag).
- Isi menu hamburger "Open menu", tautan "Docs", "Downloads", "Sign in", dan tautan footer (TIDAK diklik).
- Dark mode (switch TIDAK diklik).
- Kalimat contoh lengkap di placeholder hero (terpotong saat mengetik di kedua screenshot).
- Apakah header yang menempel setelah scroll diimplementasikan sebagai sticky atau fixed.
