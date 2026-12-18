# SPESIFIKASI REPLIKA — Studio Vesper Craft

- URL: https://studiovespercraft.example
- Jenis situs: portfolio front-end developer — hub 3D
- Tanggal observasi: 26 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Studio Vesper Craft
- URL: https://studiovespercraft.example
- Jenis situs: portfolio front-end developer — hub 3D (bukan halaman panjang konvensional)
- Tanggal observasi: 26 Nov 2026 ~21:59–22:18 +03; homepage dibuka, di-reload sekali, di-scroll section demi section; keempat space dibuka dari navigasi; kelima path standar dicek langsung — observasi visual live desktop oleh Agot sendiri via browser
- Judul halaman: "Studio Vesper Craft — Front-end Developer in Hoshigawa"

## §2. PETA SITUS

Homepage adalah satu viewport: hub 3D dengan kubus beton. Empat space dicapai dari navigasi bawah: /about-me, /works, /gen-art, /contact. /pricing, /about, /blog, /careers 404 dengan template yang sama.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / | Termuat — hub 3D satu viewport |
| About Me | /about-me | Termuat (dari navigasi bawah) |
| Works | /works | Termuat (dari navigasi bawah) |
| Generative Art | /gen-art | Termuat (dari navigasi bawah) |
| Contact | /contact | Termuat (dari navigasi bawah dan langsung) |
| Pricing | /pricing | 404 (judul "404 — Studio Vesper Craft") |
| About | /about | 404 (halaman About yang sebenarnya adalah /about-me) |
| Blog | /blog | 404 |
| Careers | /careers | 404 |

- Tidak ada redirect yang teramati di kelima path standar.
- Tidak ada banner cookie yang muncul di titik mana pun; tidak ada penerimaan cookie.
- Switch bahasa EN/JP/RU tidak dibuka.

## §3. PALET WARNA

Hex adalah perkiraan visual, bukan nilai dari stylesheet.

| Warna | Perkiraan hex | Dipakai di |
|---|---|---|
| Charcoal hampir hitam | #141414 | Latar seluruh situs |
| Beton abu-abu hangat pucat berbintik | #C9C4B8 | Kubus, slab, pedestal, bingkai |
| Putih / abu-abu muda | #EDEDE8 | Teks |
| Pink | #E86A9B | Layar generative-art (grid pink) |
| Biru/ungu | #6A8FE8 | Layar generative-art (pola lingkaran) |

## §4. TIPOGRAFI

- Sans-serif condensed/grotesque, sebagian besar uppercase, heading display sangat besar, label uppercase kecil dengan tracking lebar, teks isi polos kecil.
- Nama font tidak terverifikasi dari halaman; tidak ada kode hex warna yang ditampilkan — hex adalah perkiraan visual.

## §5. LAYOUT UMUM

- Satu viewport pada satu waktu, objek 3D di tengah, header fixed dan navigasi bawah, area besar ruang gelap yang kosong; sub-halaman adalah scene 3D scrolling tunggal, bukan section teks bertumpuk.
- Header fixed: "Studio Vesper Craft" kiri; "EN JP RU" kanan, EN aktif. Tepi kiri jam live; tepi kanan "HOSHIGAWA, JP".
- Tidak ada video autoplay yang terlihat.

## §6. URUTAN SECTION PER HALAMAN

Homepage (satu viewport): header fixed; baris intro "Studio Vesper Craft", "BASED IN HOSHIGAWA", "FRONT-END", "DEVELOPER", "SCROLL TO START ↓"; kubus beton besar di tengah dengan sisi berlabel "01 / ABOUT ME", "02 / WORKS", "03 / GEN.ART", "04 / CONTACT"; navigasi bawah fixed dengan baris "SELECT A SPACE TO ENTER". Scroll/PageDown berulang (sekitar 12 kali tekan) hanya memutar kubus perlahan; posisi scroll dokumen tetap di 19 dan tidak ada footer atau section lanjutan yang pernah muncul.
/about-me: heading "ABOUT ME", tagline "A person behind the code.", lima panel di atas slab beton: "01 WHO I AM", "02 WHAT I DO", "03 WHAT I WORK WITH", "04 HOW I WORK", "05 HOW WE CAN WORK TOGETHER"; penutup "GOT A PROJECT IN MIND?" / "GET IN TOUCH" dan tautan "VIEW WORKS ↗".
/works: heading "WORKS", "Selected works.", lima kartu slab beton besar: HANAMI (2025), VRL MAGAZINE (2024), VOLTAGATTO (2025), RYO ASAKURA (2023), KITELINE (2024).
/gen-art: heading "GENERATIVE ART", "Code and motion.", "SCROLL TO EXPLORE ↓", "SELECT A MONITOR ↑"; lima monitor CRT di atas pedestal beton di dalam bingkai beton: "01 ARCHAIC PATTERNS", "02 TRUCHET TRIBUTE", "03 CROSSING", "04 TRANSITIONS", "05 ABYSS".
/contact: heading "CONTACT", "GET IN TOUCH.", "For projects, collaborations, or anything else.", tautan "EMAIL ↗", "TELEGRAM ↗", "LINKEDIN ↗", "OR SCROLL TO SEND A MESSAGE ↓", form bertahap "01 — 04" (hanya langkah NAME yang teramati).
Halaman 404 (identik untuk /pricing, /about, /blog, /careers): latar hitam, kubus beton dengan "404" digital yang menyala di sisi depannya, heading "PAGE NOT FOUND", teks "This space could not be found.", tautan "RETURN HOME".

