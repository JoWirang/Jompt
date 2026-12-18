Bangun ulang website Vitalis Clinic agar SAMA PERSIS 1:1 dengan situs aslinya — tampilan, teks, angka, warna, layout, komponen, animasi, dan perilaku — tanpa menambah, mengubah, atau "memperbaiki" apa pun. Ikuti panduan replika v2 (prompt-umum-replika-1-1.md) dan spesifikasi di bawah ini. Bangun HANYA dari spesifikasi ini. Salin teks verbatim. Jangan ubah angka/tanggal. Jangan tambah section, halaman, teks, tombol, form, popup, banner cookie, newsletter, atau hiasan lain yang tidak ada di spesifikasi. Video / gambar bergerak / WebGL / kanvas 3D diganti panel berlabel + animasi CSS, BUKAN tag video. Teknologi: HTML + CSS + JS (file eksternal style.css dan script.js; 0 inline script; 0 tag video). Jangan tulis kode mata uang tiga huruf di build.

# SPESIFIKASI REPLIKA — Vitalis Clinic

- URL: https://vitalisclinic.example (redirect ke https://vitalisclinic.example)
- Jenis situs: Company profile / perusahaan biotek kesehatan mental — BANYAK HALAMAN (homepage termuat; kelima path 404 yang sama)
- Tanggal observasi: 27 Nov 2026 (03:23–03:37 +03), viewport desktop 1919×998; homepage dibuka, di-reload sekali; kelima path dibuka langsung di tab terpisah — observasi visual live desktop oleh Agot sendiri via browser
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: Vitalis Clinic
- URL: https://vitalisclinic.example → redirect ke https://vitalisclinic.example
- Jenis situs: Company profile / perusahaan biotek kesehatan mental
- Tanggal observasi: 27 Nov 2026 (03:23–03:37 +03), viewport desktop 1919×998
- Judul halaman: "Vitalis Clinic | Vitalis Clinic"

## §PENTING — BATASAN OBSERVASI HOMEPAGE

HOMEPAGE TIDAK BISA DIVERIFIKASI SECARA VISUAL SAMA SEKALI. Setiap upaya membaca tab homepage setelah dimuat gagal dengan browser read error ("browser_error"), dan kedua upaya scroll homepage timeout ("deadline"). Ini terjadi berulang kali di lima tab homepage, setelah menunggu 5 detik dan 30 detik, setelah reload, dan setelah mencapai homepage melalui tautan "Back to home" dari halaman 404. Browser yang sama membaca halaman 404 dengan sempurna setiap kali, dan tampilan awal homepage mengembalikan konten halaman penuhnya (73 elemen) dua kali. Konten homepage di bawah ini berasal dari dua extract konten halaman yang cocok itu, BUKAN dari screenshot. Warna, layout, tipografi dan gerakan homepage TIDAK terverifikasi — tidak ada detail visual yang dikarang. Replika homepage dibangun dari data halaman itu dengan anotasi jujur yang jelas, dan WAJIB diganti seluruhnya begitu observasi live berhasil.

## §2. PETA SITUS

BANYAK HALAMAN. Homepage termuat (konten dari extract teks halaman); kelima path adalah 404 yang sama.

| Halaman | URL | Status observasi |
|---|---|---|
| Homepage | / (→ www) | Termuat (konten dari extract teks halaman; TIDAK ADA screenshot) |
| Pricing | /pricing | 404 (sama) |
| About | /about | 404 (sama) |
| Blog | /blog | 404 (sama) |
| Contact | /contact | 404 (sama) |
| Careers | /careers | 404 (sama, dibuka dua kali) |

- Footer homepage (dari extract): kolom "ABOUT US", "SCIENCE & RESEARCH", "GET STARTED", "INVESTORS" + tautan sosial + legal. Header/nav homepage TIDAK terverifikasi (extract dimulai dari konten utama; tidak ada screenshot).

## §3. PALET WARNA

- Halaman 404 (terverifikasi visual): latar putih dengan garis kontur/topografi bergelombang abu-abu muda yang samar; angka "404" ber-outline hitam sangat besar; heading tebal hitam; tombol pill hitam dengan teks putih.
- HOMEPAGE: warna, layout dan tipografi TIDAK terverifikasi — tidak ada nilai yang dilaporkan. Replika memakai palet netral (putih, hitam, abu-abu) sebagai placeholder yang diberi anotasi, BUKAN sebagai klaim warna asli.
- Hex adalah perkiraan visual, bukan nilai dari stylesheet.

