# Live estimate pages — November 30, 2026

Max authorized two functioning choices on scansquirrel.com and quick switching.

- /estimate/options/ — choice page for Max/Hassan.
- /estimate/a/ — service first, shorter inquiry form.
- /estimate/b/ — collection details first, extra size/timing qualification.
- /estimate/ — shared campaign destination. Reads config.json, redirects to default_variant while preserving the query string. Override with ?variant=a or ?variant=b. To switch the shared destination, change default_variant in estimate/config.json and deploy; do not edit ads.

Shared fields and scripts in estimate/. Existing home/MomsLA/Pasadena pages are untouched. Fonts and the enhanced family photograph are local assets; no image generation used. Photograph: Kristin Ferrigni, 7189107_7365862_03_011.jpg, approved collection. No client identity appears publicly.

POST JSON to the existing web app /api/inquiry. The endpoint saves a New lead and attempts notification to photos@scansquirrel.com. All accepted inquiries remain in app.scansquirrel.org/leads even if email is unavailable or its daily limit is reached. Return lead_id is required before success UI and lead analytics. No automatic customer email or pickup booking. Owner handles replies.

City, collection, optional timing, variant, channel/UTMs and click IDs (private lead notes) are retained. Never send personal data to GA4/Meta; form is masked for Clarity. Existing GA4, Google Ads and Meta IDs plus Clarity project are reused. generate_lead (GA4) and Lead (Meta) fire after an accepted response, never on button tap. Google Ads form conversion import/goal and any ad optimization changes still need separate configuration/review; no new Ads conversion label invented.

QA: ?test=1 sends ONLY to DEV and prefixes [TEST], skips analytics. Never test real customer submissions into PROD. Client validation/error messages and receipt reference are in landing.js. Endpoint has honeypot and IP rate limit. Backend mailer has its existing daily cap; saving a lead does not depend on mail delivery.

## Hassan’s selected page
Max selected B for Hassan’s ads. Canonical campaign URL is https://scansquirrel.com/free-estimate/ (serves B directly; no B in URL). Keep free-estimate/index.html synchronized with estimate/b/index.html when changing B. Existing variant review URLs remain. Update this page in place for thank-you and past-work additions. No ad change made by Jen.

## 2026-11-30 — thank-you pixel
Added /free-estimate/thank-you/ with the same GA4, Google Ads base tag, Meta Pixel 1683182676732446 and Clarity as the new landing page. Shared landing.js supports pages without a form; those pages record PageView, never Lead. Form success still records Lead exactly as before, only after accepted backend save. Thank-you redirect is intentionally deferred with final form work per Max; the new page is ready but not yet the form destination. Do not configure a URL-view conversion in parallel with Lead without reviewing double counting.

## 2026-12-01 — testimonial and thank-you copy update
Published the approved B landing page with three first-name-only customer quote excerpts and refreshed the standalone thank-you page copy. `estimate/b/index.html` and `free-estimate/index.html` remain synchronized; stylesheet cache key is v2. The form still shows inline confirmation after accepted save and fires GA4 `generate_lead` and Meta `Lead` only after a successful backend response. The thank-you route receives page-view tags only. **The form redirect remains deferred per Max’s prior direction; do not switch the form to the thank-you URL until he reopens that decision.**
