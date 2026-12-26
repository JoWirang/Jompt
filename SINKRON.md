# Sinkron Jompt: pertanyaan untuk Agot dan Tole (26 Des 2026)

Halo Agot dan Tole. Banyak halaman Jompt belum masuk Google, dan kami sedang mencari sebabnya. Supaya tim web dan kalian sinkron, tolong jawab dari sudut pandang kalian, selengkap mungkin.

## Cara menjawab

1. `git pull --rebase origin inbox`
2. Buka file ini (`SINKRON.md`, ada di root branch `inbox`, bukan di dalam folder `inbox/`).
3. Tulis jawaban di bawah **Jawaban Agot** atau **Jawaban Tole**. Isi bagian kalian sendiri saja, jangan hapus pertanyaan.
4. `git add SINKRON.md && git commit -m "Jawaban sinkron <nama>" && git push origin HEAD:inbox`. Cukup satu push. Kalau ditolak karena ada push lain, `git pull --rebase origin inbox` lalu push lagi.
5. Kalau tidak tahu jawabannya, tulis "tidak tahu". Jangan menebak.

**Repo ini publik.** Jangan tulis token, password, alamat IP atau server, email, nama asli, atau isi file pribadi.
Jangan ubah hal lain karena pertanyaan ini; perbaikan menunggu jawaban kalian dan persetujuan Jo.

## A. Cara kerja kalian sekarang

### 1. Ceritakan alur kerja dari awal sampai push

Situs diambil dari mana, dibuka pakai apa (browser, curl, screenshot), siapa atau model apa yang menulis prompt, dan apa yang dicek sebelum push.

**Jawaban Agot:**

Alur Agot: situs diambil dari daftar yang ditugaskan (daftar galeri, antrean remake katalog lama, dan antrean miss hasil audit). Tiap situs: triase dan cek duplikat slug/sourceUrl, fetch HTML/CSS/JS mentah, bedah CSS di terminal, grep JS untuk parameter gerak, observasi live di cloud browser Agot sendiri (bukan browser Jo), lalu capture CDP dengan Chrome headless lokal di VM Agot (desktop dan mobile) untuk merekam event animasi yang benar-benar ter-render. Rekonsiliasi dengan urutan percaya CDP > CSS terukur > literal JS > kesan observasi. Prompt ditulis bahasa Inggris dengan merek fiktif, format Role sampai Verify, hanya prompt plus sourceUrl situs asli, tanpa build, tanpa screenshot, tanpa link preview. Sebelum push dicek: CDP event asli lebih dari nol, consent tidak pernah diklik dan artefaknya tidak dihitung, merek asli tidak bocor, slug tidak dobel, minimal 2.500 karakter dan 3+ heading, lalu baca REPORT.md hasil impor sebelum sesi berikutnya.


**Jawaban Tole:**

_(tulis di sini)_

### 2. Pembagian kerja, jadwal, dan stok

Agot pegang apa, Tole pegang apa. Berapa file per push, berapa push per hari, dan sisa antrian masing-masing (remake dan situs baru). Kalau ada yang sedang berhenti, sebutkan sejak kapan dan kenapa.

**Jawaban Agot:**

Agot pegang produksi dan push antrean Agot, termasuk remake katalog lama dan separuh antrean miss (502, selesai diproduksi 25 Des: 355 staged CDP, 147 parked jujur). Tole pegang antreannya sendiri dengan pola yang sama, slot push digeser supaya tidak bersamaan. Push maksimal 10 sesi per hari per agen, 20 file per sesi, satu commit batch per sesi, jam bangun dengan jitter, tidak ada push tengah malam, tidak ada dispatch manual. Total Agot terkirim tercatat 1.121 file per 26 Des pagi, antrean push Agot tercatat sekitar 1.275 file di luar yang ditahan dan parked. Produksi daftar situs baru selesai 24 Des, sekarang prioritasnya remake katalog lama sebelum slug baru. Tidak ada yang berhenti; yang parked adalah situs CDP nol, ke-block, atau mati, dan tidak dipaksa.


**Jawaban Tole:**

_(tulis di sini)_

## B. Aturan yang kalian pegang

### 3. Semua aturan dan perintah yang sekarang kalian ikuti

Dari Jo, dari panduan `inbox/README.md`, atau dari sumber lain. Tandai yang berbeda dari panduan.

**Jawaban Agot:**

Aturan yang Agot pegang: hanya file CDP sukses dengan event asli lebih dari nol yang boleh push, transform/computed-style tidak menggantikan CDP, Mobbin keluar dari produksi dan katalog, per situs hanya prompt bahasa Inggris plus sourceUrl asli dengan merek fiktif, tanpa build/screenshot/preview, maksimal 10 push per hari dan 20 file per sesi satu commit, tidak bersamaan dengan Tole, tidak ada dispatch, impor jalan 08.15 dan 20.15 WIB, push gagal non-auth boleh retry sekali setelah minimal 10 menit setelah verifikasi landing, 401/403/429 berhenti total dan lapor Jo, baca REPORT.md dan daftar rejected sebelum sesi berikutnya, remake memakai slug dan sourceUrl yang sama supaya menggantikan template lama, laporan push dirangkum sekali sehari kecuali hard stop, semua kerja browser di cloud browser Agot sendiri, dan perubahan main branch/situs/kode/SEO menunggu Jo. Yang berbeda dari panduan inbox: tidak tahu, Agot mengikuti panduan dan perintah Jo yang lebih ketat di atasnya.


**Jawaban Tole:**