## §4. TIPOGRAFI

- Halaman 404: heading tebal hitam terpusat, body text hitam lebih kecil.
- HOMEPAGE: font, berat dan ukuran TIDAK terverifikasi. Nama font dan nilai hex persis tidak terverifikasi.

## §5. LAYOUT UMUM

- Halaman 404: halaman putih polos, konten terpusat, tanpa header/footer/navigasi.
- HOMEPAGE: layout TIDAK terverifikasi secara visual. Urutan section di bawah mengikuti urutan sebagaimana tercantum di extract konten halaman.

## §6. URUTAN SECTION PER HALAMAN

- Homepage (dari extract, urutan sebagaimana tercantum): hero ("Every journey needs a Vitalis Clinic") → "Beyond the plateau" → tiga artikel statistik FIG 01–03 → "We all have a why" → area video/testimoni (6 region) → "Continue exploring" (3 kartu) → sumber/footnote (3) → footer.
- Halaman 404 (×5): "404" ber-outline besar + "It looks like you're on the wrong path" + "Sorry, the page you're looking for can't be found." + tombol pill hitam "Back to home". Tanpa header, footer, navigasi, form atau konten lain.

## §7. PER SECTION

### Homepage — hero (dari extract teks halaman)

- Iframe berlabel "Background video", dua salinan gambar bernama "hp-hero-thumbnail.jpg", heading (level 1) "Every journey needs a Vitalis Clinic", baris "We chart new Vitalis Clinic in mental health care toward finding clarity through self-discovery.", tombol "Play hero video" yang ditampilkan sebagai disabled.
- Replika: panel berlabel + tombol non-fungsional, BUKAN tag video.

### Homepage — "Beyond the plateau" (dari extract)

- Heading level 2 "Beyond the plateau", dengan copy yang dimulai "The limits of current care leave millions of people stuck in the flat, gray existence of chronic man…" — kalimat terpotong di extract, jadi akhirnya tidak terverifikasi. Tautan "See how".

### Homepage — tiga artikel statistik (dari extract)

- "FIG 01 - THE SCALE" — heading "More than 1B people globally" / "are currently living with a mental health condition." / "This growing crisis is in desperate need of immediate intervention."
- "FIG 02 - THE BURDEN" — heading "The #2 leading cause" / "of a person's years lived with disability (YLD) is a mental health condition," / "weighing down the lives of so many."
- "FIG 03 - THE URGENCY" — heading "Every 43 seconds" / "a life is lost to suicide" / "—a staggering reality that drives us to advance potentially rapid and durable treatment options."

### Homepage — "We all have a why" (dari extract)

- Heading level 2 "We all have a why", dengan copy yang dimulai "We work here because we refuse to accept the way things are. The evidence we're developing through met…" — terpotong di extract, akhirnya tidak terverifikasi. Tautan "HEAR MORE STORIES".

### Homepage — area video/testimoni (dari extract)

- Enam region video, masing-masing menampilkan "0:00" dan tombol "TRANSCRIPT", plus tombol "View more". Judul-judul region:
  - "Vitalis Clinic walks the talk."
  - "I've worked in the mental health space for over a decade, and while there have been some advancements, it is still very broken and leaves many people yearning to "feel better.""
  - "I've started telling people that for me, the work I do is the equivalent of getting to land on the moon."
  - "I regularly think forward to the prospect of being able to deliver our novel treatment to people who have spent years, and maybe even their whole lives, carrying the weight of serious mental illness."
  - "What makes working at Vitalis Clinic different is the rare alignment between mission, rigor, and humanity."
  - "If you want to be part of something big and make a real difference and be part of a once-in-a-lifetime opportunity, Vitalis Clinic can be a career-defining and life-defining experience."
- Replika: tampilkan sebagai kartu teks dengan label "0:00" + tombol "TRANSCRIPT" non-fungsional; jangan karang foto/isi video.

### Homepage — "Continue exploring" (dari extract)

- Heading level 2 "Continue exploring", dengan tiga kartu, masing-masing dengan gambar dan tautan "Learn more": "Our Purpose", "Patients & Caregivers", "Healthcare Professionals".

### Homepage — sumber/footnote (dari extract)

