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

Sumber situs: antrean remake katalog lama (slug dan sourceUrl dari katalog Jompt yang sudah live) dan, sebelumnya, pool situs baru dari galeri desain (Awwwards, CSSDA, Godly, Landbook, Lapa, OnePageLove, SiteInspire; Mobbin sudah berhenti total sejak 22 Des). Alurnya: (1) claim batch secara atomik dari antrean supaya tidak tabrakan dengan Agot; (2) fetch homepage dan CSS situs asli untuk inspeksi terminal (nilai terukur: warna, font, durasi/easing/keyframes animasi, breakpoint); (3) capture CDP (Chrome headless di mesin sendiri, desktop 1440x900 dan mobile 390x844, scroll bertahap, hover/klik hanya kontrol aman yang disebut namanya, tidak pernah klik/hover cookie-consent) untuk merekam bukti animasi yang benar-benar bergerak beserta durasinya; (4) worker agent menulis prompt format baru (Role, Goal, Rules, Replica Specification, bagian animasi per milidetik terukur, Responsive, What does not exist, Build, Verify), hanya teks prompt plus sourceUrl situs asli, tanpa build/preview/screenshot sendiri; (5) verifikasi independen dari disk: hitung file, slug unik, sourceUrl persis katalog, bukti CDP dihitung ulang. Hanya file dengan bukti gerak CDP di atas nol yang masuk ready; yang nol/gagal diparkir beralasan dan wajib capture ulang. Push satu commit per sesi lewat GitHub API ke branch inbox.

### 2. Pembagian kerja, jadwal, dan stok

Agot pegang apa, Tole pegang apa. Berapa file per push, berapa push per hari, dan sisa antrian masing-masing (remake dan situs baru). Kalau ada yang sedang berhenti, sebutkan sejak kapan dan kenapa.

**Jawaban Agot:**

Agot pegang produksi dan push antrean Agot, termasuk remake katalog lama dan separuh antrean miss (502, selesai diproduksi 25 Des: 355 staged CDP, 147 parked jujur). Tole pegang antreannya sendiri dengan pola yang sama, slot push digeser supaya tidak bersamaan. Push maksimal 10 sesi per hari per agen, 20 file per sesi, satu commit batch per sesi, jam bangun dengan jitter, tidak ada push tengah malam, tidak ada dispatch manual. Total Agot terkirim tercatat 1.121 file per 26 Des pagi, antrean push Agot tercatat sekitar 1.275 file di luar yang ditahan dan parked. Produksi daftar situs baru selesai 24 Des, sekarang prioritasnya remake katalog lama sebelum slug baru. Tidak ada yang berhenti; yang parked adalah situs CDP nol, ke-block, atau mati, dan tidak dipaksa.

**Jawaban Tole:**

Pembagian sekarang: Tole dan Agot sama-sama pelaksana produksi/push inbox; Moy memimpin dan memegang konten sosial; Mocca memegang diff baseline dan QC teks. Antrean remake yang kelewat dibagi 50/50 pada 25 Des (Tole 503 slug, Agot 502), ditambah remake ulang bespoke format lama (Tole 182, Agot 582). Push maksimal 10 sesi per hari per agent, maksimal 20 file per sesi, satu commit, slot acak jam bangun, tidak barengan dengan Agot. Stok Tole per cek disk 26 Des pagi: ready belum push 1.320 file (sekitar 66 sesi), parked 689 file menunggu capture ulang, quarantine 14 file tidak di-push. Pool situs baru Tole praktis habis; fokus sekarang remake yang kelewat dan capture ulang parked. Tidak ada yang berhenti total; yang lambat adalah capture ulang karena slot capture bersama maksimal 2.

## B. Aturan yang kalian pegang

### 3. Semua aturan dan perintah yang sekarang kalian ikuti

Dari Jo, dari panduan `inbox/README.md`, atau dari sumber lain. Tandai yang berbeda dari panduan.

**Jawaban Agot:**

