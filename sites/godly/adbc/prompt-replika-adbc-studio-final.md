# Prompt Replika 1:1 — Forma Lab Co — https://formalabco.example

Buat replika 1:1 situs di atas sebagai SATU file index.html mandiri (CSS dan JS inline, tanpa aset eksternal, tanpa gambar, tanpa preview). Ikuti spesifikasi di bawah ini persis.

ATURAN DASAR (tidak boleh dilanggar):
1. Teks disalin VERBATIM persis seperti di spesifikasi, termasuk typo, ejaan aneh, dan kata yang tersambung tanpa spasi. Jangan lengkapi teks yang terpotong.
2. Warna dideskripsikan dengan kata-kata saja. JANGAN karang kode hex warna dan JANGAN karang nama font. Di build, font-family hanya keluarga generik (sans-serif, serif, monospace). Nama font dan token hex di section INSPEKSI TERMINAL adalah data terukur dari inspeksi terminal — hanya untuk teks prompt, JANGAN disalin ke build.
3. Durasi animasi: pakai "tidak tercatat" kecuali spesifikasi mencatat durasi terukur. JANGAN karang angka durasi.
4. Banner cookie/persetujuan dan dialog pop-up TIDAK PERNAH direplika di build. Teksnya hanya ada di bagian 12 spesifikasi.
5. TANPA elemen audio di build. Video diganti placeholder berlabel tanpa pemutaran.
6. Tulis huruf kapital secara literal apa adanya; jangan pakai properti CSS yang mengubah kapitalisasi teks.
7. Teks yang hanya ada di data halaman (bagian 12) TIDAK masuk ke build.
8. Tabel per-animasi di bagian 8A harus direplika apa adanya; hanya animasi berstatus Terverifikasi yang diimplementasikan sebagai gerakan di build, sisanya tampil statis.
9. Durasi/easing di tabel 8A HANYA dari section INSPEKSI TERMINAL; bila nilainya tidak ada di sana atau tidak dapat dipetakan pasti ke animasi tersebut, tulis "tidak tercatat".

---

# Spesifikasi Replika 1:1 — Forma Lab Co — https://formalabco.example

Gabungan No. 361 (DPS batch 33, Godly). Diobservasi live 27 Nov 2026. Homepage dimuat 2× (load awal + reload), di-scroll atas–bawah, hover 2× pada tautan header ("Ydelser" dan "Festivaler"), satu halaman kedua dibuka (Om os). Tidak ada form yang diisi, tidak ada login, tidak ada tombol like/aksi yang diklik, tidak ada banner cookie yang diterima atau ditutup, tidak ada tombol hamburger yang dibuka.

## 1. Identitas

- Nama situs: Forma Lab Co
- URL: https://formalabco.example
- Jenis: Studio (studio festival/budaya Denmark), satu homepage + halaman Om os.
- Bahasa: Denmark.
- Tidak ada login gate atau age gate; tidak ada banner cookie yang teramati.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar putih, teks hitam, foto hero hitam-putih, foto-foto festival berwarna dengan pepohonan hijau dan cahaya matahari terbenam yang hangat.
- Huruf kapital raksasa berwarna putih di atas hero; huruf sans-serif polos yang bersih di seluruh situs, huruf kapital tebal yang sangat besar untuk wordmark.
- Nama font persis dan token warna terukur dari inspeksi terminal ada di section INSPEKSI TERMINAL pada prompt.md (bukan dari pengamatan browser).

## 3. Header dan navigasi

- Header atas: "Forma Lab Co" di kiri, "Ydelser", "Festivaler", "Om os", "Kontakt" di tengah-kanan, tombol hamburger di ujung kanan (tidak dibuka).
- Header ikut tergulir bersama halaman (tidak sticky) — itu guliran, bukan animasi.
- Tautan "Om os" bergaris bawah sebagai halaman aktif saat halaman Om os dibuka.

## 4. Hero

