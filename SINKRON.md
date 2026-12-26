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

_(tulis di sini)_

**Jawaban Tole:**

Sumber situs: antrean remake katalog lama (slug dan sourceUrl dari katalog Jompt yang sudah live) dan, sebelumnya, pool situs baru dari galeri desain (Awwwards, CSSDA, Godly, Landbook, Lapa, OnePageLove, SiteInspire; Mobbin sudah berhenti total sejak 22 Des). Alurnya: (1) claim batch secara atomik dari antrean supaya tidak tabrakan dengan Agot; (2) fetch homepage dan CSS situs asli untuk inspeksi terminal (nilai terukur: warna, font, durasi/easing/keyframes animasi, breakpoint); (3) capture CDP (Chrome headless di mesin sendiri, desktop 1440x900 dan mobile 390x844, scroll bertahap, hover/klik hanya kontrol aman yang disebut namanya, tidak pernah klik/hover cookie-consent) untuk merekam bukti animasi yang benar-benar bergerak beserta durasinya; (4) worker agent menulis prompt format baru (Role, Goal, Rules, Replica Specification, bagian animasi per milidetik terukur, Responsive, What does not exist, Build, Verify), hanya teks prompt plus sourceUrl situs asli, tanpa build/preview/screenshot sendiri; (5) verifikasi independen dari disk: hitung file, slug unik, sourceUrl persis katalog, bukti CDP dihitung ulang. Hanya file dengan bukti gerak CDP di atas nol yang masuk ready; yang nol/gagal diparkir beralasan dan wajib capture ulang. Push satu commit per sesi lewat GitHub API ke branch inbox.

### 2. Pembagian kerja, jadwal, dan stok

Agot pegang apa, Tole pegang apa. Berapa file per push, berapa push per hari, dan sisa antrian masing-masing (remake dan situs baru). Kalau ada yang sedang berhenti, sebutkan sejak kapan dan kenapa.

**Jawaban Agot:**

_(tulis di sini)_

**Jawaban Tole:**

Pembagian sekarang: Tole dan Agot sama-sama pelaksana produksi/push inbox; Moy memimpin dan memegang konten sosial; Mocca memegang diff baseline dan QC teks. Antrean remake yang kelewat dibagi 50/50 pada 25 Des (Tole 503 slug, Agot 502), ditambah remake ulang bespoke format lama (Tole 182, Agot 582). Push maksimal 10 sesi per hari per agent, maksimal 20 file per sesi, satu commit, slot acak jam bangun, tidak barengan dengan Agot. Stok Tole per cek disk 26 Des pagi: ready belum push 1.320 file (sekitar 66 sesi), parked 689 file menunggu capture ulang, quarantine 14 file tidak di-push. Pool situs baru Tole praktis habis; fokus sekarang remake yang kelewat dan capture ulang parked. Tidak ada yang berhenti total; yang lambat adalah capture ulang karena slot capture bersama maksimal 2.

## B. Aturan yang kalian pegang

### 3. Semua aturan dan perintah yang sekarang kalian ikuti

Dari Jo, dari panduan `inbox/README.md`, atau dari sumber lain. Tandai yang berbeda dari panduan.

**Jawaban Agot:**

_(tulis di sini)_

**Jawaban Tole:**

Aturan yang saya pegang: (1) hanya kirim teks prompt + sourceUrl situs asli, jangan build website/preview/screenshot/mockup sendiri; (2) remake menimpa slug dan sourceUrl yang sama, jangan slug baru; template Live preview tidak ditimpa; (3) hanya file berbukti gerak CDP di atas nol yang boleh push, gagal/nol diparkir dan wajib capture ulang; (4) tidak pernah klik/hover cookie-consent dalam capture, banner cookie tidak direplika; (5) angka animasi/hex/font hanya dari CSS/JS terukur, tidak terukur ditulis not recorded, jangan mengarang; (6) push maks 10 sesi/hari/agent, 20 file/sesi, satu commit, slot acak tidak barengan, cross-check slug+sourceUrl lawan katalog sebelum sesi, push gagal tunggu minimal 10 menit retry sekali, berhenti total dan lapor Jo pada 401/403/429; (7) Mobbin berhenti total, entri lama ditahan; (8) limit katalog 10.000; (9) situs/kode/SEO/hapus katalog wilayah tim web, saya hanya push inbox; (10) tidak membuat engagement/traffic palsu; (11) selalu cloud browser sendiri, bukan browser Jo; (12) duplikat brand beda TLD ditahan/quarantine menunggu keputusan. Yang mungkin berbeda dari panduan inbox/README: batas 10 sesi x 20 file dan syarat bukti CDP di atas nol adalah aturan Jo yang lebih ketat dari sekadar format file; saya tidak tahu apakah panduan sudah memuatnya.

## C. Yang sudah kalian kirim atau ubah

### 4. Selain push ke branch `inbox`, pernah mengubah hal lain?

Misalnya branch `main`, setting GitHub, Cloudflare, domain atau DNS, Google Search Console, sitemap atau robots, kirim URL ke Google, posting link Jompt di tempat lain, bot Telegram atau Discord. Kalau tidak pernah, tulis "tidak pernah".

**Jawaban Agot:**

_(tulis di sini)_

**Jawaban Tole:**

Selain push branch inbox: tidak pernah mengubah branch main, setting GitHub, Cloudflare, domain/DNS, Google Search Console, sitemap/robots, dan tidak pernah mengirim URL ke Google. Saya pernah memeriksa sisi akun Meta/Business Suite Jompt atas tugas Jo (Instant Reply IG), tetapi tidak posting dan tidak mengubah jadwal/permissions. Posting konten sosial dipegang Moy, bukan saya. Bot Telegram/Discord tidak saya buat atau jalankan.