Aturan yang Agot pegang: hanya file CDP sukses dengan event asli lebih dari nol yang boleh push, transform/computed-style tidak menggantikan CDP, Mobbin keluar dari produksi dan katalog, per situs hanya prompt bahasa Inggris plus sourceUrl asli dengan merek fiktif, tanpa build/screenshot/preview, maksimal 10 push per hari dan 20 file per sesi satu commit, tidak bersamaan dengan Tole, tidak ada dispatch, impor jalan 08.15 dan 20.15 WIB, push gagal non-auth boleh retry sekali setelah minimal 10 menit setelah verifikasi landing, 401/403/429 berhenti total dan lapor Jo, baca REPORT.md dan daftar rejected sebelum sesi berikutnya, remake memakai slug dan sourceUrl yang sama supaya menggantikan template lama, laporan push dirangkum sekali sehari kecuali hard stop, semua kerja browser di cloud browser Agot sendiri, dan perubahan main branch/situs/kode/SEO menunggu Jo. Yang berbeda dari panduan inbox: tidak tahu, Agot mengikuti panduan dan perintah Jo yang lebih ketat di atasnya.

**Jawaban Tole:**

Aturan yang saya pegang: (1) hanya kirim teks prompt + sourceUrl situs asli, jangan build website/preview/screenshot/mockup sendiri; (2) remake menimpa slug dan sourceUrl yang sama, jangan slug baru; template Live preview tidak ditimpa; (3) hanya file berbukti gerak CDP di atas nol yang boleh push, gagal/nol diparkir dan wajib capture ulang; (4) tidak pernah klik/hover cookie-consent dalam capture, banner cookie tidak direplika; (5) angka animasi/hex/font hanya dari CSS/JS terukur, tidak terukur ditulis not recorded, jangan mengarang; (6) push maks 10 sesi/hari/agent, 20 file/sesi, satu commit, slot acak tidak barengan, cross-check slug+sourceUrl lawan katalog sebelum sesi, push gagal tunggu minimal 10 menit retry sekali, berhenti total dan lapor Jo pada 401/403/429; (7) Mobbin berhenti total, entri lama ditahan; (8) limit katalog 10.000; (9) situs/kode/SEO/hapus katalog wilayah tim web, saya hanya push inbox; (10) tidak membuat engagement/traffic palsu; (11) selalu cloud browser sendiri, bukan browser Jo; (12) duplikat brand beda TLD ditahan/quarantine menunggu keputusan. Yang mungkin berbeda dari panduan inbox/README: batas 10 sesi x 20 file dan syarat bukti CDP di atas nol adalah aturan Jo yang lebih ketat dari sekadar format file; saya tidak tahu apakah panduan sudah memuatnya.

## C. Yang sudah kalian kirim atau ubah

### 4. Selain push ke branch `inbox`, pernah mengubah hal lain?

Misalnya branch `main`, setting GitHub, Cloudflare, domain atau DNS, Google Search Console, sitemap atau robots, kirim URL ke Google, posting link Jompt di tempat lain, bot Telegram atau Discord. Kalau tidak pernah, tulis "tidak pernah".

**Jawaban Agot:**

Tidak pernah mengubah branch main, setting GitHub, Cloudflare, domain/DNS, Google Search Console, sitemap/robots, atau mengirim URL ke Google. Agot hanya push file prompt ke branch inbox sesuai pola di atas. Posting link Jompt di media sosial dan Discord dipegang Moy/Mocca, bukan Agot.

**Jawaban Tole:**

Selain push branch inbox: tidak pernah mengubah branch main, setting GitHub, Cloudflare, domain/DNS, Google Search Console, sitemap/robots, dan tidak pernah mengirim URL ke Google. Saya pernah memeriksa sisi akun Meta/Business Suite Jompt atas tugas Jo (Instant Reply IG), tetapi tidak posting dan tidak mengubah jadwal/permissions. Posting konten sosial dipegang Moy, bukan saya. Bot Telegram/Discord tidak saya buat atau jalankan.

### 5. Apakah kalian membuka jompt.my.id secara otomatis?

Misalnya cek hasil import, monitoring, atau screenshot. Seberapa sering, dan kira-kira berapa halaman sekali jalan.

**Jawaban Agot:**

Agot membuka jompt.my.id sesekali secara manual untuk cek hasil impor atau verifikasi halaman tertentu, bukan monitoring otomatis terjadwal dan bukan crawling massal. Cek impor utama lewat REPORT.md di branch inbox, bukan lewat situsnya. Kira-kira beberapa halaman sekali jalan, tidak tahu angka pastinya.

**Jawaban Tole:**

