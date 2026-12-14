# Ottawa Oasis

An independent listing website for Mark and Kimberley’s family bungalow near Mooney’s Bay in Ottawa, Ontario. Static HTML, CSS and JavaScript, hosted on GitHub Pages. No application framework, build step, analytics, booking commission or payment integration.

## Website

https://verixa.github.io/ottawaoasis/

Publishing source: the `main` branch, repository root. `.nojekyll` disables Jekyll processing. GitHub deploys changes pushed to `main`.

## Local preview

From this directory, run `py -3.12 -m http.server 8765 --bind 127.0.0.1` (or any static HTTP server), then open `http://127.0.0.1:8765/`.

## Content and behavior

- `index.html`: listing content, bedroom cards, inquiry forms, SEO metadata and structured data.
- `styles.css`: responsive desktop and mobile layouts.
- `app.js`: photo viewer, full gallery, amenities dialog, date checks, share button and email inquiry preparation.
- `assets/property.json`: captions for all 31 property photos and 65 supplied amenities.
- `content/listing.json`: the owner's original listing text, amenity names, descriptions and house rules. Keep this wording verbatim unless the owner asks for an edit.
- `assets/photo-*.jpg`: the owner’s actual property photographs, downloaded from the public Airbnb listing on December 14, 2026.

The page is inspired by a familiar accommodation listing layout, with original Ottawa Oasis branding. It has no Airbnb logo or claimed Airbnb affiliation. Airbnb ratings link back to the source and show the date checked. No guest testimonials, prices, live availability or booking guarantees are invented.

The description, The space, Guest access, neighbourhood text, host bio and additional house rules are reproduced verbatim from the owner's listing. The title and bedroom numbering match the listing. The page keeps the owner's amenity wording, including the pool season, rather than paraphrasing it. The public map shows the neighbourhood, not the exact home address.

## Contact and privacy

The inquiry form composes an email draft locally. Nothing is sent or submitted to the website. Guests review and send the draft in their email service, or copy the inquiry and host address. Forms fail closed with `method="dialog"` if JavaScript is unavailable. No form service, account, payment provider or server is required.

The host email is assembled in JavaScript and displayed only after interaction. This deters basic address scraping; it **does not keep the address secret**. Change `hostEmail()` in `app.js` when a dedicated rental address is available. There are no social profile links until the owners supply actual profile URLs.

The OpenStreetMap embed and GitHub hosting make their normal network requests. The Privacy dialog explains these external services.

## Custom subdomain: ottawaoasis.verixa.ca

The site currently uses its working GitHub Pages URL. To connect the proposed subdomain:

1. At the DNS provider for `verixa.ca`, add a **CNAME** record with host `ottawaoasis`, target `verixa.github.io`, and a normal/default TTL. The target must not include `/ottawaoasis/`.
2. In this repository’s **Settings → Pages → Custom domain**, set `ottawaoasis.verixa.ca` and save. This adds a `CNAME` file. Do this only when the DNS record exists so the working Pages URL is not redirected to an unconfigured hostname.
3. Once GitHub provisions the certificate, enable **Enforce HTTPS**.
4. Run `py -3.12 scripts/set-site-url.py https://ottawaoasis.verixa.ca/`, commit the metadata updates and push them.
5. Verify the site and submit its sitemap in Google Search Console. Google indexing and ranking are not guaranteed.

DNS inspection on December 14, 2026 found `verixa.ca` using DomainControl nameservers and no existing record for `ottawaoasis.verixa.ca`. No DNS changes have been made by this project.

## Checks

`node --check app.js`

`py -3.12 scripts/check-site.py`

Development interaction checks covered gallery navigation and wrapping, nested dialog scroll locking, all amenities, inquiry details, email encoding, clipboard fallback, invalid date rejection, checkout boundaries, privacy, internal anchors and structured data using jsdom. These checks create no booking and send no email. A browser-origin approval gate blocked the local visual preview; visual browser QA has not been completed.

## Source refresh helpers

`scripts/import-photos.py` uses an owner-fetched public listing HTML saved locally as `.local/listing.html`. `scripts/prepare-data.py` uses that photo index and `content/listing.json` without rewriting the source text. These are optional owner maintenance helpers; they are not needed to serve the site. Raw listing responses and QA dependencies stay in ignored `.local/` and are never published to the repository.

Property facts come from Airbnb listing `22389523` and the owner-supplied expanded amenities saved November 27, 2026. Host permit: `STR-830-322`; maximum nine overnight guests. Confirm any changes with the owners before updating the page. Photographs remain the property of their respective rights holders; no open-source licence is granted for them.
