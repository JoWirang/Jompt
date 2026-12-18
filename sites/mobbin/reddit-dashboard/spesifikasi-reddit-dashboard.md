# Spesifikasi — ScopeMetrics iOS Dashboard (batch 270, #1346, Mobbin)

- Mobbin: https://scopemetrics.example
- Judul halaman Mobbin: "ScopeMetrics iOS Dashboard Screen". Breadcrumb: "Explore > Mobile > Screens".
- Replika layar saja (keputusan Jo 23 Nov 2026: "Mobbin cukup layar aja") — satu halaman HTML.

## §1 Struktur layar
- Screenshot iPhone portrait tinggi: seluruh layar latar putih polos. Empat kartu stat putih dengan border abu-abu sangat muda dan sudut membulat. Semua teks hitam atau abu-abu. Tidak ada foto, ilustrasi, avatar, atau logo ScopeMetrics di dalam layar.

## §2 Header & footer
- Status bar (paling atas, hitam di atas putih): waktu "9:41" hitam tebal di ujung kiri; di ujung kanan, bar sinyal seluler hitam, ikon kipas Wi-Fi, dan ikon baterai. Tidak ada notch dan tidak ada Dynamic Island yang terlihat — tengah status bar putih polos.
- Baris header: panah kembali "←" di dalam tombol lingkaran putih; pill membulat abu-abu muda "Insights" dengan chevron bawah kecil "⌄"; pill putih/abu-abu muda "Last 30 days" dengan chevron bawah "⌄" di kanan.
- Tidak ada bar navigation bawah, tidak ada tab bar, tidak ada home indicator, tidak ada search bar.

## §3 Hero & bagian layar
- Baris tab: "Activity" hitam tebal dengan underline hitam (tab terpilih), lalu "Reports & Removals" abu-abu, lalu "Team Health" abu-abu — tab ketiga terpotong di tepi kanan gambar sumber sendiri, hanya "Team Healt…" yang terlihat.
- Grid 2 × 2 kartu stat, masing-masing dengan label abu-abu kecil di atas, angka hitam tebal besar di tengah, dan caption abu-abu kecil di bawahnya:
  - Kiri atas: "Visits" / "0" / "0 avg daily unique visitors"
  - Kanan atas: "Members" / "1" / "0 joined and 0 left" (satu-satunya nilai bukan-nol di seluruh layar)
  - Kiri bawah: "Posts" / "0" / "0 removed"
  - Kanan bawah: "Comments" / "0" / "0 removed"
- Heading bagian: "Days with most visits" hitam tebal di kiri, dan pada baris yang sama di kanan "All visits ⌄" (dropdown).
- Lima baris tanggal, masing-masing dengan tanggal hitam tebal di kiri, "0" hitam tebal di ujung kanan, dan di bawah tanggal teks abu-abu kecil dua baris "Desktop: 0, old ScopeMetrics: 0, mobile web: 0, android: 0, and iOS: 0": "Sep 6, 2026", "Sep 5, 2026", "Sep 4, 2026", "Sep 3, 2026", "Sep 2, 2026".
- Di bawah baris terakhir ada ruang putih polos sampai tepi bawah membulat ponsel.

## §4 Heading & teks (urutan baca, semua SEEN)
- Status bar: "9:41".
- Header: "Insights", "Last 30 days".
- Tab: "Activity", "Reports & Removals", "Team Healt…" (terpotong di sumber).
- Kartu stat: "Visits", "0", "0 avg daily unique visitors"; "Members", "1", "0 joined and 0 left"; "Posts", "0", "0 removed"; "Comments", "0", "0 removed".
- H1: "Days with most visits" (satu H1 — heading bagian).
- Dropdown: "All visits".
- Baris tanggal: "Sep 6, 2026", "Sep 5, 2026", "Sep 4, 2026", "Sep 3, 2026", "Sep 2, 2026", masing-masing dengan "0" dan rincian "Desktop: 0, old ScopeMetrics: 0, mobile web: 0, android: 0, and iOS: 0".

