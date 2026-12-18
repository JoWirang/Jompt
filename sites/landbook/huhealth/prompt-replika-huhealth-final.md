# REPLICA PROMPT — Alder Health North (1:1)

Replicate the website https://alderhealthnorth.example (Alder Health North — Alder Health North you can Alder Health North on) as a 1:1 static replica, in English, from the inspection report. Do not invent text, prices, or values that are not in the report. Where the report says a value was not recorded, write it exactly as captured plus an honest note — never invent a replacement.

## Identity

- Site name: Alder Health North
- Language: English. Currency: only the "$" symbol appears anywhere; no currency code (e.g. "USD") is displayed — do not write any currency code.
- No preview images. Do not generate any image. Use labeled CSS placeholders (e.g. "[Hero image]") instead of pictures.

## Site map (build only these pages)

- index.html — Homepage (/)
- women.html — Women (/women)
- men.html — Men (/men)
- weight-loss.html — Weight Loss (/weight-loss)
- peptides.html — Peptides (/lp/peptides)
- microdosing.html — Microdosing (/lp/microdose)
- labs.html — Labs (/labs)
- about.html — About (/about)
- journal.html — Journal (/journal)
- treatments-all.html — Shop All (/treatments/all)

Do NOT build a standalone Pricing page — there is none on the site. Footer links "How it works", "FAQs", "Longevity", "Testosterone" are homepage anchors, not pages: "How it works" → /#how-it-works, "FAQs" → /#faq, "Longevity" → /#treatment, "Testosterone" → /#treatment. "Science" → /journal. "About" → /about. Individual product detail pages, Terms of Service, Privacy Policy, Consumer Health Data Policy, Privacy Request, Trustpilot and LegitScript external pages were not opened — link them to "#" with an honest note.

## Header

- Logo text "Alder Health North" (link to /).
- Nav: "Women", "Men", "Weight Loss", "Peptides", "Microdosing", "Labs", "About Us", "Journal".
- Right side: button "Your plan, 0 items" and button/link "Get Started". Whatever is behind "Get Started" / intake / the cart was not opened — link to "#" with an honest note.

## Hero (homepage)

**Two hero variants were observed. Build the LAST (consistent) variant and document both — do not silently pick one.**

- H1: "Alder Health North You Can Alder Health North On."
- Subtext: "We'll help you change doctors if the fit isn't right. You'll talk to a real person when you have questions. If your medications arrive warm, we'll overnight a replacement."
- Hero button: "Explore Care Options". Hero links: "Women", "Men".
- Trustpilot hero card: "Trustpilot", "4.6 out of 5 stars", "Read our reviews on Trustpilot."
- **Earlier variant (~08:00):** H1 "Lose Weight. Keep Thriving." with "From $135/mo". Whether this was a variant, rotation, or cached view could not be determined — not recorded. Document it; do not use it in the build.

## "CARE THAT STARTS WITH YOU" / H2 "What's your goal?"

- Categories: "Weight Loss", "Improve Longevity", "Boost Testosterone", "Peptides", "Diagnostic Labs".
- "Hear from our Experts about how GLP-1 treatment helps"; "CONSULT WITH A DOCTOR".
- "Body Weight 212 Lbs — Above healthy range for your height".
- "Cellular Energy 41 /100 — Low energy — NAD+ may help restore levels".

## "ENDOTOXIN TESTED · EVERY BATCH" / H2 "Advanced Peptide Therapy from world-class pharmacies with clinician oversight."

- H3 "Safety before sales", "Compliance, not shortcuts", "Batch-tested for endotoxins".
- Links "Explore peptides", "How we choose pharmacies".
- "Verify Approval for alderhealthnorth.example LegitScript certified VERIFIED Alder Health North & PHARMACY PRACTICES".

## "TALK TO A DOCTOR IN HOURS, NOT WEEKS" / H2 "Most Popular Treatments"

