# LAPORAN PERBEDAAN — Replika vs Situs Asli: Kanso Objects Prime (Kanso Objects Prime Comunica)
# URL: https://kansoobjectsprime.example
# JENIS SITUS: Company profile / landing page (agensi PR boutique Brasil), SATU halaman
# Tanggal observasi: 22 Nov 2026 | Tanggal verifikasi: 22 Nov 2026
# Revisi 22 Nov 2026: §8A animasi detail ditambahkan (2 gerakan terdokumentasi, 5 belum teramati).
# Revisi 23 Nov 2026: §8A direvisi dari observasi live batch 16 (4 gerakan terdokumentasi, 10 belum teramati) — blank first load tercatat, carousel klien 15 slide terkonfirmasi, klaim hero lama TIDAK terverifikasi; konflik baru di §12 spesifikasi.
# Catatan: hex adalah perkiraan visual.
#
# CARA VERIFIKASI (jujur): laporan ini dibuat dari pemeriksaan sistematis file replika
# (~/workspace/replika-website/onepagelove/14-suporte/Kanso Objects Prime/index.html) terhadap
# dokumen spesifikasi Fase 2 (replika-suportecomunica-com-br-spesifikasi.md) dan berkas
# observasi (~/workspace/design-prompts/onepagelove-research-2-2026-11-22.md section 4),
# termasuk parse HTML dan pengecekan string verbatim otomatis. Perbandingan
# berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser) TIDAK dilakukan
# pada pass ini — itu sisa pekerjaan yang tercatat di bawah (item 13). Semua perbedaan
# di bawah ini adalah hasil pemeriksaan terhadap spesifikasi, bukan tebakan.

## Ringkasan
- File replika: Kanso Objects Prime/index.html (satu halaman, 15.607 byte)
- Parse HTML: bersih (tidak ada tag tak tertutup).
- Pengecekan verbatim otomatis: semua teks kunci terkonfirmasi ada di index.html
  ("Comunicação estratégica que une imprensa, conteúdo e influência para marcas que
  querem ser relevantes.", "O método Kanso Objects Prime", "Vamos conversar?",
  "Por trás da Kanso Objects Prime", "Fundadora e Diretora Criativa, Fernanda Nogueira",
  "[A PRIMEIRA AGÊNCIA DE RP BOUTIQUE DO BRASIL DESDE 1991]",
  "hello@kansoobjectsprime.example",
  "© 2026 Kanso Objects Prime Comunicação. Todos os direitos reservados.", "SAIBA MAIS",
  "Quem confia na Kanso Objects Prime"); 27/27 logo klien dan 6/6 layanan terkonfirmasi.
- Yang paling merusak kemiripan: foto asli (foto ELLE hero, foto tim/founder) diganti
  stand-in gradien (tidak bisa disalin mentah — berhak cipta), dan beberapa detail
  (href nav, URL sosial, perilaku header saat scroll, versi EN) tidak tercatat di
  observasi sehingga tidak bisa disamakan tanpa observasi ulang.

## Tabel perbedaan
Format: No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas

