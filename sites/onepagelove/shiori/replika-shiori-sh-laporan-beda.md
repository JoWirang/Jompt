# Laporan Beda — ClearLedger Group (gabungan No. 923)

Perbandingan antara situs asli (laporan inspeksi batch 145) dan build replika di `index.html`.

| No. | Halaman | Elemen | Situs asli | Build | Perlu diperbaiki? |
| 1 | Homepage | Header muncul saat scroll | Tidak ada di posisi paling atas, hadir di setiap screenshot yang di-scroll | Header dibangun hadir (sticky) + §11 (header client-rendered, tidak ada mekanisme di kode yang bisa di-fetch) | Tidak — §8A r1 BELUM |
| 2 | Homepage | Scroll fade | Teks section tampak abu-abu muda pudar saat scroll masuk ke view | Teks dibangun opacity penuh (state akhir) + §11 | Tidak — §8A r2 BELUM |
| 3 | Homepage | Hover "Start for free" / FAQ | Tidak ada perubahan yang terlihat | Tanpa perubahan saat hover | Tidak — §8A r3 BELUM |
| 4 | Homepage | Loader/video/slideshow/jam/mouse-follow | Tidak ada yang terlihat | Tidak dibangun | Tidak — §8A r4 BELUM |
| 5 | Homepage | Hero | "Save everything you read, watch, or want to remember.", "ClearLedger Group captures content, transcripts, and summaries so you can find anything later.", "Start for free", "Download", "Copy setup prompt" | Dibangun apa adanya | Tidak |
| 6 | Homepage | Preview dashboard | Inbox 10 item (2 terpotong) + Reader "You should never be angry at work" / "seangoedecke.com" / "Summary" + ringkasan terpotong / "Ask anything about this link…" | Dibangun apa adanya; item terpotong dibiarkan terpotong | Tidak |
| 7 | Homepage | Fitur | "Add links or upload files with a click.", "Automatically sync X bookmarks, email newsletters, site feeds, and YouTube channels.", "Desktop app", "Save links from anywhere", "Sync X bookmarks", "YouTube transcripts", "Upload PDFs", "Forward emails", "Automatic feed sync", "Sync to Notion", "Import" | Dibangun apa adanya | Tidak |
| 8 | Homepage | Natural language search / Ask ClearLedger Group | "Natural language search", "Powerful search helps you find anything.", "Ask ClearLedger Group", "What did I read last week about database performance?", "Searched your library", "32 results", "Ask about your links…", "Connect your library to Claude, ChatGPT, or any other AI tool." | Dibangun apa adanya | Tidak |
| 9 | Homepage | MCP / CLI / API | "MCP" ("Connect your library to your AI agent"), "CLI" ("Search and capture from the terminal"), "API" ("Build custom apps and integrations") | Dibangun apa adanya | Tidak |
| 10 | Homepage | Pricing | "Start for free, upgrade when you need more.", "Basic — Free", "Plus — $3 /mo" ("100 advanced enrichments per month"), "Pro — $10 /mo" ("500 advanced enrichments per month") | Dibangun apa adanya | Tidak |
| 11 | Homepage | FAQ | Empat pertanyaan, jawaban collapsed | Dibangun pertanyaan saja + §11 | Tidak |
| 12 | Homepage | Footer | Lingkaran oranye + "Download", "Changelog", "MCP", "Skill", "CLI", "API", "iOS Shortcut", "PWA", "Notion Sync", "Email Forwarding", "Credits", "Privacy", "Terms"; tanpa baris copyright | Dibangun apa adanya; tanpa baris copyright | Tidak |
| 13 | Privacy | Halaman kedua | "Privacy Policy", "Information We Collect", "How We Use Information", "Cookies", "Data Retention" + kutipan teramati | Dibangun sebagai view kedua di file yang sama (top view) | Tidak |

## Yang tidak bisa direplika (dan kenapa)

- Header muncul saat scroll (§8A r1, BELUM): header client-rendered, tidak ada mekanisme di kode yang bisa di-fetch (terminal) — build memakai header hadir (sticky) + §11.
- Scroll fade (§8A r2, BELUM): tidak ada mekanisme fade-on-scroll di kode; diduga teks statis abu-abu muda — build memakai teks opacity penuh (state akhir) + §11.
- Jawaban FAQ — collapsed di screenshot, tidak teramati; dibangun pertanyaan saja (§12).
- Item inbox dan ringkasan Reader terpotong — ditampilkan terpotong, JANGAN dilengkapi (§12).
- Isi Privacy di luar yang teramati di §9 — dibangun hanya yang teramati.
- Tidak ada cookie banner, strip, atau modal di homepage situs ini.