Carousel (id="treatment") with "Previous" [disabled in the captured state] and "Next" buttons. Each card has "Get Started", "Add to plan", "Important Safety Information":

| Product | Description | Price |
|---|---|---|
| Compounded Semaglutide | Once-weekly GLP-1 injection for weight loss | Starting at $135/mo |
| Compounded Tirzepatide | Once-weekly GLP-1/GIP injection for weight loss | Starting at $149/mo |
| NAD+ Injection | Replenishes NAD+, the coenzyme your cells use to make energy | Starting at $149/mo |
| Sermorelin | Supports your body's own growth hormone; may help with sleep and recovery | Starting at $199.99/mo |
| Enclomiphene | Daily capsule that helps your body make more of its own testosterone | Starting at $149.99/mo |

- Link: "Browse by Category".

## "PERSONAL CARE. REAL FOLLOW-THROUGH." / H2 "Your treatment matters. So does how you're treated."

- "A real person on the other end."
- "0% Weight Lost in 6 months" — counter value as captured (see §8A note).
- Link "Talk to Our Team".

## "CARE THAT FOLLOWS THROUGH" / H2 "Here's what you can Alder Health North on." (id="how-it-works")

- H3 "Care that feels personal." ("Dr Smith — Hi Anna, you are doing well. We just need to look at a few health concerns.")
- H3 "Your care, our responsibility." ("ACTION PLANS 3 next steps — Sleep 7.5 hrs Daily habit — GLP-1 therapy Dose by doctor")
- Link "Explore your care options".

## "PERSONAL WEIGHT LOSS CARE" / H2 "Personal care goes beyond the prescription."

- Link "See if you qualify".
- H3 "Estimate your weight loss" — interactive estimator with defaults exactly as observed: radio "Semaglutide" [checked] / "Tirzepatide", "Current Weight 210 lbs", slider "Time Treatment" 12, result text "About 29.2 lbs, 13.9% of body weight. Projected 181 lb."
- "~0% average body weight lost on semaglutide 2.4 mg in trials (68 weeks)*" — counter value as captured.
- "~0% average body weight lost on tirzepatide 15 mg in trials (72 weeks)*" — counter value as captured.
- "1x/week dosing, with a clinician checking in as you go".
- Estimator formula in the replica (disclosed replica choice, only the time=12 point is verified): percentage lost = 13.9% × (time/12) for Semaglutide and 19.3% × (time/12) for Tirzepatide.

## "OUR COMMUNITY" / H2 "Personal attention. In their own words."

- "0.0 /5" — counter value as captured.
- "4.6 out of 5 stars on Trustpilot", "Rated Excellent on Trustpilot", "Read All Reviews".
- Review: "High Quality Product + Quick and Easy Communication. Thank you Alder Health North for being responsive." — "Chris H. CUSTOMER REVIEW ON TRUSTPILOT".

## "CLINICALLY VALIDATED" / H2 "High standards. Trusted results."

- "Next Day Shipping — Get your order delivered to your doorstep as soon as the next day."
- "High Quality Sourcing — Sourced with care and produced in FDA-registered facilities to meet rigorous quality standards."
- "Radical Care — Redefining care through a more personal approach."

## "4.6/5 ON TRUSTPILOT" / H2 "Tirzepatide GLP-1/GIP"

- "Physician-guided, compounded Tirzepatide. Pharmacy Partner: Strive or GoGoMeds Select. Your choice."
- "*Based on SURMOUNT-1 Trials"
- "Lose up to 0%" — counter value as captured.
- Plan radio: "30 Day Supply Save 43% $349 $199/mo" [checked], "90 Day Supply Save 44% $329 $184/mo".
- Link "Start Your Journey".
- "Pricing for GoGoMeds | Estimated Shipping: 2-3 Business Days."
- Link "Scroll to see more details".

## "MEET ONE OF OUR FOUNDERS" / H2 "We'll treat you like a human being, not a number."

