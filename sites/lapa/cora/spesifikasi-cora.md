# SPESIFIKASI REPLIKA — Vespera 88 (#826, Lapa, batch 166)

## 1. IDENTITAS
- Situs: Vespera 88 — https://vespera88.example
- Nomor: #826 (fase 2 Lapa)
- Folder: `lapa/Vespera 88/`
- Judul tab homepage: "Give Vespera 88 your inbox. Take back your life."

## 2. RINGKASAN
Vespera 88 adalah AI chief of staff untuk email (oleh Every Media). Homepage: H1 "Give Vespera 88 your inbox. Take back your life." + "Your AI chief of staff for email."; scroll story bergambar (Vespera 88 screens email, drafts replies, Vespera 88's Brief); "Meet Vespera 88"; testimonial marquee + "Vespera 88 in the wild" (nama saja); learning/memory, privacy/security, pricing, FAQ (6 pertanyaan); footer card "Free Yourself from Email". /pricing redirect ke sign-in wall /users/sign_in (H1 "Welcome back") — TIDAK ADA halaman pricing. /about KOSONG kecuali H1 "About Us". /blog, /contact, /careers 404 (tanpa H1). TIDAK ADA cookie banner. TIDAK ADA video/iframe yang terlihat. 1 &lt;video&gt; di HTML mentah.

## 3. STRUKTUR NAVIGASI
- Header (sticky, di semua halaman): logo "Vespera 88"; "Log in", "Start free trial".
- Footer: "Free Yourself from Email"; "Privacy", "Terms", "Log In", "MADE BY EVERY".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, CSS Next.js): biru primer #117bc8; latar pucat #f5f8fe; biru gelap #062e6f; abu #7d7d7d; border #d6d6d6 / #ebebeb.
- Font (terminal): Signifier (display) + Switzer (teks), via --font-switzer / --next-font-signifier.
- Ukuran teks (terminal): H1 64px di CSS; container max-w 1440px; breakpoint 800px (width>=800px 31×); radius 4px, 6px, 8px, 12px. prefers-reduced-motion: 0 aturan.
- Easing tersering (terminal): ease (10×), ease-out (8×), ease-in (6×), ease-in-out (6×); cubic-bezier(.19,1,.22,1) 2×, cubic-bezier(.4,0,0,1) 2×; var --ease-gleasing cubic-bezier(.4,0,0,1), --ease-in-circ cubic-bezier(.6,.04,.98,.335).