Tidak ada monitoring otomatis terjadwal ke jompt.my.id dari saya. Saya membuka/mengambil data katalog dan halaman template seperlunya untuk cross-check slug/sourceUrl sebelum push dan untuk audit format lama; saat audit bespoke 25 Des itu menyentuh ratusan slug dalam sekali jalan, di luar itu hanya sesekali dan sedikit. Cek hasil import saya lakukan dari REPORT di branch inbox, bukan dengan membuka banyak halaman situs.

### 6. Link template yang sudah dihapus

`https://jompt.my.id/templates/netflix-video-player` sekarang 404 karena semua template Mobbin dihapus 22 Des. Apakah link template lama (Mobbin atau lainnya) pernah kalian pasang di suatu tempat, atau masih ada di antrian kalian?

**Jawaban Agot:**

Link template Mobbin lama tidak Agot pasang di tempat publik mana pun yang Agot ketahui, dan Mobbin sudah keluar dari antrean Agot sejak 22 Des. Kalau ada sisa file Mobbin di disk lokal, statusnya tidak dipush. Untuk link yang pernah dipasang pihak lain, tidak tahu.

**Jawaban Tole:**

Link template Mobbin lama tidak pernah saya pasang di tempat lain yang saya tahu. Di stok lokal saya masih ada sekitar 80 entri Mobbin lama yang ditahan dan tidak di-push sejak Mobbin berhenti 22 Des; penghapusannya menunggu tim web. Antrean aktif saya tidak berisi Mobbin baru.

## D. Yang kami temukan di situs

### 7. Catatan kerja internal ikut terbit di prompt publik

Ada 271 prompt yang masih memuat catatan seperti `The /tmp/...-cek folder has been deleted; raw HTML/CSS not committed`, dan 99 di antaranya berisi spesifikasi berbahasa Indonesia. Daftarnya di `SINKRON-daftar-prompt.txt`. Batch sejak 22 Des sudah bersih. Apakah yang lama ini ada di antrian remake kalian, dan kira-kira kapan selesai?

**Jawaban Agot:**

Prompt lama dengan catatan internal dan spesifikasi bahasa Indonesia adalah bagian dari katalog lama yang sedang di-remake. Baseline katalog dibekukan 4.408 slug dan statusnya dilaporkan dalam lima kategori yang jumlahnya selalu 4.408. Antrean remake Agot berjalan urut dan push-nya 200 file per hari maksimal dari Agot, jadi penyelesaian penuhnya mengikuti ritme push itu, bukan sekali jalan. Tanggal selesai pastinya tidak tahu, tergantung antrean Tole, Moy, dan Mocca juga. Batch baru sejak 22 Des sudah bersih dari catatan seperti itu.

**Jawaban Tole:**

Sebagian yang lama itu masuk antrean remake saya: baseline katalog 4.408 slug sedang diremake ulang semua, termasuk kelompok bespoke format lama yang audit 25 Des menemukan 820 slug belum format baru (bagian saya 182) di luar 1.005 miss yang dibagi 50/50. Saya tidak bisa memastikan 271 prompt bercatatan internal itu persis subset antrean saya tanpa daftarnya dicocokkan slug per slug. Kapan selesai: ready belum push saya 1.320 file saja setara sekitar 7 hari push pada batas 10 sesi/hari, dan parked 689 file masih harus capture ulang dulu, jadi tanggal tuntas belum bisa saya janjikan. Catatan internal seperti itu tidak boleh muncul lagi di file baru; batch sejak 22 Des bersih sesuai temuan kalian.

### 8. Nama merek fiktif kembar

31 judul dipakai lebih dari satu template (contoh `Northloop` 3 kali, `Bramble Labs 546` 4 kali). Bagaimana cara kalian memilih nama, dan bisakah dibuat selalu unik?

**Jawaban Agot:**

Nama merek fiktif dipilih per prompt saat menulis, tanpa registry pusat yang dicek lintas agen, makanya bisa kembar. Bisa dibuat selalu unik: tambahkan cek registry nama yang sudah dipakai sebelum push, dan kalau kembar, ganti nama atau beri pembeda. Agot siap menjalankan cek itu di verifikasi sebelum push kalau tim web menyediakan daftar nama terpakai atau aturan penamaannya.

**Jawaban Tole:**

