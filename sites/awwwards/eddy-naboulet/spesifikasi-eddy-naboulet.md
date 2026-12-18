# SPESIFIKASI REPLIKA — Lina Bergstrom North

- URL: https://linabergstromnorth.example
- Jenis situs: Portfolio pribadi senior front-end developer (retro operating system “Lina Bergstrom North”)
- Tanggal observasi: 27 Nov 2026 (05:11–05:39 +03), viewport desktop 1919×998; homepage dibuka, di-reload sekali; /pricing, /about, /blog, /contact, /careers dibuka di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual. Satu-satunya penekanan tombol yang digunakan saat observasi adalah Enter untuk melewati boot prompt milik situs sendiri.

## §1. IDENTITAS

- Nama situs: Lina Bergstrom North
- URL: https://linabergstromnorth.example
- Jenis situs: Portfolio pribadi senior front-end developer
- Tanggal observasi: 27 Nov 2026 (05:11–05:39 +03), viewport desktop 1919×998

## §2. PETA SITUS

Homepage = satu viewport fixed bergaya retro OS (tidak di-scroll). /about redirect (client-side) ke /profile. /contact TERMUAT. /pricing, /blog, /careers 404 game shooting kustom yang sama.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat (tanpa redirect) |
| About | /about | Redirect (client-side) ke /profile |
| Profile | /profile | Termuat (judul tab “Profile · Lina Bergstrom North, senior front-end developer”) |
| Contact | /contact | Termuat (judul “Contact — Lina Bergstrom North”) |
| Pricing | /pricing | 404 game shooting (“File not found — Lina Bergstrom North”) |
| Blog | /blog | 404 game shooting (identik, footer “ls: ~/desktop/blog: not found”) |
| Careers | /careers | 404 game shooting (identik, footer “ls: ~/desktop/careers: not found”) |

- TIDAK ADA dialog cookie di halaman mana pun. TIDAK ADA harga/angka uang di halaman mana pun. TIDAK ADA badge Awwwards di situs itu sendiri.
- Boot screen muncul saat load pertama dan lagi setelah reload; menekan Enter memasuki situs.

## §3. PALET WARNA