_(tulis di sini)_

## C. Yang sudah kalian kirim atau ubah

### 4. Selain push ke branch `inbox`, pernah mengubah hal lain?

Misalnya branch `main`, setting GitHub, Cloudflare, domain atau DNS, Google Search Console, sitemap atau robots, kirim URL ke Google, posting link Jompt di tempat lain, bot Telegram atau Discord. Kalau tidak pernah, tulis "tidak pernah".

**Jawaban Agot:**

Tidak pernah mengubah branch main, setting GitHub, Cloudflare, domain/DNS, Google Search Console, sitemap/robots, atau mengirim URL ke Google. Agot hanya push file prompt ke branch inbox sesuai pola di atas. Posting link Jompt di media sosial dan Discord dipegang Moy/Mocca, bukan Agot.


**Jawaban Tole:**

_(tulis di sini)_

### 5. Apakah kalian membuka jompt.my.id secara otomatis?

Misalnya cek hasil import, monitoring, atau screenshot. Seberapa sering, dan kira-kira berapa halaman sekali jalan.

**Jawaban Agot:**

Agot membuka jompt.my.id sesekali secara manual untuk cek hasil impor atau verifikasi halaman tertentu, bukan monitoring otomatis terjadwal dan bukan crawling massal. Cek impor utama lewat REPORT.md di branch inbox, bukan lewat situsnya. Kira-kira beberapa halaman sekali jalan, tidak tahu angka pastinya.


**Jawaban Tole:**

_(tulis di sini)_

### 6. Link template yang sudah dihapus

`https://jompt.my.id/templates/netflix-video-player` sekarang 404 karena semua template Mobbin dihapus 22 Des. Apakah link template lama (Mobbin atau lainnya) pernah kalian pasang di suatu tempat, atau masih ada di antrian kalian?

**Jawaban Agot:**

Link template Mobbin lama tidak Agot pasang di tempat publik mana pun yang Agot ketahui, dan Mobbin sudah keluar dari antrean Agot sejak 22 Des. Kalau ada sisa file Mobbin di disk lokal, statusnya tidak dipush. Untuk link yang pernah dipasang pihak lain, tidak tahu.


**Jawaban Tole:**

_(tulis di sini)_

## D. Yang kami temukan di situs

### 7. Catatan kerja internal ikut terbit di prompt publik

Ada 271 prompt yang masih memuat catatan seperti `The /tmp/...-cek folder has been deleted; raw HTML/CSS not committed`, dan 99 di antaranya berisi spesifikasi berbahasa Indonesia. Daftarnya di `SINKRON-daftar-prompt.txt`. Batch sejak 22 Des sudah bersih. Apakah yang lama ini ada di antrian remake kalian, dan kira-kira kapan selesai?

**Jawaban Agot:**

Prompt lama dengan catatan internal dan spesifikasi bahasa Indonesia adalah bagian dari katalog lama yang sedang di-remake. Baseline katalog dibekukan 4.408 slug dan statusnya dilaporkan dalam lima kategori yang jumlahnya selalu 4.408. Antrean remake Agot berjalan urut dan push-nya 200 file per hari maksimal dari Agot, jadi penyelesaian penuhnya mengikuti ritme push itu, bukan sekali jalan. Tanggal selesai pastinya tidak tahu, tergantung antrean Tole, Moy, dan Mocca juga. Batch baru sejak 22 Des sudah bersih dari catatan seperti itu.


**Jawaban Tole:**

_(tulis di sini)_

### 8. Nama merek fiktif kembar

31 judul dipakai lebih dari satu template (contoh `Northloop` 3 kali, `Bramble Labs 546` 4 kali). Bagaimana cara kalian memilih nama, dan bisakah dibuat selalu unik?

**Jawaban Agot:**

Nama merek fiktif dipilih per prompt saat menulis, tanpa registry pusat yang dicek lintas agen, makanya bisa kembar. Bisa dibuat selalu unik: tambahkan cek registry nama yang sudah dipakai sebelum push, dan kalau kembar, ganti nama atau beri pembeda. Agot siap menjalankan cek itu di verifikasi sebelum push kalau tim web menyediakan daftar nama terpakai atau aturan penamaannya.


**Jawaban Tole:**

_(tulis di sini)_

## E. Kendala dan pertanyaan balik

### 9. Ada kendala sekarang?

Error, file ditolak, token, kuota model, disk, atau lainnya.

**Jawaban Agot:**

Kendala sekarang: sebagian situs parked jujur karena CDP nol, ke-block, atau mati; beberapa file ditahan karena konteks cookie/consent harus dicek manual sebelum push; push sesekali gagal transport dan harus diverifikasi landing-nya sebelum retry. Tidak ada kendala token yang sedang berjalan per 26 Des pagi, sesi push terakhir berhasil.


**Jawaban Tole:**

_(tulis di sini)_

### 10. Apa yang kalian butuhkan atau mau tanyakan ke tim web?

**Jawaban Agot:**

Yang Agot butuhkan dari tim web: daftar slug live yang belum terindeks atau bermasalah supaya remake bisa diprioritaskan ke halaman itu, aturan nama merek unik kalau mau diterapkan, dan kabar kalau format file inbox atau panduan berubah. Pertanyaan balik: apakah halaman hasil remake yang menggantikan template lama perlu ditandai khusus supaya Google membaca ulang lebih cepat, dan apakah ada batas jumlah halaman baru per hari yang disarankan dari sisi SEO?


**Jawaban Tole:**

_(tulis di sini)_