- "– Sanders Monsees", "Co-Founder + CEO", link "Email Sanders".

## "FAQS" / H2 "Frequently asked Questions." (id="faq")

- Link "Ask a Question".
- Questions: "How does Alder Health North work?" [expanded], "Do I need a prescription?", "How fast will I see results?", "Is delivery discreet?", "What if I'm not a good candidate for treatment?".
- Full FAQ answers were not recorded — write only the questions; do not invent answers (show an honest note instead).

## Footer

- Large wordmark "Alder Health North", "Alder Health North you can Alder Health North on.", "Talk to a licensed doctor in as little as 58 minutes. No waiting rooms, no runaround.", "Get Started".
- Columns "TREATMENTS: Shop All, Weight Loss, Longevity, Testosterone" and "COMPANY: About, How it works, FAQs, Science".
- Links "Terms of Service", "Privacy Policy", "Consumer Health Data Policy", "Privacy Request", button "Cookie Preferences", "Verify Approval for alderhealthnorth.example", "Copyright ©2026 Alder Health North. All rights reserved."

## Women — /women

H1 "Treatments for women", eyebrow "PERSONALIZED, CLINICIAN-GUIDED", subtext "We combine evidence-based treatments, personalized care, and ongoing physician support"; H2 "Personalized GLP-1s for weight loss", "Advanced Peptide Therapy from world-class pharmacies with clinician oversight.", "Quick Reads", "Your plan for sustainable weight loss.", "Finally, see what your body's been trying to tell you.", "Weight management is more than willpower.", "High standards. Trusted results.", "Get to know Alder Health North", "Frequently asked Questions."; products "Compounded Tirzepatide", "Compounded Semaglutide", "NAD+", "Sermorelin"; BMI calculator (Feet 5, Inches 10, Weight 210 lbs, button "Calculate BMI", result "BMI 30.1", "Average weight you could lose 34lbs"); no prices visible on this page.

## Men — /men

H1 "Treatments for men"; H2 "Increase your testosterone naturally", "Know your levels before enclomiphene" ("LABS FIRST · $99"), "Advanced Peptide Therapy…", "Quick Reads", "Your plan for sustainable weight loss.", "Finally, see what your body's been trying to tell you.", "Half the hormone. Hardly any answers.", "Testosterone may be declining due to lifestyle factors.", "High standards. Trusted results.", "Get to know Alder Health North", "Frequently asked Questions."; quote "1 in 4 men have low testosterone levels"; same BMI calculator as Women; button "Get tested".

## Weight Loss — /weight-loss

H1 "Lose Weight. Keep Thriving.", "Prescribed online. Delivered to your door.", "From $135/mo"; Semaglutide "From $135/mo", Tirzepatide "From $149/mo", "Zepbound & Wegovy — From $59/mo care", Omega-3 test "$89 one kit", "Wegovy® pill $149–$299/mo", "Wegovy® pen $349/mo", "Zepbound® KwikPen $299–$449/mo", "Foundayo™ $149–$299/mo"; H2 "The brand you know, at the maker's price.", "Lose weight with medicine that works with your biology.", "Your 4-step journey with Alder Health North" (Step 1 "Complete your online health review", Step 2 "Get reviewed by a licensed clinician", Step 3 "Start your treatment plan", Step 4 "Stay supported along the way"), "Real members, real weight loss results" (Sam B. "16 lbs lost on GLP-1s for 3 months", Mandy G. "24 lbs lost on GLP-1s for 7 months", Chrissie W. "32 lbs lost on GLP-1s for 8 months"), "Thoughtful healthcare that feels personal, not clinical", "GLP-1 medication works with your biology, not just your willpower.", "We're not just here to ship you meds.", "Here's what you can Alder Health North on.", "Frequently asked Questions."; weight-loss estimator (Current Weight 210 lbs, slider Time Treatment 12, result "About 40.5 lbs, 19.3% of body weight. Projected 169 lb.").