## §7. PER SECTION

- Loader: layar gelap penuh, "Studio Vesper Craft" kiri atas, label stage di tengah dan persentase: "01 / CONCRETE AND LIGHT" di 0%, "03 / TEXTS" di 6%, 44%, 68–73%, 98%. Maju perlahan selama beberapa menit menunggu.
- About Me: "I'm Studio Vesper Craft — a front-end developer from Russia, currently living in Hoshigawa, Japan."; "I turn Figma designs into fast, responsive websites."; "I've been writing code for 7 years. For the past 4 of those, I have been focused on front-end development."; "I speak 3 languages: Russian, English and Japanese."; "I have completed 20+ projects and launched 15 of them into production."; "I've also worked in 2 cities — Arvanis and Hoshigawa."; "My work has received 4 awards."; kutipan "I like to dig into the details and do things right: code should be readable, and the interface should just work — on any device."; stack "TypeScript, JavaScript, React, Vue, Nuxt, Next.js, GSAP, Three.js, Node.js, PostgreSQL, Docker, Git, Figma"; proses "01 Concept → 02 Design → 03 Code → 04 Testing and launch".
- Works: HANAMI — "An e-commerce experience for a Japanese beauty brand." / "A store where the texture of the product is felt in every interaction." / "Website of the Day" di Sitehonors; VRL MAGAZINE — "An interactive fashion magazine." / "Honorable Mention"; VOLTAGATTO — "An e-commerce experience for electric motorcycles." / "Honorable Mention"; RYO ASAKURA — "A portfolio for a Japanese architect." / "Honorable Mention"; KITELINE — "A website for a design education project." / "Website of the Day". Setiap kartu punya tautan "VIEW PROJECT ↗" dan gambar proyek landscape di atas captionnya.
- Gen-art: lima monitor dengan pola generatif beranimasi (grid pink, blob pelangi, pola lingkaran biru/ungu, pola titik gelap).
- Contact: form bertahap "01 — 04", "NAME", placeholder "Your name", field nama wajib, tombol "NEXT". Tidak ada yang diketik atau dikirim.

## §8. KOMPONEN & INTERAKSI

- Header fixed + jam live + navigasi bawah fixed (empat space).
- Kubus homepage berputar saat scroll; transisi slab saat masuk space; panel/kartu meluncur masuk saat scroll.
- Form kontak bertahap (hanya langkah 1 teramati).
- Tautan "VIEW PROJECT ↗" tidak diklik; URL proyek eksternal tidak diketahui.
- Tautan EMAIL / TELEGRAM / LINKEDIN tidak diklik; tidak ada alamat email atau handle yang ditampilkan sebagai teks.

## §9. ALUR

- Homepage hub → klik navigasi bawah → space (about-me / works / gen-art / contact) → kembali via navigasi bawah.
- Path standar /pricing, /about, /blog, /careers → halaman 404 yang sama; /contact termuat langsung.
- "RETURN HOME" di 404 diklik sekali di /careers: kilasan loader singkat, tapi setelah 10 detik halaman tetap 404.

## §10. RESPONSIF

- Layout mobile/tablet tidak terverifikasi (desktop saja).
- Replika memakai layout responsif dasar.

## §11. YANG TIDAK ADA

- Tidak ada harga, mata uang, tarif, biaya atau penyebutan pembayaran di mana pun.
- Tidak ada video autoplay, carousel yang maju otomatis, atau pop-up.
- Tidak ada banner cookie.

## §12. YANG BELUM PASTI

