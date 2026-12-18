# SPESIFIKASI REPLIKA — VergeCloud Craft

- URL: https://vergecloudcraft.example (tidak ada redirect yang teramati)
- JENIS SITUS: BYOC deployment platform — homepage + /pricing asli + /blog asli + /careers asli + /about dan /contact 404
- Tanggal observasi: 28 Nov 2026
- Catatan: hex adalah perkiraan visual.

## §1. IDENTITAS

- Nama situs: VergeCloud Craft
- URL: https://vergecloudcraft.example
- Judul tab homepage: "VergeCloud Craft | Deploy to your customer's cloud"
- Bahasa: Inggris.
- Jenis: homepage + /pricing asli + /blog asli + /careers asli + /about dan /contact 404 (H1 "The page you’re looking for can’t be found.").

## §2. PETA SITUS

- / (homepage) — LOADED: Hero / Customer logos / Testimonial ARCHIL / Lead-in "Your customer's security team tells you..." / "One control plane, every cloud" / "Customers connect their cloud in minutes" / "Control every update and configuration change" / "Debug without screen sharing" / "Proven in the most sensitive industries" / Footer.
- /pricing — ASLI (tab "Pricing | VergeCloud Craft — BYOC Deployment Platform", H1 "Deploy to every cloud, from one platform", kartu "Starter" dan "Custom", tanpa harga angka).
- /about — 404 (tab "Not Found | VergeCloud Craft", H1 "The page you’re looking for can’t be found.", copy "Sorry, we couldn’t find the page you’re looking for. Please check the URL or use the navigation to find what you need.", tombol "Back to Home").
- /blog — ASLI (tab "Blog | VergeCloud Craft", H1 "Blog", filter "All Posts", "Company News", "Customers", "Guides", 3 post teratas).
- /contact — 404, sama dengan /about.
- /careers — ASLI (tab "Careers | VergeCloud Craft", H1 "Let's build the future of deployment.", tombol "View Open Roles", section "Open Roles" dimulai dengan role "Founding Engineer, Marketplace").

## §3. PALET WARNA

