# Spesifikasi Replika 1:1 — Studio Curriculum Plus — https://studiocurriculumplus.example

Gabungan No. 515 (DPS batch 63, OnePageLove). Diobservasi live 28 Nov 2026 ~03:07–03:18 Makkah. Homepage dimuat 2× (load awal + reload), di-scroll penuh atas–bawah, hover 2× pada tab fitur ("Listen" lalu "Ask"), satu halaman kedua dibuka (/changelog). Tidak ada form yang diisi, tidak ada login. Tidak ada cookie modal yang terlihat di screenshot.

## 1. Identitas

- Nama situs: Studio Curriculum Plus
- URL: https://studiocurriculumplus.example
- Jenis: situs produk pembaca/voice (reader that listens), satu homepage + halaman kedua /changelog.
- Bahasa: Inggris.
- Tidak ada login gate atau age gate; tidak ada cookie modal yang terlihat.

## 2. Warna dan tipografi (kata-kata saja, described, no hex published)

- Latar putih, teks hitam, sans-serif sederhana.
- Logo "Studio Curriculum Plus" dengan mark mangkuk sereal; tombol "Start reading" berupa pil hitam.
- Pil suara mengambang di atas artikel demo.
- Tidak ada nama font yang dicatat; tidak ada kode hex yang dicatat.

## 3. Header dan navigasi

- Kiri atas: logo "Studio Curriculum Plus" dengan mark mangkuk sereal.
- "Changelog", "Docs", "Log in", pil hitam "Start reading".
- "Docs" dan "Log in" tidak dibuka saat observasi; isinya tidak teramati (lihat bagian 12).

## 4. Hero

- Headline besar tebal: "Talk to your books." / "Keep what you learn."
- Sub-headline: "Studio Curriculum Plus is a reader that listens. Read an article or a book, then talk it through, so the ideas stay with you."
- Tombol: "Start reading — It's free" dan "Read the docs", dengan baris "No credit card, no app to install."
- Di bawah: tangkapan layar produk yang menampilkan reading view dan voice bar (diganti placeholder berlabel di build — lihat bagian 11).

## 5. Isi homepage

### 5.1 Demo artikel + suara

- Artikel demo: "Dan McKinley · Dan McKinley · Math, Programming, and Minority Reports · 30 March 2015" / "Choose Boring Technology" / "Companies should default to boring, proven technology and add new tools rarely and deliberately, because the long-term operational costs of novelty outweigh local gains."
- Pil suara mengambang: "Listening… Tap again or press Esc to stop the recording", "0:04" dan transkripsi parsial "[…]ree bets and we already spent one on the new queue" / "Esc to cancel".
- Badge: "#3 Project of the Week" / "Peerlist · November 2026".

### 5.2 Fitur

- Tab fitur: "Listen", "Ask", "Highlight", "Notes", "Lists", "Summaries", "Sync".
- Kartu fitur:
  - "Read, then talk it through." / "Listening and talking through what you read is the best way to remember it."
  - "Ask your books anything." / "Ask about a paragraph, a chapter, or a whole book — Studio Curriculum Plus answers from the text in front of you."
  - "Highlight with your voice." / "Say what matters, and Studio Curriculum Plus highlights the paragraph you mean."
  - "Take notes by talking." / "Dictate notes as you read. They attach to the paragraph that caused them."
  - "Lists and tags." / "Collect the passages and ideas you want to keep, and find them again in seconds."
  - "Summaries and key points." / "Start with a short summary, then jump to the paragraph that backs it up."
  - "Syncs to your other tools." / "Send notes to Readwise, Obsidian, Notion and more."

### 5.3 Turn reading into doing

- "Turn reading into doing." / "Studio Curriculum Plus doesn't just help you remember — it helps you use what you read."

### 5.4 FAQ

- "Frequently asked questions". Pertanyaan yang terlihat:
  - "Is Studio Curriculum Plus free?"
  - "Which devices does Studio Curriculum Plus work on?"
  - "Can I use Studio Curriculum Plus with physical books?"
  - "How does Studio Curriculum Plus use my data?"
  - "What is Studio Curriculum Plus's refund policy?"
- Jawaban tidak dibuka, jadi tidak ada jawaban yang dikutip (lihat bagian 12).

### 5.5 Harga

- "Free until December." / "Everything is free while we launch. Pricing after that is still to be decided, and you will hear from us before anything changes."
- Tombol "Start reading".
- Tanpa harga (tidak ada angka harga).

## 6. Footer

- "© 2026 Studio Curriculum Plus", "Changelog", "Docs", "Privacy", "Terms", "Support", "Built by Jamie".

## 7. Halaman kedua — Changelog (https://studiocurriculumplus.example)

