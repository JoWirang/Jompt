# SPESIFIKASI REPLIKA — Vespera Studio (#696, the gallery, batch 140)

## 1. IDENTITAS
- Situs: Vespera Studio — https://vesperastudio.example
- Nomor: #696 (fase 2 the gallery)
- Folder: `godly/Vespera Studio/`
- Judul tab homepage: "Vespera Studio: Your all-in-one AI creative studio"
- Meta description (terminal): "Vespera Studio gives you the speed, control, and creative freedom to go from idea to high-quality content. Generate images, video, audio and more with 30+ AI models, all in one place."
- Tanggal observasi: 28 Nov 2026 (browser, viewport 1.919 × 998); inspeksi terminal 28 Nov 2026.

## 2. RINGKASAN
Vespera Studio adalah studio kreatif AI Vespera Studio (aplikasi web satu halaman dengan navigasi kiri). Homepage menampilkan announcement bar Black Friday, header atas + navigasi kiri yang tetap di tempat saat scroll, hero dengan prompt box generatif, quick actions, template trending, galeri "Made with Vespera Studio", daftar model, teaser paket harga (SAR), 4 langkah, dan footer dengan wordmark "Vespera Studio" raksasa. /pricing adalah halaman harga tersendiri; /about, /blog, /contact, /careers semuanya halaman "Page not found" in-app yang identik.

## 3. STRUKTUR NAVIGASI
- Announcement bar (homepage saja, hitam, scroll menjauh): "Black Friday is on. Save up to 60% on select Vespera Studio plans for the first 6 months. Ends Dec 6." Tombol "See plans"; tombol tutup "×" di kanan (tidak diklik).
- Header atas: logo "Vespera Studio"; "Pricing"; tombol ungu "Buy now" (ikon mahkota); "Help and feedback"; ikon app-switcher (grid); "Sign in".
- Navigasi kiri: "Home", "AI Assistant" (Beta), "Generations"; di bawah "MAKE & EDIT": "Image", "Video", "Audio", "Design" (Beta), "Quick actions"; di bawah "MORE TOOLS": "Boards", "Graph" (Beta), "Builder" (Beta), "Custom models", "Production", "Stock"; di bawah: "Toggle size" dan "Theme".
- Header atas + navigasi kiri tetap terlihat di setiap viewport saat scroll (perilaku sticky/fixed secara visual; posisi CSS tidak terverifikasi).
- Pop-up homepage (kartu tetap di kanan bawah saat scroll): "NEW IN Vespera Studio" / "Vespera Studio Image: edit any image your way and change just the part you want." Tombol "Try now" (tidak ditutup).

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS shell + reset/modal): latar #f8f8f8 (terang) / #1b1b1b (gelap, prefers-color-scheme); boot canvas rgb(248, 248, 248) terang / rgb(27, 27, 27) gelap; rute assembler #ffffff / #111111; teks #222 (terang) / #e6e6e6 (gelap); teks sekunder #787878 (terang) / #bebebe (gelap); tautan #0069eb (terang) / #64a0ff (gelap); merah #eb1000; putih #fff / #ffffff.
- Font (terminal): a humanist sans (primer, woff2 a font service), a light sans, a semilight sans, a variable sans. Body: a humanist sans, 'Vespera Studio Clean', 'a system sans', -apple-system, BlinkMacSystemFont, sans-serif.
- Ukuran teks (terminal, hanya shell no-JS): 16px, 28px, 15px, 14px. Radius: tidak tercatat di CSS yang bisa diambil. Breakpoint: hanya @vesperastudio (prefers-color-scheme:dark) di CSS shell; breakpoint layout aplikasi tidak tercatat.
- Hex di atas adalah nilai dari stylesheet situs (bukan perkiraan visual), kecuali warna aksen ungu tombol "Buy now" yang hanya teramati visual (hex tidak terverifikasi).

