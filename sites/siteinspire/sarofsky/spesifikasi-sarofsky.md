# SPESIFIKASI REPLIKA — Velora 81 (#869, SiteInspire, batch 174)

## 1. IDENTITAS
- Situs: Velora 81 — https://velora81.example (redirect ke https://velora81.example)
- Nomor: #869 (fase 2 SiteInspire)
- Folder: `siteinspire/Velora 81/`
- Judul tab homepage: "Velora 81. Beautifully Made."

## 2. RINGKASAN
Velora 81 adalah studio kreatif Chicago — homepage H1 "We are makers.", hero panel abu-abu gelap (H1 tidak terlihat di scroll 0), featured work berganti Superman/Butterfly/Night Agent saat scroll, dialog mailing-list (BUKAN cookie banner) yang tetap fixed saat scroll, logo klien dan daftar services. /pricing dan /about 404 "Not Found"; /blog halaman default WordPress polos; /contact tanpa H1 + iframe Typeform kosong; /careers H1 "Careers" tanpa lowongan terlihat. TANPA cookie banner, TANPA harga, TANPA video.

## 3. STRUKTUR NAVIGASI
- Header: brand "Velora 81" + nav Work / About / Blog / Contact / Careers.
- Footer: "Stay in the know", "Follow us", "Let's chat", "Pop in", "Sitemap", "Services"; H3 "Don't be shy, say hi."; hello@velora81.example, (+1) 312.492.9909, 1506 West Fulton Street, Chicago, IL 60607, USA; "© 2026 Velora 81 Corp. All rights reserved."

## 4. WARNA & TIPOGRAFI
- Warna (terminal): body background #000, color #44484b; #fff (51), #f1f1f1 (48), #2a2d2f (33), #4495b4 (7), #b9f7ac (5).
- Font (terminal): Barlow Condensed (headings), Lato (body); html font-size 62.5% (1rem=10px); h1 Barlow Condensed 5rem (50px), 8rem/8.4rem (80/84px) di breakpoint besar; body Lato 1.5rem (15px).
- Durasi/easing (terminal): fadeIn .4s/.5s/1s/3s ease; fadeInUp 1s ease; fadeOut .4s ease; moveIn/moveOut 1s ease; partialFadeIn/Out .5s ease; showText .4s ease; transisi tersering .15s cubic-bezier(.7,.3,.49,.61) (39), opacity .5s ease-in-out (8), all .35s/.4s ease-in-out (6 masing-masing); easing tersering ease (114), ease-in-out (97), cubic-bezier(.7,.3,.49,.61) (62), ease-in (59); keyframes set animate.css lengkap + moveIn/moveOut, partialFadeIn/Out, showText, hideText; sbi keyframes fa-spin 1s/2s, sbi-sk-scaleout 1.0s ease-in-out; body transition background 1s, color 1s.
- Layout (terminal): breakpoint min-width 840px (96), min-width 2000px (71), max-width 840px (18); prefers-reduced-motion 1 aturan; radius tersering 4px (11), 100% (8); font-size tersering 2rem, 1.6rem, 3rem, 1.5rem.
- H1 mentah "We are makers." cocok dengan observasi browser. 5 &lt;video&gt; mentah (browser tidak mencatat video di struktur — dicatat §12, TIDAK dibangun sebagai video); 29 &lt;img&gt;; 0 USD.

## 5. URUTAN SECTION HOMEPAGE
1. Header.
2. Hero panel abu-abu gelap + H1.
3. H2 "Hello. Velora 81 here." + H2 intro panjang.
4. Featured Work (Superman / Butterfly / Night Agent berganti saat scroll).
5. Testimoni (nama saja).
6. H2 process.
7. H2 "We work with" + logo klien.
8. H2 "What we do" + services.
9. H2 careers invitation.
10. H2s saat scroll ("Work that makes you feel." dst.) + kata "scroll / view / play / drag / swipe / let's go".
11. Footer.

## 6. HARGA & STATISTIK
- TANPA harga di halaman mana pun; /pricing sendiri adalah 404 tanpa info harga.
- Stats: tidak ada statistik angka yang tercatat.

