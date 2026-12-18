# SPESIFIKASI REPLIKA — VantageGrid Prime

- URL: https://vantagegridprime.example
- JENIS SITUS: Dokumentasi produk developer — VantageGrid Prime, visual feedback untuk AI coding agents
- Tanggal observasi: 27 Nov 2026 (16:26–16:28 +03)
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: VantageGrid Prime
- URL: https://vantagegridprime.example (tidak ada redirect)
- Judul tab homepage: "VantageGrid Prime"
- Bahasa: Inggris.
- Jenis: situs dokumentasi satu kolom dengan navigasi sidebar kiri — TIDAK ada top header bar.

## §2. PETA SITUS

- /pricing → termuat sebagai halaman "Page not found" di dalam situs (tidak redirect); judul tab "VantageGrid Prime"; H1 "Page not found"; teks "This link may be out of date, or the address may be incorrect." + tautan "Back to overview →" dan "Go to Install →". Tidak ada harga, plan, atau footer yang terlihat di atas halaman.
- /about → identik dengan /pricing: H1 "Page not found", teks dan tautan yang sama. Tidak ada konten about/company.
- /blog → termuat; judul tab "VantageGrid Prime"; H1 "Blog"; subjudul "Announcements and updates"; dua postingan (lihat §6). Footer "Made by Bennet Taylan, Denis Jinn, and Alexis Vanderhoff" / "Colophon" terlihat di bawah halaman pendek ini.
- /contact → identik dengan /pricing: H1 "Page not found", teks dan tautan yang sama. Tidak ada detail kontak atau form di atas halaman.
- /careers → identik dengan /pricing: H1 "Page not found", teks dan tautan yang sama. Tidak ada konten careers/jobs.

## §3. PALET WARNA

- Latar putih; sidebar kiri putih; teks gelap/hitam; aksen biru pada pin demo dan tautan; toolbar demo hitam; kotak anotasi demo hitam.
- Hex adalah perkiraan visual.

## §4. TIPOGRAFI

- Font sans-serif; wordmark "VantageGrid Prime" bergaya script di sidebar; "Overview" ditampilkan tebal sebagai halaman saat ini.

## §5. LAYOUT UMUM

- TIDAK ada announcement bar. TIDAK ada loader, cookie dialog, atau pop-up (kotak anotasi hitam di hero demo adalah bagian dari demo, bukan pop-up situs).
- Navigasi adalah SIDEBAR KIRI, bukan top header bar. Urutan sidebar: wordmark script "VantageGrid Prime"; "Overview" (tebal, halaman saat ini); "Install"; "Features"; "Output"; "Schema" dengan "AFS 1.1" di sampingnya; label grup "Tools"; "MCP"; "API"; "Webhooks"; label grup "Resources"; "Changelog"; "Blog"; "FAQ"; di bawah "v3.1.2" dengan ikon kecil di sampingnya. Ikon kecil di paling bawah sidebar adalah tautan GitHub menurut page text — kata "GitHub" TIDAK terlihat legible sebagai teks di screenshot, dibangun sebagai ikon + anotasi.
- Tombol bulat hitam berisi ikon saja, fixed di pojok kanan bawah di semua halaman. Nama aksesibelnya menurut page text adalah "Start feedback mode (⌘⇧F / Ctrl+Shift+F)" — tidak ada label teks yang terlihat legible di screenshot, dibangun sebagai tombol ikon + anotasi.
- Footer homepage: kiri "Made by Bennet Taylan, Denis Jinn, and Alexis Vanderhoff"; kanan "Colophon". Tidak ada alamat, copyright, tanggal, atau tautan sosial lain yang terlihat.

## §6. URUTAN SECTION PER HALAMAN