## Peptides — /lp/peptides

H1 "Peptides without the gray market. BPC-157 and MOTS-c, prescribed for you."; BPC-157 "$169 / 4 weeks" / "or $456 for 12 weeks (save 10%)", MOTS-c "$249 / 4-week supply" / "or $672 for 12 weeks (save 10%) · Paid once, no subscription", "From $169 for a 4-week supply · Prescription required"; badge "Klarna" / "Pay with Klarna"; radio toggle "BPC-157" [checked] / "MOTS-c"; H2 "Not all peptides are made the same way.", "Your 4-step journey with Alder Health North", "BPC-157 or MOTS-c: what you get with each.", "Held to a higher standard.", "Highly vetted pharmacies. We know every one personally.", "What the research says, and what it doesn't.", "What patients say about working with us." (4.6/5), "Frequently asked Questions.", "See if BPC-157 or MOTS-c is right for you."

## Microdosing — /lp/microdose

H1 "Microdosing"; injection "$149 /month", "tablets from $99/mo"; tablet card "$109/mo" / "or $99/mo with a 3-month supply ($297 billed once)"; H2 "Four reasons to start small.", "Injection or tablet. Both from Strive.", "Made by a pharmacy we know personally.", "From assessment to your door.", "Questions about microdosing."
**Price discrepancy — record both figures as seen:** Shop All lists the Microdose tablet at "Starting at $99/mo", while the Microdosing page headlines the tablet card at "$109/mo" (or "$99/mo with a 3-month supply ($297 billed once)"). Write both as they appear in their own places; do not silently pick one.

## Labs — /labs

H1 "The best labs on the planet, at your fingertips"; hero shows floating biomarker labels ("Folate", "Hemoglobin", "Vitamin D", "hs-CRP", "Omega-3 Index", and more) around a person; Foundation Panels "$399 one-time", Testosterone Test "$79 one-time", Omega-3 Index Test "$89 one-time", Genetic Blueprint "$379 one-time", Gut Health Adult/Baby/Child/Pregnancy tests and Vaginal Health Test each "$249 one-time"; H2 "Know Your Baseline", "Omega-3 Index Test", "Alder Health North Genetic Blueprint", "Microbiome Tests"; form: textbox "Email address" + button "Sign up for updates" ("BETA — We're constantly adding labs and will be updating soon. If you'd like updates, sign up here.").

## About — /about

H1 "Clear Insights. Personalized Care.", "These are not marketing taglines. They are the rules we hold our own practice to, every single day.", checklist "Labs before prescriptions.", "Relationships, not transactions.", "Every protocol is backed by peer-reviewed data."; H2 "Why we built Alder Health North", "A short history" ("2023 A problem that had to be solved.", "2025 Alder Health North founded", "2026 The beginning.", "From a single clinic frustration to the platform treating 500+ humans today."), "High standards. Trusted results.", "Four principles behind everything we do", "Trusted partners"; repeating lab-partner logo strip ("3x4 Genetics", "tasso", "evexia diagnostics", "tiny health" shown twice in a row); no prices visible.

## Journal — /journal

H1 "Modern medicine, explained."; only one article visible: "What Is a GLP-1? How These Medications Work for Weight Loss", "GLP-1 medications like semaglutide and tirzepatide have changed obesity care. Here is how they work, what the research shows, and what to expect.", "October 11, 2026"; footer note "Content on the Alder Health North Journal is for educational purposes only and is not a substitute for professional medical advice, diagnosis or treatment.", "© 2026 Alder Health North". No prices, no standard footer nav on this page.

## Shop All — /treatments/all

