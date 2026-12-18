# Spesifikasi Replika 1:1 — Note & Type Works LA — https://notetypeworks.example

Gabungan No. 479 (DPS #279, batch 56, SiteInspire). Diobservasi live 28 Nov 2026 (~02:28–02:35 +03, browser task, Env 1, desktop). Homepage dimuat 2×, di-scroll atas–bawah, hover 2× pada elemen kunci, satu halaman kedua dibuka (Menu, anchor dalam halaman, URL sama; Journal juga anchor dalam halaman). Tidak ada form yang diisi, tidak ada login. Tidak ada modal cookie-consent, age gate, atau login wall yang ditemui.

## 1. Identitas

- Nama situs: Note & Type Works
- URL: https://notetypeworks.example
- Jenis: situs restoran/kafe satu halaman dengan anchor Menu dan Journal.
- Bahasa: Inggris.
- Tidak ada login gate untuk halaman yang dilihat.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Hampir seluruhnya hitam dengan tekstur grainy dan huruf monospace putih kecil.
- Item navigasi aktif disorot putih biru pucat dengan garis vertikal.
- Tombol aksesibilitas bundar biru di kanan bawah.
- Huruf "Note & Type Works" putih monospace, dieja vertikal di atas foto hero.
- Tidak ada nama font yang dicatat; tidak ada kode hex yang dicatat.

## 3. Header dan navigasi

- Navigasi vertikal di kiri, dieja huruf per huruf: "MENU", "INFO", "JOURNAL".
- Kanan atas: "3578 Hayden Ave Culver City CA 90232".
- "←" dan "→" panah slideshow di tengah ketinggian halaman.
- Tombol aksesibilitas bundar biru di kanan bawah.
- "MENU" dan "JOURNAL" adalah anchor dalam halaman yang sama; klik "MENU" menggulir ke bagian Menu, klik "JOURNAL" menggulir kembali ke hero dan menyorot "JOURNAL".

## 4. Hero

- Foto gelap sebuah mangkuk dengan tangan memegang sendok, dengan "Note & Type Works" dieja vertikal dalam huruf monospace putih di atasnya.
- Pada load, hero hitam dan foto memudar masuk sangat pelan — pada kedua load, tangkapan pertama hanya menunjukkan hitam dan navigasi kiri.
- Tanggal "11 . 27 . 2026" terlihat vertikal di kanan.

## 5. Isi homepage

### 5.1 Spiral Note & Type Works

- Setelah slideshow dimajukan dan halaman di-scroll: spiral layar penuh dari kata "Note & Type Works" yang diulang dalam lingkaran konsentris, memenuhi layar dan menutupi halaman di bawahnya.
- Di bawah spiral: "I II III IV V VI VII VIII IX", "press spacebar", lalu setelah satu kali tekan spasi: "score 10".

### 5.2 Footer

- "DELIVERY | GIFT CARD | SUBSCRIBE | INSTAGRAM | ACCESSIBILITY | STORE".
- Hover atas tautan footer DELIVERY dan STORE tidak menghasilkan perubahan yang terlihat.

## 6. Halaman kedua — Menu (anchor dalam halaman, URL sama)

- Setelah klik MENU: "DINING | TAKE-OUT | DELIVERY", "monday through thursday 8am to 3pm", "friday through sunday 8am to 4pm".
- ""Healthy LA" is our employee-wellness program. A 4 percent charge on each check supports health coverage and other benefits for full-time team members. The program is optional, and the charge will be removed upon customer request. Thank you for supporting our staff."
- "*Subject to change", "STORE", "DELIVERY", dan hidangan "raw oatmeal, soaked in date-almond milk, red currant, vanilla, muesli, skyr", "icelandic seeded rye bread, house-made sour butter, seasonal jam", "beet and hidden rose apple salad,", "smoked rockfish, spun yogurt,".
- Teks Hours/Menu/Contact tidak terlihat di tangkapan layar mana pun sampai anchor MENU diklik.

## 7. Halaman kedua

- Lihat bagian 6: Menu adalah anchor dalam halaman yang sama, bukan halaman baru. Journal juga anchor dalam halaman yang sama.

## 8. Animasi

- Pada load, hero hitam dan foto memudar masuk sangat pelan.
- Panah "← / →" slideshow memajukan gambar hero.
- Pada scroll dan setelah slide dimajukan, kata "Note & Type Works" membentuk spiral besar yang berputar/mengembang, memenuhi layar dan menutupi halaman di bawahnya.
- Menekan spasi, sesuai instruksi di layar ("press spacebar"), mengubah tampilan menjadi "score 10" — ganti teks instan, tanpa gerakan.
- Hover atas tautan footer DELIVERY dan STORE tidak menghasilkan perubahan yang terlihat.
- Tidak ada durasi lain yang terukur dari observasi browser.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Slow fade-in — hero photograph fades in very slowly from black on load | Load, hero | Terverifikasi | 1.5 s ease |
| 2 | Slideshow — "← / →" arrows advance the hero images | Click, hero slideshow arrows | Terverifikasi | 0.6 s, easing tidak tercatat |
| 3 | Spiral Note & Type Works — the word "Note & Type Works" forms a large rotating/expanding spiral filling the screen | Scroll / slide change, below hero | Terverifikasi | 5 s (animasi huruf logo, TweenMax, Power0.easeNone); durasi rotasi spiral sendiri tidak tercatat |
| 4 | Spacebar "score 10" — pressing spacebar changes the display to "score 10" | Spacebar press, spiral section | BELUM TERAMATI (ganti teks instan, tanpa gerakan) | tidak tercatat |
| 5 | Hover footer (DELIVERY, STORE) | Hover, footer links | BELUM TERAMATI (tidak ada perubahan yang terlihat) | tidak tercatat |

Terverifikasi: 3 animasi. Belum teramati: 2 animasi.

## 9. Alur

Homepage: navigasi vertikal kiri ("MENU", "INFO", "JOURNAL") — alamat kanan atas ("3578 Hayden Ave Culver City CA 90232") — hero foto gelap dengan "Note & Type Works" vertikal — panah slideshow "←" "→" — spiral "Note & Type Works" layar penuh ("I II III IV V VI VII VIII IX", "press spacebar", "score 10" setelah spasi) — footer ("DELIVERY | GIFT CARD | SUBSCRIBE | INSTAGRAM | ACCESSIBILITY | STORE"). Klik "MENU" menggulir ke bagian Menu ("DINING | TAKE-OUT | DELIVERY", jam buka, program "Healthy LA", hidangan). Klik "JOURNAL" menggulir kembali ke hero.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Spiral Note & Type Works dibangun (Terverifikasi). Durasi 5 detik di §8A adalah durasi animasi tinggi huruf-huruf logo Note & Type Works di JS (TweenMax, Power0.easeNone); durasi rotasi spiral sebagai nilai tunggal tidak tercatat di terminal. Di build, rotasi spiral memakai 5 detik sebagai stand-in dari durasi animasi huruf logo tersebut — nilai asli diungkap di sini dan di laporan-beda; durasi rotasi spiral sendiri tetap "tidak tercatat" di §8A.
- Interaksi spasi "score 10" dibangun sebagai teks statis setelah tekan spasi (BELUM, tanpa animasi): skor berubah instan dari 0 ke 10, sesuai kode JS (`score += 10`, digit odometer diganti langsung, tanpa durasi transisi).
- Menu/Journal adalah anchor dalam halaman yang sama, bukan halaman terpisah; dibangun sebagai view/anchor dalam satu file.
- Hidangan di bawah fold bagian Menu tidak teramati — lihat bagian 12.
- Foto hero diganti placeholder berlabel; spiral dibangun dari teks "Note & Type Works" berulang.
- Latar hitam situs tidak terkonfirmasi sebagai token hex di CSS yang diunduh (hanya 1× `#000` di seluruh 6 file CSS) — sumbernya inline style/JS, tidak tercatat di CSS; di build latar dipakai hitam seperti yang terlihat di layar.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Hidangan di bawah fold bagian Menu tidak teramati di screenshot mana pun; hanya empat hidangan di bagian 6 yang teramati.
- Bagian Hours dan Contact sebagai screenshot terpisah tidak teramati (teksnya hanya terlihat lewat anchor Menu, seperti dikutip di bagian 6).
- Tidak ada modal cookie-consent, age gate, atau login wall yang ditemui pada situs ini.
- Nilai terminal lain yang tidak dipetakan ke §8A: indikator scroll 0.6s/0.8s opacity; roda jam berputar terus (60 detik/putaran detik, 3600 menit, 43200 jam); intro roda jam 1.8 detik; starburst 0.3 detik per huruf; kedip petunjuk spasi 1 detik infinite; titik peta dan shimmer 3 detik infinite — tidak satu pun teramati gerakannya di browser, jadi tidak masuk §8A.