Homepage (dari atas ke bawah):
1. Hero / Overview. Baris download/install: di kiri angka download diikuti kata "downloads"; di kanan "npm install VantageGrid Prime -D" dengan ikon copy. Angka download adalah LIVE COUNTER yang naik terus (23,579,675 → 23,580,197 → 23,580,372 → 23,580,467 dalam sekitar dua menit; digit akhir terlihat mid-roll/tumpang tindih di screenshot pertama) — TIDAK ada satu angka yang bisa dijadikan statistik tetap. H1 "Visual feedback for agents" berasal dari page text SAJA dan TIDAK terlihat legible di screenshot mana pun (ada celah kosong antara baris install dan paragraf hero, termasuk di crop yang diperbesar) — dibangun sebagai h1 + anotasi bahwa H1 tidak terverifikasi secara visual. Paragraf hero: "VantageGrid Prime turns UI annotations into structured context that AI coding agents can understand and act on. Click any element, add a note, and paste the output into Quill Code, Codexa, Gruk, or any AI tool."
2. Mockup demo browser: chrome browser dengan dot merah, amber, hijau; alamat "localhost:3000"; dashboard abu-abu berjudul "Bennet's dashboard"; pin biru bernomor "1", "2", "3". Di kaki mockup ada pill toolbar hitam berisi ikon pause, eye, copy, delete, settings, close. Setelah reload, pin "3" tidak lagi tampil dan kotak anotasi hitam muncul di atas mockup berisi "button.submit-btn", "Change to primary style", "Cancel", "Add" — dibangun sebagai panel demo dengan kotak anotasi + anotasi bahwa frame demo berubah sebagai animasi looping.
3. "How you use it" (H2). Daftar bernomor:
   1. "Click the [icon] icon in the bottom-right corner to activate"
   2. "Hover over elements to see their names highlighted"
   3. "Click any element to add an annotation"
   4. "Write your feedback and click Add"
   5. "Click [copy icon] to copy formatted markdown"
   6. "Paste into your agent"
   Catatan: "With MCP, your agent can read feedback directly. Connect your agent, add a note, then ask it to address your annotations."
4. "How agents use it" (H2). Intro: "Give the output to Quill, Codexa, Geminex, Gruk, or any coding agent with access to your codebase. Depending on your output settings and what the page exposes, it includes:" Bullet: "CSS selectors to grep your codebase"; "Source file paths to jump directly to the right line"; "React component tree to understand the hierarchy"; "Computed styles to understand current appearance"; "Your feedback with intent and priority". Lalu: "Without VantageGrid Prime, you'd have to describe the element ("the blue button in the sidebar") and hope the agent finds it. With VantageGrid Prime, the agent gets an exact selector like .sidebar > button.primary and it can grep for that directly."
5. "Try it" (H2). Intro: "The toolbar is active on this page. Try annotating these demo elements:" Tombol: "Primary", "Secondary", "Modal", "Shadow Modal". Kotak teks dengan placeholder "Try selecting this text...". Heading "Example Card" dan teks "Click on this card or select this text to create an annotation. The output will include the element" — TERPOTONG di tepi bawah screenshot; sisanya tidak terlihat — dibangun sebagai panel + anotasi, TIDAK dilengkapi.
6. "Animation pause demo" (H2). Teks: "Click [pause icon] in the toolbar to freeze this animation:" Di bawahnya bar animasi horizontal dengan segmen biru yang posisinya berubah antar screenshot.
7. "Agents talk back" (H2). Intro: "With MCP integration and the Annotation Format Schema, agents don't just read your annotations — they can respond to them:" Bullet: ""What annotations do I have?": List all feedback across pages"; ""Should this be 24px or 16px?": Agent asks for clarification"; ""Fixed the padding": Agent resolves with a summary"; ""Clear all annotations": Dismiss everything at once". Lalu: "Follow-up questions and resolutions stay attached to the original annotation."
8. "Best practices" (H2). Bullet: "Be specific: "Button text unclear" is better than "fix this""; "One issue per annotation: easier for the agent to address individually"; "Include context: mention what you expected vs. what you see"; "Use text selection: for typos or content issues, select the exact text"; "Pause animations: to annotate a specific animation frame".
9. "Licensing" (H2). Teks: "VantageGrid Prime is free for individuals and companies for internal use. Use it to annotate your own projects, or to collect feedback on your product. Contact us for a commercial license if you're redistributing VantageGrid Prime as part of a product you sell." TIDAK ada harga.
10. "Related documentation" (heading navigasi). Tautan: "Set up real-time sync with MCP"; "Push annotations to external services"; "Build your own integration with the API".
11. Footer (lihat §5).