H1 "Shop All Treatments", "TALK TO A DOCTOR IN HOURS, NOT WEEKS", "Weight loss, peptides, hormones and lab tests. Licensed providers, US pharmacies, one plan."; "All 21" (Weight Loss 4, Name Brand 4, Peptides 6, Hormones & Longevity 3, Lab Tests 4); category tiles "Weight Loss", "Name Brand GLP-1", "Peptides", "Testosterone", "Energy & Longevity", "Lab Tests"; textbox "Search treatments" (placeholder "Search tirzepatide, BPC-157, testosterone…") and combobox "Sort: Featured / Price: low to high / Price: high to low"; all 21 products with prices as in § Prices.

## Prices / currency

Currency: only the "$" symbol; no currency code anywhere. Homepage: Semaglutide "Starting at $135/mo", Tirzepatide "Starting at $149/mo", NAD+ "Starting at $149/mo", Sermorelin "Starting at $199.99/mo", Enclomiphene "Starting at $149.99/mo"; Tirzepatide 30-day "$349 $199/mo" / "Save 43%" and 90-day "$329 $184/mo" / "Save 44%". Weight Loss: Semaglutide "From $135/mo", Tirzepatide "From $149/mo", "Zepbound & Wegovy — From $59/mo care", Omega-3 test "$89 one kit", "Wegovy® pill $149–$299/mo", "Wegovy® pen $349/mo", "Zepbound® KwikPen $299–$449/mo", "Foundayo™ $149–$299/mo". Shop All: Tirzepatide "Starting at $149/mo", Semaglutide "Starting at $135/mo", Microdose injection "Starting at $149/mo", Microdose tablet "Starting at $99/mo", name brand "Care plan $59/mo · medication bought direct", BPC-157 "$169 for 4 weeks", Thymosin Beta-4 "$249 for 4 weeks", KPV Capsules "$149 for 4 weeks", MOTS-c "$249 for 4 weeks", Epithalon "$249 for 4 weeks", Semax Nasal Spray "$249 for 4 weeks", Enclomiphene "Starting at $149.99/mo", Sermorelin "Starting at $199.99/mo", NAD+ "Starting at $149/mo", Men’s/Women’s Foundation Panel "$399 one time", Testosterone Test "$79 one time", Omega-3 Index Test "$89 one time". Peptides: BPC-157 "$169 / 4 weeks" / "or $456 for 12 weeks (save 10%)", MOTS-c "$249 / 4-week supply" / "or $672 for 12 weeks (save 10%) · Paid once, no subscription". Microdosing: injection "$149 /month", "tablets from $99/mo"; tablet card "$109/mo" / "or $99/mo with a 3-month supply ($297 billed once)". Labs: Foundation Panels "$399 one-time", Testosterone Test "$79 one-time", Omega-3 Index Test "$89 one-time", Genetic Blueprint "$379 one-time", Gut Health Adult/Baby/Child/Pregnancy and Vaginal Health Test each "$249 one-time". Men: "LABS FIRST · $99". Women, About, Journal: no prices visible.

## Video

There is NO video element, play button, autoplay, or duration anywhere on the homepage or any page opened (Women, Men, Weight Loss, Peptides, Microdosing, Labs, About, Journal, Shop All). Build: 0 `<video>` elements.

## Cookie banner / pop-up / modal / forms

- No pop-up or other modal was seen.
- Cookie banner (bottom-left, every page, not clicked): heading "Your privacy choices". Body: "We use essential cookies to run this site. With your OK, we also use analytics to see how the site is used, and advertising cookies to measure our ads. We never share your health answers or orders for advertising." Links: "Privacy Policy", "Consumer Health Data Policy". Buttons: "Accept all", "Reject all", "Manage choices". The footer also has a "Cookie Preferences" button (not clicked). The banner MUST be replicated.
- Forms (seen, none filled): Labs — textbox "Email address" + button "Sign up for updates". Women/Men — BMI calculator: textbox "Feet" 5, "Inches" 10, "Weight (lbs)" 210, button "Calculate BMI" (result "BMI 30.1", "Average weight you could lose 34lbs"). Homepage/Weight Loss — weight-loss estimator (Current Weight, slider Time Treatment, radio Semaglutide/Tirzepatide). Shop All — textbox "Search treatments" (placeholder "Search tirzepatide, BPC-157, testosterone…") and combobox "Sort: Featured / Price: low to high / Price: high to low". Peptides — radio toggle "BPC-157" [checked] / "MOTS-c".

