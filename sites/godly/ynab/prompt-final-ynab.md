# PROMPT FINAL — Ridgeline 38 (#682, Godly, batch 137)

Replika 1:1 situs Ridgeline 38 (https://ridgeline38.example) — homepage + 5 sub-halaman. Tulis SEMUA copy dari spesifikasi `spesifikasi-ynab.md`; jangan mengarang teks apa pun.

## STRUKTUR
- Announcement bar (homepage saja, biru gelap): "This holiday season, give the gift of good money habits. Gift Ridgeline 38" ("Gift Ridgeline 38" link).
- Header biru gelap STICKY: logo "Ridgeline 38." (titik hijau); nav "What is Ridgeline 38?", "Learn", "Share Ridgeline 38", "Pricing"; kanan "Log In" dan tombol hijau terang "Start Your Free Trial".
- Hero: H1 "Do you worry about money?"; copy "Finally in control of your money — even on the tightest budget. Ridgeline 38 helps you stop living paycheck to paycheck, pay down debt, and save more, without the spreadsheets or guilt. Best of all? You only need 20 minutes to start."; tombol "Start Your Free Trial" (hijau) dan "How Does Ridgeline 38 Work?" (outline biru); baris "Already using Ridgeline 38? Log In"; screenshot aplikasi statis di kanan ("October Budget", "To Assign", daftar "Give Every Dollar a Job").
- Strip logo pers (marquee): The New York Times, Bloomberg, Forbes, NerdWallet, wirecutter, Fast Company, The Wall Street Journal, Business Insider, CNBC, Money, App Store.
- Statistik H2 "Tired of worrying about money? You’re not alone.": 63% / 40% / 33% / 27% + footnote "*Source: Ridgeline 38, ‘The 2024 Spending Survey.’ The remaining statistics are based on the same survey."
- Kutipan pendiri: PARAFRASA dari observasi (kata persis tidak tertangkap) + atribusi "— Jesse Mecham, Founder"; bangun sebagai panel catatan, bukan kutipan verbatim.
- Cara kerja H2 "It takes 20 minutes to start getting good.": 3 langkah ("Give every dollar a job", "Embrace your true expenses", "Roll with the punches").
- Klaim hemat H2 "The average user saves $600 their first month, $6,000 their first year." + "New YNABers save $600 in their first month, $6,000 in their first year.* A 34-day free trial is the perfect place to start."
- Testimoni: intro "We already know you’re going to love it. But don’t take our word for it."; 7 kutipan (Marisa, Nancy D., Tori P. ×2, Amy L., Alex B., 1 tanpa atribusi); penutup "Hear what real YNABers have to say about their experience with our money app."
- CTA akhir H2 "Get Ridgeline 38. Get good at money."; trial 34 hari, tanpa kartu kredit; tombol "Start Your Free Trial".
- Cookie banner kiri bawah: "Ridgeline 38 uses cookies to improve your experience, and we never sell your data to anyone. Learn more in our Privacy Policy" — tombol "OK" dan "Cookie Settings".
- Footer biru gelap: "Ridgeline 38 Tree Logo", kotak "Search…", link sosial, 5 kolom, Plaid disclosure, "Copyright © 2026, Ridgeline 38. All Rights Reserved."

## SUB-HALAMAN
- pricing.html: H1 "Save $600 in one month, $6,000 in one year."; Annual "$9.08 US dollar*/month", "$109 US dollar* paid annually", "$70 Savings!", "That's 30 cents a day!"; Monthly "$14.99 US dollar*/month"; footnote "*plus tax where applicable", "Price shown in US dollar*.", "The first 34 days are free. Cancel anytime.", "No credit card required!", tombol "Start Your 34-Day Free Trial"; "Questions about pricing? We’re happy to help — or check out our FAQs."
- about.html: H1 "We didn’t need a budget…"; sub-copy miring "We needed a whole new way of thinking about money. And it turns out, we weren’t the only ones…"; isi ringkasan 2004 Jesse Mecham; link "Our Method"; area gambar blank kuning pucat.
- blog.html: H1 "The Ridgeline 38 Blog"; sub-copy "Money tips, tricks, and stories from people living their best lives (on a budget)."; field Search + 11 kategori; 3 artikel unggulan (Erin Lowell ×2, Ashley Fink); gambar artikel blank.
- contact.html: halaman 404 latar biru; "404" besar + pohon ASCII "$"/"*"; H2 "Page Not Found"; teks tips + link ke homepage. BUKAN formulir kontak.
- careers.html: H1 "Work that matters"; copy persis + link "They voted!"; tombol "View Openings"; area gambar blank; H2 "Culture" (isi tidak teramati).

## ATURAN
- 0 video, 0 gambar, 0 inline script. Tidak ada video player yang teramati; hero adalah screenshot statis.
- Mata uang: literal "USD" di situs ditulis deskriptif "US dollar" di build.
- JANGAN membangun H1 di halaman 404 /contact (H2 "Page Not Found").
- JANGAN mengarang testimoni; kutipan tanpa atribusi dibangun tanpa nama; kutipan pendiri dibangun sebagai parafrasa berlabel.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Hero H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 2 | Marquee logo pers | marquee ada di CSS (57× penyebutan class); durasi tidak tercatat | tidak tercatat | terverifikasi |
| 3 | Tombol (hover) | transition: background-color 400ms ease; color 400ms ease; opacity 400ms ease ada di CSS | ease | terverifikasi |
| 4 | Fade animasi | animation: fade-to-muted 200ms ease-in forwards ada di CSS; keyframe fade-to-blurple ada di CSS | ease-in | terverifikasi |
| 5 | Spin/loader | keyframe spin .8s linear infinite ada di CSS; 0 elemen loader/spinner di HTML mentah (hanya nama file JS) | linear | terverifikasi |
| 6 | Cookie banner | transition: opacity 400ms ease, visibility 0s linear 400ms ada di CSS | ease | terverifikasi |
| 7 | Header sticky | header sticky (terverifikasi observasi; "sticky" ada di HTML mentah) | tidak tercatat | terverifikasi |
| 8 | Video hero | 0 <video> di HTML mentah | tidak tercatat | tidak terverifikasi |
| 9 | Modal/pop-up | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 10 | Reveal saat scroll | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 11 | Statistik (angka) | tidak tercatat | tidak tercatat | BELUM terverifikasi |
| 12 | Font/ukuran H1 | tidak tercatat | tidak tercatat | BELUM terverifikasi |

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Homepage: 195,541 byte (curl); 1 file CSS 792,329 karakter + 8 tag <style> inline (19,786 karakter).
- Font: Figtree Variable (sans), Fraunces Variable (serif display), Wishfarm Medium, Inconsolata (mono).
- Warna: #1c1f58, #fef9ed, #545bfe, #464cd1, #0050bd, #41d298, #caccff.
- Durasi: transition background-color 400ms ease, color 400ms ease, opacity 400ms ease, opacity 0.2s ease; animation fade-to-muted 200ms ease-in forwards; keyframe spin .8s linear infinite; keyframe fade-to-blurple dan fade-to-muted.
- Easing: ease (21× total), ease-in (2×).
- Marquee: 57 penyebutan di CSS bersama (nama class), tanpa durasi animasi yang tertangkap.
- Breakpoint: max-width 479/767/991; min-width 1280/1440/1920. prefers-reduced-motion: 0 aturan.
- H1 di HTML mentah: <h1 class="hero_h1">Do you worry about money?</h1> — cocok dengan observasi browser; ukuran H1 tidak tercatat di CSS.
- 0 elemen <video> di HTML mentah. "loader" hanya nama file JS (loader-D3ebO9z0.js), bukan elemen loader terlihat.
- Folder /tmp/ynab-cek sudah dihapus; HTML/CSS mentah tidak di-commit.