- Heading "Changelog" / "What's new in Studio Curriculum Plus"
- Entri yang terlihat:
  - "16 November 2026" / "What to read next" / "Finish an article and keep going. The end of every article now shows what to read next, and the arti" (terpotong di tepi screenshot — lihat bagian 12).
  - "12 November 2026" / "Sign in with Apple" / "One tap and no password to remember. Sign in to Studio Curriculum Plus with your Apple Account, on the web today and on iPhone soon."
  - "11 November 2026" / "Studio Curriculum Plus MCP" / "Bring your reading into your AI tools. Connect Claude, ChatGPT or Cursor, and your agent can read your library and notes, and add to them."
  - "10 November 2026" / "Summaries and key points" / "Every article and book now opens with a short summary. An article's key points jump to the paragraph that makes them."
  - "7 November 2026" / "Studio Curriculum Plus is on the web" / "A reader that listens, for articles and physical books. Open it in any browser at studiocurriculumplus.example."
- Section "Free until December." yang sama dan footer yang sama muncul di bawah.

## 8. Animasi

- Load: halaman langsung render, tanpa loader atau animasi intro yang terlihat di screenshot.
- Demo suara: timer rekaman menghitung ("0:04" terlihat) dengan baris transkripsi live yang muncul — dibangun statis di build (timer tidak berdetak).
- Scroll: kartu fitur dan section muncul saat masuk viewport.
- Hover tab "Listen" dan "Ask": tidak ada perubahan yang terlihat di screenshot (tab "Listen" sudah dalam keadaan terpilih).
- Kartu changelog "Studio Curriculum Plus is on the web" bergaris bawah di screenshot, menunjukkan hover/fokus pada tautan itu.
- Tidak ada durasi animasi yang terukur dari observasi browser — semua durasi "tidak tercatat".

### 8A. Tabel per-animasi

| No. | Movement/Element | Trigger/Location | Status | Duration/Easing |
| 1 | Load: halaman langsung render, tanpa loader/intro | Load, homepage | BELUM TERAMATI (tidak ada animasi load) | tidak tercatat |
| 2 | Demo suara: timer rekaman menghitung ("0:04") + transkripsi live muncul | Scroll, demo | BELUM TERAMATI (timer dibangun statis; tidak tercatat) | tidak tercatat |
| 3 | Scroll reveal kartu fitur/section saat masuk viewport | Scroll, homepage | BELUM TERAMATI (tidak tercatat) | tidak tercatat |
| 4 | Hover tab "Listen"/"Ask" | Hover, tab fitur | BELUM TERAMATI (tanpa perubahan teramati) | tidak tercatat |
| 5 | Kartu changelog bergaris bawah (hover/fokus) | Hover/fokus, halaman Changelog | BELUM TERAMATI (tidak tercatat di homepage) | tidak tercatat |

Terverifikasi: 0 animasi. Belum teramati: 5 animasi.

## 9. Alur

Homepage: header "Studio Curriculum Plus" + "Changelog", "Docs", "Log in", "Start reading" — hero "Talk to your books." / "Keep what you learn." + "Studio Curriculum Plus is a reader that listens. Read an article or a book, then talk it through, so the ideas stay with you." + "Start reading — It's free" / "Read the docs" / "No credit card, no app to install." — tangkapan layar produk — demo artikel "Choose Boring Technology" + pil suara "Listening… Tap again or press Esc to stop the recording" / "0:04" — badge "#3 Project of the Week" — tab fitur + kartu fitur — "Turn reading into doing." — "Frequently asked questions" (pertanyaan saja) — "Free until December." — footer "© 2026 Studio Curriculum Plus" / "Built by Jamie". Halaman kedua /changelog: "Changelog" / "What's new in Studio Curriculum Plus" — lima entri (16, 12, 11, 10, 7 November 2026) — "Free until December." — footer.

## 10. Responsif

Hanya ukuran desktop yang dicek. Tampilan lain: not verified.

## 11. Batasan yang jujur

- Semua baris §8A berstatus BELUM TERAMATI, jadi build tampil statis: tidak ada reveal, tidak ada gerakan, timer "0:04" tidak berdetak.
- Timer demo suara "0:04" dibangun statis apa adanya; transkripsi parsial "[…]ree bets and we already spent one on the new queue" dibangun apa adanya.
- Baris kedua H1 "Keep what you learn." adalah baris kedua H1 menurut HTML (inspeksi terminal); laporan observasi hanya mengutip baris pertama "Talk to your books." — dibangun sebagai baris kedua H1 apa adanya.
- FAQ: hanya pertanyaan yang dibangun; jawaban tidak dibuka saat observasi (lihat bagian 12).
- "Free until December." dibangun apa adanya; tanpa harga.
- Tangkapan layar produk diganti placeholder berlabel [GAMBAR] (bukan aset asli).
- Tab fitur statis di build; klik tab tidak mengganti konten (tidak dites saat observasi).
- Satu-satunya durasi situs menurut terminal (0,15 detik, transisi generik) adalah transisi generik, bukan animasi §8A — tetap terminal-only dan tidak masuk §8A.

## 12. Catatan — hanya di spesifikasi, tidak direplika di build

- Jawaban FAQ tidak dibuka, jadi tidak ada jawaban yang dikutip.
- Entri changelog 16 November 2026 terpotong di tepi screenshot: "...and the arti".
- Isi halaman "Docs" tidak teramati (tidak dibuka saat observasi); "Log in" tidak dicoba.
- Tidak ada cookie modal yang terlihat di screenshot.