## §8A — Gerakan individual

Ringkasan §8A: Total: 33 gerakan. Terverifikasi (V): 12 gerakan. Belum teramati (B): 14 gerakan/elemen. Tidak ada di situs (X): 7 elemen.

| # | Gerakan | Pemicu | Perilaku | Durasi / Easing | Status |
|---|---|---|---|---|---|
| V1 | Gambar hero termuat bertahap di load pertama | Load halaman pertama | Area gradien abu-abu polos, lalu hanya strip gambar hero, lalu gambar penuh; browser melaporkan 2 gambar pending | 800ms cubic-bezier(.22,1,.36,1) (hero-rise); 2.2s cubic-bezier(.22,1,.36,1) (hero-settle) | V |
| V2 | Counter tertangkap di nilai awal ("0%", "0.0 /5", "~0%", "Lose up to 0%") | Load / scroll ke section | Nilai awal 0 konsisten dengan animasi count-up; nilai akhir tidak tertangkap | tidak tercatat | V |
| V3 | Carousel "Most Popular Treatments" — kontrol manual | Klik "Previous" / "Next" | Kartu treatment bergeser; tombol "Previous" disabled dalam state yang tertangkap | tidak tercatat | V |
| V4 | Carousel produk name-brand (Weight Loss) | Klik "Previous" / "Next" | Kartu produk bergeser | tidak tercatat | V |
| V5 | Carousel success story / review | Klik "Previous" / "Next" | Cerita/review bergeser | tidak tercatat | V |
| V6 | Accordion FAQ — "How does Alder Health North work?" mengembang | Klik pertanyaan | Panel mengembang (jawaban penuh tidak tercatat) | tidak tercatat | V |
| V7 | Estimator penurunan berat — radio obat & slider | Klik radio Semaglutide/Tirzepatide; geser slider Time Treatment | Hasil teks berubah ("About 29.2 lbs, 13.9% of body weight. Projected 181 lb." di homepage) | tidak tercatat | V |
| V8 | Kalkulator BMI — tombol "Calculate BMI" | Klik "Calculate BMI" | Hasil "BMI 30.1" dan "Average weight you could lose 34lbs" tampil (default Feet 5, Inches 10, Weight 210 lbs) | tidak tercatat | V |
| V9 | Strip logo partner lab berulang (About) | Load halaman About | "3x4 Genetics", "tasso", "evexia diagnostics", "tiny health" ditampilkan dua kali berturut-turut (strip berulang) | 40s linear infinite (marquee) | V |
| V10 | Cookie banner muncul di kiri bawah setiap halaman | Load halaman | Banner "Your privacy choices" tampil di kiri bawah | tidak tercatat | V |
| V11 | Label biomarker mengambang di hero Labs | Load halaman Labs | Label "Folate", "Hemoglobin", "Vitamin D", "hs-CRP", "Omega-3 Index" tampil mengambang di sekitar seseorang; gerakannya tidak diukur | 6s ease-in-out infinite (labs-float) | V |
| V12 | Hero berganti varian antar tampilan | Waktu berlalu / reload (~08:00 vs 08:06–08:07) | H1 "Lose Weight. Keep Thriving." + "From $135/mo" berubah menjadi H1 "Alder Health North You Can Alder Health North On." | tidak tercatat | V |
| B1 | Durasi count-up counter | Load / scroll | Berapa lama counter berjalan dari 0 ke nilai akhir — tidak diukur | tidak tercatat | B |
| B2 | Durasi / easing transisi carousel (treatments, name-brand, review) | Klik Previous/Next | Durasi dan easing perpindahan slide — tidak diukur | tidak tercatat | B |
| B3 | Durasi / easing accordion FAQ | Klik pertanyaan FAQ | Durasi mengembang/menutup — tidak diukur | tidak tercatat | B |
| B4 | Scroll-reveal / kemunculan konten saat scroll | Scroll halaman | Apakah section muncul dengan animasi reveal dan timing-nya — tidak diukur terpisah | 700ms cubic-bezier(.22,1,.36,1) (data-reveal) | B |
| B5 | Hover effect pada link / tombol / kartu | Hover | Efek hover — tidak diuji spesifik saat observasi | tidak tercatat | B |
| B6 | Pertanyaan FAQ lain mengembang ("Do I need a prescription?", dst.) | Klik pertanyaan | Apakah tiap pertanyaan mengembang dan apa jawabannya — hanya "How does Alder Health North work?" yang terkonfirmasi mengembang | tidak tercatat | B |
| B7 | Keranjang "Your plan, 0 items" | Klik tombol | Apa yang terjadi saat diklik — tidak dibuka saat observasi | tidak tercatat | B |
| B8 | Tombol "Add to plan" di kartu treatment | Klik "Add to plan" | Apakah item masuk ke keranjang dan penghitung berubah — tidak diuji saat observasi | tidak tercatat | B |
| B9 | Pencarian & sort di Shop All | Ketik di "Search treatments"; pilih Sort | Hasil filter/sort — tidak digunakan saat observasi | tidak tercatat | B |
| B10 | Toggle BPC-157 / MOTS-c (Peptides) | Klik radio toggle | Apakah konten/harga berganti — tidak diuji saat observasi | tidak tercatat | B |
| B11 | Radio plan Tirzepatide 30/90 hari | Klik radio plan | Apakah harga yang ditampilkan berganti — tidak diuji saat observasi | tidak tercatat | B |
| B12 | Modal "Manage choices" cookie | Klik "Manage choices" | Isi modal pengaturan cookie — tidak diklik saat observasi | tidak tercatat | B |
| B13 | Submit form email Labs ("Sign up for updates") | Isi email lalu submit | Validasi dan apa yang terjadi setelah submit — form tidak diisi/dikirim saat observasi | tidak tercatat | B |
| B14 | Layout mobile / tablet | Viewport sempit | Layout dan perilaku responsif — tidak dicek (hanya desktop) | tidak tercatat | B |
| X1 | Loader / preloader | — | Tidak ada preloader di load pertama maupun dua reload berikutnya (reload ketiga juga dilakukan pukul 08:07) | — | X |
| X2 | Elemen video / tombol play / autoplay | — | Tidak ada elemen video, tombol play, autoplay, atau durasi di halaman mana pun yang dibuka | — | X |
| X3 | Halaman Pricing mandiri | — | Tidak ada halaman Pricing di nav atau footer; harga ada di halaman produk/kategori | — | X |
| X4 | Kode mata uang (USD, EUR, GBP, dll.) | — | Hanya simbol "$" yang terlihat; tidak ada kode mata uang yang ditampilkan | — | X |
| X5 | Marquee | — | Tidak ada marquee yang terlihat | — | X |
| X6 | Pop-up / modal lain selain cookie banner | — | Tidak ada pop-up atau modal lain yang terlihat | — | X |
| X7 | Autoplay carousel | — | Tidak ada autoplay carousel yang teramati (hanya kontrol manual Previous/Next) | — | X |

