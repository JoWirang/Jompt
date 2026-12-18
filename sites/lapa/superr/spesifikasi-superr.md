# SPESIFIKASI REPLIKA — Ridgeline 352 (#725, Lapa, batch 145)

## 1. IDENTITAS
- Situs: Ridgeline 352 — https://ridgeline352.example
- Nomor: #725 (fase 2 Lapa)
- Folder: `lapa/Ridgeline 352/`
- Judul tab homepage: "SuperrBook — Your AI Notebook by Ridgeline 352"

## 2. RINGKASAN
SuperrBook adalah AI notebook untuk anak-anak dari Ridgeline 352: notebook yang mengajar, bukan sekadar memberi tahu. Homepage: hero "meet superrbook" + H1 "SuperrBook — The AI Notebook That Makes Learning Fun", section notes / video / Safe & Secure / purpose-built / "Our SuperrBook. Our Way." (notebook Parth dan Rhea bergerak horizontal saat scroll), "Building toys that make learning fun". Cookie dialog "We use cookies. Nom nom." tetap di atas tengah layar. Footer TIDAK PERNAH terlihat visual (viewport macet di section horizontal ter-pin setelah 50+ langkah scroll) — isi footer di laporan berasal dari page content. TIDAK ADA harga. Kelima sub-halaman semuanya 404 yang sama.

## 3. STRUKTUR NAVIGASI
- Header sticky (TERVERIFIK): top bar dengan logo Ridgeline 352 kiri dan tombol "I call dibs!" kanan tetap di atas di setiap screenshot, begitu juga banner cookie.
- Logo link: "Go to home page".
- Halaman 404: header tetap ada (logo + "I call dibs!").

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS): #2b1a07 (cokelat gelap), #fdfbf9 / #fffcf9 (krem), #ff6f1e (oranye), #ce500a, #8a7b6a.
- Font (terminal): Gelica (Black/Bold/Regular), Geist, Geist Mono, Crimson Text, Shantell Sans, ATP Raw Note.
- Ukuran teks tersering (terminal): 20px, 15px, 16px, 18px, 22px, 24px, 28px, 32px, 40px. Radius tersering: 8px, 12px. Breakpoint: 40rem, 48rem, 64rem, 80rem, 96rem (Tailwind); 768px / 1023px.

## 5. URUTAN SECTION HOMEPAGE
1. Hero: kata besar "meet superrbook"; H1 "SuperrBook — The AI Notebook That Makes Learning Fun"; tombol "I call dibs!", "Watch SuperrBook video", "Pre-order now".
2. "Your notes, but super".
3. "Watch how we make learning magic".
4. "Safe & Secure".
5. "Built with purpose, not just prompts".
6. "Our SuperrBook. Our Way." — notebook Parth dan Rhea (bergerak horizontal saat scroll).
7. "Building toys that make learning fun".
8. Footer (dari page content, TIDAK terlihat visual).

## 6. HARGA & STATISTIK
- TIDAK ADA harga di mana pun di homepage. "Pre-order now" tampil tanpa harga di sampingnya.
- TIDAK ADA statistik numerik.