## 7. DETAIL HOMEPAGE
- H1: 1 — "We are makers."
- H2s: "Hello. Velora 81 here."; "We are the creative studio that applies blockbuster thinking to brands that want to earn their place in culture and stay there."; featured-work sequence: "Featured Work", "Superman", "Heroes Never Die", "Butterfly", "Ink and Paper Cuts That Move", "Netflix", "The Night Agent", "Talk of the town."; "We pride ourselves in our process which allows for premium work with a more fluid, realistic production." (teks lengkap terpotong di struktur; bentuk visible adalah pernyataan singkat tentang process dan premium work); "We work with"; "What we do"; "Are you a humble maker at heart and want to work with a like-minded team? Velora 81 is shaping the visual world with our talent, collaboration and determination… Would you like to join us?"; saat scroll: "Work that makes you feel.", "We love what we do.", "Our passion makes great work.", "We would love to hear from you.", "Let's make something beautiful."
- H3 di footer: "Don't be shy, say hi."
- Intro body copy (bukan heading): pernyataan tentang motion design, VFX dan live action — terlihat sebagai body copy di bawah H1 setelah reload, bukan heading di snapshot struktur akhir.
- Featured work berubah saat scroll, berganti Superman, Butterfly, Night Agent — tidak semua heading featured-work ada dalam satu snapshot struktur; semuanya terlihat di langkah scroll berurutan.
- Yang terlihat saat scroll: panel hero abu-abu gelap, lalu gambar work full-width besar Superman, Butterfly, The Night Agent; baris logo klien (Marvel Studios, Apple, Verizon, HBO Max, Jeep, Chevrolet, Lionsgate, Amazon Books, Ogilvy, dan lainnya); section services "What we do" (Motion Design, Animation and Editorial; VFX and Finishing; Live Action Production; Branded Funded Entertainment and Conceptualization; Educational; Content; Deliverables Supported; Infrastructure); undangan careers; footer hitam.
- Testimoni: ditampilkan di area work, dirangkum — pujian untuk Erin Velora 81 sebagai kolaborator, diatribusikan ke Joe and Anthony Russo, Directors. Nama saja + panel "quote text not verified".
- Dialog mailing-list (BUKAN cookie banner): muncul di tengah homepage di atas halaman yang diredupkan, judul "Want the latest Velora 81 news in your inbox? Join our mailing list!", field "Email", tombol "Subscribe" dan "No, thanks". Tidak didismiss, tetap fixed di tengah saat scroll berlanjut ke footer (sebagian menutupi halaman di bawahnya), dan tidak ada di atas setelah satu reload.
- Video/iframe: tidak ada elemen video atau iframe di struktur homepage, tidak ada video yang terlihat memutar. Hero panel abu-abu gelap polos besar yang di scroll 0 (load pertama, setelah reload, dan kunjungan kembali) mengisi sebagian besar viewport tanpa headline terlihat; H1 dan intro terlihat setelah scroll ke atas setelah reload, dan strip gambar Superman terlihat di tepi bawah. Gambar dan judul work berubah antar langkah scroll 0.7 layar; section fade/slide-in saat masuk view; bagian bawah halaman memuat kata "scroll", "view", "play", "drag", "swipe", "let's go". Selain panel hero abu-abu, gambar di view yang di-scroll dilaporkan decoded, tanpa indikasi gambar hilang.
- Cookie banner: tidak ada di keenam halaman, di atas maupun saat scroll homepage — tidak ada teks banner dan tidak ada yang didismiss.
- Reload: homepage di-reload sekali; kembali ke atas dengan konten yang sama.
- Homepage dikunjungi kembali sekali setelahnya via URL langsung hanya untuk verifikasi daftar heading.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero panel abu-abu gelap, H1 tidak terlihat di scroll 0 | hero panel abu-abu gelap, H1 tidak terlihat di scroll 0; H1 terlihat setelah scroll ke atas (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 2 | Featured work berganti saat scroll | featured work berganti Superman/Butterfly/Night Agent antar langkah scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Section fade/slide-in saat masuk view | tidak tercatat | tidak tercatat | terverifikasi |
| 4 | fadeIn | .4s/.5s/1s/3s (terukur di CSS) | ease | terverifikasi |
| 5 | fadeInUp | 1s (terukur di CSS) | ease | terverifikasi |
| 6 | moveIn/moveOut | 1s (terukur di CSS) | ease | terverifikasi |
| 7 | Transisi tersering | .15s (terukur di CSS) | cubic-bezier(.7,.3,.49,.61) | terverifikasi |
| 8 | Transisi opacity | .5s (terukur di CSS) | ease-in-out | terverifikasi |
| 9 | Body transition background/color | 1s (terukur di CSS) | tidak tercatat | terverifikasi |
| 10 | Dialog mailing-list tetap fixed saat scroll | dialog tetap fixed di tengah saat scroll ke footer (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Semua gambar sebagai panel/teks berlabel (bukan &lt;img&gt;); iframe Typeform = panel; tidak ada video.
- Entrance motion = CSS-only (fadeIn/fadeInUp). Dialog mailing-list = markup fixed (tidak didismiss di observasi).
- Tidak ada interaksi lain yang tercatat — script.js hanya penanda.

## 9. SUBPAGE
- /pricing — 404. H1 "Not Found". Tanpa H2. Teks singkat halaman tidak ditemukan + link "Back to homepage" + field "Search" (tidak dipakai). Di bawahnya area hitam kosong besar tanpa footer terlihat di top view. Tanpa harga, video, iframe. Title "Velora 81. ."
- /about — 404, template sama dengan /pricing. H1 "Not Found". Tanpa H2. Teks, link, dan field yang sama, diikuti area hitam kosong besar tanpa footer di top view. Tanpa video/iframe. Title "Velora 81. ."
- /blog — halaman default WordPress polos, bukan listing blog yang didesain. H1 "Blog". H2 "Hello world!". Satu post tanggal 2 September 2020 oleh Miles, dirangkum sebagai post sambutan standar WordPress yang mengundang komentar, dengan link "Leave a comment". Di bawah post area hitam kosong besar tanpa footer di top view. Tanpa video/iframe, tanpa harga. Title "Velora 81. Hello world!."
- /contact — tanpa H1 di struktur halaman. H2 "It’s always a good time to talk." (terlihat di atas). H3 "Join us for a cuppa?" (terlihat). H2 kedua "Like what you’ve seen? Wanna join the makers?" ada di struktur tapi tidak terlihat di top view. Satu iframe Typeform, tampil sebagai panel abu-abu muda kosong besar tanpa field, label, atau tombol — form embed tidak ter-render. Tanpa video, tanpa harga. Title "Velora 81. Contact."
- /careers — H1 "Careers". H2 undangan careers yang sama seperti homepage. Copy terlihat merangkum studio sebagai tim kolaboratif yang dipimpin maker dan mengundang lamaran, dengan link "See open positions" dan "I’m in, I want to become a maker." Tidak ada listing lowongan, peran, atau gaji yang terlihat di top view. Panel abu-abu besar di kanan top view tanpa gambar/teks terlihat. Tanpa video/iframe, tanpa harga. Title "Velora 81. Careers."

## 10. FOOTER
- Lihat §3.

## 11. ALUR PENGGUNA
- Redirect: velora81.example → velora81.example; /blog, /contact, /careers mendapat trailing slash; /pricing dan /about tanpa trailing slash.
- 404: /pricing dan /about. Area blank: panel hero homepage; area hitam kosong di 404 dan Blog; panel iframe Typeform kosong di Contact; panel abu-abu di Careers.

## 12. YANG BELUM PASTI
- 5 &lt;video&gt; di HTML mentah vs 0 di observasi browser — dicatat di sini, TIDAK dibangun sebagai video, menunggu verifikasi Moy.
- 29 &lt;img&gt; di HTML mentah; 0 USD.
- H1 counts: 1/1/1/1/0/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 14.