## 5. URUTAN SECTION HOMEPAGE
1. Hero: H1 "Give Vespera 88 your inbox. Take back your life."; "Your AI chief of staff for email."; area blank biru pucat besar di bawah heading saat load pertama (4 gambar pending, lalu ter-decode setelah scroll).
2. Scroll story: "Vespera 88 screens your email"; "Vespera 88 drafts replies"; "Vespera 88's Brief"; "Vespera 88's Brief has" — animasi scroll: amplop terbuka di langit biru dengan awan dan burung, kartu email mengembang, amplop turun di lanskap bukit emas, lalu kartu "Today's Brief" muncul.
3. "Meet Vespera 88" — daftar fitur (ringkasan: AI chief of staff untuk email).
4. "Your inbox is yours again"; "Vespera 88 in the wild" — testimonial marquee (nama saja: Katie Parrott, Sarthak, Kevin O'Leary, Matt Galligan, Alex Berman) + dua strip nama depan di bawah hero.
5. "Vespera 88 learns and remembers"; "Vespera 88 is private and secure".
6. "Pricing": toggle "Yearly - Save 20%" / "Monthly"; Professional "$20/month", "Billed annually: $240"; Unlimited "$39/month", "Billed annually: $470" (copy "Everything in Basic"); "Every bundle is $20/month"; "7-day free trial" / "Get started today for free".
7. "What people are asking" — 6 pertanyaan FAQ (jawaban diringkas; jawaban "Is Vespera 88 for me?" tidak tercatat).
8. Footer card "Free Yourself from Email".

## 6. HARGA & STATISTIK
- Professional: $20/month, billed annually $240. Unlimited: $39/month, billed annually $470. "Every bundle is $20/month". Trial gratis 7 hari.
- TIDAK ADA statistik angka lain di homepage.

## 7. DETAIL HOMEPAGE
- H1: "Give Vespera 88 your inbox. Take back your life." (class "h1 text-balance text-center" di HTML mentah, konsisten dengan observasi browser).
- H2 (urutan): "Vespera 88 screens your email"; "Vespera 88 drafts replies"; "Vespera 88's Brief"; "Vespera 88's Brief has"; "Meet Vespera 88"; "Your inbox is yours again"; "Vespera 88 in the wild"; "Vespera 88 learns and remembers"; "Vespera 88 is private and secure"; "Pricing"; "What people are asking"; "Free Yourself from Email".
- Loading: load pertama 4 gambar pending (logo, hero, dua strip testimonial lebar) + 1 decoded, area blank biru pucat besar di bawah heading; setelah scroll 0 pending, sampai 11 gambar decoded; 0 unavailable.
- Animasi/gerakan: animasi scroll panjang (amplop, kartu email, lanskap bukit); strip testimonial bergerak horizontal; section fade/slide saat scroll; header sticky.
- Reload: satu reload dari footer; URL dan judul sama; 4 gambar decoded, 0 pending; posisi scroll tertahan di FAQ/footer.
- Cookie banner: TIDAK ADA di halaman mana pun.
- Video/iframe: TIDAK ADA yang terlihat; TIDAK ADA iframe. 1 &lt;video&gt; di HTML mentah (tidak terlihat di browser — hero adalah animasi scroll bergambar, bukan video).
- Testimonial: nama saja (5 nama); quote text tidak diverifikasi.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Animasi scroll amplop (hero) | scroll-linked (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Strip testimonial bergerak horizontal | bergerak horizontal (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 3 | Section fade/slide saat scroll | fade/slide saat scroll (terverifikasi observasi); durasi tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 4 | Duration-150 (CSS) | duration-150 (150ms) ada di CSS | tidak tercatat | terverifikasi |
| 5 | Transition-duration (CSS) | transition-duration .15s/.3s ada di CSS | tidak tercatat | terverifikasi |
| 6 | Transition height/transform (CSS) | transition height .6s dan transform .75s ada di CSS | var(--ease-out-expo) cubic-bezier(.19,1,.22,1) / cubic-bezier(.16,1,.3,1) | terverifikasi |
| 7 | Easing tersering (CSS) | tidak tercatat | ease (10×), ease-out (8×), cubic-bezier(.19,1,.22,1) (2×) | terverifikasi |
| 8 | Header sticky | header position:sticky (terverifikasi observasi; class .sticky ada di CSS) | tidak tercatat | terverifikasi |
| 9 | Video di HTML mentah | 1 <video> di HTML mentah; tidak terlihat di browser — tidak dibangun sebagai video | tidak tercatat | terverifikasi |
| 10 | Gambar pending saat load pertama | 4 gambar pending saat load pertama, ter-decode setelah scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Toggle pricing Yearly/Monthly (interaksi replika).
- FAQ: pertanyaan bisa dibuka/tutup (interaksi replika).
- Form sign-in di pricing.html (statis; tidak mengirim ke mana pun).
- Semua gambar sebagai panel berlabel (bukan &lt;img&gt;).

## 9. SUBPAGE
- /pricing — redirect ke https://vespera88.example Title "Vespera 88". H1 "Welcome back". Notice "You need to sign in or sign up before continuing." Field "Email", "Password", "Forgot your password?", "Sign in", "Sign up", "Continue with Google". Footer "© 2026 Every Media, Inc." TIDAK ADA konten pricing.
- /about — tanpa redirect. Title kosong. H1 "About Us". Sisa halaman blank putih — tanpa navigasi, body, gambar, atau footer. 0 gambar.
- /blog — 404. Title "Vespera 88". Tanpa H1. Teks "404"; "Sorry, the page you are looking for could not be found."; "GO HOME"; footer "© 2026 Every Media, Inc.", "Privacy Policy", "Terms of Service". 0 gambar.
- /contact — 404, sama persis dengan /blog.
- /careers — 404, sama persis dengan /blog.

## 10. FOOTER
- Lihat §3. Footer card "Free Yourself from Email" + "Privacy", "Terms", "Log In", "MADE BY EVERY".

## 11. ALUR PENGGUNA
- / → homepage. /pricing → /users/sign_in. /about → halaman kosong (H1 "About Us"). /blog, /contact, /careers → 404 yang sama.

## 12. YANG BELUM PASTI
- 1 &lt;video&gt; di HTML mentah, tetapi browser tidak melihat video apa pun — hero adalah animasi scroll bergambar; tidak dibangun sebagai video; panel catatan di build.
- 273 &lt;img&gt; di HTML mentah; 0 iframe; 0 "USD"; 0 "loader"; 0 "cookie".
- Jawaban FAQ "Is Vespera 88 for me?" tidak tercatat di laporan — ditulis "Answer not recorded."
- H1 counts: 1/1/1/0/0/0 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (7V/3B/0X); sel Durasi/Easing terisi: 9.