## 7. DETAIL HOMEPAGE
- H1: "SuperrBook — The AI Notebook That Makes Learning Fun" (level 1). H1 kedua di page content: "Welcome to your SuperrBook". Kata hero besar yang terlihat di screenshot: "meet superrbook".
- H2 (persis, sesuai page content): "Your notes, but super"; "Watch how we make learning magic"; "Safe & Secure"; "Built with purpose, not just prompts"; "Our SuperrBook. Our Way."; "Building toys that make learning fun".
- H3: "Your AI friend that teaches, not tells", "An AI notebook for curious minds", "We're in good hands", "Read real the story". H4: "A note for grown-ups", "Built to be touched", "Made for their imagination", "Designed for their hands", "Made for their world".
- Tombol/link (teks persis): "I call dibs!" (tombol header, juga diulang di hero); "Watch SuperrBook video"; "Pre-order now"; "I'm a teacher"; "Get notified"; "How it works"; "Explore the features"; "Get updates"; "Read the story"; logo "Go to home page". Link footer: "Our Story", "Write to us", "YouTube", "Instagram", "X".
- Kutipan/nama pendek: "meet superrbook"; "Our SuperrBook. Our Way."; "a big blue pencil"; "cute pinks"; "Like making"; "Safe & Secure"; "safe-tech, designed for care"; nama notebook "Parth" dan "Rhea". Paragraf panjang hanya diringkas di laporan (halaman menyajikan SuperrBook sebagai AI notebook untuk anak, dengan section notes, safety, desain purpose-built, dan karakter notebook yang berbeda) — dibangun sebagai teks deskriptif mengikuti ringkasan itu, BUKAN sebagai kutipan.
- Cookie dialog (teks persis, ada sejak load pertama dan tidak pernah ditutup): "We use cookies. Nom nom." — dengan link "cookies." dan tombol "Reject" dan "Accept". Tetap fixed di tengah atas layar selama scroll dan setelah reload.
- Loader: TIDAK ADA loader yang terlihat. Video player: TIDAK ADA video player yang terlihat; hanya tombol "Watch SuperrBook video" (tidak diklik, jadi tidak terverifikasi apa yang dibukanya).
- Animasi yang benar-benar terlihat bergerak: dua notebook di section "Our SuperrBook. Our Way." bergerak horizontal di layar saat scroll — Parth ke tepi kiri, Rhea ke tepi kanan. Tidak ada gerakan lain yang terlihat jelas.
- Header sticky: ya — top bar dengan logo Ridgeline 352 kiri dan tombol "I call dibs!" kanan tetap di atas di setiap screenshot, begitu juga banner cookie.
- Scroll dan footer — BATAS PENTING: lebih dari 50 langkah scroll 0.7 layar, plus tombol End, jeda 5 detik, dan test scroll 5 layar, tapi viewport tetap macet di section horizontal ter-pin "Our SuperrBook. Our Way."; notebook hanya merayap ke samping. Footer TIDAK terlihat visual di viewport. Isi footer di bawah ini berasal dari page content, BUKAN screenshot: "Our Story", "Write to us", "YouTube", "Instagram", "X", "Superlinear Technologies Pvt. Ltd.", "Designed and built in India". Dibangun + panel catatan jujur.
- Loading: di satu langkah scroll, pemeriksaan gambar browser sempat melaporkan 23 gambar tidak tersedia; di pemeriksaan berikutnya ke-23 gambar ter-decode dan gambar terlihat di screenshot — TIDAK dicatat sebagai kegagalan yang terlihat.
- Reload: di-reload 1×. URL tidak berubah, tanpa redirect, cookie dialog tetap ada, browser memulihkan posisi scroll sebelumnya di section ter-pin yang sama, bukan kembali ke atas.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Notebook horizontal (Parth/Rhea) | tidak tercatat (gerakan scroll-driven teramati; durasi tidak ada di CSS) | tidak tercatat | BELUM terverifikasi |
| 3 | Cookie dialog | 0 "cookie" di HTML mentah; dialog terlihat di browser | tidak tercatat | BELUM terverifikasi |
| 4 | Tombol/hover | duration-150 / 200 / 300 ada di CSS | tidak tercatat (ease-out tersering di CSS, 8×) | terverifikasi |
| 5 | SlideDown/slideUp | animation .4s ease-out slideDown / slideUp ada di CSS | ease-out | terverifikasi |
| 6 | Spin | keyframe spin 1s linear infinite (--animate-spin) ada di CSS | linear | terverifikasi |
| 7 | Video | 4 <video> di HTML mentah (1 autoplay, muted, loop: /welcome-video.mp4); durasi tidak tercatat | tidak tercatat | tidak terverifikasi |
| 8 | Loader | 0 "loader" di HTML mentah | tidak tercatat | tidak terverifikasi |
| 9 | Sticker peel | transition clip-path var(--sticker-peel-hover-easing); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 10 | Header (sticky) | header sticky (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 11 | Footer | tidak tercatat (footer tidak terlihat visual) | tidak tercatat | BELUM terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Cookie dialog fixed di tengah atas ("We use cookies. Nom nom.", "Reject"/"Accept") — tombol tidak diklik.
- Notebook Parth dan Rhea: bergerak horizontal berlawanan arah saat scroll (panel berlabel, bukan gambar).
- Tombol "Watch SuperrBook video": tidak diklik; video TIDAK dibangun (hanya tombol + panel catatan).
- Section "Our SuperrBook. Our Way." ter-pin horizontal: dibangun sebagai section biasa dengan catatan bahwa scroll-pinning tidak direplikasi penuh (viewport observasi macet di sana).

## 9. SUBPAGE
- /pricing, /about, /blog, /contact, /careers — SEMUANYA 404 identik, tanpa redirect. H1: "404". Teks persis: "This page doesn't exist." TIDAK ADA H2 dan harga. Tombol: "I call dibs!"; link "Go back to Ridgeline 352"; logo "Go to home page". Cookie dialog sama seperti homepage ("We use cookies. Nom nom.", "Reject", "Accept"). /pricing: TIDAK ADA konten footer yang terlihat di atas; pita oranye solid terlihat di bagian paling bawah screenshot. /contact: pemeriksaan gambar browser melaporkan 2 gambar di halaman sebagai tidak tersedia saat view, sedangkan halaman 404 lain melaporkan 2 ter-decode; teks dan layout identik — tampak sementara, tidak ada teks yang hilang.

## 10. FOOTER
- Dari page content, TIDAK terlihat visual (lihat §7): "Our Story", "Write to us", "YouTube", "Instagram", "X", "Superlinear Technologies Pvt. Ltd.", "Designed and built in India". Dibangun + panel catatan.

## 11. ALUR PENGGUNA
- Hero → Your notes → Watch how → Safe & Secure → Built with purpose → Our SuperrBook. Our Way. (ter-pin) → Building toys → Footer (tidak tercapai visual).
- Semua tautan sub-halaman menuju 404 yang sama; "Go back to Ridgeline 352" kembali ke homepage.

## 12. YANG BELUM PASTI
- Footer homepage TIDAK PERNAH terlihat visual — isi footer dari page content, bukan screenshot; dibangun + panel catatan.
- Apakah tombol "Watch SuperrBook video" membuka video — tidak diklik, tidak terverifikasi.
- 4 elemen <video> di HTML mentah (1 autoplay, muted, loop: /welcome-video.mp4) TIDAK terlihat sebagai video player di browser; TIDAK dibangun sebagai video, hanya dicatat di sini.
- Apakah carousel/animasi lain berjalan — tidak terverifikasi dari screenshot diam.
- 23 gambar sempat dilaporkan tidak tersedia di satu langkah scroll, lalu ter-decode di pemeriksaan berikutnya — TIDAK dicatat sebagai kegagalan.
- H1 counts: 2/1/1/1/1/1 (index/pricing/about/blog/contact/careers — homepage punya DUA H1; sub-page 404 punya H1 "404").
- §8A counts: 11 baris (4V/5B/2X); sel Durasi/Easing terisi: 12.