- Nama font dan kode hex warna persis tidak terverifikasi (perkiraan visual).
- Panel About Me 04–05 hanya dibaca di lapisan teks halaman; kartu Works VRL MAGAZINE dan RYO ASAKURA hanya sekilas di tepi layar; label pedestal "05 ABYSS" diambil dari tombolnya; langkah form kontak 02–04 tidak terverifikasi.
- Durasi animasi apa pun tidak ditiming.
- Versi bahasa Rusia dan Jepang dari teks Works ada di lapisan teks halaman tapi tidak dilihat.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Loader gelap layar penuh + label stage + counter persentase | Page load | Loader menampilkan "Studio Vesper Craft" kiri atas, label stage di tengah ("01 / CONCRETE AND LIGHT" di 0%, "03 / TEXTS" di 6%, 44%, 68–73%, 98%) — di replika diganti loader JS yang memudar | sweep 2.6s ease-in-out infinite (scene-loader__line:after); leave 0.36s (scene-loader-leave-active, CSS) | V |
| 2 | Kubus homepage berputar halus saat scroll | Scroll | Scroll/PageDown memutar kubus beton perlahan; posisi scroll dokumen tetap di 19 — di replika kubus diganti panel berlabel + rotasi CSS saat scroll | tidak tercatat | V |
| 3 | Transisi kamera/slab saat memasuki tiap space | Klik navigasi bawah | Slab beton penuh sempat mengisi layar saat masuk ke space — di replika diganti fade section | 0.35s (section-page + section-backdrop, opacity, CSS); leave 0.2s ease (page-motion-leave-active, CSS) | V |
| 4 | Panel About meluncur/miring masuk saat scroll | Scroll | Panel 01–03 ditahan di layar dan tampak meluncur masuk — di replika diganti reveal fade saat scroll | tidak tercatat | V |
| 5 | Kartu Works meluncur/miring masuk saat scroll | Scroll | Kartu HANAMI, Voltagatto dan Kiteline ditahan penuh di layar dan tampak meluncur masuk — di replika diganti reveal fade saat scroll | tidak tercatat | V |
| 6 | Jam live berdetak tiap detik | Page load | Jam di tepi kiri terlihat berdetak (mis. "22:05:21") — di replika jam JS zona UTC+9 berdetak tiap detik | tidak tercatat | V |
| 7 | Pola layar generative-art berubah antar tampilan | Page load | Layar monitor menampilkan pola generatif beranimasi (grid pink, blob pelangi, pola lingkaran biru/ungu, pola titik gelap) — di replika diganti panel berlabel statis + CSS | tidak tercatat | V |
| 8 | Garis lingkaran kecil mengikuti pointer | Hover | Lingkaran kecil mengikuti pointer di dekat navigasi bawah — di replika tidak direplikasi (kursor default) | tidak tercatat | V |
| 9 | Switch bahasa EN/JP/RU | Klik | Switch bahasa tidak diklik/dibuka; versi Rusia dan Jepang dari teks Works ada di lapisan teks halaman tapi tidak dilihat | 0.2s (language-switcher__item, color, CSS) | B |
| 10 | Tautan "VIEW PROJECT ↗" | Klik | Tautan "VIEW PROJECT ↗" mana pun tidak diklik; URL proyek eksternal tidak diketahui | tidak tercatat | B |
| 11 | Tombol monitor generative-art | Klik | Tombol monitor mana pun tidak diklik/diuji | tidak tercatat | B |
| 12 | Tautan EMAIL / TELEGRAM / LINKEDIN | Klik | Tautan tidak diklik; tidak ada alamat email atau handle yang ditampilkan sebagai teks | tidak tercatat | B |
| 13 | "VIEW WORKS ↗" di About Me | Klik | Tautan tidak diklik/diuji | tidak tercatat | B |
| 14 | Panel About Me 04–05 selengkapnya | Scroll | Panel 04–05 hanya dibaca di lapisan teks halaman; scroll melewati panel 03 kembali ke hub homepage | tidak tercatat | B |
| 15 | Kartu Works VRL MAGAZINE / RYO ASAKURA selengkapnya | Scroll | Kedua kartu hanya sekilas di tepi layar saat scroll; teks lengkap diambil dari lapisan teks halaman | tidak tercatat | B |
| 16 | Label pedestal "05 ABYSS" | Scroll | Label pedestal tidak terbaca jelas; nama diambil dari tombolnya | tidak tercatat | B |
| 17 | Langkah form kontak 02–04 | Klik | Langkah 02–04 butuh memasukkan data; tidak terverifikasi | 0.14s linear (contact-form__dynamic); kirim 0.32s (contact-form__send-code); shake 0.3s ease-in-out (contact-invalid-shake, CSS) | B |
| 18 | Efek hover | Hover | Efek hover tidak diuji | 0.2s (transition umum, mis. language-switcher__item color, CSS) | B |
| 19 | Tautan "RETURN HOME" di halaman 404 | Klik | Diklik sekali di /careers: kilasan loader singkat, tapi setelah 10 detik halaman tetap 404 — tidak bernavigasi di sesi itu | 0.2s ease (page-motion-leave-active); kubus 404 0.26s ease-in (error-page__cube, CSS) | B |
| 20 | Durasi animasi | Page load | Durasi animasi tidak ditiming | tidak tercatat | B |
| 21 | Video autoplay | Page load | TIDAK ADA video autoplay yang terlihat | tidak tercatat | X |
| 22 | Carousel yang maju otomatis | Page load | TIDAK ADA carousel yang maju otomatis yang terlihat | tidak tercatat | X |
| 23 | Pop-up | Page load | TIDAK ADA pop-up yang terlihat | tidak tercatat | X |

Ringkasan §8A: Terdokumentasi: 8 gerakan. Belum teramati: 12 gerakan. Tidak ada: 3 gerakan.

Keterangan Status: V = Terverifikasi (teramati live); B = BELUM terverifikasi / belum teramati; X = TIDAK ada di situs asli.