## 5. URUTAN SECTION HOMEPAGE
1. Announcement bar Black Friday (hitam)
2. Hero — teks display besar "Create anything"; copy "Dream it. Describe it. Make it with AI — images, videos, audio and designs."; prompt box "Describe what you want to generate" + toggle "Image"/"Video" + "HALCYON Image 1 · 16:9 · 2K" + tombol panah "Generate" + "+ Add an image?"; "Try these prompts" ("Make a banner ad…", "Generate a music video…", "Make a video from an image…", "Create a poster…", "Make a video about dogs…"); promo "Get up to 50% off Vespera Studio Pro for 6 months for a limited time" + tautan "Explore plans"
3. "Quick actions" — "Text to image", "Text to video", "Text to audio", "Edit image", "Edit video", "Text to design", "Generate avatar", "Edit audio", "Remove background", "Resize image", "Restyle video", "Upscale image", "Generate speech", "Generate sound effect"
4. "Explore trending templates" + "See all" — kartu: "Create an Photogram post", "New year fireworks", "A vintage-style photo", "A cute robot", "A festive birthday card", "A serene landscape photo", "A realistic avatar of a woman", "A cute cartoon character", "A cute cartoon character of a pig", "A black-and-white cityscape"
5. "Get inspired" / "Made with Vespera Studio" — galeri horizontal kartu gambar dan video; nama di kartu: "Pixelry", "NikaLane", "Sana Velova", "Dara S", "Fabio", "Zeno Karas", "Jonah Okafor", "Jessamy", "Evadne", "Marisol"; contoh copy kartu: "Create a realistic image…", "Generate a video of a beautiful lady…"; satu kartu bertanda "Video" dengan segitiga play dan "0:08"
6. "Check out Vespera Studio, our most loved models" — "Vespera Studio Image 1", "Vespera Studio Video 1", "Vespera Studio Speech 1" (label "Photorealism", "Realistic", "Voice"); copy "New to Vespera Studio?" dan "Ask me anything" di bawah "AI Assistant"; daftar model: "Gemmel 3 Pro (Image)", "OpenLattice GLT Image 1.5", "Vireo 3.1", "Raceway Gen-4", "Ideagraph 3", "FLARE.1 Context", "Lumen Beam 3", "Pixa 2.2", "Tourmaline", "Moonhollow Mara", "TwelveTone", "Vespera Studio Image 1", "Vespera Studio Video 1", "Vespera Studio Speech 1", "Vespera Studio Audio 1", "Vespera Studio 3D Models"
7. "There's a Vespera Studio plan for every creator" — "Save up to 60% through Dec 6"; pilihan "Monthly" dan "Annual"; "Compare plans"; harga teaser di §6; catatan: "All prices are in Saudi Riyal and exclude VAT."
8. "From an idea to finished — all in one place" — 4 langkah: "1 Start with an idea", "2 Generate", "3 Edit", "4 Refine"; copy (ringkasan): mulai di AI Assistant, generate dengan model pilihan, edit di tempat yang sama, lalu refine; model disebut: "Gemmel", "ChatLattice", "Vespera Studio", "Vespera Studio Video"
9. "Explore Vespera Studio tools" — "Image", "Video", "Audio", "Design", "Boards", "Custom models", "Production", "Quick actions"
10. Footer (lihat §10), diakhiri wordmark "Vespera Studio" sangat besar

## 6. HARGA & STATISTIK
- Mata uang: SAR (Saudi Riyal), ditulis apa adanya. TIDAK ada literal "USD" di situs ini.
- Teaser paket homepage: Free "SAR0.00"; Pro "SAR86.17" dicoret, "SAR43.02"; Pro Plus "SAR215.05" dicoret, "SAR85.94"; Premium "SAR862.50". Catatan: "All prices are in Saudi Riyal and exclude VAT."
- /pricing — H1: "Save up to 60% on Vespera Studio through Dec 6". Toggle: "Monthly" (terpilih) dan "Annual" — "Save more". Kartu:
  - Standard — "SAR43.07/mo incl. VAT" — "For getting started with Vespera Studio — create images, videos, audio and more." Tombol "Free trial" dan "Buy now". Fitur: "200 credits/month", "Up to 2K resolution", "Create images, videos, audio and more", "Access to Vespera Studio Stock", "100 GB cloud storage".
  - Pro — "SAR86.17" dicoret, "SAR43.02/mo" — "50% off first 6 months" — "For power users who create more and want advanced features." Tombol "Free trial" dan "Buy now". Fitur: "2,000 credits/month", "Up to 4K resolution", "Create with 20+ top models", "Commercial rights", "Vespera Studio Quick premium", "1 TB cloud storage".
  - Pro Plus — "Recommended", "SAR215.05" dicoret, "SAR85.94/mo" — "60% off first 6 months" — "For ambitious creators who generate, edit and refine work at scale." Tombol "Free trial" dan "Buy now". Fitur: "7,000 credits/month", "Up to 8K resolution", "Create with 20+ top models", "Vespera Studio Quick premium", "5 TB cloud storage".
  - Premium — "SAR862.50/mo" — "For teams and advanced creators working in Vespera Studio and beyond." Tombol "Buy now" saja (TIDAK ada tombol "Free trial"). Fitur: "50,000 credits/month", "Up to 8K resolution", "Create with 20+ top models", "Vespera Studio Quick premium", "10 TB cloud storage", "Access to Vespera Studio APIs".