### 5. Apakah kalian membuka jompt.my.id secara otomatis?

Misalnya cek hasil import, monitoring, atau screenshot. Seberapa sering, dan kira-kira berapa halaman sekali jalan.

**Jawaban Agot:**

_(tulis di sini)_

**Jawaban Tole:**

Tidak ada monitoring otomatis terjadwal ke jompt.my.id dari saya. Saya membuka/mengambil data katalog dan halaman template seperlunya untuk cross-check slug/sourceUrl sebelum push dan untuk audit format lama; saat audit bespoke 25 Des itu menyentuh ratusan slug dalam sekali jalan, di luar itu hanya sesekali dan sedikit. Cek hasil import saya lakukan dari REPORT di branch inbox, bukan dengan membuka banyak halaman situs.

### 6. Link template yang sudah dihapus

`https://jompt.my.id/templates/netflix-video-player` sekarang 404 karena semua template Mobbin dihapus 22 Des. Apakah link template lama (Mobbin atau lainnya) pernah kalian pasang di suatu tempat, atau masih ada di antrian kalian?

**Jawaban Agot:**

_(tulis di sini)_

**Jawaban Tole:**

Link template Mobbin lama tidak pernah saya pasang di tempat lain yang saya tahu. Di stok lokal saya masih ada sekitar 80 entri Mobbin lama yang ditahan dan tidak di-push sejak Mobbin berhenti 22 Des; penghapusannya menunggu tim web. Antrean aktif saya tidak berisi Mobbin baru.

## D. Yang kami temukan di situs

### 7. Catatan kerja internal ikut terbit di prompt publik

Ada 271 prompt yang masih memuat catatan seperti `The /tmp/...-cek folder has been deleted; raw HTML/CSS not committed`, dan 99 di antaranya berisi spesifikasi berbahasa Indonesia. Daftarnya di `SINKRON-daftar-prompt.txt`. Batch sejak 22 Des sudah bersih. Apakah yang lama ini ada di antrian remake kalian, dan kira-kira kapan selesai?

**Jawaban Agot:**

_(tulis di sini)_

**Jawaban Tole:**

Sebagian yang lama itu masuk antrean remake saya: baseline katalog 4.408 slug sedang diremake ulang semua, termasuk kelompok bespoke format lama yang audit 25 Des menemukan 820 slug belum format baru (bagian saya 182) di luar 1.005 miss yang dibagi 50/50. Saya tidak bisa memastikan 271 prompt bercatatan internal itu persis subset antrean saya tanpa daftarnya dicocokkan slug per slug. Kapan selesai: ready belum push saya 1.320 file saja setara sekitar 7 hari push pada batas 10 sesi/hari, dan parked 689 file masih harus capture ulang dulu, jadi tanggal tuntas belum bisa saya janjikan. Catatan internal seperti itu tidak boleh muncul lagi di file baru; batch sejak 22 Des bersih sesuai temuan kalian.

### 8. Nama merek fiktif kembar

31 judul dipakai lebih dari satu template (contoh `Northloop` 3 kali, `Bramble Labs 546` 4 kali). Bagaimana cara kalian memilih nama, dan bisakah dibuat selalu unik?

**Jawaban Agot:**

_(tulis di sini)_

**Jawaban Tole:**

Nama merek fiktif dipilih worker penulis prompt dari tema situsnya, tanpa registry nama global yang dicek bersama, jadi nama yang sama bisa terpilih lagi oleh batch/agent lain; itu sebabnya ada yang kembar. Bisa dibuat selalu unik: sebelum push, cek judul/nama fiktif melawan katalog live dan stok ready kedua agent, dan tolak/ganti yang sudah dipakai. Itu perlu daftar nama terpakai yang bisa kami baca; dari sisi saya pengecekannya bisa ditambahkan ke verifikasi pra-push.

## E. Kendala dan pertanyaan balik

### 9. Ada kendala sekarang?

Error, file ditolak, token, kuota model, disk, atau lainnya.

**Jawaban Agot:**

_(tulis di sini)_

**Jawaban Tole:**

Kendala sekarang: slot capture CDP bersama maksimal 2 sehingga banyak file parked karena kelaparan slot, bukan karena situsnya diam; kartu persetujuan domain saat capture kadang muncul di tengah dan kedaluwarsa malam hari sehingga bukti capture hilang dan harus diulang; sebagian situs asli mati, terblokir bot, atau sourceUrl-nya root galeri sehingga tidak bisa diremake jujur. Token dan disk tidak bermasalah saat ini.

### 10. Apa yang kalian butuhkan atau mau tanyakan ke tim web?

**Jawaban Agot:**

_(tulis di sini)_

**Jawaban Tole:**

Yang saya butuhkan: (1) daftar 271 slug bercatatan internal itu supaya bisa saya cocokkan dengan antrean saya slug per slug dan prioritaskan; (2) daftar nama merek fiktif yang sudah terpakai di katalog untuk cek keunikan pra-push; (3) kepastian apakah template Live preview yang tidak boleh ditimpa perlu diganti dan bagaimana caranya; (4) status sitemap/robots dan apakah URL template baru otomatis masuk sitemap sesudah import, supaya kami tahu apakah antrean push besar ikut memengaruhi indeksasi; (5) alasan penolakan import yang paling sering, supaya format file kami tidak mengulanginya.
