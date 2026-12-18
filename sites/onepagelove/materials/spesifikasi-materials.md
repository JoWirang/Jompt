# Spesifikasi — Beacon Labs 76 (#1011, batch 203)

## §1 Identitas
- Nama: Beacon Labs 76 (Beacon Labs 76 Supply)
- URL: https://beaconlabs76.example
- Sumber: OnePageLove
- Nomor: #1011
- Batch: 203
- Tanggal observasi visual: 29 Nov 2026
- Tanggal inspeksi terminal: 29 Nov 2026

## §2 Ringkasan
Beacon Labs 76 adalah Beacon Labs 76 Supply — library visual animasi (video, live interactive code, stills) untuk proyek website. Halaman utama berlatar hitam dengan banner Black Friday berulang di atas, header logo Beacon Labs 76 + "Vault"/"Tools" + "Sign in"/"Join for free", H1 "A library of animated visuals for your next project", grid 12 tile vault, 5 kategori, seksi "Stand out from the slop." dan join, footer 4 kolom. Tidak ada cookie banner, tidak ada testimoni individu (hanya agregat "22 five-star reviews on Gumroad"). /pricing dan /contact adalah halaman sendiri; /about, /blog, /careers adalah 404 yang sama ("Nothing here but pixels.").

## §3 Struktur halaman
- index.html — banner + header + hero + grid vault 12 tile + kategori + H2 "Stand out from the slop." + join + footer.
- pricing.html — H1 "Beacon Labs 76 Pro" + H2 "Pick a plan" + 4 plan (Free/Monthly/Yearly/Lifetime) + H2 "One plan, zero decisions." + "All plans include" (listing-only) + footer.
- about.html — 404 situs (H1 listing-only "Nothing here but pixels.") + footer.
- blog.html — 404 situs yang sama + footer.
- contact.html — H1 "Say hi" + email hello@beaconlabs76.example + footer.
- careers.html — 404 situs yang sama + footer.

## §4 Warna & tipografi
- Latar: hitam #000; teks #f5f5f2; teks redup #c9c9c2; garis #262626.
- Banner: latar krem #f2ede3, teks #111; bintang oranye #ff8c1a; grafik 404 oranye #ff7a1a.
- Font (terukur di CSS mentah): "Instrument Sans", "Space Grotesk" (+ fallback sistem).
- H1 56px, H2 36px, H3 20px (ukuran di build; ukuran live tidak diukur dari browser).
- Transition tersering di CSS: 0.2s ease-out.

## §5 Komponen
- Banner Black Friday berulang di atas ("40% off Yearly • Code BLACK40 • Ends Tuesday • Black Friday").
- Header: logo "Beacon Labs 76", nav "Vault" (dropdown) + "Tools", kanan "Sign in" + "Join for free".
- Hero: H1 + subheading + tombol "Join for free" + 5 bintang oranye + "22 five-star reviews on Gumroad".
- Grid vault 12 tile dengan label tipe; 5 tile video dibangun sebagai panel video berlabel.
- 5 kategori (Gradients, Beacon Labs 76, Filament, Shaders, Particles) + kartu "Dark Beacon Labs 76" (coming soon, Pro).
- Grid harga 4 plan + toggle "Monthly / Yearly" + "Save 40%".
- Halaman 404: grafik "404" oranye pixelated besar + H1 listing-only + "This page has gone missing." + "Back to homepage".
- Footer 4 kolom (Vault / Free tools / Resources / Legal) + "Visuals for people who make things." + "© 2026 Beacon Labs 76 Supply".

## §6 Konten & copy
- H1: "A library of animated visuals for your next project".
- H2: "A growing library… more on the way.", "Stand out from the slop.".
- H3: "Dark Beacon Labs 76", "Vault", "Free tools", "Resources", "Legal".
- Banner: "Black Friday: 40% off Yearly with code BLACK40. See pricing." (listing) / terlihat berulang "40% off Yearly • Code BLACK40 • Ends Tuesday • Black Friday".
- Hero: "Browse the vault of video, live interactive code and stills."; "Join to get visuals that are impossible to ignore."
- Kategori: "Gradients — New Grainy gradients that move, drawn live in the browser."; "Beacon Labs 76 — Glass, chrome and iridescent forms, lit like studio stills."; "Filament — Generative line art: rings, spirals and knots in fine white line."; "Shaders — Soft glowing shapes in shifting gradients, live in the browser."; "Particles — Clouds of tiny lights gathered into waves, rings and ribbons."
- Vault 12 item (label tipe saja, tanpa harga): Particles / Video; Glass / Loop; Shaders / Code; Glass / Image; Particles / Code; Filament / Code — Free; Filament / Code; Beacon Labs 76¹ / Image; Particles / Video — Free; Particles / Video; Shaders / Code; Glass / Image.
- Harga /pricing: Free — "$0", "No card required"; Monthly — "$6.00 /mo", "Billed monthly"; Yearly — "$3.60 /mo", "$60.00" coret, "Billed yearly at $43.20"; Lifetime — "$98.00", "$120.00" coret, "One-time payment".
- Testimoni: TIDAK ADA testimoni individu — hanya agregat "22 five-star reviews on Gumroad".
- /contact: H1 "Say hi", "Send an email and we'll get back to you soon.", hello@beaconlabs76.example.
- Footer TANPA email/alamat/telepon. TANPA cookie banner.

