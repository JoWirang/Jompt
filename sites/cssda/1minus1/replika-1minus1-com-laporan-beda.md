# Laporan Beda — NightRun House

- **URL:** https://nightrunhouse.example
- **JENIS SITUS:** Agensi kreatif video game / tech
- **Tanggal observasi:** 26 Nov 2026 (live browser, reload 2×)
- **Sumber:** laporan inspeksi batch-16-cssda + replika-1minus1-com-spesifikasi.md
- **Catatan warna & font:** warna dan font dideskripsikan dengan kata-kata saja; tidak ada kode hex atau nama font yang dipublikasikan (described, no hex published).

## Tabel perbedaan

| No. | Halaman | Section | Yang di situs asli | Yang di replika | Perbaikan yang diperlukan | Prioritas |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Homepage | Hero | Video showreel bergerak (adegan gurun: pelari, debu, balon udara panas) | Blok placeholder cokelat muda / beige statis + kontrol video | Video asli tidak bisa disalin mentah — placeholder adalah pengganti yang disengaja | Medium |
| 2 | Homepage | Hero | Data aksesibilitas berisi "Unable to play media." / "The NightRun House showreel 2025." padahal frame video terlihat bergerak | Kontradiksi dicatat di spek; build menampilkan placeholder video yang "bergerak" secara visual (bukan video asli) | Tidak ada — kedua observasi dicatat, tidak diselesaikan | Low |
| 3 | Homepage | Services | 4 paragraf terpotong di data halaman | Teks terpotong disalin persis di titik yang sama | Tidak ada — jangan dilengkapi | — |
| 4 | Homepage | Services | Kapitalisasi link bervariasi: "FInd Out More", "Find Out More", "Find OUt More" | Disalin persis, tidak diseragamkan | Tidak ada | — |
| 5 | Homepage | OUR WORK | H1 tampak terpotong di "…platform engineer" | Disalin persis | Tidak ada — jangan dilengkapi | — |
| 6 | Homepage | OUR WORK | Filter "Brand" / "Web" / "Marketing" (hasil filter tidak teramati) | Tombol hadir; hanya "All" yang aktif menampilkan 11 kartu; filter lain inert (data-dead) | Tidak ada — hasil filter tidak teramati | Low |
| 7 | Homepage | Testimoni | 9 heading terpotong; elemen "MINIMAP" bisa diklik; 8 thumbnail abstrak | 9 kutipan terpotong disalin persis; "MINIMAP" sebagai teks; 8 kotak thumbnail placeholder | Perilaku "MINIMAP" tidak teramati — tidak diimplementasikan | Low |
| 8 | Homepage | Marquee | Nama terakhir "IRON FRON" terpotong | Disalin persis | Tidak ada — jangan dilengkapi | — |
| 9 | Homepage | Form | Form "GET IN TOUCH" (tidak diisi) | Field + checkbox + "Submit" hadir; submit tidak mengirim apa-apa | Tidak ada — form memang tidak diisi saat observasi | — |
| 10 | Homepage | Cookie banner | Kartu ungu gelap miring kanan bawah, menutupi sebagian footer | Ditampilkan terbuka; tombol "Accept All" / "Manage" inert | Tidak ada — banner memang tidak diterima saat observasi | — |
| 11 | Case study Ember Forge Games | KEY POINT / OUR APPROACH / OBJECTIVES / IMPACT | Semua teks terpotong di data halaman | Teks terpotong disalin persis | Tidak ada — jangan dilengkapi | — |
| 12 | Case study Ember Forge Games | GLOBAL CHALLENGES | Screenshot dan video platform | Placeholder teks "[Platform screenshots and videos placeholder]" | Video / screenshot asli tidak bisa disalin mentah | Medium |
| 13 | Semua halaman | Preloader | Preloader hitam dengan angka penghitung ("033", "100", "0") | Preloader hitam dengan angka yang sama, lalu hilang | Durasi preloader di build adalah placeholder (tidak tercatat) | Low |
| 14 | Semua halaman | Warna & font | Warna dan font asli | Nama warna CSS deskriptif + keluarga generik (sans-serif / monospace) | Tidak ada — hex dan nama font tidak dipublikasikan | — |

## Batasan yang jujur

- Video showreel dan key art game diganti blok placeholder berwarna deskriptif — foto / video berhak cipta tidak disalin mentah; replika ini untuk belajar.
- Load langsung /work = halaman putih kosong "The 404 Game" — link header "Work" adalah anchor ke seksi Our Work, bukan halaman terpisah.
- Isi halaman case study lain (selain Ember Forge Games) tidak dibuka — build tidak menebaknya.
- Alur filter case study, "MINIMAP" / testimoni, form "GET IN TOUCH", cookie banner, "Play Our 404 Game", "Rise to the top" tidak diklik — build tidak menebaknya.
- Durasi transisi di build adalah nilai placeholder karena tidak tercatat di observasi.
- Perilaku mobile / tablet: not verified.