- Latar: cokelat-zaitun gelap (#3A3423 perkiraan)
- Teks: cream hangat (#F2E8C9 perkiraan)
- Aksen: amber-oranye (#E8821E perkiraan), merah-oranye untuk penekanan (#D94F1E perkiraan)
- Hitam untuk layar boot awal dan teks gelap di panel terang

## §4. TIPOGRAFI

- Body/label: monospace kecil (monospace sistem)
- Heading dan nama: face display blackletter pixelated (gaya piksel-gotik; replika pakai serif tebal bergaya piksel sebagai pendekatan)
- Kapital oranye kecil untuk label seperti “SENIOR FRONT-END DEVELOPER”

## §5. LAYOUT UMUM

- Homepage: satu viewport fixed 1919×998, tidak di-scroll; top menu bar tipis di atas; nama raksasa + potret partikel di tengah; empat sudut desktop (Projects, Experience, Profile, Contact) sebagai tombol.
- /profile: halaman panjang, scroll lambat/lerped; breadcrumb “~/desktop / profil.sys” + “ESC — back to desktop” kanan atas.
- /contact: desktop redup di belakang dua jendela terbuka (form + shortcuts).

## §6. URUTAN SECTION PER HALAMAN

- Homepage (index.html): Boot screen → top menu bar → hero (nama + potret partikel) + 4 sudut desktop.
- About (about.html = isi /profile): Hero “08 / PROFIL.SYS” → “TODAY” / “MY BACKGROUND” → “The four hats I wear” → “HOW I WORK” → penutup typewriter.
- Contact (contact.html): Breadcrumb → jendela “contact.app — new message” + jendela “raccourcis…”.
- 404 (404.html): “ERROR 404 · SECTOR NOT FOUND” → HUD game → potret partikel + kapal → footer “ls: ~/desktop/pricing: not found”.

## §7. PER SECTION

### Homepage — boot screen
- Layar hitam, lalu boot screen cokelat-zaitun gelap: “Lina Bergstrom North OS © MMXXVI”, “Lina Bergstrom North — Lina Bergstrom North”, “PRESS ANY KEY TO ENTER” dengan kursor blok berkedip, “S Sound [ OFF ]”, “loading kernel…”, “mounting volumes…”, progress bar dan segmented block bar, “LOADING” dengan persentase naik, counter “design memory” dan “engineering memory” menghitung naik (terlihat di nilai rendah, lalu 15 tahun dan 10 tahun). Baris statis: “10 years of designing”, “6 years of engineering”, “2 worlds connected”. Boot memakan beberapa detik; durasi persis tidak ditiming. Menekan Enter memasuki situs.

### Homepage — top menu bar
- Gelap, garis oranye tipis, tipe monospace oranye kecil: logo blackletter pixelated “EN” kiri, lalu “[ File ]”, “[ Extras ]”, “[ System ]”, “[ EN ]” (berlabel “Langue / Language”), kanan “● available” dan jam live “Fri 27 · 05:38” (berdetak maju). Menu TIDAK diklik.

### Homepage — hero
- Nama blackletter pixelated cream raksasa “Lina Bergstrom North”, di atasnya “SENIOR FRONT-END DEVELOPER” kapital oranye kecil. Di bawah/atas nama: potret besar Lina Bergstrom North — pria berjanggut berbaju merah/oranye, tangan kanan terangkat melambai — di-render sebagai ribuan titik/partikel oranye dan cream, dengan patch fotografis kecil wajah asli di dalam potret partikel (panel berlabel). TIDAK ADA heading hero, subheading atau tombol CTA terpisah di luar ini.

### Homepage — empat sudut desktop (semua tombol, TIDAK diklik)
- Kiri atas “01 / projets.vol / Projects”; kanan atas “02 / parcours.log / Experience”; kiri bawah “03 / profil.sys / Profile”; kanan bawah “04 / contact.app / Contact”.
- Hover (diuji hanya dengan hovering): label yang di-hover berubah cream, nomornya merah, pill oranye “ENTER ▸” muncul di bawahnya; perilaku yang sama terlihat di Projects dan Experience.

### Homepage — sleep/wake
- Saat tab dibiarkan tersembunyi, judul browser-tab berubah “▮ sleeping — Lina Bergstrom North” dan partikel potret menyebar jadi awan longgar. Menggerakkan mouse di atas tab membangunkan (judul kembali “Lina Bergstrom North — Senior front-end developer · React, TypeScript, WebGL”) dan partikel membentuk ulang potret; selesai dalam beberapa detik — durasi persis tidak ditiming.

### About (/profile) — hero
- Label “08 / PROFIL.SYS”, H1 “Trained as a designer, building front-ends for ten years” — heading terbuat dari partikel oranye yang mulai tersebar lalu menyatu jadi teks terbaca saat halaman settle/scroll.

### About (/profile) — “TODAY” / “MY BACKGROUND”
- Teks dua kolom, diringkas: senior front-end developer freelancing sejak 2020, saat ini di front end laboratorium SaaS dan online print editor, bergabung dengan tim atau membangun seluruh interface hingga production; setelah lima tahun sebagai graphic designer bergabung dengan 42 Paris, mulai dengan C dan pemrograman grafis menggunakan OpenCL dan OpenGL, pindah ke web lalu React selama tiga tahun agensi, sekarang menggunakan React, TypeScript dan WebGL di web dan SwiftUI di iOS.

### About (/profile) — “The four hats I wear”
- Barisan empat potret halftone/partikel Lina Bergstrom North dalam guise berbeda (dengan laptop; berberet dengan kuas cat dan buku; berhoodie dengan laptop; berturtleneck dengan mug — panel berlabel), lalu pinned horizontal sequence: tiap hat panel full-screen, frame transisi hampir kosong di antaranya:
  - “Front-end developer” — tag REACT, TYPESCRIPT, KEYCLOAK, STORYBOOK, E2E. Ringkasnya: di CGenetix memimpin kerja front-end bersama biolog, menyusun app dalam React dan TypeScript, mengelola autentikasi dan E2E tests di CI.
  - “Interface designer” — tag UI DESIGN, INFORMATION ARCHITECTURE, DESIGN SYSTEMS, PROTOTYPING. Ringkasnya: mendesain interface bersama logikanya, mengorganisasi informasi, mendefinisikan komponen dan merencanakan state dan interaksinya sebelum kode.
  - “Creative developer” — tag THREE.JS, WEBGL, GLSL, GSAP. Ringkasnya: creative development untuk studio dan brand, termasuk pengalaman WebGL interaktif.
  - “Product maker” — tag IOS APPS, FROM IDEA TO APP STORE. Ringkasnya: membangun produk iOS end to end, dari masalah konkret melalui scope, desain dan pengembangan SwiftUI hingga business model, in-app purchases, lokalisasi, ASO dan publikasi App Store.

### About (/profile) — “HOW I WORK” — “AI moves forward. I steer.”
- Section berlabel “AI speeds things up. I set the direction.” Pinned 3D wireframe scene — papan grid isometrik oranye dengan bentuk faceted putih/oranye, gate dan label yang berubah seperti “Lina Bergstrom North”, “I DEFINE THE PROBLEM”, “I REVIEW, I DECIDE”, “THE AGENTS — EXPLORE, CODE, TEST”, “BOUNDED ACTION RUNS ON ITS OWN”, “JOURNAL — EVERY ACTION LOGGED”, “SEPARATE WORKER”, “ONE CREDENTIAL PER DOMAIN” — beranimasi melalui fase saat di-scroll, dengan indikator progress tiga langkah dan tombol scene “The method”, “The agents”, “The guardrails” (TIDAK diklik). Tiga scene:
  - “01 BUILD AND REVIEW — I define the scope. I review.” Tag: CODEX · CLAUDE, SKILLS & HOOKS, MULTI-AGENT PR REVIEW, LINEAR. Ringkasnya: menggunakan Codex dan Claude dengan skills dan hooks, menetapkan scope, me-review setiap perubahan dan merge hanya setelah checks lolos, dengan multi-agent reviews di pull request dan spec di Linear.
  - “02 OBSERVE AND PROPOSE — Evidence. Choices.” Tag: 8 PROFILES, LINEAR · GITHUB · NOTION · SENTRY · POSTHOG, SELF-HOSTED. Ringkasnya: sistem agen self-hosted menghubungkan roadmap, GitHub, Notion, Sentry, data penggunaan, App Store dan infrastruktur; delapan agen mengumpulkan bukti, mendeteksi insiden dan peluang, dan mengajukan proposal yang teratribusi yang ia nilai dan prioritaskan.
  - “03 EXECUTE WITHIN LIMITS — Two paths.” Tag: EXPLICIT APPROVAL, ONE CREDENTIAL PER DOMAIN, SEPARATE WORKER, ACTION LOG. Ringkasnya: tugas bounded, repetitif, reversibel berjalan sendiri sementara aksi sensitif menunggu persetujuan eksplisit; setiap agen hanya dapat mengakses apa yang dibutuhkannya dengan satu credential per domain, eksekusi terpisah dari reasoning, setiap aksi di-log, dan ia mempertahankan arah, judgement dan tanggung jawab.

### About (/profile) — penutup
- Baris bergaya typewriter yang selesai mengetik sebagai “A project to design, build or improve?” (selesai dalam tunggu 5 detik; durasi mengetik persis tidak ditiming), di samping tombol oranye “Let's talk about your project” (TIDAK diklik). Halaman berakhir di sana; TIDAK ADA tautan footer yang terlihat. Tidak ada harga di halaman ini.

### Contact
- Judul “Contact — Lina Bergstrom North”, breadcrumb “~/desktop / contact.app”, “ESC — close window” kanan atas (TIDAK diklik). Desktop duduk redup di belakang dua jendela terbuka.
- Jendela utama “contact.app — new message”: “TO hello@linabergstromnorth.example”, “Availability to be confirmed together · updated 17 September 2026”; field “FROM” placeholder “hello@linabergstromnorth.example”; “SUBJECT” placeholder “Front-end project / Product / Collaboration”; dropdown “PROJECT” “Type (optional)”; dropdown “TIMELINE” “Timing (optional)”; area pesan placeholder “Hi Lina Bergstrom North, We're working on… Our needs, team and timeline…”; area “Anti-bot verification”; tombol oranye full-width “▸ SEND MESSAGE” (TIDAK ADA yang diketik atau dikirim — form terlihat saja, tombol non-fungsional).
- Jendela kecil “raccourcis…” (shortcuts): “LinkedIn /in/eddy-naboulet”, “GitHub github.com/eddy-naboulet”, “PDF résumé print / save” (TIDAK diklik). Tidak ada harga.

### 404 game (dipakai /pricing, /blog, /careers)
- Judul browser “File not found — Lina Bergstrom North”. “ERROR 404 · SECTOR NOT FOUND”, H1 “This page has disappeared.”, footer “ls: ~/desktop/pricing: not found” + tautan “Desktop ↗” (TIDAK diklik).
- Game HUD: “WAVE 01 / 03”, tiga hati pixel, “SCORE 000000”, “Record 000000”, “×1 · Combo”, “D Double · S Shield · B Bomb”, “0 / 6 enemies defeated”, “SHOTS 000”.
- Instruksi (teks accessible terpotong): “Survive three waves, disable the two 4 turrets, then destroy my portrait. You have three lives. Coll…” — JANGAN karang lengkapnya.
- Kontrol yang ditampilkan: “↑ ↓ ← → or ZQSD / WASD · space to fire” dan “Drag in any direction to fly and fire.”
- Tengah: potret merakit sebagai awan partikel oranye/cream di atas kapal pixel-art oranye, dengan “Loading portrait…” di bawahnya; setelah menunggu 5 detik masih “Loading portrait…” dan tombol “Play” dan kontrol kapal (up/left/Fire/right/down) tetap disabled, jadi game TIDAK dapat dimulai dari yang teramati — replika pakai halaman game statis berlabel + tombol non-fungsional.
- /blog: footer “ls: ~/desktop/blog: not found”; potret partikel belum muncul (hanya “Loading portrait…” dan kapal). /careers: footer “ls: ~/desktop/careers: not found”; potret masih loading dan “Play” disabled. TIDAK ADA konten pricing/blog/careers.

## §8. KOMPONEN & INTERAKSI

- Boot screen: progress % + counter memori + kursor berkedip; Enter memasuki situs (tombol Enter berfungsi di replika).
- Jam live top bar (JS, tiap detik).
- Hover empat sudut: label cream + nomor merah + pill oranye “ENTER ▸”.
- Sleep/wake: saat tab tersembunyi judul tab berubah + partikel menyebar; saat terlihat lagi partikel membentuk ulang (JS visibilitychange).
- /profile: H1 partikel menyatu saat load/scroll; scroll lerped (CSS scroll-behavior smooth); pinned horizontal sequence empat hat; scene wireframe berubah label per fase scroll; typewriter penutup.
- Form kontak: terlihat saja, tombol non-fungsional. Game 404: statis berlabel, tombol non-fungsional.

## §9. ALUR

- Load → boot screen → tekan Enter → desktop fixed → hover empat sudut (non-fungsional di replika) → /profile (scroll panjang) → /contact (form) → /pricing /blog /careers = 404 game.

## §10. RESPONSIF

- Tidak teramati di luar viewport desktop 1919×998. Replika memakai layout desktop; di layar kecil panel menumpuk vertikal.

## §11. YANG TIDAK ADA

- TIDAK ADA dialog cookie, TIDAK ADA harga, TIDAK ADA video, TIDAK ADA carousel autoplay, TIDAK ADA footer link di /profile, TIDAK ADA konten nyata di /pricing /blog /careers (hanya 404 game), TIDAK ADA badge Awwwards di situs.

## §12. YANG BELUM PASTI

- Durasi boot persis tidak ditiming (beberapa detik). Durasi re-form partikel sleep/wake tidak ditiming (selesai dalam beberapa detik). Durasi mengetik typewriter tidak ditiming (selesai dalam 5 detik). Game 404 tidak dapat dimulai (Play disabled, potret “Loading portrait…”).
- /about redirect (client-side) ke /profile — about.html dibangun dari isi /profile.
- Footer 404 bervariasi per path: pricing “ls: ~/desktop/pricing: not found”, blog “ls: ~/desktop/blog: not found”, careers “ls: ~/desktop/careers: not found” — replika memakai varian pricing di 404.html.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Boot LOADING % + progress bar + counter memori | Page load | Boot screen cokelat-zaitun gelap: “LOADING” dengan persentase naik + progress bar + segmented block bar; counter “design memory” dan “engineering memory” menghitung naik (terlihat di nilai rendah, lalu 15 tahun dan 10 tahun) | 0.78s cubic-bezier(.2,.9,.3,1.15) tube-on (layar boot menyala) + 0.44s ease-in tube-off; counter % digerakkan JS, durasi total tidak tercatat | Terverifikasi |
| 2 | Kursor blok berkedip di boot prompt | Page load | “PRESS ANY KEY TO ENTER” dengan kursor blok yang berkedip | 1.1s steps(2,end) infinite pq-blink (.pq-prompt .caret, blok 8×14px) | Terverifikasi |
| 3 | Potret partikel hero | Page load | Potret Lina Bergstrom North di-render sebagai ribuan titik/partikel oranye dan cream, dengan patch fotografis kecil wajah asli di dalam potret partikel | tidak tercatat | Terverifikasi |
| 4 | Pill hover “ENTER ▸” di empat sudut desktop | Hover | Label yang di-hover berubah cream, nomornya merah, pill oranye “ENTER ▸” muncul di bawahnya; terlihat di Projects dan Experience | 0.1s steps(2,end) warna label + 0.16s steps(3,end) geser pill (.os-home-nav .hs .t/.go) | Terverifikasi |
| 5 | Jam live top bar | Page load (berjalan terus) | Jam “Fri 27 · 05:38” berdetak maju selama kunjungan | tiap detik | Terverifikasi |
| 6 | Sleep/wake: partikel menyebar lalu membentuk ulang | Tab tersembunyi lalu terlihat lagi | Judul tab berubah “▮ sleeping — Lina Bergstrom North”, partikel potret menyebar jadi awan longgar; saat mouse di atas tab, partikel membentuk ulang potret (selesai dalam beberapa detik) | durasi persis tidak ditiming | Terverifikasi |
| 7 | H1 /profile menyatu dari partikel | Page load / scroll | H1 “Trained as a designer, building front-ends for ten years” terbuat dari partikel oranye yang mulai tersebar lalu menyatu jadi teks terbaca saat halaman settle/scroll | tidak tercatat | Terverifikasi |
| 8 | Scroll lambat/lerped di /profile | Scroll | Wheel scroll memajukan halaman hanya sedikit setiap kali; Page Down bergerak dalam langkah full-screen | tidak tercatat | Terverifikasi |
| 9 | “The four hats” pinned horizontal sequence | Scroll | Barisan 4 potret halftone/partikel, lalu pinned horizontal sequence: tiap hat panel full-screen, frame transisi hampir kosong di antaranya | tidak tercatat | Terverifikasi |
| 10 | Scene wireframe “HOW I WORK” beranimasi per fase | Scroll | Papan grid isometrik oranye + bentuk faceted putih/oranye + label berubah (“Lina Bergstrom North”, “I DEFINE THE PROBLEM”, “I REVIEW, I DECIDE”, “THE AGENTS — EXPLORE, CODE, TEST”, dst.) + indikator progress 3 langkah | 0.55s cubic-bezier(.2,1.45,.4,1) judul panel + 0.4s cubic-bezier(.2,1.6,.4,1) skala proof (.os-diagram) | Terverifikasi |
| 11 | Baris penutup typewriter | Scroll ke bawah | Baris bergaya typewriter selesai mengetik sebagai “A project to design, build or improve?” (selesai dalam tunggu 5 detik) | durasi mengetik persis tidak ditiming | Terverifikasi |
| 12 | Game shooting 404 bisa dimainkan | Page load /pricing /blog /careers | Tombol “Play” dan kontrol kapal tetap disabled; potret masih “Loading portrait…” setelah 5 detik — game tidak dapat dimulai dari yang teramati | tidak tercatat | BELUM terverifikasi |
| 13 | Video autoplay | Page load | TIDAK ADA video yang teramati di halaman mana pun | 1 <video> di HTML mentah (galeri detail proyek Posca, muted + loop + playsInline, tanpa autoplay — diputar sesuai permintaan, bukan autoplay) | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 11 gerakan. Belum teramati: 1 gerakan. Tidak ada: 1 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.