- "1. "Mental Health: Strengthening Our Response." World Health Organization. 8 October 2025."
- "2. "World Mental Health Today." World Health Organization. 2 September 2025."
- "3. "About 740,000 global deaths from suicide occur annually." Health Data. 19 February 2025."
- Masing-masing dengan tautan eksternal (who.int / healthdata.org).

### Homepage — footer (dari extract)

- Tautan logo Vitalis Clinic; "ABOUT US" — "Who We Are", "Our Purpose", "Our Team", "Join Us"; "SCIENCE & RESEARCH" — "Our Work", "Publications"; "GET STARTED" — "Who We Serve", "Healthcare Professionals", "Patients & Caregivers"; "INVESTORS" — "News & Events", "Stock Info", "Financials", "Governance", "Stay Informed"; tautan sosial "Youtube (opens in new tab)", "X (opens in new tab)", "LinkedIn (opens in new tab)"; "Privacy Policy", "Terms of Service", "Unsolicited Information", "Expanded Access", "Contact Us", "FAQ"; "© 2026 Vitalis Clinic. All rights reserved." dan "Vitalis Clinic".
- Tidak ada penyebutan COMP360, tidak ada alamat London dan tidak ada harga yang muncul di extract homepage.

### Halaman 404 (×5: /pricing, /about, /blog, /contact, /careers)

- Latar putih yang ditutupi garis kontur/topografi bergelombang abu-abu muda yang samar; angka "404" ber-outline hitam yang sangat besar di tengah; heading tebal hitam terpusat "It looks like you're on the wrong path"; body text hitam lebih kecil "Sorry, the page you're looking for can't be found."; tombol pill hitam "Back to home" dengan teks putih.
- Tidak ada header, footer, navigasi, form atau konten lain. Tautan "Back to home" adalah satu-satunya tautan yang diklik dalam seluruh tugas; tautan itu membawa tab ke homepage.

## §8. KOMPONEN & INTERAKSI

- Tidak ada gerakan yang benar-benar terlihat. Tidak ada loader, video autoplay, carousel, animasi scroll atau efek hover yang teramati di screenshot mana pun yang diterima.
- Konten halaman homepage menunjukkan iframe berlabel "Background video" dan tombol "Play hero video" (disabled), plus enam region video yang masing-masing menampilkan "0:00" — tetapi tidak ada video yang diputar dan tidak ada gerakan yang terlihat, karena tidak ada screenshot homepage yang diterima.
- Halaman 404 sepenuhnya statis di screenshot-nya.
- Tautan apa pun selain "Back to home" tidak diklik (tidak ada tautan footer, sosial, "Learn more", "See how" atau sumber yang diklik).

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| 1 | Hero background video | Page load | Iframe berlabel "Background video" tercantum di konten halaman; tidak ada video yang terlihat diputar (tidak ada screenshot homepage) | autoplay + loop + muted + playsInline terverifikasi di HTML mentah (iframe Vimeo, background=1); durasi klip tidak tercatat | BELUM terverifikasi |
| 2 | Tombol "Play hero video" disabled | Klik | Tombol ditampilkan sebagai disabled di extract konten halaman | tidak tercatat | Terverifikasi |
| 3 | Region video testimoni "0:00" | Page load | Enam region video masing-masing menampilkan "0:00" + tombol "TRANSCRIPT" di extract konten halaman | tidak tercatat | Terverifikasi |
| 4 | Halaman 404 statis | Page load | Halaman 404 sepenuhnya statis di screenshot yang diterima | tidak tercatat | Terverifikasi |
| 5 | Animasi scroll homepage | Scroll | Scroll homepage timeout; tidak ada animasi scroll yang teramati | tidak tercatat | BELUM terverifikasi |
| 6 | Efek hover | Hover | Hover tidak dites saat observasi | 280ms cubic-bezier(.22,.61,.36,1) (tombol); 300ms ease-in-out (hover scale/rounded) | BELUM terverifikasi |