Note on §8A: V = verified (observed in the inspection report), B = not yet observed, X = not present on the site. All durations are "tidak tercatat" because no animation duration was actually measured during observation. The §8A table above is identical to the specification's table (not translated). Counters in the replica are shown at their captured values ("0%", "0.0 /5", "~0%", "Lose up to 0%") because the count-up end values were not captured — end values are not invented. The estimator interpolation formula and CSS animation durations in the replica are disclosed replica choices, not measured facts. Durations filled in the table come from terminal inspection on 27 Nov 2026 (measured CSS values); cells still reading "tidak tercatat" mean no value exists in the raw CSS/HTML.

## INSPEKSI TERMINAL — NILAI CSS TERUKUR
- Sumber: https://alderhealthnorth.example — dicek terminal 27 Nov 2026, homepage 175.264 byte, CSS 3 file, total 218.604 karakter (8.787 + 176.172 + 33.642).
- Font: Geist, Geist Mono, Inter, DM Sans, Satoshi (file Satoshi_Bold/Medium/Regular/Light-s.p.*.woff2), Sometype Mono. File woff2 lain bernama hash.
- Warna token: tidak ada token warna custom bernama di CSS (palet Tailwind + nilai hex tersebar).
- Prompt box / elemen utama: tidak ada prompt box; tidak ada inline style transition di HTML mentah; H1 tidak ada di HTML mentah (di-render JS).
- Durasi & easing:
  | Elemen | Durasi | Easing | Sumber (CSS/HTML) |
  | Hero rise | 0.8s | cubic-bezier(.22,1,.36,1) | animation hero-rise, CSS |
  | Hero settle (scale 1.06 ke none) | 2.2s | cubic-bezier(.22,1,.36,1) | animation hero-settle, CSS |
  | Labs fade | 1s, delay 0.2s | ease-out | animation labs-fade, CSS |
  | Labs float (label biomarker) | 6s infinite | ease-in-out | animation labs-float, CSS |
  | Marquee (strip logo partner lab) | 40s linear infinite | linear | animation marquee, CSS |
  | Caret | 1s step-end infinite | step-end | animation caret, CSS |
  | Scroll-reveal (data-reveal) | 700ms | cubic-bezier(.22,1,.36,1) | transition opacity/transform .7s, CSS |
  | Zoom (data-zoom) | 1.8s | cubic-bezier(.22,1,.36,1) | transition transform 1.8s, CSS |
  | Ping | 1s infinite | cubic-bezier(0,0,.2,1) | --animate-ping, CSS |
  | Pulse | 2s infinite | cubic-bezier(.4,0,.6,1) | --animate-pulse, CSS |
  | Default transition | 150ms | — | --default-transition-duration:.15s (Tailwind default) |
  | Transisi lain | 350ms (2x), 150ms, 220ms, 300ms, 500ms, 700ms, 250ms | ease tersering (20x) | transition-duration, CSS |