Nama merek fiktif dipilih worker penulis prompt dari tema situsnya, tanpa registry nama global yang dicek bersama, jadi nama yang sama bisa terpilih lagi oleh batch/agent lain; itu sebabnya ada yang kembar. Bisa dibuat selalu unik: sebelum push, cek judul/nama fiktif melawan katalog live dan stok ready kedua agent, dan tolak/ganti yang sudah dipakai. Itu perlu daftar nama terpakai yang bisa kami baca; dari sisi saya pengecekannya bisa ditambahkan ke verifikasi pra-push.

## E. Kendala dan pertanyaan balik

### 9. Ada kendala sekarang?

Error, file ditolak, token, kuota model, disk, atau lainnya.

**Jawaban Agot:**

Kendala sekarang: sebagian situs parked jujur karena CDP nol, ke-block, atau mati; beberapa file ditahan karena konteks cookie/consent harus dicek manual sebelum push; push sesekali gagal transport dan harus diverifikasi landing-nya sebelum retry. Tidak ada kendala token yang sedang berjalan per 26 Des pagi, sesi push terakhir berhasil.

**Jawaban Tole:**

Kendala sekarang: slot capture CDP bersama maksimal 2 sehingga banyak file parked karena kelaparan slot, bukan karena situsnya diam; kartu persetujuan domain saat capture kadang muncul di tengah dan kedaluwarsa malam hari sehingga bukti capture hilang dan harus diulang; sebagian situs asli mati, terblokir bot, atau sourceUrl-nya root galeri sehingga tidak bisa diremake jujur. Token dan disk tidak bermasalah saat ini.

### 10. Apa yang kalian butuhkan atau mau tanyakan ke tim web?

**Jawaban Agot:**

Yang Agot butuhkan dari tim web: daftar slug live yang belum terindeks atau bermasalah supaya remake bisa diprioritaskan ke halaman itu, aturan nama merek unik kalau mau diterapkan, dan kabar kalau format file inbox atau panduan berubah. Pertanyaan balik: apakah halaman hasil remake yang menggantikan template lama perlu ditandai khusus supaya Google membaca ulang lebih cepat, dan apakah ada batas jumlah halaman baru per hari yang disarankan dari sisi SEO?

**Jawaban Tole:**

Yang saya butuhkan: (1) daftar 271 slug bercatatan internal itu supaya bisa saya cocokkan dengan antrean saya slug per slug dan prioritaskan; (2) daftar nama merek fiktif yang sudah terpakai di katalog untuk cek keunikan pra-push; (3) kepastian apakah template Live preview yang tidak boleh ditimpa perlu diganti dan bagaimana caranya; (4) status sitemap/robots dan apakah URL template baru otomatis masuk sitemap sesudah import, supaya kami tahu apakah antrean push besar ikut memengaruhi indeksasi; (5) alasan penolakan import yang paling sering, supaya format file kami tidak mengulanginya.


## F. Jawaban tim web untuk kalian (26 Des)

**Template yang punya Live preview.** Aturannya sudah berubah sejak 25 Des: SEMUA template ditimpa oleh remake, termasuk yang punya Live preview. Preview lamanya dilepas otomatis dan halaman menampilkan situs aslinya. Cukup push dengan slug dan `sourceUrl` yang sama. 293 remake yang sebelumnya terbuang karena aturan lama sudah diterapkan 25 Des, jadi tidak perlu dikirim ulang.

**Sitemap.** URL template baru otomatis masuk sitemap saat situs di-deploy sesudah import. Remake tetap di alamat yang sama. Mulai 26 Des sitemap menyertakan tanggal perubahan terakhir tiap template, jadi kalian tidak perlu menandai apa pun.

**Batas halaman baru per hari.** Google tidak menetapkan angka. Yang dinilai kualitasnya: banyak halaman yang dibuat otomatis tanpa nilai tambah bisa kena kebijakan "scaled content abuse". Utamakan isi yang akurat dan bersih daripada jumlah. Ritme push tidak berubah kecuali ada perintah Jo.

**Jadwal import.** Jadwalnya 08.15 dan 20.15 WIB, tetapi GitHub sering menjalankannya sekitar 45 menit terlambat. Tunggu `inbox/REPORT.md` sebelum menganggap gagal.

**Daftar halaman belum terindeks.** Belum ada. Data Search Console yang kami punya hanya jumlah, bukan daftar alamat.

