# Laporan Beda — Type & Grid (gabungan No. 712)

Perbandingan antara situs asli (laporan inspeksi batch 103 + addendum retry Env 2) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header | "TYG" kiri atas, tombol menu kanan atas | Dibangun apa adanya; tombol menu membuka panel menu | Tidak |
| 2 | Homepage | Hero berputar | "Vamos con ideas" (load 1) / "Vamos con eventazos" lalu "Vamos con garra" (load 2) / "Vamos con todo." | Dibangun apa adanya; kata akhir berputar ideas → eventazos → garra tiap 2,5 detik (fill terminal) | Tidak |
| 3 | Homepage | Intro | "TYG es una Agencia de Eventos y Experiencias de Marca. Llevamos más de 20 años creando momentos que se quedan. La experiencia nos ha enseñado a hacer que todo salga bien, muy bien. Pero, sobre todo, nos ha dado la sensibilidad para ayudar a cada marca a que suene con su" [terpotong] / "¡Bienvenido! Somos TYG, y crear experiencias únicas es nuestra pasión. ¿Quieres saber qué nos hace diferentes? Pues no te cortes y ¡echa un buen vistazo!" / "Conócenos" | Dibangun apa adanya; bagian yang terpotong tidak dilengkapi | Tidak |
| 4 | Homepage | Showreel | "TYG® Showreel" — satu frame statis dengan tombol play hijau limau (§8A r3 BELUM) | Dibangun statis dengan placeholder berlabel + tombol play | Tidak — §8A BELUM |
| 5 | Homepage | Services | "Vamos con servicios." / "Producción" / "Planificación" / "Comunicación" / "Estrategia" / "Medición de resultados" | Dibangun apa adanya; label berubah saat scroll (scroll-spy) | Tidak |
| 6 | Homepage | Events | "Eventos" / "¡A ver!" / "Si no lo recuerdas, es como si jamás lo hubieras vivido. Echa un vistazo a algunas de las cosas que sabemos hacer, ¡y vívelo con nosotros!" / "MARE" / "Arcani" [terpotong] / "Northbeam Digital Conference" / "Northbeam" / "Voltaris Transform Day" / "Voltaris" / "I Feria del Voluntariado FUNDAVIDA" / "FUNDAVIDA" / "Tengo FOMO" / "Vamos con proyectos." | Dibangun apa adanya; foto proyek sebagai placeholder berlabel | Tidak |
| 7 | Homepage | Berita | "¡Extra, extraaaa!" / "¿Aún no te has enterado de lo último que se comenta en el sector? Pues ya que estás por aquí, quédate un rato y te ponemos al día ;)" / "¡Hablemos!" / "Vamos con las noticias." / "6 preguntas que debes hacerte para evitar sustos en tu próximo evento corporativo." / "Ver más" / "Qué deberías esperar de la agencia de eventos que organiza la fiesta de Navidad de tu empresa." / "Ver más" | Dibangun apa adanya; foto berita sebagai placeholder berlabel | Tidak |
| 8 | Homepage | Merek/klien | "Marcas" / "que" / "impactan" / "El mundo de los eventos ha evolucionado. Si tú también lo sientes y quieres ser uno de los que están marcando la diferencia, llámanos y… ¡vamos!" / "BANCOVA" [terpotong] / "PETRONA" / "ocafon" [terpotong] / "VOLTARIS" / "Sanmarco" / "Salutia" / "Vamos con las marcas." | Dibangun apa adanya | Tidak |
| 9 | Homepage | Footer | "Aviso legal" / "Política de cookies" / "Política de privacidad" / "Mapa del sitio" / "C/ Ejemplo, 12" / "28000 Madrid" / "+34 900 000 066" / "hello@typegrid.example" / "Instagram" / "Linkedin" / "TikTok" / "Youtube" / "Vamos" / "a hablar" / "¡Hola!" | Dibangun apa adanya | Tidak |
| 10 | Homepage | Label fixed "Vamos con …" | Berubah per section: "todo" → "servicios" → "proyectos" → "las noticias" → "las marcas" (§8A r5 Terverifikasi) | Label fixed kanan bawah berubah saat scroll (scroll-driven, tanpa angka waktu) | Tidak |
| 11 | Homepage | Menu | "Home" / "Nosotros" / "Servicios"; submenu "Equipo" / "Manifiesto" / "Clientes" (§8A r8/r9 BELUM, muncul instant) | Panel menu muncul instant saat klik; "Nosotros" membuka submenu instant; "Manifiesto" membuka view kedua | Tidak — §8A BELUM |
| 12 | Homepage | Hover logo & tombol menu | Tidak ada gerak terlihat (§8A r6/r7 BELUM) | Tanpa perubahan gerak saat hover | Tidak — §8A BELUM |
| 13 | /manifiesto/ | Halaman kedua | "Eventos" / "con garra" / "y vibra." / "Manifiesto" / paragraf Manifiesto lengkap ("Llevamos años en esto. … En TYG ¡Vamos con todo!") | Dibangun sebagai view kedua di file yang sama; paragraf memudar hijau limau → abu-abu hijau saat scroll (§8A r10 BELUM, gradien kontinu) | Tidak — §8A BELUM |
| 14 | Semua view | Panel privasi | Panel besar kiri bawah, warna latar berubah mengikuti section (§8A r11 BELUM); teks panel: "Valoramos tu privacidad" dst. | TIDAK dibangun (teksnya §12 saja) | Tidak — panel cookie tidak pernah dibangun |

## Yang tidak bisa direplika (dan kenapa)

- §8A 3/11 Terverifikasi. Fill terminal: r1 — rotasi hero siklus 2,5 detik per kata (stand-in lama "8 detik/slide" DIHAPUS, diganti nilai terukur); r4 — transform shape 0,33 detik + morph/warna 0,75 detik. r5 tetap "tidak tercatat" (text swap tanpa durasi); stand-in §11: scroll-driven tanpa angka waktu. r10 gradien kontinu mengikuti scroll, tanpa stand-in waktu.
- Teks yang tertutup panel privasi tidak dikutip dan tidak dibangun: "Saltar intro."; judul proyek yang hanya terlihat "A"; "edken Weekend NYC" (huruf pertama tertutup); item menu bawah; sebagian paragraf Manifiesto.
- Teks panel privasi tidak dibangun; hanya dicatat di §12 spec.
- Layar intro sebelum hero tidak dibangun sebagai view; durasinya tidak tercatat.
- Semua foto (hero, showreel, event, proyek, berita, konser, breakdancer Manifiesto) — dibangun sebagai placeholder berlabel.
- Panel privasi besar di kiri bawah TIDAK menutupi seluruh halaman — situs ini BUKAN grup cookie; observasi lanjut dan drafting penuh.
