# Laporan Beda — Vectora Collective (gabungan No. 1159)

Perbandingan antara situs asli (laporan inspeksi batch 192) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Video hero (§8A r1) | Video orang berjalan; posisi orang berubah antar screenshot dalam satu load | Dibangun sebagai kotak placeholder "Video placeholder — video hero (orang berjalan)" di atas overlay gelap + §11 | Tidak — §8A r1 Terverifikasi (durasi file 13,64 detik, autoplay + loop); video asli tidak tersedia sebagai aset |
| 2 | Homepage | Dot slide hero "01" "02" "03" (§8A r2) | Tidak ada pergantian slide yang tertangkap dalam dua state screenshot berbeda dalam satu load | Dibangun statis "01" "02" "03" tanpa pergantian + §11 | Tidak — §8A r2 BELUM; terminal: carousel ganti slide tiap 3000 ms + transisi 0,6 dtk ease-in-out (kandidat, status tetap BELUM) |
| 3 | Homepage | Hover kotak "prenota una call" + logo (§8A r3) | Tidak ada perubahan warna, slide, atau fade yang tertangkap mid-transition | Dibangun tanpa efek hover + §11 | Tidak — §8A r3 BELUM |
| 4 | Homepage | Daftar nama klien (§8A r4) | Nama muncul saat section di-scroll ke dalam viewport; scroll-driven | Dibangun sebagai daftar nama lengkap dalam keadaan settled/statis + §11 | Tidak — §8A r4 BELUM; scroll-driven |
| 5 | Homepage | Reveal section saat scroll (§8A r5) | Konten muncul saat di-scroll ke dalam viewport; scroll-driven | Dibangun dalam keadaan settled/statis + §11 | Tidak — §8A r5 BELUM; scroll-driven |
| 6 | Homepage | Header | Logo kotak kuning "è" + menu tiga garis + kotak "prenota una call" | Dibangun verbatim + §11 | Tidak |
| 7 | Homepage | Teks hero | "We are the dot in .com" / "We are Vectora Collective" / "Siamo una digital agency indipendente con sede a Roma. Progettiamo strategie digitali integrate per costruire brand solidi, memorabili e pronti a crescere." | Dibangun verbatim + §11 | Tidak |
| 8 | Homepage | Services | "Se puoi immaginarlo lo realizziamo." / "Cosa facciamo" / paragraf / "Branding" / "Brand Positioning e Brand Strategy" / "Social & Content" / "Sviluppo Web e E-commerce" / "Digital Advertising" / "Growth & Performance" / "Scopri i servizi" | Dibangun verbatim + §11 | Tidak |
| 9 | Homepage | Klien | "Le dimensioni non contano," / "La cura per il dettaglio si." / "I nostri clienti" / paragraf / "Le nostre case histories" / daftar panjang nama klien | Dibangun verbatim termasuk duplikat ("Fizzola" 3×, "Casa Merlo" 2×) + §11 | Tidak |
| 10 | Homepage | Case histories | "Ci mettiamo la faccia per quello che facciamo. Ogni progetto, un successo." / "I nostri casi di successo. Se non ti abbiamo convinto al ciao" / "Scopri di più" | Dibangun verbatim (bagian atas saja) + §11 | Tidak — isi kartu tidak tercatat di laporan |
| 11 | Homepage | Call to action | "Ora è il tuo turno" / "Facciamolo insieme" / "Scrivi un messaggio" | Dibangun verbatim + §11 | Tidak |
| 12 | Homepage | Footer | "Vectora Collective" / "Via dei Fiori 12" / "00100 Roma [RM]" / "Privacy Policy" / "Cookie Policy" / "Termini e Condizioni" / "Preferenze" / "DSAR" / "P.Iva: 00000000000" / navigasi / "SocialBook" / "PhotoFeed" / "WorkNet" | Dibangun verbatim + §11 | Tidak |
| 13 | Halaman kedua | Case histories (atas) | "I nostri casi di successo." / "Se non ti abbiamo convinto al ciao" | Dibangun sebagai view kedua di file yang sama (dibuka lewat "Le nostre case histories" / "case histories") + §11 | Tidak |
| 14 | Halaman kedua | Kartu case-history | Kartu di bawah fold, tidak terbaca di screenshot atas | TIDAK dibangun + §11 | Tidak — isi kartu tidak diketahui |
| 15 | Homepage + halaman kedua | Strip cookie (a) putih + (b) hitam | Dua strip terlihat; tidak ada yang diklik | TIDAK dibangun; teks hanya di §12 spesifikasi/prompt + §11 | Tidak — aturan cookie: teks §12 saja |
| 16 | Homepage | Video lain (terminal-only) | Terminal: `number-driven.mp4`, `cat.mp4`, `pc_on_fire.mp4` (autoplay + loop + muted) | TIDAK dibangun + §11 | Tidak — terminal-only, bukan baris §8A; tidak ada elemen video lain yang teramati di screenshot |

## Yang tidak bisa direplika (dan kenapa)

- Video hero (r1, Terverifikasi): durasi file 13,64 detik (autoplay + loop) — video asli tidak tersedia sebagai aset; build memakai kotak placeholder berlabel + §11.
- Dot slide hero (r2, BELUM): tidak ada pergantian slide yang tertangkap — dibangun statis; terminal mengonfirmasi carousel ganti slide tiap 3000 ms + transisi 0,6 dtk ease-in-out (kandidat, status tetap BELUM) + §11.
- Hover kotak "prenota una call" + logo (r3, BELUM): tidak ada perubahan terlihat — dibangun tanpa efek hover + §11.
- Daftar nama klien (r4, BELUM): scroll-driven — dibangun settled/statis + §11.
- Reveal section (r5, BELUM): scroll-driven — dibangun settled/statis + §11.
- Dua strip cookie: TIDAK dibangun; teks hanya di §12 + §11.
- Kartu case-history halaman kedua: di bawah fold, tidak terbaca — TIDAK dibangun; hanya bagian atas halaman yang dibangun + §11.
- Video lain (`number-driven.mp4`, `cat.mp4`, `pc_on_fire.mp4`) dan nilai animation library lain: terminal-only, bukan baris §8A — tidak dipakai di build + §11.
- Tujuan klik "prenota una call", menu tiga garis, "Scopri i servizi", dan "Scopri di più": BELUM TERAMATI (tidak diklik) — dibangun data-dead + §11.