- Foto hero layar penuh (potret hitam-putih seorang perempuan) dengan tulisan raksasa "Forma Lab Co" berwarna putih di atasnya.
- Foto hero baru muncul setelah beberapa detik / selama rangkaian hover — pemuatan media yang lambat, bukan grafik loader.

## 5. Isi homepage

- Di bawah hero: paragraf intro rata kanan dan tautan "Lær os bedre at kende".
- Teks verbatim: "Vi er Forma Lab Co Som i alfabeter, bogstaver, noder og formler. Alfa. Delta. Beta. Chi. Som i 2026 AD og 1956 BC. Herfra henter vi vores kraft. Vi tror på, at alt, hvad der har fundet sted, hvad enten det er musik, videnskab eller samfund, er mere værd at fejre, end man måske skulle tro. Vi tror på at vække historiens relevans til live i moderne udtryksformer. Med begivenheder, medier og formidling på kryds og tværs." / "Lær os bedre at kende" / "YDELSER" / "Koncepter, rådgivning, strategiske partnerskaber, events og formidling. Alt det og meget mere hjælper vi vores kunder med." / "FESTIVALER" / "Vi hylder historiens storhed og evige relevans med Golden Days. Bloom er et spirende kærlighedsbrev til byen og videnskaben. Forma Lab Co er festivalernes hjerte og kraftcenter." / "Mød teamet der giver Forma Lab Co kant og serverer den rette blanding af kundskab, vildskab og lidenskab for historien. Vil du være en del af holdet? Skriv til os." / "Kontakt os".
- Bagian "YDELSER" dengan satu foto besar.
- Bagian "FESTIVALER" dengan dua foto (kerumunan di festival luar ruang; seseorang di ladang saat matahari terbenam).
- Tidak ada harga atau angka lain selain "2026 AD", "1956 BC", "40, 4. sal", "1264".

## 6. Footer

- Footer: alamat, tautan email, tautan "Kontakt" dan "Cookies", dan wordmark raksasa terpotong yang menampilkan "BC" di tepi bawah.
- Teks verbatim: "Store Kongensgade 40, 4. sal" / "1264 København K" / "hello@formalabco.example" / "Kontakt" / "Cookies".

## 7. Halaman kedua — Om os (https://formalabco.example)

- Dibuka dengan mengklik "Om os"; tautan itu bergaris bawah sebagai halaman aktif.
- Teks yang terlihat, verbatim: "Kultur, historie, natur og videnskab skal ikke være for de særligt indviede. Derfor laver vi oplevelser, der gør fortiden levende — og nutiden rigere." / "Med events, kampagner, rådgivning og udgivelser finder vi fængende vinkler, tiltrækker nye publikummer og skaber nye veje ind i historien. Vi arbejder for at gøre kultur, historie, natur og videnskab tilgængelig for alle — uanset hvem du er, og hvor du kommer fra." / "Vi er Forma Lab Co, og kundskab, vildskab og lidenskab er kernen i alt, hvad vi laver. Vi ved en del om mange ting og elsker at dele det med alle. Vi tror på, at vores fælles fortid og fremtid er værd at fejre. Også når det er mærkeligt, eller ingen havde troet, det kunne lade sig gøre. Derfor har vi en plads ved bordet og en stemme i debatten." / "1. Krydsblomstring får alt til at spire" / "Vi arbejder tværdisciplinært og sjældent alene. Fordi ting bliver bedre, vi bliver klogere, og nye forbindelser opstår, når fagligheder mødes. Det er sådan, vi skaber nye ideer og nye veje for alle, der har lyst til at gå med os." / "2. Det er ganske enkelt" / "Det må hellere end gerne være komplekst, men vi ved, at det er de enkleste ideer, der giver de bedste oplevelser. Vi søger det enkle i det komplekse, og vi giver aldrig op, før vi har fundet det." / "3. Dannelse er en dyd" / "Vi giver kundskab et comeback, fordi det beriger vores sjæl og styrker vores samfund." / "Kontakt os" / "Bestyrelse" / "I bestyrelsen for Forma Lab Co sidder:" / "Marie Louise Bech Nosch (Professor i Historie, Københavns Universitet)" / "Eva Præstiin (Direktør, Betty Nansen Teateret)" / "Alexander Stevns (Direktør, Urban13)" / "Kirse Junge-Stevnsborg (Museumschef, Malmø Kunstmuseum)" / "Liva Rønn-Petersen (Direktør, Danmarks Tekniske Museum)" / "Michael Knudsen (Arbejdende bestyrelsesleder, Bates Y&R)" / footer sama seperti di homepage.
- Animasi di halaman ini: tidak ada yang teramati; hero kembali mulai kosong berwarna putih dan fotonya memuat perlahan; satu foto besar kerumunan di bawah pepohonan di bawah sinar matahari muncul saat digulir. Durasi: tidak tercatat.