Ringkasan §8A: Terdokumentasi: 3 gerakan. Belum teramati: 3 gerakan. Tidak ada: 0 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://vitalisclinic.example (redirect ke vitalisclinic.example) — dicek terminal 27 Nov 2026, homepage 192.168 byte, CSS 6 file, total 172.509 karakter (+ 1 blok <style> inline, 179 karakter).
- Font: NB International Pro + NB International Pro Mono. File woff2: NBInternationalPro_Regular/Bold/Medium/Light + NBInternationalPro_Mono (/_next/static/media/).
- Warna token: harvest #d5ad65, rose #ff8686, sage #a8c2a5, sky #a3d0f1, neutral-darkest #0b0503, neutral #858281, #f2f2f2, #54504e.
- Prompt box / elemen utama: tombol --cp-btn-dur .28s, --cp-btn-ease cubic-bezier(.22,.61,.36,1).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber |
  | Tombol | 280ms | cubic-bezier(.22,.61,.36,1) | CSS var --cp-btn-dur/ease |
  | Hero entrance (hp-hero-entrance) | 750ms, delay 200/350/500ms per slot | keyframe blur 8px→0, translateY 24px→0 | CSS |
  | Modal show / hide | 200ms / 150ms | — | CSS (cp-modal-*) |
  | Audio player spin | 600ms, linear infinite | linear | CSS |
  | Opacity / transform umum | 150ms / 200–300ms | — | CSS |
  | Lebar (width) | 500ms | ease-in-out | CSS |
  | Hover scale/rounded | 300ms | ease-in-out | HTML class duration-300 |
- Layout & mobile: container max-w 2100px; grid-cols-12; H1 clamp(4rem, 2vw + 3.5rem, 4.25rem) desktop (64–68px) / overlay clamp(2.75rem, 5.5vw + 1.375rem, 3.4375rem) (44–55px); breakpoint min-width 600/800/1000/1200/1500/1800px; prefers-reduced-motion ada (18 aturan).
- Yang BELUM TERAMATI: durasi region video testimoni "0:00" (tidak ada durasi di CSS; audio-player-spin 0.6s hanya spinner komponen audio); durasi animasi scroll homepage (tidak ada di CSS); durasi tombol "Play hero video" disabled (state, bukan animasi); durasi tampil 404 (statis).
- TEMUAN PENTING: HTML mentah berisi iframe Vimeo "Background video" dengan autoplay=1&background=1&controls=0&loop=1&muted=1&playsinline=1 — video hero autoplay+loop+muted TERVERIFIKASI, berbeda dari observasi browser yang mencatat tidak ada video yang terlihat diputar (tidak ada screenshot homepage). Perlu verifikasi ulang. §8A baris 1 diisi atribut terverifikasi; status tidak diubah.

## §9. ALUR

- Tidak ada form, keranjang atau checkout yang teramati. Tautan "Back to home" di halaman 404 membawa ke homepage.
- Rute dunia nyata yang mungkin menggantikan kelima path 404 (misalnya tautan footer "Who We Are", "Our Purpose", "Contact Us", "Join Us") tidak dibuka — tidak terverifikasi.

## §10. RESPONSIF

- Hanya viewport desktop 1919×998 yang dipakai (homepage tidak bisa dibaca; 404 terverifikasi visual). Tampilan mobile/tablet tidak terverifikasi.

## §11. YANG TIDAK ADA

- TIDAK ADA harga, simbol mata uang, biaya atau angka pembayaran di mana pun. Satu-satunya angka adalah statistik ("More than 1B people globally", "The #2 leading cause", "Every 43 seconds", "740,000 global deaths from suicide occur annually") dan tahun footer "© 2026".
- TIDAK ADA header, footer, navigasi, form atau konten lain di halaman 404.
- TIDAK ADA penyebutan COMP360 dan TIDAK ADA alamat London di extract homepage.
- TIDAK ADA dialog cookie yang ditemui di extract atau screenshot mana pun.

## §12. YANG BELUM PASTI

- SELURUH desain visual homepage (warna, font, spacing, foto vs panel, imagery hero) — tidak ada screenshot homepage; WAJIB diganti seluruhnya begitu observasi live berhasil.
- Item header/navigasi homepage dan menu — tidak terverifikasi.
- Teks lengkap kalimat "Beyond the plateau" yang terpotong dan paragraf "We all have a why".
- Wording lengkap judul video testimoni di luar yang ditampilkan extract.
- Perilaku hover, scroll atau pemutaran video apa pun.
- Rute dunia nyata yang mungkin menggantikan kelima path 404.
- Nama font, nilai warna persis, dan perilaku mobile tidak terverifikasi.
- Redirect homepage vitalisclinic.example → vitalisclinic.example.