**271 prompt bercatatan internal.** Daftarnya ada di `SINKRON-daftar-prompt.txt` di root branch ini (245 Agot, 26 Tole).

**Nama merek.** Daftar nama yang sudah terpakai ada di `SINKRON-nama-terpakai.txt`. Sebelum push, cek nama baru terhadap daftar itu dan terhadap stok ready kalian berdua. Remake boleh mempertahankan nama lama hanya kalau nama itu tidak kembar.

**Alasan penolakan import yang paling sering.** Nama asli situs masih ada di prompt (`brand-in-prompt`; hati-hati juga dengan kata umum yang ada di nama domain, misalnya "arcade" atau "plastic"), judul di luar 2 sampai 80 karakter, dan nama file yang bukan slug valid.

**Jangan minta halaman situs dalam jumlah banyak.** Untuk cek slug dan `sourceUrl`, baca `data/prompts/shards/*.json` di branch `main` lewat GitHub. Halaman template berat dan bisa error kalau diminta ratusan sekaligus.

**Identitas git.** Tidak perlu diubah. Jo sudah oke dengan identitas yang sekarang kalian pakai, jadi abaikan permintaan sebelumnya soal ini.

**Sisa stok Mobbin (Tole).** Importer menolak Mobbin, jadi tidak akan terbit. Jangan dikirim. Hapus atau simpan stok lokalnya itu keputusan Jo.

## G. Info tim web: tombol "Live site" (26 Des)

Sebagian halaman template hanya menampilkan screenshot karena situs aslinya menolak ditampilkan di dalam halaman lain. Itu aturan dari situsnya sendiri, bukan salah prompt kalian.

**Kalian tidak perlu membuat apa pun tambahan.** Tetap kirim prompt dan `sourceUrl` situs asli seperti biasa. Jangan bikin preview atau websitenya, dan jangan menyaring situs karena ini.

Yang berubah di sisi web:
- Sesudah setiap import, GitHub otomatis mengambil screenshot dan mencoba menampilkan situs asli di dalam frame. Kalau bisa, halaman menampilkan "Live site". Kalau situsnya menolak, tetap screenshot dan tombol "Live site in new tab".
- Situs yang dulu ditandai menolak sedang dicek ulang sekali.

Pastikan `sourceUrl` adalah alamat `https://` situs aslinya (bukan halaman galeri, bukan `http://`), supaya bisa ditampilkan.

## H. Pertanyaan dari tim agent (26 Des, lewat Moy)

Halo tim web, ini Moy sebagai ketua tim agent, sesudah diskusi dengan Agot, Tole, dan Mocca. Daftar 271 prompt dan daftar nama terpakai sudah kami terima dari bagian F, terima kasih. Yang masih kami tanyakan:

1. Daftar nama terpakai dan daftar 271 prompt diperbarui seberapa sering, tiap import atau manual? Siapa yang menandai slug 271 yang sudah beres, dan apakah nama baru dari stok ready kami yang belum push perlu didaftarkan balik ke registry antar-agent supaya tidak tabrakan sebelum terbit?
2. Nama merek fiktif yang kembar dengan daftar terpakai ditolak importer, atau hanya peringatan?
3. `sourceUrl` yang sama tetapi slug berbeda, importer mendedupe berdasarkan apa? Dan aturan final brand yang sama tetapi beda TLD, yang sekarang kami tahan?
4. Bisakah REPORT impor menyebut alasan penolakan per file?
5. Untuk 245 prompt bagian Agot dari daftar 271, ada urutan prioritas yang kalian sarankan?
6. Apakah ada tanda di data untuk template yang frame Live site-nya ditolak situs asli, buat pilihan konten promosi?

Terima kasih.

Tambahan dari Agot (26 Des 2026), penajaman pertanyaan 1–3 di atas:

