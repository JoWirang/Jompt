# Prompt Final — Beacon Labs 76 (#1011, batch 203)

Replika website Beacon Labs 76 / Beacon Labs 76 Supply (https://beaconlabs76.example) — library visual animasi untuk proyek website. Halaman hitam; banner Black Friday berulang di atas; header logo "Beacon Labs 76" + "Vault"/"Tools" + "Sign in"/"Join for free"; H1 "A library of animated visuals for your next project"; grid 12 tile vault; 5 kategori; H2 "Stand out from the slop."; footer 4 kolom + "© 2026 Beacon Labs 76 Supply".

## Struktur
- index.html: banner, header, hero (H1 + "Browse the vault of video, live interactive code and stills." + "Join for free" + 5 bintang + "22 five-star reviews on Gumroad"), grid vault 12 tile (5 tile video sebagai panel berlabel), H2 "A growing library… more on the way." + H3 "Dark Beacon Labs 76" (coming soon, Pro) + 5 kategori, H2 "Stand out from the slop." + "Join to get visuals that are impossible to ignore.", footer.
- pricing.html: H1 "Beacon Labs 76 Pro" + "Get full access to the entire vault and the tools to make it yours." + H2 "Pick a plan" + toggle "Monthly / Yearly" + "Save 40%" + 4 plan (Free "$0" "No card required"; Monthly "$6.00 /mo" "Billed monthly"; Yearly "$3.60 /mo" "$60.00" coret "Billed yearly at $43.20"; Lifetime "$98.00" "$120.00" coret "One-time payment") + H2 "One plan, zero decisions." + "All plans include" (listing-only).
- about.html / blog.html / careers.html: halaman 404 yang sama — grafik "404" oranye besar + H1 "Nothing here but pixels." (listing-only) + "This page has gone missing." + "Back to homepage".
- contact.html: H1 "Say hi" + "Send an email and we'll get back to you soon." + hello@beaconlabs76.example.

## Aturan copy
- Tulis semua copy dari laporan inspeksi visual batch 203. Jangan mengarang testimoni: tidak ada testimoni individu di situs ini — hanya agregat "22 five-star reviews on Gumroad".
- Copy panjang diringkas, bukan dikutip penuh. Kutipan verbatim hanya string pendek (headline, tombol, harga, nama, label).
- Heading yang hanya dari listing dibangun sebagai heading + panel catatan listing-only.
- Video = panel berlabel; 0 `<video>`, 0 `<img>`, 0 inline `<script>`.
- Footer tanpa email/alamat/telepon. Tanpa cookie banner.
- Harga dengan simbol "$" ditulis apa adanya. Tidak ada token `USD` berdiri sendiri di build.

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

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Homepage: 21.729 byte, HTTP 200. CSS eksternal 8 file, 233.413 karakter (auth.css 35.506; bf-banner.css 2.456; home.css 34.413; member.css 8.224; menu.css 21.743; saves.css 6.918; v2.css 116.201; vanta-logo.css 8.009); inline `<style>` 0 karakter.
- Transition tersering: color 0.2s ease-out (10×), background-color 0.2s ease-out (9×), opacity 0.2s ease-out. Easing tersering: ease-out (166×), linear (91×), ease (52×).
- 26 keyframes: au-orbit, au-spin, bfb-slide, breathe, dnudge, fade, foil, foil-soft, grain-fizz, img-in, live-spin, mark-x, mark-y, new-drift, new-orbit, rise, rise-blur, save-pop, soon-pulse, svx-late, svx-spin, tryme-bob, vt-in, vt-out, wall-drift, xsweep.
- Animasi terukur: bfb-slide 40s linear infinite; wall-drift var(--dur, 120s) linear infinite; rise 0.8s/0.9s var(--ease) both; fade 0.35s ease-out both; img-in 0.35s/0.45s ease-out both; grain-fizz 0.9s steps(1) infinite; live-spin 16s linear infinite; mark-x 23s / mark-y 17s linear infinite alternate; new-drift 7s ease-in-out infinite alternate; new-orbit 3.6s linear infinite; au-orbit 9s linear infinite; au-spin 0.8s linear infinite; breathe 9s ease-in-out infinite alternate; foil 6s linear infinite; foil-soft 6s ease-in-out infinite; soon-pulse 2.4s ease-in-out infinite; tryme-bob 1.8s cubic-bezier(0.45, 0, 0.55, 1) infinite; dnudge 0.36s cubic-bezier(.3, .7, .3, 1); save-pop 0.45s var(--ease); svx-spin 0.9s linear infinite; vt-in 0.32s / vt-out 0.18s ease-out both; xsweep 0.62s var(--ease).
- Variabel: --ease cubic-bezier(0.165, 0.84, 0.44, 1); --dur default 120s (wall-drift).
- Font: "Instrument Sans", "Space Grotesk" (+ fallback). Breakpoint: max-width 640px (35×), max-width 900px, min-width 901px; prefers-reduced-motion 19 aturan.
- Raw HTML: 4 `<h1>` ("A library of animated visuals for your next project", "Welcome back." ×2, "Welcome in."), 0 `<video>`, 9 `<img>`, 0 `<iframe>`, literal "USD" 0×.
