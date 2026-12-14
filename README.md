# Ottawa Oasis

A short, independent contact website for our family bungalow near Mooney’s Bay in Ottawa, Ontario. Static HTML, CSS and JavaScript, hosted on GitHub Pages. No framework, build step, analytics or payment integration.

## Website

https://verixa.github.io/ottawaoasis/

Publishing source: the `main` branch, repository root. `.nojekyll` disables Jekyll processing. GitHub deploys changes pushed to `main`. The owner requests direct pushes to `main`, without pull requests.

## Local preview

From this directory, run `py -3.12 -m http.server 8765 --bind 127.0.0.1` (or any static HTTP server), then open `http://127.0.0.1:8765/`.

## Content and behavior

- `index.html`: the house summary, six selected extras, neighbourhood map, contact dialog and SEO metadata.
- `styles.css`: responsive desktop and mobile layouts.
- `app.js`: photo viewer, full gallery, share button and direct contact links.
- `assets/property.json`: all 31 property photos and the six selected highlights.
- `content/summary.json`: the visible copy and selected highlights.
- `content/listing.json`: the original host-written description, space, guest access, neighbourhood, getting around, additional rules and bio, with only the owner's previously requested omissions.
- `assets/photo-*.jpg`: the owner’s actual property photographs, downloaded from the public Airbnb listing on December 14, 2026.

The page focuses on reaching us directly. Preserve our original Airbnb wording in the description, space and neighbourhood text. Guest access, getting around, additional rules and the bio are available in Read more about our home. Do not rewrite these passages without an explicit request. The owner generally rents in winter. Keep the description short and the selected extras interesting: the television, fireplace, foosball, piano, game console and children's books and toys. Omit routine toiletries, heating and the full amenities catalog. Preserve the photo gallery and map. Do not add advertised rates or negotiation language.

The fuller listing and reviews remain on Airbnb. The website links there for additional details. The Google Maps embed uses the owner-supplied Riverside Park South neighbourhood view. The postal code in the Google place label belongs to the map selection. Do not use it as the property address. Keep the home’s street address, postal code and exact coordinates off the public site. Keep map controls and attribution unobstructed.

## Contact and privacy

Every Contact us button opens the same small dialog. Guests select Show our contact info to reveal clickable email, phone and Facebook links. The site has no booking form, date picker or email draft step.

The site loads an encrypted static file only on a contact action. The script checks for a trusted event, recent user activation where supported and an empty hidden field. Closing the dialog clears all three contact links. These measures deter basic scraping. Anyone who downloads the public code and data can recover those details. Earlier Git history may also expose the email.

To rotate the contact details, pipe three lines from a private source into `node scripts/pack-contact.mjs`. Supply the email, the phone (+1 followed by ten digits) and the Facebook username, in that order. Commit both `contact.js` and `assets/contact.dat` together. Keep the plain input outside the repository. Web Crypto requires HTTPS or localhost.

The Google Maps embed and GitHub hosting make their normal network requests. The Privacy dialog explains these external services.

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

Development interaction checks cover gallery navigation and wrapping, nested dialog scroll locking, the six selected highlights, contact reveal and cleanup, privacy, internal anchors and structured data using jsdom. These checks create no booking and send no email. A browser-origin approval gate blocked the original local visual preview; visual browser QA has not been completed.

## Source refresh helpers

`scripts/import-photos.py` uses an owner-fetched public listing HTML saved locally as `.local/listing.html`. `scripts/prepare-data.py` uses that photo index and the selected highlights in `content/summary.json`. These are optional owner maintenance helpers; they are not needed to serve the site. Raw listing responses and QA dependencies stay in ignored `.local/` and are never published to the repository.

Property facts come from Airbnb listing `22389523` and the owner-supplied expanded amenities saved November 27, 2026. Host permit: `STR-830-322`; maximum nine overnight guests. Confirm any changes with the owners before updating the page. Photographs remain the property of their respective rights holders; no open-source licence is granted for them.

The main description, space, guest access, neighbourhood and bio were compared with the public Airbnb page on December 14, 2026. Getting around and additional rules come from the expanded listing response saved that day in ignored local files. Routine amenities and Airbnb-generated summaries are separate from the host-written text and stay out of the narrative.