## §5 Formulir
- Tidak ada formulir.

## §6 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §7 Testimoni
- Tidak ada testimoni.

## §8A Durasi dan easing animasi

| # | Elemen | Durasi | Easing | Status |
| 1 | Status bar "9:41" (teks statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 2 | Baris header "Insights" / "Last 30 days" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 3 | Baris tab "Activity" / "Reports & Removals" / "Team Healt…" (statis; terpotong di sumber) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 4 | Grid kartu stat "Visits" / "Members" / "Posts" / "Comments" (statis; angka statistik, bukan durasi) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 5 | Heading bagian "Days with most visits" + dropdown "All visits" (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 6 | Lima baris tanggal + rincian platform (statis) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 7 | Transisi antar layar (satu layar saja; tidak teramati) | tidak tercatat | tidak tercatat | Belum terverifikasi |
| 8 | 0 `<video>` di HTML mentah build (tidak ada video di layar) | tidak berlaku (0 video di build) | tidak berlaku (tidak ada video) | Terverifikasi |
| 9 | prefers-reduced-motion di CSS replika (ADA — aturan di style.css; tidak ada animasi di replika) | tidak berlaku (tidak ada animasi yang diredam) | tidak berlaku (tidak ada animasi) | Terverifikasi |
| 10 | Loader (tidak ada loader di layar, terverifikasi) | tidak berlaku (tidak ada loader) | tidak berlaku (tidak ada gerakan) | Terverifikasi |

§8A counts: V=3, B=7, X=0. Filled: 6/20.

## §9 Media
- Video: 0. Iframe: 0. Gambar: 0 `<img>` (semua grafik dibangun sebagai teks/bentuk CSS).

## §10 Testimoni
- Tidak ada testimoni.

## §11 Harga
- Tidak ada harga.
- Literal "USD" ×0.

## §12 Perbedaan dan catatan
- Label Mobbin sendiri (BUKAN konten layar, tidak dibangun sebagai konten layar): judul "ScopeMetrics iOS Dashboard Screen", breadcrumb "Explore > Mobile > Screens", tombol "Save"/"Copy", tag "Dashboard", "Date & Time", pill "See similar" (UI Mobbin), bagian "Explore similar screens".
- Terminal: halaman Mobbin terdownload (453.151 byte) — CSS-nya milik Mobbin, bukan layar ScopeMetrics, jadi tidak dipakai untuk §8A layar. §8A hanya dari apa yang terlihat/statis di layar.
- Tab ketiga "Team Health" terpotong di gambar sumber Mobbin sendiri — hanya "Team Healt…" yang terlihat; dibangun terpotong sebagaimana ditampilkan, sisa "Team Health" tidak ditulis penuh.
- Tata letak awal yang salah dibaca browser ("Insights" besar, "Last 28 Days", kartu "Total Views / Total Upvotes") TIDAK ADA di layar yang terverifikasi (dikoreksi lewat screenshot tersimpan + reload) — tidak dibangun, hanya dicatat di sini.
- Baris rincian "Sep 2, 2026" sebagian tertutup pill mengambang "See similar" Mobbin di tampilan halaman default — terbaca saat diperbesar dan mengikuti kata-kata yang identik dengan empat baris di atasnya; dibangun penuh.
- Saat halaman di-scroll, Mobbin menerapkan overlay peredupan pada gambar ponsel (baris "Days with most visits" menjadi abu-abu sangat pucat). Ini efek halaman Mobbin, bukan warna asli layar — layar dibangun dengan warna tajam sebagaimana terlihat di atas halaman tanpa scroll.
- Angka stat ("0" kecuali "Members" = "1") adalah teks statistik, bukan durasi — tidak dihitung sebagai sel terisi.
- Tidak ada bar navigation bawah, tab bar, home indicator, search bar, feed/post ScopeMetrics, nama komunitas, avatar, roda gigi pengaturan, tombol "Create"/"+", atau logo ScopeMetrics di dalam layar.
