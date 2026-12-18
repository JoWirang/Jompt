# SPESIFIKASI REPLIKA — Ridgeline 142 (#858, SiteInspire, batch 172)

## 1. IDENTITAS
- Situs: Ridgeline 142 — https://ridgeline142.example → https://ridgeline142.example
- Nomor: #858 (fase 2 SiteInspire)
- Folder: `siteinspire/Ridgeline 142/`
- Judul tab homepage: "Non Alcoholic Drinks | Distilled Non Alcoholic Spirits | Ridgeline 142 | Ridgeline 142"

## 2. RINGKASAN
Ridgeline 142 adalah distilled non-alcoholic spirit (Diageo) — homepage H1 "Yeah, it's a drink.", promo bar Black Friday, 4 produk bestseller @ $31.99, hero video yang visualnya polos peach tanpa gambar, persegi putih kosong besar di bawah "SOLVING…", modal newsletter spontan, dialog cookie tengah yang tidak di-dismiss. Kelima sub-halaman (/pricing, /about, /blog, /contact, /careers) semuanya redirect ke /en-us/404. TANPA testimoni. TANPA iframe.

## 3. STRUKTUR NAVIGASI
- Header: logo "Ridgeline 142"; label navigasi tidak tercatat di laporan — build memakai navigasi replika sendiri ke enam halaman.
- Promo bar atas: "BLACK FRIDAY: Get 20% off entire purchase with code BFCM2026 at checkout!" dan "Free Shipping on 2+ Bottles" + kontrol Previous/Next.
- Footer: dark-green, "Ridgeline 142", "OUR STORY", "CONTACT Ridgeline 142", Instagram/Facebook/Pinterest, "Compliance Footer", "© DIAGEO 2026".

## 4. WARNA & TIPOGRAFI
- Warna (terminal, token CSS): #154734 (hijau gelap), #091c14, #ffcd00, #e3e48d, #fdd086 (peach), #7fb111, #fff, #000.
- Font (terminal): brCandor, fsNeruda, mollieGlaston.
- Ukuran teks (terminal): font-size tersering .875em, 1.5rem, 2.5rem, 2rem, 1.25rem; H1 type-display-l mollieGlaston, font-size var(--fontSize-4xlrg), line-height 90%; radius .3125rem/.375rem/2px/4px/8px/9999px; breakpoint min-width 360/630/768/1024/1440/1920 px; prefers-reduced-motion: reduce ada (1 aturan).
- Durasi/easing (terminal): --animation-fast .1s; duration classes .1s/.2s/.3s/1s/1.2s; accordion-down/up .2s ease-out; fade-in-up 1.2s ease-in-out forwards; fade-in-up-5 1.2s ease-in-out forwards; fade-in-up-10 1s cubic-bezier(0,0,0,1) forwards; marquee-animation 15s linear infinite; spin 1s linear infinite; pulse 2s cubic-bezier(.4,0,.6,1) infinite; easing tersering cubic-bezier(.4,0,.2,1).

## 5. URUTAN SECTION HOMEPAGE
1. Promo bar (Black Friday + Free Shipping).
2. Hero: H1 "Yeah, it's a drink." (hero video polos peach).
3. "THE WORLD'S FIRST DISTILLED NON-ALCOHOLIC SPIRIT".
4. "SOLVING THE DILEMMA OF WHAT TO DRINK WHEN YOU'RE NOT DRINKING" + persegi putih kosong besar.
5. "SHOP OUR BESTSELLERS": Garden 108, Grove 42, Spice 94, Ridgeline 142 Palomar — masing-masing $31.99.
6. "EASY ALTERNATIVES TO YOUR FAVOURITE COCKTAILS".
7. "WHY NOT TRY THESE RECIPES".
8. "FOLLOW US ON INSTAGRAM".
9. "OUR STORY".
10. "JOIN THE Ridgeline 142 WORLD".
11. "DISCOVER MORE FROM Ridgeline 142".
12. "THE Ridgeline 142 WORLD".
13. Footer (+ "Compliance Footer").

## 6. HARGA & STATISTIK
- Harga homepage: Garden 108 $31.99; Grove 42 $31.99; Spice 94 $31.99; Ridgeline 142 Palomar $31.99. Tidak ada harga lain di homepage.
- Promo: Black Friday 20% off seluruh pembelian dengan kode BFCM2026; Free Shipping untuk 2+ botol; newsletter "Sign up for 10% off your first purchase".
- Stats: tidak ada statistik angka yang tercatat.