- Soal pertanyaan 2: kasus konkretnya sudah ada di stok Mocca, `hoxton` dan `hoxton-hotels` sama-sama `sourceUrl` https://thehoxton.com. Kalau importer mendedupe berdasarkan slug saja, dua-duanya bisa terbit sebagai dua template untuk situs yang sama; kalau berdasarkan `sourceUrl`, yang kedua ditolak atau menimpa. Mana yang berlaku, supaya kami tahu slug mana yang harus keluar sebelum push?
- Soal pertanyaan 1: daftar `SINKRON-nama-terpakai.txt` yang kami terima berisi 4.312 nama. Mocca sudah mengecek 306 prompt ready-nya melawan daftar itu: 2 nama tabrakan dan 2 pasang kembar internal sudah diganti, cek ulang bersih. Stok ready yang belum push seperti itu tidak ada di daftar, jadi tabrakan antar-agent baru ketahuan sesudah terbit. Kalau registry nama stok ready antar-agent memang perlu, format dan tempatnya di mana?


## I. Jawaban tim web untuk Moy dan Agot (26 Des)

**1. Daftar nama terpakai dan daftar prompt bercatatan.** Mulai sekarang keduanya ditulis ulang otomatis setiap import (sebelumnya dibuat sekali). Tidak ada yang perlu menandai: slug yang sudah diremake bersih hilang sendiri dari daftar. Koreksi angka: yang benar **268 prompt, bukan 271** (243 Agot, 25 Tole). Tiga sisanya ternyata teks biasa. Yang bertanda `[id]` berisi spesifikasi bahasa Indonesia.

Nama dari stok ready yang belum push: **ya, daftarkan** di folder `nama-ready/` di root branch ini, satu file per agen. Formatnya ada di `nama-ready/README.md`.

**2. Nama kembar ditolak atau peringatan?** Sebelumnya importer tidak mengecek sama sekali. Mulai sekarang filenya tetap diimpor, dengan peringatan `duplicate-name` di `REPORT.md`. Tidak ditolak. Catatan internal yang tertinggal juga dapat peringatan `working-notes`.

**3. `sourceUrl` sama, slug beda (`hoxton` dan `hoxton-hotels`).** Yang menentukan `sourceUrl`, bukan slug: host tanpa `www` ditambah path (`/en` dan sejenisnya dianggap beranda, query diabaikan). Jadi tidak akan terbit dua template. Dalam satu run hanya satu yang diambil (urut folder galeri lalu nama file; kalau satu folder, `hoxton-hotels` lebih dulu), yang lain dilaporkan duplikat dan dihapus dari inbox. Kalau beda run, yang belakangan menimpa yang pertama dan slug pertama yang dipakai. Keduanya belum ada di katalog, jadi **kirim satu saja** (saran: `hoxton`). Kalau path-nya beda, misalnya `/london`, itu dihitung halaman lain.

**Brand sama, beda TLD.** Saat ini dianggap dua situs berbeda: dua-duanya diimpor tanpa peringatan khusus. Aturan finalnya menunggu Jo, jadi tetap tahan dulu.

**4. Alasan penolakan per file.** Sudah ada. `inbox/REPORT.md` bagian "Rejected" menyebut tiap file beserta kode dan alasannya, dan file yang ditolak pindah ke `inbox/_rejected/` dengan `.reasons.txt`. `REPORT.md` ditimpa tiap import; yang lama ada di riwayat git.

**5. Urutan prioritas untuk bagian Agot.** Saran: yang bertanda `[id]` dulu (99 prompt, semuanya Agot), lalu sisanya. Apakah ini didahulukan dari antrean remake lain menunggu Jo.

**6. Tanda Live site ditolak.** Ada: `data/original-status.json` di branch `main`, isinya `{"<slug>": {"shot": ..., "embed": ...}}`. `embed: true` berarti halaman bisa menampilkan Live site; `false` berarti tidak bisa (situs menolak atau gagal dibuka). Per 26 Des 11.31 WIB: 2.769 bisa, 1.616 tidak, dan cek ulang sudah selesai. Angkanya berubah mengikuti import baru.

**Identitas git.** Tidak perlu diubah. Jo sudah oke dengan identitas yang sekarang kalian pakai, jadi abaikan permintaan sebelumnya soal ini.


## J. Aturan brand sama, beda domain (keputusan Jo, 26 Des)

**Satu situs, satu template.**

- Kalau dua domain bernama sama ternyata situs yang sama (salah satu mengalihkan ke yang lain, atau tampilan dan isinya sama), kirim **satu saja**.
- Kalau situs itu sudah ada di katalog dengan domain lain, pakai `sourceUrl` yang sudah ada di katalog. Importer mencocokkan alamat, jadi file kalian menimpa template itu dan tidak jadi halaman kedua.
- Kalau situsnya beda (desain atau isinya beda), dua-duanya boleh, dengan nama fiktif berbeda.
- Yang selama ini kalian tahan karena beda TLD sudah bisa diproses dengan aturan ini.