/blog:
- Sidebar yang sama.
- H1 "Blog" + subjudul "Announcements and updates".
- Post 1: "Introducing Layout Mode" — "March 24, 2026" — "Show your agent where things go — drag components, rearrange sections, and wireframe pages instead of describing layouts in words." Gambar post berupa persegi panjang abu-abu pucat kosong (pending) → panel gambar + anotasi.
- Post 2: "Introducing VantageGrid Prime 2.0" — "February 5, 2026" — "Annotations become a two-way conversation. Your AI agent can now see, respond to, and resolve your feedback in real time." Gambar post sama (pending) → panel gambar + anotasi.
- Footer "Made by Bennet Taylan, Denis Jinn, and Alexis Vanderhoff" / "Colophon".

/pricing, /about, /contact, /careers (identik):
- Sidebar yang sama.
- H1 "Page not found" + teks "This link may be out of date, or the address may be incorrect." + tautan "Back to overview →" dan "Go to Install →". TIDAK ada footer yang terlihat di atas halaman.

## §7. HARGA & STATISTIK

- TIDAK ada harga di mana pun di homepage maupun sub-page. Lisensi gratis untuk pemakaian internal; lisensi komersial hanya "contact us" tanpa angka.
- Statistik: TIDAK ada statistik tetap. Angka download adalah live counter yang naik (23,579,675 → 23,580,197 → 23,580,372 → 23,580,467) dan TIDAK dibangun sebagai angka tetap; deskripsi "npm downloads through 2026-11-26" berasal dari page text, bukan copy screenshot.
- Tidak ada literal "USD" di situs ini yang perlu penanganan deskriptif.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Download count naik antar tampilan (live counter) | Load | Angka download berubah antar tampilan page text: 23,579,675 lalu 23,580,197 lalu 23,580,372 lalu 23,580,467 dalam sekitar dua menit; digit akhir terlihat tumpang tindih / mid-roll di screenshot pertama | digerakkan JS (inline script, localStorage + increment acak); tanpa nilai durasi di CSS | Terverifikasi |
| 2 | Hero demo berubah antar tampilan (pin 3 hilang, annotation box muncul) | Load | Di tampilan atas pertama mockup demo menampilkan pin biru 1, 2 dan 3; setelah reload dan scroll kembali ke atas, pin 3 tidak lagi tampil dan kotak anotasi hitam "button.submit-btn" / "Change to primary style" / "Cancel" / "Add" muncul di atas mockup | kursor demo left/top 0,35 detik cubic-bezier(0.4,0,0.2,1); ikon kursor scale/opacity 0,2 detik ease (inline <style>) | Terverifikasi |
| 3 | Bar "Animation pause demo" berubah posisi | Scroll | Segmen biru pada bar animasi horizontal terlihat di posisi berbeda di screenshot berbeda | progress-move 1,4 detik ease-in-out infinite alternate | Terverifikasi |
| 4 | Reload mempertahankan posisi scroll | Load | Reload dari dekat footer tidak mengembalikan halaman ke atas: tampilan setelah reload menunjukkan area "Agents talk back" / "Best practices" | posisi scroll setelah reload digerakkan browser (scroll restoration); tanpa nilai durasi di CSS | Terverifikasi |
| 5 | Gambar post /blog blank / pending | Load | Kedua gambar post /blog berupa persegi panjang abu-abu pucat kosong di screenshot dan dilaporkan pending | gambar dimuat tanpa animasi/transisi di CSS | Terverifikasi |
| 6 | Tautan sidebar (Install, Features, Output, Schema, MCP, API, Webhooks, Changelog, Blog, FAQ, GitHub) | Klik | Tidak ada tautan sidebar yang diklik — tujuan dan perilakunya tidak terverifikasi | transition color 0,15 detik, font-variation-settings 0,2 detik (.side-nav .nav-link) | BELUM terverifikasi |
| 7 | Tombol demo "Try it" (Primary, Secondary, Modal, Shadow Modal) | Klik | Tombol demo tidak diklik — perilakunya tidak terverifikasi | transition background 0,15 detik (.demo-button) | BELUM terverifikasi |
| 8 | Tautan "Related documentation" | Klik | Tiga tautan dokumentasi terkait tidak diklik — tujuannya tidak terverifikasi | transition color 0,15 detik (.docs-links a) | BELUM terverifikasi |
| 9 | Tombol "Start feedback mode" (ikon, pojok kanan bawah) | Klik | Tombol tidak diklik — perilakunya tidak terverifikasi; label teksnya hanya dari page text | tombol tidak ada di HTML mentah (di-render JS); tanpa nilai durasi di CSS | BELUM terverifikasi |
| 10 | Tombol copy perintah install "npm install VantageGrid Prime -D" | Klik | Tombol copy tidak diklik — perilakunya tidak terverifikasi | transition color 0,15 detik, background 0,15 detik (.docs-copy) | BELUM terverifikasi |
| 11 | Loader / spinner | Load | Tidak ada loader, spinner, atau delay loading yang terlihat di homepage maupun sub-page | 0 'loader' di HTML mentah dan CSS | TIDAK ada |
| 12 | Cookie dialog / pop-up | Load | Tidak ada cookie dialog atau pop-up yang muncul | 0 'cookie' di HTML mentah dan CSS | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 5 gerakan. Belum teramati: 5 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.
## §8. KOMPONEN & INTERAKSI