## 8. Animasi

- Load (kedua load): viewport pertama kosong berwarna putih tanpa loader, tanpa pop-up, dan tanpa banner cookie. Foto hero baru muncul setelah beberapa detik / selama rangkaian hover — pemuatan media yang lambat, bukan grafik loader; tidak ada gerakan fade atau slide yang tertangkap; durasi tidak tercatat.
- Scroll: gambar-gambar di bagian bawah halaman muncul saat digulir ke arahnya, sebagian masih memuat saat pertama kali diambil gambarnya — hanya kemunculan, tidak ada gerakan slide/fade yang tertangkap; durasi tidak tercatat. Header ikut tergulir bersama halaman (tidak sticky) — itu guliran, bukan animasi.
- Hover, diulang dua kali pada "Ydelser" dan "Festivaler": tidak ada perubahan yang terlihat dan tidak ada gerakan di kedua putaran.
- Footer: huruf raksasa terpotong "BC" statis. Tidak ada yang berputar, berulang, atau bergeser. Perubahan keadaan instan saja: tidak ada yang teramati. Semua durasi: tidak tercatat.
- Tidak ada animasi bergerak yang teramati dengan jelas di situs ini.

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Load: foto hero muncul setelah pemuatan lambat | Load, homepage | BELUM TERAMATI (pemuatan media yang lambat, bukan animasi; tidak ada gerakan fade atau slide yang tertangkap) | tidak tercatat |
| 2 | Scroll: gambar dan teks muncul saat guliran mencapainya | Scroll, homepage | BELUM TERAMATI (hanya kemunculan, tidak ada gerakan slide/fade yang tertangkap) | tidak tercatat |
| 3 | Hover pada "Ydelser" dan "Festivaler" | Hover, header | BELUM TERAMATI (tidak ada perubahan yang terlihat dan tidak ada gerakan di kedua putaran) | tidak tercatat |
| 4 | Footer: huruf raksasa terpotong "BC" | Footer | BELUM TERAMATI (statis; tidak ada yang berputar, berulang, atau bergeser) | tidak tercatat |

Terdokumentasi: 0 animasi. Belum teramati: 4 animasi.

## 9. Alur

Homepage: header ("Forma Lab Co", "Ydelser", "Festivaler", "Om os", "Kontakt", hamburger) — hero foto layar penuh + "Forma Lab Co" raksasa — intro rata kanan + "Lær os bedre at kende" — bagian "YDELSER" — bagian "FESTIVALER" — paragraf tim + "Kontakt os" — footer (alamat, email, "Kontakt", "Cookies", wordmark "BC" terpotong). Klik "Om os" membuka halaman Om os (tautan bergaris bawah sebagai halaman aktif); footer sama seperti di homepage.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Satu-satunya transisi CSS yang terukur (`.video__button` opacity .4s, lihat section INSPEKSI TERMINAL pada prompt.md) tidak dipetakan ke baris §8A mana pun — tidak ada tombol video yang terlihat di browser — jadi tidak direplika sebagai animasi di build.
- Foto hero, foto bagian "YDELSER", dua foto bagian "FESTIVALER", dan foto halaman Om os diganti blok placeholder netral (tanpa aset eksternal, tanpa gambar) — build tidak memakai gambar apa pun.
- Tombol hamburger tidak dibuka saat observasi — di build, hamburger adalah kontrol data-dead.
- Tautan "Ydelser", "Festivaler", dan "Kontakt" di header tidak dibuka saat observasi — di build, ketiganya adalah tautan data-dead; hanya "Om os" yang menampilkan tampilan halaman kedua.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Tidak ada cookie banner yang teramati di situs ini pada tampilan mana pun. Tautan footer "Cookies" adalah tautan biasa, bukan banner.
- Satu-satunya transisi CSS (`.video__button` opacity .4s cubic-bezier(0,.55,.45,1)) dan tidak adanya `@keyframes`/`animation:` di seluruh CSS situs (lihat section INSPEKSI TERMINAL pada prompt.md) — browser tidak melihat gerakan apa pun, jadi nilai itu tidak direplika sebagai animasi di build.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR

- Sumber: https://formalabco.example — dicek terminal 27 Nov 2026 ~20:20 Makkah, homepage 35.836 byte (HTTP 200), CSS 1 file, 27.203 karakter.
- File CSS: `dist/css/style.82aa446e9c5e23c1723b.css` (27.202 byte).
- Font: **"Untitled Sans"** (sans, body) + **"Untitled Serif"** (serif, deskripsi/kutipan). `@font-face` woff2 sendiri di `/dist/fonts/` (Untitled Sans weight 300/400/500/700/900 normal+italic; Untitled Serif 400/500/700 normal+italic), `font-display:swap`. Fallback: Helvetica, Arial, sans-serif / Times, serif.
- Warna token (`:root`): `--color-text:#111111`, `--color-background:#ffffff`, `--color-accent:#778652`, `--color-navigation:#cecece`.
- Durasi & easing:

| Nilai | Sumber |
|---|---|
| Satu-satunya transisi di seluruh CSS | `.video__button`: `transition:opacity .4s cubic-bezier(0,.55,.45,1)` (400 ms) |
| `@keyframes` | tidak ada sama sekali |
| `animation:` | tidak ada sama sekali |
| Easing satu-satunya | `cubic-bezier(0,.55,.45,1)` |

- Radius: tidak ada `border-radius` bernilai kecuali `border-radius:0` pada `.video__button` — situs praktis tanpa radius.
- Ukuran teks (body `font-size:1rem`, line-height 1.25):

| Elemen | Ukuran |
|---|---|
| `.intro__text` (h2 utama) | 1.5rem (24px) → 2.625rem (42px) ≥609px → **4.5rem (72px) ≥919px** |
| `.front-contact__text` | 1.125rem → 1.5rem ≥609px → 2.25rem ≥919px |
| Judul halaman `.page-intro__title` | 3.5rem → 6rem ≥919px |
| Judul case `.case-intro__title` | 2.625rem → 3.5rem → 4.5rem |
| Tersering di CSS | 1.5rem (15×), 1.125rem (11×), 1rem (6×), 2.25rem (4×), 2.625rem (4×) |

- Layout & mobile: grid `repeat(var(--cols),1fr)`; `--cols:6` default → `--cols:12` (≥919px). `--margin:1.25rem` → `2.625rem` (≥919px); `--gutter:1.25rem` → `1.5rem`. `max-width` teks: 32ch / 36ch / 48ch / 56ch (bukan px). Breakpoint: **390px, 609px, 919px, 1200px**.
- H1/container/grid: **tidak ada `<h1>` di HTML mentah**; heading homepage adalah `<h2 class="intro__text">` dan `<h2 class="front-contact__text">`. Tidak ada class `max-w-[...]` / `grid-cols-*` (bukan Tailwind).
- Yang BELUM TERAMATI: tidak ada animasi lain selain fade tombol video 400 ms; H1 tidak ada di HTML mentah (konten di-render JS: `dist/js/main.*.js`).
- Pemetaan ke §8A: transisi `.video__button` 400 ms tidak dipetakan ke baris §8A mana pun — tidak ada tombol video yang terlihat di browser. Semua baris §8A tetap "tidak tercatat". Situs ini statis menurut CSS-nya.