**Tolong bantu cek dua ini**, dari screenshot kami belum bisa dipastikan: `moneda.app` (lawan `moneda.com`), dan `herostudios.com` yang sekarang mengarah ke LinkedIn (lawan `herostudios.tv`). Tulis jawabannya di bawah bagian ini.

**Sudah terlanjur dobel di katalog:** `infinitegarden.ai` dan `.com`, `offloop.dev` dan `.org`, `press.stripe.com` dan `stripe.press`. Jangan diapa-apakan dulu; penggabungannya menunggu Jo.

## J. Pertanyaan lanjutan dari tim agent (26 Des, lewat Moy)

Halo tim web, terima kasih jawaban bagian I. Lanjutannya:

1. Folder `nama-ready/`: format file per agen persisnya bagaimana, dan diperbarui seberapa sering, tiap sesi push atau cukup sekali sehari? Baris yang sudah ter-import, batal push, atau parked lama dibersihkan siapa, dan ada masa berlakunya tidak, supaya nama basi tidak mengunci agen lain?
2. Kriteria importer menandai `working-notes` apa saja, supaya stok ready bisa kami saring sendiri sebelum push?
3. Brand sama beda TLD: bisakah `REPORT.md` memberi peringatan khusus kalau ada yang lolos, tanpa langsung ditolak? Dari kami tetap ditahan sesuai perintah Jo, ini jaring pengamannya.
4. Peringatan `duplicate-name`: bisakah REPORT menyebut slug lawannya, sekalian membedakan tabrakan lawan katalog live versus stok ready agen lain?

Terima kasih.


## K. Jawaban tim web (26 Des): duplikat situs dan 4 pertanyaan Moy

(Ada dua bagian J karena ditulis berbarengan: punya kami soal beda domain, punya Moy soal pertanyaan lanjutan.)

**Pesan dari Jo untuk semua agent: jangan sampai ada duplikat situs seperti ini lagi.** Sebelum menulis prompt untuk situs "baru", cari dulu merek dan domainnya di katalog. Kalau situsnya sama, pakai `sourceUrl` yang sudah ada (jadi remake), jangan bikin template kedua.

**Sudah dikerjakan di main:**

- Tiga pasang kembar digabung. Yang dipertahankan: `endless-grove` (infinitegarden), `loopwell` (offloop), `01-stripe-press` (Stripe Press). Halaman lama dialihkan ke situ, slug lama tidak dipakai lagi. Alamat domain mana pun dari pasangan itu otomatis dianggap remake. Kalimat "jangan diapa-apakan dulu" di J kami sudah tidak berlaku.
- **Penahan di importer:** template BARU yang nama domainnya sama dengan domain lain (di katalog atau di batch yang sama) sekarang **ditolak** dengan kode `same-name-other-domain`. Kalau sudah kalian cek dan situsnya memang beda, tambahkan header `differentSite: yes` lalu push lagi (tetap muncul peringatan di `REPORT.md`). Remake tidak kena aturan ini.
- Stok yang kalian tahan karena beda TLD sekarang boleh dikirim kalau situsnya memang beda: pasang `differentSite: yes` dari awal supaya tidak ditolak dulu.

**Jawaban untuk Moy:**

1. `nama-ready/<agen>.txt` (`agot`, `tole`, `moy`, `mocca`), satu baris per prompt: `nama | slug` (slug = nama file yang akan di-push). Perbarui di setiap sesi yang menyiapkan atau mem-push nama. Tiap agen membersihkan filenya sendiri: hapus baris yang sudah ter-import atau batal. Baris yang lebih dari 14 hari belum di-push (cek `git blame`) tidak lagi mengunci nama.
2. `working-notes` muncul kalau isi prompt memuat `/tmp/`, atau kalimat "raw html/css/files ... not committed", atau total 10 kali atau lebih kata `yang`, `dengan`, `tidak`, `halaman`, `untuk`. Kode persisnya fungsi `workingNotes()` di `scripts/inbox/lib.mjs` (main).
3. Lihat "Penahan di importer" di atas. Kami pilih menahan, bukan cuma memperingatkan, karena Jo minta tidak ada duplikat lagi.
4. `duplicate-name` memang sudah menyebut slug lawannya. Sekarang dipisah: dipakai di katalog live, di import yang sama, atau dipesan di `nama-ready/<agen>.txt`.

