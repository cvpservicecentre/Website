# CVP Service Centre: owner guide (all free)

## 1. Repair status sheet (token + phone)
Use ONE Google Sheet with two tabs.
**Tab "Master" (private, never published)** columns A to I:
`date, token, customer name, device, phone, issue, status, amount, note` (see master-sheet-template.csv).
Give every job a token like CVP-1001 and write it on the repair slip. Change the `status` cell as the job moves: Received, In repair, Ready, Delivered.

**Tab "Public"** (this is the only tab you publish). Row 1 headers: `token, last4, status, note`. Then:
- A2: `=ARRAYFORMULA(IF(Master!B2:B="","",Master!B2:B))`
- B2: `=ARRAYFORMULA(IF(Master!B2:B="","",RIGHT(Master!E2:E,4)))`
- C2: `=ARRAYFORMULA(IF(Master!B2:B="","",Master!G2:G))`
- D2: `=ARRAYFORMULA(IF(Master!B2:B="","",Master!I2:I))`

Publish: File > Share > Publish to web > choose the **Public** tab > format CSV > Publish > copy the link.
Paste the link into `statusSheetCsv` in content.js and set `statusDemo: false`.
Privacy: the Public tab shows only token, last 4 digits and status. Never publish the Master tab. Edits can take a few minutes to appear.

## 2. Free analytics: which parts of the site get used
**Vercel Analytics (basic):** Vercel > your project > Analytics > Enable. Shows visitors, pages, countries, devices, referrers. Custom events need a paid plan.
**Click events on a free plan (Umami Cloud, check its current free limits):**
1. Sign up at umami.is, Add website, enter your site address.
2. Copy the Website ID and paste it into `umamiId:""` in index.html (settings block). Commit.
3. After a day, open Umami > Events. The site already sends: call_click, whatsapp_click, directions_click, review_click, instagram_click, request_submitted, home_service_click, status_check, spares_price_click, language, section_view.
**Monthly routine (10 minutes):** note visitors, calls, WhatsApp clicks and form requests. Compare with last month. If many visit but few click WhatsApp, improve prices and photos near the top. If Instagram clicks are low, post more real repair photos.

## 3. Google Business Profile: weekly routine
- Post one update a week (offer, new stock, before and after photo, a happy customer with permission).
- Add products or services with starting prices once you decide them.
- Add 2 to 3 real photos each week: shop, workbench, repairs.
- Reply to every review within a few days.
- Keep hours at Mon to Sat 9 AM to 9 PM and mark Sunday closed.

## 4. Customer follow-up
Use whatsapp-templates.txt as WhatsApp Business quick replies. Send the review request right after pickup, and the check-in after about 3 months.

## 5. Where to edit what (content.js)
offer banner, hours, hero slides, testimonials, Instagram posts, prices, brands, our promise, warranty, repair times, areas, spares, status sheet link.
Rule: a comma after every `}` and `]` except the last item in a list.

## 6. Home screen shortcut
On a phone, open the site > browser menu > Add to Home Screen. It installs as "CVP Service" with your logo.