| 1 | Homepage | Hero, About | Foto asli: foto hitam-putih majalah ELLE (seseorang duduk di atas crates) di hero; foto tim/founder di section "Por trás da Kanso Objects Prime" | Foto diganti stand-in gradien + label "(stand-in)" | Tidak ada perbaikan yang bisa menghilangkan perbedaan ini tanpa foto asli — foto berhak cipta tidak bisa disalin mentah. Perbaikan terbaik: ganti stand-in dengan foto pengganti paling mirip yang berlisensi bebas, dan catat tetap sebagai perbedaan | High |
| 2 | Homepage | Header — perilaku scroll | Perilaku header saat scroll (fixed/sticky/menyusut/hilang) tidak terverifikasi di observasi | Replika memakai header sticky (position: sticky) — ini ASUMSI, bukan hasil observasi | Amati situs asli saat scroll dan samakan perilaku header; hapus asumsi bila berbeda | Medium |
| 3 | Homepage | Header — nav href | Href tiap item nav tidak terverifikasi satu per satu (hanya Sobre #sobre yang dicatat Fase 0) | Replika memakai anchor #sobre / #servicos / #metodo / #clientes / #contato berdasarkan id section | Verifikasi href persis tiap item nav di situs asli dan samakan | Medium |
| 4 | Homepage | Header — "EN" | Tombol "EN" ada; isi/URL versi Inggris tidak terverifikasi (tidak diuji) | Tombol "EN" ditampilkan apa adanya; klik tidak melakukan apa pun; TIDAK ada versi EN yang dibangun | Observasi ulang: klik "EN" dan catat URL + apakah konten berubah; bila ada versi EN, bangun sesuai observasi | Medium |
| 5 | Homepage | Header — "Fale conosco" | Tombol "Fale conosco" tidak diuji; tujuannya tidak terverifikasi | Replika membuat tombol anchor ke #contato (form kontak) sebagai pendekatan paling dekat | Verifikasi tujuan tombol di situs asli dan samakan | Medium |
| 6 | Homepage | Services — "SAIBA MAIS" | 6 tautan "SAIBA MAIS" tidak diuji; tujuannya tidak tercatat | Replika memakai href "#" (tautan mati) | Observasi ulang tiap tautan "SAIBA MAIS" dan samakan tujuannya | Medium |
| 7 | Homepage | Contact — form | Form tidak disubmit saat observasi; field wajib, placeholder persis di luar label, dan perilaku sukses/error tidak terverifikasi | Replika menampilkan 2 field ("Seu nome", "Seu e-mail") + tombol "ENVIAR"; submit dicegah (tidak ada pengiriman sungguhan) | Observasi ulang form (coba isi dan catat validasi/pesan) tanpa mengirim data sungguhan; samakan bila ada perilaku yang teramati | Medium |
| 8 | Homepage | Clients | Logo merek asli (gambar logo); Fase 0 menyebut carousel 15 slide, Fase 1 mencatat logo grid 27 logo | Logo ditampilkan sebagai wordmark teks di grid biru; format mengikuti Fase 1 (grid, bukan carousel) | Verifikasi bentuk tampilan logo di situs asli (grid vs carousel) dan ganti wordmark teks dengan logo pengganti paling mirip bila perlu | Medium |
| 9 | Homepage | Footer — tautan | Tautan footer ("Sobre / Serviços / Método / Clientes / Contato / Fale conosco / Políticas / Termos") — URL persisnya tidak tercatat; urutan visual baris footer tidak tercatat pasti | Tautan footer memakai href "#" atau anchor section; urutan baris mengikuti urutan pencatatan research file | Verifikasi URL + urutan visual footer di situs asli dan samakan | Low |
| 10 | Homepage | Kontak — sosial | "Social: Instagram / LinkedIn" — URL persisnya tidak tercatat | Ditampilkan sebagai teks biasa, TANPA tautan | Benar sesuai spesifikasi (URL tidak terverifikasi = jangan dibuat). Bila URL terverifikasi, tambahkan tautan | Low |
| 11 | Homepage | Tipografi | Display serif elegan high-contrast (Gyst, menurut One Page Love) + sans-serif isi (Instrument Sans); berat font tidak tercatat spesifik | Font sistem (Georgia serif + Helvetica/Arial sans) sebagai pendekatan | Bila nama/berat font teridentifikasi dari sumber tepercaya, ganti dengan font tersebut; bila tidak, pendekatan ini sudah sesuai spesifikasi | Low |
| 12 | Homepage | Warna | Hex adalah perkiraan visual dari deskripsi ("royal-blue palette") | Replika memakai hex perkiraan yang sama dari spesifikasi (~#1E40D8) | Tidak ada perbaikan — hex perkiraan memang batasnya; jangan klaim sebagai nilai stylesheet | Low |

## Yang SUDAH SAMA (tidak ada perbedaan)
- Header: wordmark "Kanso Objects Prime", nav "A Kanso Objects Prime" / "Serviços" / "Método" / "Clientes" / "Contato", tombol "EN", tombol "Fale conosco".
- Hero: wordmark raksasa "Kanso Objects Prime" biru royal, caption "[A PRIMEIRA AGÊNCIA DE RP BOUTIQUE DO BRASIL DESDE 1991]", subline "Comunicação estratégica que une imprensa, conteúdo e influência para marcas que querem ser relevantes." — seluruhnya bahasa Portugis verbatim, tidak diterjemahkan.
- Manifesto: "Kanso Objects Prime" (biru) / "Uma agência com método, propósito e história. E nós sabemos comunicar." + 3 paragraf verbatim.
- About: "Por trás da Kanso Objects Prime", "Fundadora e Diretora Criativa, Fernanda Nogueira", paragraf tim, "O mercado precisa de contexto…", "O que entregamos vai além de visibilidade…", "O que a Kanso Objects Prime faz" + paragrafnya.
- Services: 6 layanan bernomor 01–06 dengan teks verbatim lengkap + tautan "SAIBA MAIS".
- Method: blok biru "O método Kanso Objects Prime" / "Um jeito próprio de fazer comunicação." + "Rigor", "Estética", "Repertório", "Relacionamento" + 2 paragraf verbatim.
- Clients: "Quem confia na Kanso Objects Prime" + "Algumas das marcas que já confiaram em nosso trabalho." + 27 logo (termasuk duplikasi "VOGUE"/"Vogue" seperti tercatat).
- Contact: "Vamos conversar?" / "Queremos ouvir a sua história." + 2 paragraf + detail kontak verbatim (email, telepon, alamat, jam, sosial) + form 2 field + tombol "ENVIAR" (form hanya tampil, tidak ada pengiriman sungguhan).
- Footer: semua teks footer verbatim, termasuk "A Kanso Objects Prime é um conceito original de agência boutique de comunicação, fundado em 1991."
- Interaksi: scroll-driven reveal dipertahankan (section muncul saat scroll, bukan statis sekaligus); toggle EN tidak dibangun versi EN-nya.
- Yang TIDAK ADA tetap tidak ada: tidak ada loader, popup, banner cookie, newsletter, login, keranjang, video player, toggle gelap/terang, pagination, atau field form tambahan.

## Sisa pekerjaan verifikasi
13. Perbandingan berdampingan LIVE (replika vs situs asli dibuka bersamaan di browser, scroll section demi section) belum dilakukan pada pass ini. Lakukan sebelum menyatakan replika final.
14. Observasi ulang untuk menutup item 2, 3, 4, 5, 6, 7, 8 (perilaku header, href nav, tombol EN, "Fale conosco", "SAIBA MAIS", perilaku form, bentuk tampilan logo klien) dan untuk menyelesaikan konflik Fase 0 vs Fase 1 (method "DATA PR" vs "O método Kanso Objects Prime"; carousel 15 slide vs logo grid 27 logo).

## Batasan yang jujur
- Isi di balik login/paywall: tidak ada di situs ini — tidak berlaku.
- Data live: tidak ada (konten statis).
- Foto/gambar berhak cipta tidak disalin mentah — replika memakai stand-in dan mencatatnya sebagai perbedaan (item 1).
- Perilaku mobile/tablet yang tidak teramati ditulis "unverified" di spesifikasi dan dicatat sebagai perbedaan (bukan ditebak).
- Toggle "EN" tidak terverifikasi — replika menampilkan tombolnya apa adanya tanpa membangun versi EN.