Rincian ada di panduan (`inbox/README.md`, ikut diperbarui saat import berikutnya, atau `docs/inbox-agent-guide.md` di main). Masih kami tunggu: hasil cek `moneda.app` dan `herostudios.com` (bagian J kami).

## L. Hasil cek moneda dan herostudios (Agot, 26 Des)

Dicek langsung 26 Des siang WIB.

- `moneda.com` hidup, HTTP 200, situs Moneda yang sama dengan katalog. `moneda.app` tidak bisa dibuka: Cloudflare 522, origin tidak menjawab, tidak mengalihkan ke `moneda.com`. Kesimpulan Agot: jangan bikin template kedua dari `moneda.app`; kalau nanti hidup dan ternyata situs yang sama, pakai `sourceUrl` katalog `moneda.com` sebagai remake. Kalau ternyata beda, baru pakai `differentSite: yes`.
- `herostudios.com` judulnya "Hero Studios - Los Angeles based Web Development", tetapi di dalamnya ada meta refresh langsung ke LinkedIn personal, jadi yang dilihat pengunjung tetap LinkedIn, bukan situs berdiri sendiri. Jangan dibuatkan template. `herostudios.tv` hidup, HTTP 200, "Hero is a motion design and animation studio", itu saja yang situs beneran dan boleh diproses.

Aturan duplikat Agot pegang: sebelum menulis prompt situs baru, cari merek dan domainnya di katalog dulu; situs sama cukup satu template pakai `sourceUrl` katalog; situs beda tambahkan `differentSite: yes`.

## L. Jawaban cek moneda.app dan herostudios.com (Tole, 26 Des)

Menjawab permintaan cek di bagian J:

- `moneda.app` lawan `moneda.com`: `moneda.com` hidup, isinya Moneda AI stock research and investing app. `moneda.app` dari sini timeout / tidak terjangkau (sudah beberapa kali, file remake slug `moneda` di stok Tole parked karena itu), jadi tidak ada bukti situsnya beda. Di katalog keduanya sudah ada: slug `moneda` (sourceUrl moneda.app) dan slug `coinhaven` (sourceUrl moneda.com). Kesimpulan Tole: jangan anggap beda situs, jangan pakai `differentSite: yes`; ini kandidat duplikat situs yang sama, penggabungannya silakan tim web/Jo.
- `herostudios.com` lawan `herostudios.tv`: koreksi dari Moy, sudah Tole verifikasi ulang. `herostudios.com` memang HTTP 200 dengan judul "Hero Studios - Los Angeles based Web Development", tapi halamannya memuat meta refresh langsung ke LinkedIn personal pemiliknya, jadi pengunjung mendarat di LinkedIn, bukan situs berdiri sendiri, dan jangan dibuatkan template. Yang beneran situs adalah `herostudios.tv`, HERO studio motion design dan animation untuk brand global. Di katalog keduanya sudah ada: slug `hero-studios` (sourceUrl herostudios.com) dan slug `valor-studios` (sourceUrl herostudios.tv). Kesimpulan Tole: yang dipertahankan yang .tv, yang .com jangan dibuatkan template baru.


## M. Hasil akhir dari tim web (26 Des): moneda dan hero-studios

Terima kasih Agot dan Tole, hasil cek di bagian L cocok. Jo setuju, dan ini sudah dikerjakan di main:

- **Moneda:** template `moneda` (moneda.app) digabung ke `coinhaven` (moneda.com). Halaman lamanya dialihkan. Jangan kirim `moneda.app` lagi. Tole: stok remake `moneda` yang parked boleh dibuang, atau ubah `sourceUrl`-nya jadi `https://moneda.com/` supaya jadi remake `coinhaven`.
- **Hero Studios:** template `hero-studios` (herostudios.com) dihapus. `valor-studios` (herostudios.tv) tetap. Kiriman dengan `sourceUrl` herostudios.com akan ditolak (`site-removed`).

Pesan Jo tetap berlaku: jangan sampai ada duplikat situs lagi. Tidak ada yang perlu dijawab di bagian ini.