## §7 Media
- 5 video di listing homepage, 0 iframe. Kelima video adalah tile Particles, Glass, Particles, Particles dan Particles — dibangun sebagai panel video berlabel unplayable.
- 2 tile vault sempat hitam di satu screenshot (video gelap / tidak tampak diputar) — transien, bukan kegagalan terkonfirmasi.
- 0 elemen `<video>`, 0 `<img>`, 0 inline `<script>` di build.

## §8 Animasi & interaksi
- Animasi diisi dari inspeksi terminal (lihat §8A). Gerakan tidak dapat dipastikan dari screenshot diam; durasi tidak diukur dari browser.
- Video vault berstatus "looping" di listing; banner atas adalah strip berulang; tidak ada timing yang diukur dari browser.
- 26 keyframes di CSS mentah (lihat §8A + prompt-final).

## §8A
| # | Elemen | Durasi | Easing | Status |
| 1 | Black Friday banner slide (bfb-slide) | 40 detik | linear | Terverifikasi |
| 2 | Vault wall drift (wall-drift) | 120 detik (var --dur, default 120s) | linear | Terverifikasi |
| 3 | Hero entrance (rise) | 0,8–0,9 detik | cubic-bezier(0.165, 0.84, 0.44, 1) (var --ease) | Terverifikasi |
| 4 | Fade (fade) | 0,35 detik | ease-out | Terverifikasi |
| 5 | Image in (img-in) | 0,35–0,45 detik | ease-out | Terverifikasi |
| 6 | Grain fizz (grain-fizz) | 0,9 detik | steps(1) | Terverifikasi |
| 7 | Live spin (live-spin) | 16 detik | linear | Terverifikasi |
| 8 | Soon pulse (soon-pulse) | 2,4 detik | ease-in-out | Terverifikasi |
| 9 | Try-me bob (tryme-bob) | 1,8 detik | cubic-bezier(0.45, 0, 0.55, 1) | Terverifikasi |
| 10 | Default transition | 0,2 detik | ease-out | Terverifikasi |

## §9 Responsif
- Breakpoint CSS mentah: max-width 640px (35×), max-width 900px, min-width 901px, max-width 1100px; prefers-reduced-motion 19 aturan.
- Build memakai grid responsif (auto-fit, minmax 220–240px) + breakpoint 640px untuk ukuran heading.

## §10 Aksesibilitas / SEO
- Judul tab: "Beacon Labs 76 Supply · Animated visuals and website backgrounds" (homepage); "Beacon Labs 76 Pro pricing · Beacon Labs 76 Supply" (/pricing); "Page not found · Beacon Labs 76 Supply" (/about, /blog, /careers); "Contact · Beacon Labs 76 Supply" (/contact).
- Panel video dan grafik 404 diberi label teks (role="note").
- 0 video/iframe di build; tidak ada konten yang hanya mengandalkan gambar.

## §11 Catatan build
- Marker `b203-base` tepat 1× di style.css. `node --check` lolos untuk script.js.
- H1 per halaman: index 1, pricing 1, about 1, blog 1, contact 1, careers 1.
- Tidak ada token `USD` berdiri sendiri di HTML/CSS/JS build.

## §12 Perbedaan & hal yang belum terverifikasi
- §8A counts: V=10, B=0, X=0; filled 20/20.
- /about, /blog, /careers adalah 404 yang sama (H1 "Nothing here but pixels." HANYA dari listing — tidak terlihat di screenshot karena grafik "404" oranye besar; dibangun sebagai H1 + panel catatan listing-only).
- /pricing: H2 "One plan, zero decisions." + "All plans include" dari listing di bawah kartu plan — dibangun + panel catatan.
- Raw vs browser (menunggu Moy): 4 `<h1>` mentah (H1 utama "A library of animated visuals for your next project" + "Welcome back." ×2 + "Welcome in." — ketiganya dari area login/member, tidak dibangun sebagai konten utama); 0 `<video>` mentah vs 5 listing; 9 `<img>` mentah; 0 `<iframe>`; literal "USD" 0×.
- 2 tile vault sempat hitam di satu screenshot — transien, bukan kegagalan terkonfirmasi.
- Testimoni: tidak ada testimoni individu; hanya agregat review Gumroad.
