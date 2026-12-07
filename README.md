# Bausio website: deployable package

Static multi-page site with real URLs (/services/, /portfolio/, /pricing/, /about/, /contact/).
No build step and no frameworks. One CSS file, one small JS file.

## 1. Before you publish (required)
1. **Domain:** the site is currently set to `https://bausio.com` in every file (all .html files, sitemap.xml, robots.txt). If the final domain differs (for example www.bausio.com), find and replace it everywhere.
2. **Settings:** open `assets/js/site.js` and fill in `CONFIG` (WhatsApp, email, phone, booking link, form endpoint, analytics ID). Empty items are hidden automatically.
3. **Form:** create an endpoint with a form service (for example Formspree or Web3Forms) and paste its URL into `FORM_ENDPOINT`. Submit a test and confirm the email arrives before launch.
4. **Images:** add real screenshots to `assets/img/` (WebP, ideally under 150 KB, with width and height attributes, `loading="lazy"` below the fold, and descriptive alt text). An example is in the comment inside `portfolio/index.html`.
5. **Structured data:** after you have a real URL, add `"email"` and `"telephone"` (only if accurate) to the Organization block on the home page. Never add fake reviews or ratings.

## 2. Host it (any static host)
Upload the folder to Cloudflare Pages, Netlify, Vercel, GitHub Pages or any web host. Serve it from the domain root. To test locally: `python3 -m http.server` in this folder, then open http://localhost:8000.

## 3. After launch
- Add the site to Google Search Console and submit `sitemap.xml`.
- Run PageSpeed Insights (mobile and desktop) on every page. Record LCP, INP and CLS. Targets: LCP 2.5 s or less, INP 200 ms or less, CLS 0.1 or less.
- Test every button, the form, the WhatsApp link and the mobile menu on a real phone.
- Analytics events sent when GA_ID is set: `generate_lead` (successful form), `form_error`, `contact_click` (WhatsApp or booking). Mark `generate_lead` as a key event in GA4. If you target UK or EU visitors, add a consent banner.
- Update `<lastmod>` in sitemap.xml when pages change meaningfully.

## Notes
- JavaScript-driven animations (scroll reveals, count-ups, progress bar) were removed from this version. Only light CSS hover effects remain, and all motion is disabled for visitors who prefer reduced motion. Add effects back only if measurements show they do not hurt performance.
- Prices, timelines and package terms on the pricing page are your current offer. Update them in one place per page if they change.

## Note
A Portfolio page was removed for now. Add it back (/portfolio/) when real projects and screenshots are ready.

## Contact settings (done)
WhatsApp (+92 342 2386203) and info@bausio.com are set in assets/js/site.js. Until FORM_ENDPOINT is set, the form opens the visitor email app addressed to info@bausio.com. For reliable delivery, connect a form service and paste its URL into FORM_ENDPOINT.

## Internal documents
`docs/care-plan-checklist.md` is for your team only (it is not part of the public site). Remove the docs folder before uploading if you prefer.

## Google visibility and cookies
- There is no "approval" step for Google Search. To get indexed: host the site on https://bausio.com, add the domain in Google Search Console (DNS verification, or paste the meta tag code into `GSC` in the generator), submit `https://bausio.com/sitemap.xml`, and use URL Inspection to request indexing of the home page. Indexing and rankings are never guaranteed.
- Legal pages included: /privacy/, /terms/, /cookies/. They are templates written from how this site actually works. Have them reviewed by a qualified professional for the countries you sell to, and update them if you add tools (new forms, chat, ads, other analytics).
- Cookie banner: Accept or Reject, with "Cookie settings" in the footer to change the choice. Analytics (Google Analytics) loads only after Accept and only if `GA_ID` is set in `assets/js/site.js`. Until then, the site sets no analytics cookies.
- Optional extras that help trust: a Google Business Profile, a LinkedIn company page, and real client reviews with permission.