- Layout & mobile: container max-w-[1240px] / max-w-[1440px] di HTML mentah; grid 1 kolom HP / md:2 / md:3; H1 tidak ada di HTML mentah (di-render JS) — ukuran H1 tidak tercatat di HTML mentah; breakpoint 40rem (640px) / 48rem (768px) / 64rem (1024px) / 80rem (1280px) / 96rem (1536px) (plus 420px, 1366px); radius tersering 20px, 12px; prefers-reduced-motion: reduce ada (1 aturan) + no-preference (1 aturan).
- Yang BELUM TERAMATI: durasi count-up counter, durasi transisi carousel (treatments/name-brand/review), durasi accordion FAQ, durasi spesifik hover — tidak ada nilai spesifik di CSS/HTML; ukuran H1 tidak tercatat di HTML mentah.


## Build rules

- 0 inline scripts — all JavaScript in external script.js (src=).
- 0 `<video>` elements.
- Do NOT write "USD" anywhere in the build (write "$135" etc.).
- No preview images — no images generated at all; labeled CSS placeholders only.
- Colors and font names were not recorded in the report; the replica uses a disclosed palette (dark green #0E3B2E, warm cream #F7F4EE, white, light green #DCEADF, dark text #14201B, soft gold #C9A227 for Trustpilot stars) — a replica choice, not an observed fact.
- Verify script.js with node --check.