- Download count berubah antar screenshot dan antar tampilan page text; digit akhir terlihat tumpang tindih/mid-roll di screenshot pertama. Tidak ada durasi yang diukur.
- Hero demo berubah antar screenshot tanpa klik: pin "3" hilang dan kotak anotasi hitam muncul setelah reload — konsisten dengan animasi demo looping, tanpa timing yang diukur.
- Bar "Animation pause demo" menampilkan segmen biru di posisi berbeda di screenshot berbeda.
- Reload TIDAK mengembalikan halaman ke atas: tampilan setelah reload menunjukkan area "Agents talk back" / "Best practices" (posisi scroll sebelumnya dipertahankan).
- Semua tautan sidebar, tombol demo "Try it", kotak teks, "Example Card", ikon toolbar demo, tautan "Related documentation", tautan "Back to overview" / "Go to Install", tautan post blog, "Colophon", dan tombol "Start feedback mode" TIDAK diklik — tujuan dan perilakunya tidak terverifikasi.

## §9. ALUR

- Tidak ada alur yang terverifikasi (semua tautan dan tombol tidak diklik).

## §10. RESPONSIF

- Hanya desktop 1919 × 998 yang diobservasi. Tablet/mobile BELUM terverifikasi.

## §11. YANG TIDAK ADA

- Tidak ada top header bar (navigasi berupa sidebar kiri).
- Tidak ada loader, cookie dialog, atau pop-up.
- Tidak ada harga, plan, atau statistik tetap.
- Tidak ada konten pricing/about/contact/careers (keempatnya halaman "Page not found" di dalam situs).
- Tidak ada H1 yang terlihat legible di screenshot homepage (H1 hanya dari page text).

## §12. YANG BELUM PASTI

- H1 homepage "Visual feedback for agents" TIDAK terverifikasi secara visual — hanya dari page text; dibangun sebagai h1 + anotasi.
- Angka download TIDAK stabil — dibangun sebagai live counter + anotasi nilai-nilai yang tercatat.
- Kalimat "Example Card" TERPOTONG setelah "…will include the element" — sisanya tidak dibangun.
- Kata "GitHub" di sidebar TIDAK terlihat legible sebagai teks — hanya ikon kecil; dibangun sebagai ikon + anotasi.
- Label tombol fixed pojok kanan bawah "Start feedback mode (⌘⇧F / Ctrl+Shift+F)" hanya dari page text — dibangun sebagai tombol ikon + anotasi.
- Gambar kedua post /blog tidak tampil (blank/pending) — dibangun sebagai panel + anotasi.
- Konten di bawah atas halaman /pricing, /about, /contact, /careers tidak dilihat dan tidak dibangun.
- Status HTTP halaman "Page not found" tidak terverifikasi (tidak ada kode status yang ditampilkan).