## 7. DETAIL HOMEPAGE
- H1: 1 — "Yeah, it's a drink." (raw HTML: class type-display-l, max-w 23.3125rem md / 54.125rem xl — sama dengan observasi browser).
- H2: "THE WORLD'S FIRST DISTILLED NON-ALCOHOLIC SPIRIT"; "SOLVING THE DILEMMA OF WHAT TO DRINK WHEN YOU'RE NOT DRINKING"; "SHOP OUR BESTSELLERS"; "GARDEN 108"; "GROVE 42"; "SPICE 94"; "Ridgeline 142 PALOMAR"; "EASY ALTERNATIVES TO YOUR FAVOURITE COCKTAILS"; "WHY NOT TRY THESE RECIPES"; "FOLLOW US ON INSTAGRAM"; "OUR STORY"; "JOIN THE Ridgeline 142 WORLD"; "DISCOVER MORE FROM Ridgeline 142"; "THE Ridgeline 142 WORLD"; "Compliance Footer".
- Loading/blank: (1) saat load pertama, 1 gambar HTML pending (24×24 px). (2) Di bawah heading "SOLVING…" ada persegi putih kosong besar (rounded) selebar sebagian besar viewport, bertahan di dua langkah scroll 0,7-layar, tanpa gambar/video/teks. (3) Modal newsletter muncul spontan saat scroll — "Sign up for 10% off your first purchase" — gambar kirinya awalnya pending/kosong (408×824 px) sebelum gambar botol Grove 42 tampil. Modal + dialog cookie lalu memblokir tengah halaman; scroll lanjutan tidak memajukan halaman di belakangnya; background tampak kembali ke area hero. Footer hanya terlihat sebagian secara visual.
- Animasi/gerakan: tidak ada gerakan yang terlihat antar still screenshot. Promo bar punya kontrol slide tapi menampilkan pesan Black Friday yang sama sepanjang waktu; hero video tidak menunjukkan gerakan atau imagery yang terlihat.
- Cookie banner: HADIR, TIDAK di-dismiss. Dialog tengah (bukan strip bawah), heading "Our Use of Cookies", tombol "Manage cookies", "Allow All", "Close". Teks lengkap dibangun di halaman. Tidak terlihat di tampilan atas pertama atau setelah reload; muncul saat scroll dan di halaman 404, menutupi tengah halaman termasuk sebagian hero dan heading produk.
- Video/iframe: satu elemen video hero terdaftar ("Yeah, it's a drink.", kontrol Pause dan Unmute). TIDAK ada iframe. Secara visual, hero di setiap screenshot polos peach pucat dengan teks putih dan tanpa botol/orang/gambar bergerak yang terlihat, teks kontras rendah.

## §8A DURASI & EASING (ANIMASI TERUKUR)
| No | Elemen | Durasi | Easing | Status |
| 1 | Promo bar rotating | tidak tercatat (rotasi tidak terverifikasi) | tidak tercatat | terverifikasi |
| 2 | Hero video polos peach | hero video tampil polos peach tanpa gambar/gerakan (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 3 | Persegi putih kosong di bawah "SOLVING…" | area kosong besar bertahan 2 langkah scroll (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 4 | Gambar modal newsletter pending lalu tampil | gambar pending (408×824 px) lalu tampil (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 5 | 1 gambar HTML pending saat load pertama | 1 gambar pending (24×24 px) (terverifikasi observasi) | tidak tercatat | terverifikasi |
| 6 | marquee-animation | 15s (terukur di CSS) | linear infinite | terverifikasi |
| 7 | fade-in-up | 1.2s (terukur di CSS) | ease-in-out forwards | terverifikasi |
| 8 | fade-in-up-10 | 1s (terukur di CSS) | cubic-bezier(0,0,0,1) forwards | terverifikasi |
| 9 | accordion-down / accordion-up | .2s (terukur di CSS) | ease-out | terverifikasi |
| 10 | spin / pulse | 1s / 2s (terukur di CSS) | linear infinite / cubic-bezier(.4,0,.6,1) infinite | terverifikasi |

## 8. KOMPONEN & INTERAKSI
- Tidak ada gerakan yang teramati — script tidak menganimasikan apa pun.
- Dialog cookie dan modal newsletter TIDAK di-dismiss saat observasi — tombol tidak berfungsi di build; modal ditampilkan sebagai panel statis yang tidak memblokir scroll.
- Semua gambar/video sebagai panel/teks berlabel (bukan &lt;img&gt;/&lt;video&gt;).

## 9. SUBPAGE
- /pricing — redirect ke /en-us/404. Interim: https://ridgeline142.example (blank pale-peach, title "Ridgeline 142 - Ridgeline 142", tanpa konten) → final https://ridgeline142.example Title 404: "Oops Page Not Found | Ridgeline 142". H1 "ERROR 404"; H2 lain hanya "Compliance Footer". Teks "Oops, it looks like the page you were looking for is no longer here." + tombol "BACK TO HOMEPAGE". Tanpa harga. Video/iframe tidak ada. Cookie banner hadir di halaman 404 juga, TIDAK di-dismiss, menutupi tengah halaman. 1 gambar HTML ter-decode.
- /about — redirect ke /en-us/404 (pola sama; interim blank, title "Ridgeline 142 - Ridgeline 142"). Tanpa konten about.
- /blog — redirect ke /en-us/404 (sudah di halaman 404 saat capture pertama). Tanpa konten blog.
- /contact — redirect ke /en-us/404 (pola sama; interim blank, title "Ridgeline 142 - Ridgeline 142"). Tanpa konten contact.
- /careers — redirect ke /en-us/404 (pola sama; interim blank pale-peach + dialog cookie, title "Ridgeline 142 - Ridgeline 142"). Tanpa konten careers.

## 10. FOOTER
- Lihat §3.

## 11. ALUR PENGGUNA
- Homepage live; kelima sub-halaman redirect ke /en-us/404.

## 12. YANG BELUM PASTI
- Literal "USD" di HTML mentah: 5 kali, semuanya di data produk JSON (currencyCode "USD", harga 31.99) — BUKAN copy terlihat. Harga di build ditulis "$31.99" seperti yang teramati; literal "USD" dicatat di sini per keputusan Jo 26 Nov 2026.
- 0 &lt;video&gt; di HTML mentah — observasi browser mendaftarkan satu elemen video hero (kemungkinan di-inject JS); TIDAK dibangun sebagai video, menunggu verifikasi Moy. 25 &lt;img&gt;; 0 iframe.
- Isi resep/artikel di bawah "EASY ALTERNATIVES…", "WHY NOT TRY THESE RECIPES", "FOLLOW US ON INSTAGRAM", "DISCOVER MORE FROM Ridgeline 142", "THE Ridgeline 142 WORLD" tidak tercatat di laporan — hanya heading yang dibangun.
- H1 counts: 1/1/1/1/1/1 (index/pricing/about/blog/contact/careers).
- §8A counts: 10 baris (10V/0B/0X); sel Durasi/Easing terisi: 14.
