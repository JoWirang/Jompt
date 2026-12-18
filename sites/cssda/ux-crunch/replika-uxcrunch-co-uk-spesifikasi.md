# Spesifikasi Replika 1:1 — UX Margin Journal Co — https://marginjournalco.example

Gabungan No. 582 (DPS batch 77, CSSDA; DPS #382). Diobservasi live 28 Nov 2026, browser cloud, desktop, homepage dimuat 2×, di-scroll penuh atas–bawah, hover 2×, reload 1×, satu halaman kedua dibuka (Privacy Policy, panel di URL yang sama). Teks HANYA dari screenshot (bukan page data). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie modal yang terlihat.

## 1. Identitas

- Nama situs: Margin Journal Co
- URL: https://marginjournalco.example
- Jenis: situs event UX/desain di London — satu homepage panjang + panel Privacy Policy di URL yang sama.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Struktur

- Halaman berlatar krem pucat dengan teks hitam, aksen oranye-merah sebagai aksen utama, kartu kuning, biru, dan ungu.
- Nav hitam berbentuk pill, hero dengan bola-bola hitam tersebar dan bentuk tengah empat lobus, kartu Event/tiket, section IDEA spiral hitam, section VALUES kartu horizontal, section ARCHIVE edisi lalu, section ABOUT, baris sponsor, blok CONTACT oranye-merah, footer hitam dengan field newsletter dan wordmark raksasa.
- Urutan halaman: nav pill — hero — Event/tiket — IDEA — VALUES — ARCHIVE — ABOUT — sponsor — CONTACT — footer.

## 3. Warna

- Latar krem pucat; teks hitam.
- Aksen oranye-merah sebagai aksen utama; kartu kuning, biru, dan ungu.
- Section IDEA berlatar hitam; blok CONTACT oranye-merah; footer hitam.
- Tidak ada kode hex yang dicatat di observasi browser; nilai hex terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 4. Tipografi

- Heading memakai huruf tebal yang sangat besar.
- Isi memakai huruf polos yang kecil.
- "meets." pada H1 berwarna oranye-merah, sisanya hitam.
- Tidak ada nama font yang dicatat di observasi browser; nilai font terukur dari inspeksi terminal hanya ada di section INSPEKSI TERMINAL pada prompt final, bukan di spesifikasi ini.

## 5. Layout

- Satu kolom lebar penuh; section bertumpuk vertikal.
- Nav hitam berbentuk pill yang mengambang di atas.
- Hero dengan bentuk tengah empat lobus dan bola-bola hitam tersebar di sekelilingnya.
- Section VALUES berupa kartu-kartu horizontal; section ARCHIVE berupa kartu edisi lalu.
- Footer hitam dengan wordmark raksasa "UX Margin Journal Co".

## 6. Komponen

- Nav pill hitam: "Event", "Idea", "Values", "Archive", "About", "Contact" — dengan highlight oranye-merah yang bergeser ke section aktif.
- Kartu Event/tiket: "TBA", "The next one is in the works.", field email "Get notified first", "Ticket's available soon".
- Section IDEA: teks spiral yang mengelilingi foto tengah.
- Section VALUES: kartu "(PEOPLE)", "(PLACE)", "(TIME)".
- Section ARCHIVE: kartu edisi lalu yang bisa di-expand in-page.
- Blok CONTACT oranye-merah dengan field newsletter "Type in your e-mail address".
- Footer: "(USEFUL)" — "Format-3", "Gale & Co."; "(UPDATES)" — "Join our Slack", "LinkedIn"; "(LEGAL)" — "Terms & Conditions", "Cookies", "Privacy Policy"; wordmark raksasa "UX Margin Journal Co".
- Sponsor: "LLOYDS", "CodeRabbit", "monzo", "FORMAT-3", "Gale & Co."

## 7. Konten / teks

Semua teks di bawah ini verbatim dari screenshot:

- H1: "Where it all meets." ("meets." berwarna oranye-merah, sisanya hitam)
- Hero copy: "New event is coming soon" / "UX Margin Journal Co is London's leading event sharing practical insights and honest conversations on UX, product design, research, AI, and digital craft."
- Nav: "Event", "Idea", "Values", "Archive", "About", "Contact"
- "Event" / "TBA" / "The next one is in the works." / "We're lining up the speakers, the venue and the date. Leave your email on the right and you'll be the first to know when tickets go live." / "Get notified first" / "Ticket's available soon"
- "(IDEA)"
- Teks spiral: "Bringing the best thinkers, speakers and leaders from across design together in intimate meet-up environments."
- "(VALUES)" / "What every UX Margin Journal Co is built on."
- "(PLACE)" — "Premium, and open to all" — "Considered venues that feel elevated, yet welcoming and easy to walk into."
- "(TIME)" — "Designed for dialogue" — "Time set aside for questions, open debate and the conversations afterwards."
- "(ARCHIVE)" / "Past editions." / "Explore past UX Margin Journal Co events and revisit the talks, insights, and discussions shared by our speakers."
- Kartu Archive: "Female Product Lead" / "Wed, 23 Sept 2026 · Lloyds Banking Group" / "Is AI pushing women and underrepresented groups out of tech?"
- "(ABOUT)" / "Small rooms."
- "(CONTACT)" / "Don't miss the next one." / "We'll let you know when the next event is on, who's speaking, and when we post something new. A few emails a year, nothing more." / "Type in your e-mail address"
- Sponsor: "LLOYDS", "CodeRabbit", "monzo", "FORMAT-3", "Gale & Co."
- Footer: "(USEFUL)" — "Format-3", "Gale & Co." / "(UPDATES)" — "Join our Slack", "LinkedIn" / "(LEGAL)" — "Terms & Conditions", "Cookies", "Privacy Policy" / "UX Margin Journal Co"

## 8. Animasi

- Load: preloader layar penuh oranye-merah — persentase naik, pesan berganti, layar terangkat.
- Load: bola hitam hero muncul/menyebar di sekitar bentuk tengah (ada di sebagian screenshot, tidak ada di lainnya).
- Scroll: section IDEA — layar fade ke hitam, teks fade in, huruf spiral/berputar mengelilingi foto tengah.
- Scroll: heading VALUES blur saat scroll + kartu slide in horizontal.
- Scroll: judul ARCHIVE blur + foto bergerak parallax.
- Scroll: nav pill hitam — highlight oranye-merah bergeser ke section aktif (Event/Values/Archive).
- Hover link nav "Archive"/"Event": tidak ada perubahan visual yang jelas.
- Tidak ada durasi animasi yang terukur dari observasi browser — durasi terisi hanya dari inspeksi terminal untuk baris 6 di §8A.

### 8A. Daftar per-animasi

1. Load — preloader layar penuh oranye-merah — persentase naik, pesan berganti, layar terangkat — BELUM — Durasi: tidak tercatat
2. Load — bola hitam hero — muncul/menyebar di sekitar bentuk tengah (ada di sebagian screenshot, tidak ada di lainnya) — Terverifikasi — Durasi: tidak tercatat
3. Scroll — section IDEA — layar fade ke hitam, teks fade in, huruf spiral/berputar mengelilingi foto tengah — Terverifikasi — Durasi: tidak tercatat
4. Scroll — heading VALUES dan kartu — heading blur saat scroll, kartu slide in horizontal — Terverifikasi — Durasi: tidak tercatat
5. Scroll — judul ARCHIVE dan foto — judul blur, foto bergerak parallax — Terverifikasi — Durasi: tidak tercatat
6. Scroll — nav pill hitam — highlight oranye-merah bergeser ke section aktif (Event/Values/Archive) — Terverifikasi — Durasi: 0.38 detik / 0.5 detik (delay 0.09 detik) / opacity 0.25 detik
7. Hover — link nav "Archive" / "Event" — tidak ada perubahan visual yang jelas — BELUM — Durasi: tidak tercatat

Terverifikasi: 5 animasi. BELUM: 2 animasi.

## 9. Halaman kedua

- Privacy Policy — panel layar penuh di URL yang sama (https://marginjournalco.example tidak ada perubahan URL).
- Heading: "Privacy Policy", "Last updated: November 2026", isi "(01)" sampai "(11)".
- Copy yang terlihat: "This Privacy Policy explains how Format-3 Studio Ltd, operating UX Margin Journal Co, collects, uses, and protects your personal data when you use marginjournalco.example or attend UX Margin Journal Co events." / "Who We Are" / "UX Margin Journal Co is operated by: Format-3 Studio Ltd" / "Website: marginjournalco.example" / "Email: hello@marginjournalco.example" / "Information We Collect" / "Information You Provide".
- Link Archive di nav men-scroll ke section edisi lalu di halaman yang sama; klik kartu edisi lalu meng-expand detailnya in-page (tidak navigasi ke halaman lain) — Privacy Policy adalah halaman kedua yang dilaporkan.
- Panel ini dibangun di build sebagai view kedua (klik "Privacy Policy" di footer; tautan kembali ke homepage).

## 10. Responsif

- Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Catatan + kontradiksi + stand-in

- Preloader (§8A baris 1, BELUM, loading counter): persentase yang terlihat "60%", "99%", "100%", "21%" saat reload, "59%" pada load kedua, dengan pesan berganti "Gathering crowd..." dan "Saving you a seat..." — di build preloader TIDAK dibangun sebagai counter live; hanya angka settled yang dicatat di sini.
- Bola hitam hero (§8A baris 2, Terverifikasi, tidak tercatat): ada di sebagian screenshot, tidak ada di lainnya — di build bola-bola hitam dibangun sebagai elemen statis di sekitar bentuk tengah; durasi tidak tercatat.
- Teks spiral IDEA (§8A baris 3): teks spiral lengkap dikutip verbatim di §7; versi terpotong di screenshot transisi ("Bringing the best thinkers,", "Indu[stry-leading] voic[es]", "World-class th[inkers]", "Big [terpotong]") TIDAK dipakai — lihat §12.
- Nav pill scroll-spy (§8A baris 6): highlight oranye-merah bergeser mengikuti scroll, transisi 0.38 detik / 0.5 detik (delay 0.09 detik) / opacity 0.25 detik — nilai TERPETAKAN dari inspeksi terminal; lihat section INSPEKSI TERMINAL pada prompt final.
- Hover link nav (§8A baris 7, BELUM, tidak ada perubahan jelas): di build link nav tidak diberi perubahan hover yang terlihat.
- Tiket TBA — tidak ada harga; tidak ada harga apa pun di situs ini.
- Kartu Archive expand in-page: di build kartu "Female Product Lead" bisa di-klik untuk meng-expand detailnya in-page (tanggal dan judul talk yang sama, verbatim); tidak ada halaman detail terpisah.
- Form newsletter "Type in your e-mail address" TIDAK diisi — di build dibangun statis.
- Foto tengah IDEA dan foto Archive tidak teramati detailnya — di build diganti placeholder berlabel "[Gambar] …".
- Tidak ada video yang main; tidak ada live clock; tidak ada form yang diisi.

## 12. Yang TIDAK direplika / tidak teramati

- Teks spiral terpotong di screenshot transisi: "Bringing the best thinkers," / "Indu[stry-leading] voic[es]" / "World-class th[inkers]" / "Big [terpotong]" — bagian yang terpotong tidak dilengkapi; dipakai teks spiral lengkap dari §7.
- Judul kartu VALUES "(PEOPLE)" — hanya terlihat "World-class th[inkers]" (terpotong di tepi) — tidak dilengkapi dan tidak dibangun sebagai judul lengkap.
- Judul ABOUT "Big [terpotong]" — tidak dilengkapi.
- Isi detail section Privacy Policy di luar yang dikutip di §9 (judul-judul isi (01)–(11) selain "Who We Are", "Information We Collect", "Information You Provide") — tidak teramati, tidak dibangun.
- Tidak ada cookie modal, pop-up, atau chat widget yang terlihat di screenshot; tidak ada yang dibangun.
- Tidak ada harga (tiket "TBA"); tidak ada video yang main; tidak ada halaman detail event terpisah.