- Latar: putih (#ffffff).
- Teks: gelap (#111827), abu (#374151, #4b5563, #9ca3af).
- Border: abu terang (#e5e7eb, #d1d5db, #ccc).
- Latar abu terang: #f3f4f6.
- Tombol utama: hitam (#111827) dengan teks putih; aksen biru transparan #3b82f680 muncul di CSS mentah.
- Header: latar putih transparan (bg-background/80) dengan backdrop-blur.

## §4. HEADER

- Kiri: logo VergeCloud Craft.
- Nav: "Marketplace", "Company", "Careers", "Changelog", "Blog", "Docs", "Pricing", "Log in".
- Kanan: tombol hitam "Book Demo".
- Di /pricing, "Pricing" ditampilkan aktif / underlined.
- Sticky: ya, secara visual — header tetap di atas di setiap screenshot saat scroll homepage dan di top sub-page; di HTML mentah header memakai class "sticky top-0 z-50".
- Tidak ada announcement bar di homepage maupun sub-page.

## §5. URUTAN SECTION HOMEPAGE

1. Hero — H1 "Deploy to your customer's cloud" + H2 "Without relying on your customer to update, monitor, and debug your software" + copy: platform yang men-deploy software ke cloud milik customer sendiri, bukan mengandalkan customer melakukannya + tombol "Book Demo". Di bawah hero: "Backed by" dengan logo Y Combinator.
2. Customer logos — "Trusted by fast-growing teams deploying to the Fortune 100 and regulated industries". Logo: "PERCEPTA", "ARCHIL", "Athena Intelligence", "DART", "Claim Health", "Revyl", "artifact", "ClearlyAI", "Sweep AI", "Stewdio".
3. Testimonial — "ARCHIL", kutipan: "We needed deployment infrastructure that was simple to use, extensible everywhere we want to deploy, including on-prem and BYOC, and extremely secure. I've been super impressed with VergeCloud Craft, and, at this point, I don't know if there's anything close on the market." Atribusi: "Hunter Leath", "Founder @ Archil".
4. Lead-in (tanpa heading): "Your customer's security team tells you..." dan kutipan: "SOC2 isn't enough. Can you deploy to our cloud?"
5. "One control plane, every cloud" — VergeCloud Craft mengatur deployment, update dan observability di semua environment customer dari satu control plane. Diagram menunjukkan control plane VergeCloud Craft terhubung ke cloud customer, termasuk contoh "JP Morgan" / "AWS".
6. "Customers connect their cloud in minutes" — memandu customer lewat setup AWS, GCP, Azure atau on-prem, termasuk secrets dan environment variables yang diperlukan. Provider: "AWS", "GCP", "Azure", "Kubernetes", "Docker", "Terraform". Panel "BYOC Installer" menampilkan langkah termasuk "Customer sets up AWS account", "Creating IAM User..." dan "VergeCloud Craft is deployed!".
7. "Control every update and configuration change" — update dan konfigurasi bisa di-push dan dikelola dari VergeCloud Craft tanpa mengandalkan DevOps customer. Tab/tombol: "CLI", "Git", "UI". Panel terminal menampilkan mis. "$VergeCloud Craft create -f - <<'EOF'", "kind:BlueprintInstallation", "name:backend-stack", "environment:jp-morgan", dan "BlueprintInstallation backend-stack@jp-morgan created", plus tabel "api" dan "worker", keduanya "UP_TO_DATE", "3/3" dan "2/2" replicas.
8. "Debug without screen sharing" — AI agent diberi log, metadata deployment dan state resource infrastruktur untuk menyelidiki dan memperbaiki masalah. Kontrol: "Live", field "Search logs...", "Oldest First". Baris log mis. "jp-morgan", "worker", "Credit card charged: [card] ending in [card]", "proxy", "Cache hit for key: [key]".
9. "Proven in the most sensitive industries" — VergeCloud Craft telah men-deploy ke cloud customer di healthcare, finance, manufacturing, defence dan Fortune 100. Diikuti "Built by infrastructure and security experts from" dan baris logo perusahaan (nama tidak terbaca — image-only).
10. Footer — baris "Make customer cloud deployments boring." Tidak ada tombol CTA footer.

## §6. HARGA & STATISTIK

- Tidak ada harga angka dan tidak ada mata uang di homepage maupun di top /pricing. Plan /pricing hanya "Starter" dan "Custom", tanpa angka $/£/€.
- Tidak ada statistik angka di homepage.

## §7. DETAIL HOMEPAGE

- Hero: H1 "Deploy to your customer's cloud"; H2 "Without relying on your customer to update, monitor, and debug your software"; tombol "Book Demo"; "Backed by" + logo Y Combinator.
- Testimonial ARCHIL: kutipan lengkap seperti di §5 butir 3 + atribusi "Hunter Leath", "Founder @ Archil".
- Lead-in: "Your customer's security team tells you..." + kutipan "SOC2 isn't enough. Can you deploy to our cloud?"
- BYOC Installer: langkah "Customer sets up AWS account", "Creating IAM User...", "VergeCloud Craft is deployed!".
- Terminal panel: "$VergeCloud Craft create -f - <<'EOF'", "kind:BlueprintInstallation", "name:backend-stack", "environment:jp-morgan", "BlueprintInstallation backend-stack@jp-morgan created", tabel "api" dan "worker" "UP_TO_DATE" "3/3" dan "2/2" replicas.
- Log panel: kontrol "Live", "Search logs...", "Oldest First"; baris log "jp-morgan", "worker", "Credit card charged: [card] ending in [card]", "proxy", "Cache hit for key: [key]".
- Cookie dialog (hanya load pertama, kiri bawah): "We use analytics cookies to understand how this site is used. You can accept or decline them. See our Privacy Policy." Tombol: "Decline" dan "Accept". Tidak diklik. Setelah reload dialog tidak terlihat lagi.
- Footer: seperti §10.

### §8A. GERAKAN (ANIMASI) — TABEL PER GERAKAN

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|

| 1 | Sticky header | Load | Header (logo VergeCloud Craft + nav + tombol "Book Demo") tetap di atas saat halaman di-scroll ke footer | header class "sticky top-0 z-50" (terverifikasi di HTML mentah); backdrop-blur-xl | Terverifikasi |
| 2 | Live log feed ("Debug without screen sharing") | Load | Timestamp log berubah antar view, mis. dari rentang 47 menit di view awal ke "49:10" dan "49:08" di view berikutnya | timestamp berubah antar view (terverifikasi observasi); tanpa nilai durasi di CSS | Terverifikasi |
| 3 | BYOC Installer panel | Load | Langkah yang di-highlight dan posisi progress-bar berbeda antar view, mis. "Customer sets up AWS account" dengan "Creating IAM User..." di satu view dan state langkah berbeda di view lain | langkah/progress berubah antar view (terverifikasi observasi); tanpa nilai durasi di CSS | Terverifikasi |
| 4 | Control-plane diagram | Load | Isi kotak cloud customer berbeda antar view — contoh "JP Morgan" / AWS ada di satu view dan kotak tampak kosong di view lain | isi diagram berubah antar view (terverifikasi observasi); tanpa nilai durasi di CSS | Terverifikasi |
| 5 | Customer logo strip | Load | Logo tampil dengan susunan/posisi berbeda antara view pertama dan view berikutnya, konsisten dengan carousel/marquee yang bergerak | keyframe scroll/scrollReverse ada di CSS; durasi animation tidak terpasang di CSS | Terverifikasi |
| 6 | Hero dotted/halftone shapes | Scroll | Bentuk dotted/halftone di sudut atas bergeser relatif terhadap viewport saat halaman di-scroll, konsisten dengan gerakan terkait scroll | bergeser saat scroll (terverifikasi observasi); tanpa nilai durasi di CSS | Terverifikasi |
| 7 | Cookie dialog muncul | Load | Dialog kecil kiri bawah "We use analytics cookies to understand how this site is used. You can accept or decline them. See our Privacy Policy." + tombol "Decline" dan "Accept", hanya di load pertama | teks cookie tidak ada di HTML mentah (dialog dirender JS); tanpa nilai durasi di CSS | Terverifikasi |
| 8 | Loader / spinner homepage | Load | Tidak ada loader, spinner, atau teks "loading" di homepage, di load pertama, setelah reload, maupun di navigasi sub-page | 0 elemen loader/spinner di HTML mentah | TIDAK ada |
| 9 | Video | Load | Tidak ada video player di homepage (sampai footer) maupun di top sub-page; tidak ada autoplay/muted/loop yang bisa dicatat | 0 <video> di HTML mentah | TIDAK ada |

Ringkasan §8A: Terdokumentasi: 7 gerakan. Belum teramati: 0 gerakan. Tidak ada: 2 gerakan.

Keterangan Status: Terverifikasi = gerakan terlihat langsung saat observasi; BELUM terverifikasi = gerakan mungkin ada tapi tidak teramati; TIDAK ada = gerakan tidak ada di situs asli.

## §8. KOMPONEN & INTERAKSI

- Cookie dialog: muncul hanya di load pertama, tidak di-dismiss; tombol "Decline" / "Accept" tidak diklik.
- Tab "CLI", "Git", "UI" di section update: tidak diklik.
- Field "Search logs..." dan kontrol "Live" / "Oldest First": tidak diklik.
- Theme selector footer: "System" (terpilih), "Light", "Dark": tidak diklik.
- Tombol footer "Cookie settings": tidak diklik.
- Semua link/tombol lain: tidak diklik — tujuan tidak terverifikasi.

## §9. SUBPAGE

- /pricing: ASLI. Tab "Pricing | VergeCloud Craft — BYOC Deployment Platform". H1 "Deploy to every cloud, from one platform". Copy: satu platform dan satu control plane untuk men-deploy, mengupdate dan mengobservasi software di semua cloud customer, tanpa engineering per customer. Kartu "Starter": "Up to 5 customer deployments", "Unlimited internal environments", "All deployment methods — CLI, Git, API & UI", "AWS, GCP, Azure & on-prem support", "Full audit logs & RBAC", "Real-time observability", "Community support". Tombol: "Book Demo". Kartu "Custom": "Unlimited customer deployments", "Everything in Starter, plus:", "Dedicated Slack support", "Priority updates & incident response", "Customer success manager", "Custom contracts & invoicing", "Custom SLAs & support". Tombol: "Talk to Sales". Juga terlihat: "Need something custom? Get in touch with our team." Tidak ada harga di top viewport.
- /about: 404. Tab "Not Found | VergeCloud Craft". H1 "The page you’re looking for can’t be found." Copy "Sorry, we couldn’t find the page you’re looking for. Please check the URL or use the navigation to find what you need." Tombol "Back to Home". Header dan footer sama dengan homepage. Tidak ada konten about di URL ini.
- /blog: ASLI. Tab "Blog | VergeCloud Craft". H1 "Blog". Filter: "All Posts", "Company News", "Customers", "Guides". Tiga post pertama: "BYOC for AI agents: why every customer will need one" — "Nov 9, 2026" — "Albert Lam", "Co-founder & CEO"; "The hidden security gap in BYOC: how the 'Deploy' phase kills deals" — "Nov 6, 2026" — "Albert Lam", "Co-founder & CEO"; "Deploying AI agents inside customer clouds: building with VergeCloud Craft" — "Oct 29, 2026" — "Albert Lam", "Co-founder & CEO".
- /contact: 404, sama dengan /about (H1, copy dan tombol "Back to Home" sama). Tidak ada form kontak atau detail kontak di URL ini.
- /careers: ASLI. Tab "Careers | VergeCloud Craft". H1 "Let's build the future of deployment." Copy: VergeCloud Craft tim kecil dan senior yang bekerja men-deploy software ke cloud customer mana pun secara aman, tanpa customer yang mengerjakannya. Tombol: "View Open Roles". Catatan: "We're always interested in hearing from exceptional people — even if you don't see a role that fits." Section "Open Roles" dimulai di top: "Engineering", "Full-time", "Remote – United States", role "Founding Engineer, Marketplace". Role selanjutnya di bawah top viewport dan tidak diobservasi.

## §10. FOOTER

- "Make customer cloud deployments boring."
- "©2026 VergeCloud Craft Technologies Inc."
- Legal: "Terms of Service", "Privacy Policy", "Cookie settings", link "View VergeCloud Craft SOC 2 compliance".
- "Company": "Pricing", "Marketplace", "Customers", "Company", "Careers", "Changelog", "Blog", "Docs", "Contact".
- "Social": "LinkedIn", "X / Twitter", "GitHub".
- "ALL SYSTEMS NORMAL".
- Theme selector: "System" (terpilih), "Light", "Dark".

## §11. ALUR (FLOW)

- Homepage: load → cookie dialog terlihat di load pertama → scroll ~0,7 layar bertahap ke footer (header tetap di atas) → reload → cookie dialog tidak terlihat lagi, halaman kembali seperti semula.
- Sub-page: navigasi langsung via URL; /pricing, /blog, /careers → halaman asli; /about, /contact → 404.

## §12. YANG BELUM PASTI

- Mengapa cookie dialog ada di load pertama tapi tidak ada setelah reload dan di load berikutnya — tidak diklik, storage tidak diperiksa.
- Apakah loader/spinner sempat muncul sebentar di antara navigasi dan view yang tertangkap — tidak ada yang terlihat di view mana pun.
- Apakah header memakai CSS sticky atau fixed — secara visual tetap di atas; di HTML mentah memakai class "sticky top-0 z-50".
- Nama persis di baris logo "Built by infrastructure and security experts from" — image-only, tidak ada teks terbaca.
- Apakah carousel logo customer berjalan otomatis atau hanya lewat kontrolnya — kontrolnya tidak diklik.
- Harga apa pun di bawah top /pricing dan konten apa pun di bawah top /blog, /contact, /careers atau /about — hanya top tiap sub-page yang diobservasi.
- Apakah ada video, pop-up, atau elemen lain di bawah top sub-page.
- Wording persis paragraf yang lebih panjang di luar ringkasan — string pendek dikutip persis, copy panjang diringkas.
- Tujuan asli link footer "Company" dan "Contact" — tidak diklik, dan /about serta /contact sendiri mengembalikan 404 di atas.
- H1 counts: 1/1/1/1/1/1. §8A: 7V / 0B / 2X.
