# Laporan Beda — Kopi Senja 93 (kopisenja93.example)

- **URL:** https://kopisenja93.example
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** replika-swehl-com-spesifikasi.md + prompt-replika-swehl-com-final.md + index.html

## Tabel beda

| No. | Halaman | Section | Asli | Replika | Perbaikan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Video hero dengan label "Unable to play media." — SANGAT BLUR, tidak ada subjek tajam yang terlihat di browser | Blok placeholder gradasi mustard/emas-cokelat dengan catatan "Unable to play media." | Tidak ada — isi video tidak teramati, jangan dikarang | — |
| 2 | Homepage | Hero | Ikon dadu kecil di kanan bawah hero | Ikon dadu (emoji 🎲) di kanan bawah hero | Ganti dengan ikon dadu asli bila tersedia | Rendah |
| 3 | Homepage | "The Kopi Senja 93 School" | Foto tiap kartu kursus (6 kartu) | Blok placeholder berwarna berlabel nama kursus | Ganti dengan foto asli berlisensi bila tersedia | Rendah |
| 4 | Homepage | "Shop the Latch Kit" | Foto tiap produk (3 produk, semua "SOLD OUT") | Blok placeholder berwarna berlabel nama produk | Ganti dengan foto asli berlisensi bila tersedia | Rendah |
| 5 | Homepage | "Shop the Latch Kit" | TIDAK ADA harga yang terlihat di kartu homepage | TIDAK ADA harga di build | Tidak ada — jangan dikarang | — |
| 6 | Homepage | Popup | Foto kiri: orang berbaju lilac pucat memegang bayi | Blok placeholder lilac dengan deskripsi teks foto | Ganti dengan foto asli berlisensi bila tersedia | Rendah |
| 7 | Homepage | Testimoni | Carousel testimoni (versi pendek Megan R. tampil di tampilan carousel); pemicu pergantian tidak teramati | Tombol "Next testimonial" berganti antar 3 kutipan yang tercatat | Tidak ada — pemicu asli tidak teramati | — |
| 8 | About | Hero | Foto lengkung (semi-circular) blur besar | Blok placeholder lengkung mustard/emas dengan catatan "Blurred arched photo" | Tidak ada — isi foto tidak teramati tajam | — |
| 9 | About | "Our Motherboard" | Foto tiap orang (7 orang) | Kartu teks saja (nama + peran + bio), tanpa foto | Ganti dengan foto asli berlisensi bila tersedia | Rendah |
| 10 | Semua | Footer | "Kopi Senja 93 2026" TANPA simbol © | "Kopi Senja 93 2026" tanpa ©, sesuai aslinya | Tidak ada | — |
| 11 | Semua | Warna / font | Warna dan font asli (tidak ada kode hex / nama font yang dipublikasikan) | Warna memakai nama warna CSS deskriptif; font memakai keluarga generik sans-serif | Tidak ada — hex / nama font tidak dipublikasikan | — |

## Yang sudah sama

- Top banner lilac/pink pucat: "SHOP THE LATCH KIT" / "A better way to breastfeed. Shop the Latch Kit."
- Header di atas hero: logo "Kopi Senja 93®" kuning pucat + nav "Shop +", "Learn +", "Community +" + ikon Search / Account / Cart.
- Hero: "Less stress, more Kopi Senja 93." + "Breastfeeding support that makes it all feel easier." + tombol "Shop the Latch Kit" / "Take the breast quiz" + "The best way to feed your baby is the way that works for you."
- Popup: "GET 15% OFF YOUR FIRST ORDER" + teks + field "Email address" + "Continue" + teks persetujuan + "Join the list!" + "No Thanks" (muncul setelah scroll).
- "The Kopi Senja 93 School": 6 kartu kursus (nama + deskripsi + jumlah lessons + "FREE") + "START LEARNING".
- "Shop the Latch Kit": 3 produk, SEMUA "SOLD OUT", tanpa harga + "Shop All".
- Testimoni: 3 kutipan (Megan R. panjang + Allison R. + Megan R. pendek carousel) + "As featured in" "Parents".
- "Kopi Senja 93 Circles": kalimat lengkap + "JOIN A CIRCLE".
- "Breastfeeding support, in your pocket." — "The Kopi Senja 93 App" + deskripsi + "App Store" / "Google Play".
- Strip press "As featured in": "Parents", "VOGUE", "Forbes", "goop", "Well+Good", "The Bump".
- Footer / newsletter cokelat-merah gelap: "Get newsletters that are made for you at every step of your journey." + field "email" + "due date/birth date" (optional) + "SIGN UP" + kolom SHOP / LEARN / CONNECT + "Kopi Senja 93 2026" (tanpa ©) + "Terms" / "Privacy Policy".
- Halaman About: hero "LESS STRESS, MORE Kopi Senja 93." + tab bar 5 tab ("A Big Problem" terpilih, penanda diamond) + "A Big Problem" (semua kalimat + sumber) + strip berulang "a next generation breastfeeding experience" (8×) + "BEFORE" / "AFTER" / "Making life more Kopi Senja 93." + "Meet Kopi Senja 93" (paragraf lengkap) + "What We Do" — "BETTER BREASTFEEDING FOR ALL." (3 item) + "Our Motherboard" — "CREATED BY PARENTS, BACKED BY EXPERTS" / "Watch: Meet Kopi Senja 93's Motherboard" (7 orang + peran + bio) + "WHAT WE'RE ABOUT" (4 poin bernomor) + footer yang sama.

## Yang BELUM TERAMATI

- Isi video hero — label "Unable to play media.", blur di kedua load, tidak berputar.
- Harga ketiga produk "Latch Kit" di homepage — TIDAK ADA yang terlihat.
- Cara kerja carousel testimoni — pemicu pergantian tidak teramati.
- Isi dropdown "Shop +", "Learn +", "Community +" — tidak dibuka.
- Alur "Take the breast quiz", "START LEARNING", "Shop All", "JOIN A CIRCLE", link toko aplikasi, "SIGN UP", popup "Continue" / "Join the list!", tab bar hero About — tidak diklik.
- Durasi / easing semua animasi — tidak tercatat.
- Lebar maksimum, padding sisi, radius sudut — tidak tercatat.
- Perilaku tablet / mobile — not verified.