- Tabel "Compare plans" (hanya bagian atas teramati): "Free" — "SAR0.00", "Standard" — "SAR43.07", "Pro" — "SAR43.02", "Pro Plus" — "SAR85.94", "Premium" — "SAR862.50".
- CATATAN VAT BERTENTANGAN (dilaporkan apa adanya, tidak direkonsiliasi): halaman /pricing menyebut Standard "incl. VAT", sementara catatan teaser homepage menyebut harga "exclude VAT".

## 7. DETAIL HOMEPAGE
- H1 (struktur halaman): "Vespera Studio: Your all-in-one AI creative studio" (juga judul tab). Teks hero besar yang terlihat di screenshot: "Create anything" — DISKREPANSI: level heading "Create anything" tidak terverifikasi (apakah itu H1 visual atau heading terpisah). Build memakai H1 struktur halaman sebagai <h1>, dan "Create anything" sebagai teks display (bukan heading), dengan catatan di §12.
- Hero copy: "Dream it. Describe it. Make it with AI — images, videos, audio and designs."
- Prompt box: "Describe what you want to generate"; toggle "Image" dan "Video"; "HALCYON Image 1 · 16:9 · 2K"; tombol panah "Generate"; "+ Add an image?"; "Try these prompts" dengan 5 saran di §5.
- Promo di bawah hero: "Get up to 50% off Vespera Studio Pro for 6 months for a limited time" + tautan "Explore plans".
- Kartu pop-up "NEW IN Vespera Studio" tetap di kanan bawah saat scroll (lihat §3).
- Pada load pertama, reload, dan tiap navigasi sub-halaman, tampilan pertama adalah panel utama putih/pale-grey kosong dengan hanya header dan navigasi kiri terisi sebagian; konten utama muncul setelah jeda. TIDAK ada spinner, teks progress, atau kata "loading" yang terlihat.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Blank panel → konten muncul (load/reload/navigasi) | 0 elemen loader/spinner di HTML mentah; durasi tidak tercatat | tidak tercatat | terverifikasi |
| 3 | Gambar galeri/template muncul progresif saat scroll | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 4 | Header + nav kiri (sticky) | header/nav tetap di tempat saat scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | Kartu "NEW IN Vespera Studio" (fixed kanan bawah) | kartu tetap di tempat saat scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 6 | Announcement bar (scroll menjauh) | bar ikut scroll menjauh (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 7 | Kartu video galeri ("Video" 0:08) | 0 <video> di HTML mentah; durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 8 | Tombol/hover | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 9 | Modal/cookie | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 10 | Reveal saat scroll | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Prompt box generatif: field teks + toggle Image/Video + selector model "HALCYON Image 1 · 16:9 · 2K" + tombol Generate (tidak diklik; perilaku submit tidak terverifikasi).
- Toggle billing Monthly/Annual di teaser paket dan /pricing (harga Annual TIDAK teramati karena toggle tidak diklik).
- Kartu pop-up "NEW IN Vespera Studio" (tetap di kanan bawah).
- Galeri "Made with Vespera Studio": kartu horizontal; satu kartu bertanda "Video" + "0:08" (apakah memutar video tidak terverifikasi).
- Announcement bar dengan tombol tutup "×" (tidak diklik).
- Panel utama kosong sesaat sebelum konten muncul (tanpa spinner).

## 9. SUBPAGE
- /pricing: H1 "Save up to 60% on Vespera Studio through Dec 6"; toggle Monthly/Annual; 4 kartu paket + tabel "Compare plans" (bagian atas saja); header atas + nav kiri sama seperti homepage; TIDAK ada announcement bar dan TIDAK ada kartu "NEW IN Vespera Studio".
- /about, /blog, /contact, /careers — keempatnya identik: H1 "Page not found"; copy "We couldn't find the page you're looking for."; tombol "Go home"; gambar melingkar monster biru berbulu bermata besar di atas heading (diganti panel berlabel di build); TIDAK ada H2 lain, copy lain, atau harga; header atas + nav kiri sama seperti homepage; TIDAK ada announcement bar, cookie dialog, atau pop-up.

## 10. FOOTER
- Kolom "Explore Vespera Studio tools": "Image", "Video", "Audio", "Design", "Boards", "Custom models", "Production", "Quick actions".
- Kolom "Get inspired": "Browse templates", "Generations", "Popular models".
- Kolom "Get started": "Vespera Studio pricing", "AI Assistant", "Student discounts".
- Kolom "About Vespera Studio": "About us", "Newsroom", "Careers", "Investor relations", "Trust center".
- Kolom "Support": "Contact us", "Vespera Studio Community", "Help Center", "Get help with Vespera Studio ID", "System requirements", "Vespera Studio Product licenses".
- Kolom "Legal": "Privacy", "Terms of use", "Cookie settings", "Do Not Sell or Share My Personal Information", "Ad Choices", "Accessibility".
- Kontrol "Change region" (ikon globe) + "English (US)"; wordmark "Vespera Studio" sangat besar di bawah. TIDAK ada baris copyright yang terlihat di viewport footer terakhir.

## 11. ALUR PENGGUNA
- Homepage → prompt box / quick actions / template / galeri / model / paket → /pricing.
- /about, /blog, /contact, /careers → halaman "Page not found" dengan tombol "Go home".

## 12. YANG BELUM PASTI
- H1: struktur halaman menyebut "Vespera Studio: Your all-in-one AI creative studio" sebagai H1, sedangkan teks hero besar yang terlihat adalah "Create anything". Build memakai H1 struktur halaman; "Create anything" dibangun sebagai teks display (bukan heading).
- Level heading section homepage selain H1 tidak terverifikasi dari observasi visual; di build, judul section ditulis sebagai H2.
- CSS utama aplikasi dimuat dinamis oleh bundle JS (chunk) dan TIDAK tersedia sebagai file CSS statis; nilai durasi/easing animasi aplikasi TIDAK bisa diambil dari terminal. Hanya CSS shell (reset/modal, 16.904 byte, identik) yang bisa diambil — tidak mengandung nilai transition/animation/keyframes. Semua sel Durasi/Easing §8A yang tidak punya temuan terminal ditulis "tidak tercatat".
- 0 <video> dan 0 <img> di HTML mentah homepage; kartu galeri bertanda "Video" (0:08) TIDAK dibangun sebagai video (hanya panel berlabel).
- Harga Annual TIDAK teramati (toggle tidak diklik); perilaku tautan/tombol ("See plans", "Try now", "Go home", "Buy now", "Free trial", "Compare plans") tidak terverifikasi.
- Perilaku cookie, sign-in, dan konten di balik sign-in tidak terverifikasi.
- Teks/baris copyright footer tidak terlihat di viewport footer terakhir.
- Isi di bawah bagian atas /pricing, /about, /blog, /contact, /careers tidak teramati (termasuk apakah halaman 404 punya footer).
- Catatan VAT bertentangan: /pricing menyebut Standard "incl. VAT", teaser homepage menyebut harga "exclude VAT" — dilaporkan apa adanya.
- Diskon Black Friday, syarat trial, perlakuan VAT, dan jumlah kredit hanya dilaporkan sesuai teks yang dikutip; keberlakuannya di luar teks tidak terverifikasi.
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (4V/5B/1X); sel Durasi/Easing terisi: 5.
