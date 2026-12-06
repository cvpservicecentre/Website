# CVP Service Centre website

Static site: `index.html`, `logo.png`, `favicon.ico`, `favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`. No build step.

## Deploy
- **GitHub Pages:** Settings > Pages > Deploy from branch > `main` / root.

## Receive requests by email (free)
The form posts to FormSubmit and emails cvpservicecentre@gmail.com.
1. Deploy the site, submit one test request.
2. Open the activation email from FormSubmit in that inbox and click Confirm.
3. After that every request arrives as a table email. Check Spam the first time.

## Google review button
Open Google Business Profile > "Get more reviews" > copy the link, then paste it into `reviewLink` in the SETTINGS block near the bottom of `index.html`.

## Map
Google Maps > search your shop > Share > Embed a map > copy the `src="..."` URL into `mapEmbed`.

## Opening hours
Replace "Add your opening hours here" in `index.html`.

## Edit testimonials, Instagram posts, offer banner and hours
Everything is in `content.js`. Open it in any text editor, edit, save, refresh.
- **Testimonials:** copy one `{ ... }` line, change name/service/text/rating. Put customer photos in `images/testimonials/` and set `photo: "images/testimonials/ravi.jpg"`. Delete the `sample: true` entries when real ones are added.
- **Instagram:** save post pictures into `images/instagram/`, then add `{ image: "images/instagram/post1.jpg", caption: "...", likes: 42, url: "<post link>" }`.
- **Offer banner:** type text in `offer`. Empty hides it.
- **Hours:** set `hours` to show an automatic Open/Closed badge.
- Always ask customers before using their photo and name.

## Telugu / English
The "తెలుగు" button in the header switches the whole page. Text is in the `TE` list inside `index.html` (English on the left, Telugu on the right). Have a Telugu speaker review it, and edit any line there. Emails and WhatsApp messages to you always stay in English.

## Visitor tracking (free)
- **Free tracking:** use Umami Cloud or Cloudflare Web Analytics (check their current free limits).
- **For section/click tracking on a free plan:** make a free Umami Cloud account (check their current free tier), add your site, paste the Website ID into `umamiId` in `index.html`. Or use Plausible (`plausibleDomain`, paid after trial, or self-host free).
- Tracked events: call_click, whatsapp_click, directions_click, review_click, instagram_click, request_submitted, home_service_click, language, section_view. No names or phone numbers are sent.


## Top slider
Slides: No Fix No Pay, Premium Home Service, devices photo, Genuine Parts. Start slide is random. Add your own photos in `content.js` > `heroSlides` (files in `images/hero/`).

## Home service
Checkbox + address field in the form (emails are subject-tagged "HOME SERVICE"), a banner, a slider slide, FAQ and visit info. Edit wording in `index.html`.

## Google reviews without your own API key
- **Free widget (works on any host, including GitHub Pages):** services such as Elfsight, Trustindex or Featurable have free plans (check their current limits) that sync your Google reviews. Create the widget, copy the snippet, and paste it where `index.html` says `reviewWidget`.
- **Manual (free, 5 minutes a month):** copy your best Google reviews into `content.js`, with the customer's name, rating and text.
- Scraping Google's pages is against Google's terms and breaks often, so it is not included.

## Deploy on Vercel (static site, no build)
Import the GitHub repo in Vercel, Framework "Other", leave build settings empty, Deploy. No environment variables are needed.

## Strictly free setup
- Host: GitHub Pages (Settings > Pages > Deploy from branch > main / root) or Cloudflare Pages. Check their current terms for business sites.
- Form: FormSubmit (free). Reviews: copied into content.js (free). No paid API is used.

## Request form emails: Web3Forms (chosen)
1. Go to web3forms.com, enter cvpservicecentre@gmail.com, and they email you a free access key.
2. In `index.html` find `web3formsKey:""` (settings block near the bottom) and paste the key between the quotes.
3. Commit to GitHub, wait for Vercel to redeploy, submit one test request, then check Gmail inbox and Spam.
If `web3formsKey` is left empty the form falls back to FormSubmit, which needs a one-time activation email.

## Prices, brands, repair status (all in content.js)
- **Prices:** fill `prices` and the section appears. Empty list hides it.
- **Brands:** edit `brands`. Keep only brands you really repair.
- **Repair status:** (1) Google Sheets: new sheet, columns `token, status, note` (see status-sheet-template.csv). (2) File > Share > Publish to web > choose the sheet and "Comma-separated values (.csv)" > Publish, copy the link. (3) Paste it into `statusSheetCsv` in content.js. (4) Give each customer a token like CVP-1042 on the slip, and update the status column as the repair moves. Updates can take a few minutes to show. Never put names or phone numbers in this sheet, because anyone with the link can read it.
