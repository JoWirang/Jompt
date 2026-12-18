# Spesifikasi Replika 1:1 — Axis Collective One (axiscollectiveone.example)

- Nomor gabungan: 417 (DPS-500 #217)
- Sumber: Lapa
- Jenis: Situs studio arsitektur.
- URL: https://axiscollectiveone.example
- Diobservasi live: 27 November 2026 (batch 44). Homepage dimuat 2× (muat awal + muat ulang), digulir dari atas ke bawah dan kembali, tautan/tombol utama di-hover 2×, satu halaman kedua dibuka (Projects / Progetti — https://axiscollectiveone.example). Tidak ada formulir yang diisi, tidak ada login, spanduk cookie dibiarkan tampil dan tidak diterima/ditolak.
- Status: hidup, tidak butuh login.

## 1. Identitas

- Nama situs: Axis Collective One
- Deskripsi: situs studio arsitektur.
- Bahasa tampilan: Italia (dengan pilihan "Passa a EN").
- Judul halaman: "Axis Collective One Architetto".

## 2. Peta Situs

- Homepage: https://axiscollectiveone.example
- Halaman kedua yang dibuka: Projects / Progetti — https://axiscollectiveone.example
- Navigasi: "ABOUT", "PROJECTS", "NEWS", "CONTACT", "Passa a EN", "VIEW ALL PROJECTS", "BACK TO TOP", "TERMS OF SERVICE".

## 3. Header & Navigasi

- Logo raksasa "MCA" dan gambar hero di atas; navigasi tengah dengan nama, tautan, dan kontak.
- Tautan: "ABOUT", "PROJECTS", "NEWS", "CONTACT", "Passa a EN", "VIEW ALL PROJECTS", "BACK TO TOP", "TERMS OF SERVICE", "FILIPPO RUFFINI", "CELL. +393386328482", "MAIL. hello@axiscollectiveone.example".
- Hover (masing-masing 2×): hover pada "PROJECTS" dan "ABOUT" dua kali tidak menunjukkan perubahan visual yang terlihat (lihat §8A #1).
- Spanduk cookie di kiri bawah menutupi sebagian layar (tidak ditutup/diterima) — HANYA §12, tidak dibangun.

## 4. Hero

- Logo raksasa "MCA" dan gambar hero.
- Perilaku pemuatan: pada muat awal, banyak gambar dilaporkan gagal dimuat (11 gambar), termasuk gambar hero; setelah digulir, gambar proyek kemudian tampil. Muat ulang mempertahankan posisi gulir di dekat footer.
- Kontradiksi yang dicatat apa adanya (lihat §12): laporan menyebut gambar hero yang gagal dimuat, sedangkan HTML situs menunjukkan hero adalah elemen video (`<video autoplay muted loop playsinline>`). Build menampilkan area hero sebagai placeholder netral — bukan video dan bukan gambar.

## 5. Bagian Homepage — Pengantar

- Bagian pengantar ada di homepage, diikuti tombol "VIEW ALL PROJECTS".
- Kutipan pengantar TIDAK dibangun: laporan dan HTML situs memuat dua kutipan yang sama sekali berbeda (lihat §12). Build menampilkan bagian pengantar TANPA teks kutipan.
- Teks tombol, verbatim: "VIEW ALL PROJECTS".

## 6. Bagian Homepage — Daftar Proyek

- Daftar proyek dengan gambar (gambar proyek sempat gagal dimuat saat pertama tampil, lalu tampil setelah digulir).
- Delapan nama proyek yang terkonfirmasi di homepage dan halaman /projects/ (cek fabrikasi terminal), verbatim:
  - "Linear Villa"
  - "La Foresteria – Palazzo Guazzoni Zaccaria"
  - "New Showroom"
  - "Christmas Time 2025"
  - "TT1 Apartment"
  - "VGC"
  - "Apartment Building"
  - "MV House"
- "Casa F." dan "Casa P." yang tercantum dalam laporan TIDAK dibangun sebagai nama proyek — keduanya tidak muncul di homepage maupun halaman /projects/ (lihat §12).
- "Palazzo" [terpotong] dalam laporan kemungkinan "Palazzo Guazzoni Zaccaria" — dicatat di §12, tidak dibangun sebagai entri terpisah.

## 7. Bagian Homepage — Layanan

- Bagian layanan ada di homepage. Lima layanan yang terkonfirmasi dari HTML situs (cek fabrikasi terminal), verbatim — hanya layanan 01 yang deskripsinya terkonfirmasi:
  - 01 "Progettazione Edilizia" — "Progettazione di un edificio da zero, assecondando le richieste del cliente ed elaborandole in una realtà appagante e funzionale."
  - 02 "Restauro e Ristrutturazione"
  - 03 "Design di Interni"
  - 04 "Visualizzazione Architettonica e Arte Digitale"
  - 05 "Progettazione Esecutiva e Direzione dei Lavori"
- Deskripsi layanan 02–05 tidak terkonfirmasi — tidak dibangun (lihat §12). Nama dan deskripsi layanan versi laporan ("Progettazione Architettonica", "Interior Design", "Restauro e Riqualificazione", "Direzione Lavori", "Dalla prima idea al progetto esecutivo, disegno spazi che uniscono estetica e funzione, curando ogni dettaglio per dare forma a luoghi unici e su misura.") TIDAK dibangun — tidak terkonfirmasi (lihat §12).

## 8. Bagian Homepage — Berita & Halaman Kedua (Projects)

- Bagian berita ada di homepage, dengan judul "NEWS".
- Tiga berita yang terkonfirmasi dari HTML situs (cek fabrikasi terminal), verbatim:
  - "Inaugurano le 3 nuove camere della foresteria Palazzo Guazzoni Zaccaria" (23 Ott 2026)
  - "TT1 Apartment" (10 Nov 2024)
  - "Digital Design Award – Project of the Week" (07 Mag 2024)
- Judul berita versi laporan ("Apertura Nuovo Showroom", "Nuovo Progetto a Milano", "Premio Architettura 2025") TIDAK dibangun — tidak muncul di HTML situs (lihat §12).
- Halaman kedua — Projects / Progetti, https://axiscollectiveone.example judul "Projects", paragraf pengantar (terlihat sebagian, [terpotong]), tombol filter "TUTTI", "LAVORI PERSONALI", "COLLABORAZIONI", "RENDER", "DESIGN", "CONCORSI", lalu grid kartu proyek empat kolom.
- Teks kartu yang terlihat dalam laporan, verbatim sesuai urutan baca: "LAVORI PERSONALI" / "PROJECT" / "2026" / "Linear Villa" / "La Foresteria – Palazzo Guazzoni Zaccaria" / "New Showroom" / "RENDER" / "PROJECT" / "2025" / "Christmas Time 2025" / "TT1 Apartment" / "VGC" / "Apartment Building" / "MV House". Pemetaan label (kategori/tahun) ke tiap kartu tidak dapat ditentukan dari laporan — build menampilkan kedelapan nama proyek tanpa memaksakan label per kartu.
- Gambar kartu sempat dilaporkan gagal dimuat saat pertama tampil, lalu tampil setelah digulir.
- Animasi halaman kedua: tidak terdeteksi; durasi tidak tercatat.

## 9. Footer

- Footer besar dengan logo "MCA" dan kolom navigasi/kontak.
- Teks footer, verbatim: "BACK TO TOP" / "Architecture" / "3D & Archviz | Digital Art" / "Via San Predengo 7" / "Cremona (CR) 26100" / "TERMS OF SERVICE" / "P.IVA: 01612530194" / "CREDITS:" / "FILIPPO RUFFINI".
- Kontak footer: "CELL. +393386328482", "MAIL. hello@axiscollectiveone.example".

## 10. Animasi & Interaksi

- Tidak ada animasi yang terdeteksi secara jelas pada pengamatan ini — hover pada "PROJECTS" dan "ABOUT" dua kali tidak menunjukkan perubahan visual yang terlihat; tidak ada animasi gulir, putar, atau intro yang teramati; durasi tidak tercatat.
- Animasi halaman kedua (Projects): tidak terdeteksi; durasi tidak tercatat.

### 8A. Tabel Per-Animasi

| No. | Gerakan / Elemen | Pemicu / Lokasi | Status | Durasi / Easing |
| --- | --- | --- | --- | --- |
| 1 | Hover nav PROJECTS/ABOUT: tidak ada perubahan visual | Hover 2×, navigasi homepage | BELUM TERAMATI (tidak ada perubahan visual) | tidak tercatat |
| 2 | Scroll: tidak ada animasi gulir yang teramati | Scroll, homepage | BELUM TERAMATI (tidak ada animasi) | tidak tercatat |
| 3 | Load: tidak ada animasi intro yang teramati | Load, homepage | BELUM TERAMATI (tidak ada animasi) | tidak tercatat |

Terdokumentasi: 0. Belum teramati: 3.

## 11. Warna & Tipografi

- Latar putih dan krem pucat; teks abu-abu gelap dan hitam; aksen oranye pada logo dan tombol.
- Huruf judul besar tipis dan elegan; huruf isi kecil polos.
- Warna dideskripsikan dengan kata-kata di sini; nilai terukur dari stylesheet (kode hex dan nama font) ada di section INSPEKSI TERMINAL pada prompt final — nilai itu berasal dari file CSS situs, bukan karangan.

## 12. Responsif & Batasan

- Hanya ukuran desktop yang diobservasi; tampilan lain (tablet/mobile) tidak terverifikasi.
- Tidak ada formulir yang diisi, tidak ada login yang dicoba.
- Tidak ada animasi yang terverifikasi di situs ini — build bersifat statis; tidak ada stand-in animasi.
- Area hero di build berupa placeholder netral (bukan video, bukan gambar): laporan menyebut gambar hero yang gagal dimuat, sedangkan HTML situs menunjukkan hero adalah elemen video — status media hero tidak pasti (lihat §12).
- Gambar proyek di build berupa placeholder netral (gambar asli tidak bisa dipakai di file mandiri; laporan menyebut gambar sempat gagal dimuat lalu tampil setelah digulir).
- Tombol filter Projects ("TUTTI", "LAVORI PERSONALI", "COLLABORAZIONI", "RENDER", "DESIGN", "CONCORSI") di build bersifat visual — pemetaan kategori ke tiap kartu tidak dapat ditentukan dari laporan, jadi filter tidak memfilter kartu.
- Spanduk cookie TIDAK dibangun (lihat §12).
- Semua tombol/tautan data-dead (tidak berfungsi); tidak ada elemen audio di build.
- Paragraf pengantar Projects [terpotong] tidak dilengkapi; judul proyek di luar delapan kartu pertama tidak teramati — tidak dikarang.
- Strip preview proyek homepage yang bergeser otomatis (`slide10`, 41.000ms/siklus) adalah temuan terminal SAJA — tidak dicatat laporan dan tidak teramati browser — jadi TIDAK dibangun sebagai animasi (pending verifikasi); build menampilkan strip proyek sebagai baris statis. Lihat section INSPEKSI TERMINAL pada prompt final.

## 13. Catatan — Tidak Terverifikasi / Hanya §12

- Spanduk cookie — HANYA §12, TIDAK di build. Teks verbatim: "Diamo valore alla tua privacy" / "Utilizziamo i cookie per migliorare la tua esperienza di navigazione, offrirti pubblicità o contenuti personalizzati e analizzare il nostro traffico. Cliccando “Accetta tutti”, acconsenti al nostro utilizzo dei cookie." / "Personalizza" / "Rifiuta tutto" / "Accettare tutto". Spanduk dibiarkan tampil dan tidak diterima/ditolak.
- FLAG 1 — "Casa F." / "Casa P." TIDAK ADA di homepage maupun halaman /projects/ (0 kemunculan di kedua file HTML, cek fabrikasi terminal). Keduanya TIDAK dibangun sebagai nama proyek; dicatat di sini sebagai dilaporkan tapi tidak terkonfirmasi. "Palazzo" [terpotong] dalam laporan kemungkinan "Palazzo Guazzoni Zaccaria".
- FLAG 2 — Kutipan intro BERBEDA dan saling bertentangan; TIDAK ADA yang dibangun sebagai kutipan intro:
  - Versi laporan: "L'architettura è l'arte di costruire spazi che raccontano storie. Ogni progetto è un'occasione per dare forma a idee, emozioni e visioni, trasformando il vuoto in luoghi che vivono e respirano con chi li abita."
  - Versi HTML situs: "L'architettura è parte integrante della vita e del mondo. L'architetto ha il compito di riporre tutto sé stesso nelle sue opere per renderle funzionali nel rispetto dell'ambiente, permettendo quindi all'uomo di convivere in armonia con esso."
  - Kedua wording dicatat di sini sebagai bertentangan, pending verifikasi; bagian pengantar di build TANPA teks kutipan.
- FLAG 3 — Nama + deskripsi layanan versi laporan TIDAK TERKONFIRMASI, tidak dibangun: "Progettazione Architettonica" / "Interior Design" / "Restauro e Riqualificazione" / "Direzione Lavori", dan deskripsi "Dalla prima idea al progetto esecutivo, disegno spazi che uniscono estetica e funzione, curando ogni dettaglio per dare forma a luoghi unici e su misura." (frasa "Dalla prima idea" 0 kemunculan di HTML). Layanan yang dibangun adalah 5 layanan terkonfirmasi di §7.
- FLAG 4 — Judul berita versi laporan TIDAK TERKONFIRMASI, tidak dibangun: "Apertura Nuovo Showroom" / "Nuovo Progetto a Milano" / "Premio Architettura 2025" (0 kemunculan di HTML). Berita yang dibangun adalah 3 berita terkonfirmasi di §8.
- Kontradiksi hero: laporan menyebut gambar hero (dan 11 gambar gagal dimuat termasuk gambar hero), sedangkan HTML situs menunjukkan hero adalah elemen video (`<video autoplay muted loop playsinline>`). Kedua versi dicatat apa adanya; build memakai placeholder netral.
- Kemungkinan ketidakcocokan versi: laporan mungkin mengamati versi situs yang berbeda dari HTML yang dicek terminal (kutipan, layanan, dan berita seluruhnya berbeda, sementara 8 nama proyek, filter, alamat, P.IVA, email, "Terms of service", dan CREDITS cocok) — dicatat di sini sebagai kemungkinan, pending verifikasi.
- Yang TIDAK diamati: isi lengkap paragraf pengantar Projects dan deskripsi layanan kedua sampai keempat, serta judul proyek di luar delapan kartu pertama.
- Temuan terminal SAJA (tidak dicatat laporan, tidak teramati browser, pending verifikasi): strip preview proyek homepage bergeser horizontal otomatis `slide10` 41.000ms/siklus (`animation: slide10 41s infinite`, keyframes `slide10`: `margin-left` 0 → -100% → … → -900%, 10 panel) — BUKAN baris §8A, TIDAK dibangun sebagai animasi.
- Teks spanduk cookie "Diamo valore alla tua privacy" tidak ada di HTML — wajar, karena spanduk dilayani script eksternal CookieYes, bukan dari HTML situs.
- "Axis Collective One Architetto" sebagai frasa utuh tidak ada di HTML (yang ada "Axis Collective One | Architetto" terpisah) — hanya soal pemisah.
