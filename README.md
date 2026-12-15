# Ottawa Oasis

A short, independent contact website for our family bungalow near Mooney’s Bay in Ottawa, Ontario. Static HTML, CSS and JavaScript, hosted on GitHub Pages. No framework, build step, analytics or payment integration.

## Website

https://ottawaoasis.verixa.ca/

Publishing source: the `main` branch, repository root. `.nojekyll` disables Jekyll processing. GitHub deploys changes pushed to `main`. The owner requests direct pushes to `main`, without pull requests.

## Local preview

From this directory, run `py -3.12 -m http.server 8765 --bind 127.0.0.1` (or any static HTTP server), then open `http://127.0.0.1:8765/`.

## Content and behavior

- `index.html`: the house summary, six selected extras, neighbourhood map, contact dialog and SEO metadata.
- `styles.css`: responsive desktop and mobile layouts.
- `app.js`: photo viewer, full gallery, share button and direct contact links.
- `assets/property.json`: all 31 property photos and the six selected highlights.
- `content/summary.json`: the visible copy and selected highlights.
- `content/listing.json`: the description, space and neighbourhood wording, including the owner's edits.
- `assets/photo-*.jpg`: the owner’s actual property photographs, downloaded from the public Airbnb listing on December 14, 2026.

The page focuses on reaching us directly. Preserve our original Airbnb wording in the description, space and neighbourhood text. Use the owner's supplied revisions verbatim. The expandable guest access, getting around, additional rules and bio section was removed at the owner's request. The owner generally rents in winter. Keep the description short and the selected extras interesting: the television, fireplace, foosball, piano, game console and children's books and toys. Omit routine toiletries, heating and the full amenities catalog. Preserve the photo gallery and map. Do not add advertised rates or negotiation language.

The fuller listing and reviews remain on Airbnb. The website links there for additional details. The Google Maps embed uses the owner-supplied Riverside Park South neighbourhood view. The postal code in the Google place label belongs to the map selection. Do not use it as the property address. Keep the home’s street address, postal code and exact coordinates off the public site. Keep map controls and attribution unobstructed.

## Contact and privacy

Every Contact us button opens the same small dialog. Guests select Show our contact info to reveal clickable email, phone and Facebook links. The site has no booking form, date picker or email draft step.

The site loads an encrypted static file only on a contact action. The script checks for a trusted event, recent user activation where supported and an empty hidden field. Closing the dialog clears all three contact links. These measures deter basic scraping. Anyone who downloads the public code and data can recover those details. Earlier Git history may also expose the email.

To rotate the contact details, pipe three lines from a private source into `node scripts/pack-contact.mjs`. Supply the email, the phone (+1 followed by ten digits) and the Facebook username, in that order. Commit both `contact.js` and `assets/contact.dat` together. Keep the plain input outside the repository. Web Crypto requires HTTPS or localhost.

The Google Maps embed and GitHub hosting make their normal network requests. The Privacy dialog explains these external services.

## Custom domain

The site is configured for https://ottawaoasis.verixa.ca/. GitHub Pages serves the files. GoDaddy manages DNS for verixa.ca.

The DNS record is CNAME, name ottawaoasis, value verixa.github.io. Use the default TTL. Configure the domain on GitHub Pages before publishing the DNS record. Keep the root CNAME file set to ottawaoasis.verixa.ca.

After DNS resolves, GitHub provisions the HTTPS certificate. Enable Enforce HTTPS once the certificate is available. The contact reveal requires HTTPS.

To change the site URL, run the set-site-url.py helper after configuring the new domain. It updates canonical, social, schema and sitemap URLs. Google indexing and ranking are not guaranteed.

## Checks

`node --check app.js`

`py -3.12 scripts/check-site.py`

Development interaction checks cover gallery navigation and wrapping, nested dialog scroll locking, the six selected highlights, contact reveal and cleanup, privacy, internal anchors and structured data using jsdom. These checks create no booking and send no email. A browser-origin approval gate blocked the original local visual preview; visual browser QA has not been completed.

## Source refresh helpers

`scripts/import-photos.py` uses an owner-fetched public listing HTML saved locally as `.local/listing.html`. `scripts/prepare-data.py` uses that photo index and the selected highlights in `content/summary.json`. These are optional owner maintenance helpers; they are not needed to serve the site. Raw listing responses and QA dependencies stay in ignored `.local/` and are never published to the repository.

Property facts come from Airbnb listing `22389523` and the owner-supplied expanded amenities saved November 27, 2026. Maximum nine overnight guests. Confirm any changes with the owners before updating the page. Photographs remain the property of their respective rights holders; no open-source licence is granted for them.


## Search visibility

The primary search terms are Ottawa Oasis and Mark Oueis, with supporting context around a four-bedroom vacation rental near Mooney’s Bay in Ottawa. The owner’s chosen page title and original listing wording are preserved. Mark Oueis appears as a short contact label, and WebSite, WebPage, Person and VacationRental structured data describe the same visible content. No hidden keyword blocks, invented reviews, hotel claims or precise property coordinates are added.

The image sitemap exposes all 31 gallery photos to crawlers. Keep it synchronized with the gallery. Its lastmod date reflects the actual page content update, not routine deployments. robots.txt permits crawling the page, scripts needed to render it, and images, while excluding internal content data and maintenance scripts. The social preview has an accurate image size and descriptive text.

Search Console submission remains outstanding because browser access to search.google.com was denied during setup. Once HTTPS works, add or select the URL-prefix property https://ottawaoasis.verixa.ca/, verify ownership with Google’s supplied HTML file or meta tag, submit https://ottawaoasis.verixa.ca/sitemap.xml, and request indexing of the homepage. Do not claim that sitemap publication itself submits a Search Console indexing request. Indexing, rankings, site names and rich-result display are controlled by Google. Vacation-rental rich results have separate eligibility requirements.

Search Console HTML-file verification uses google66c7f54225087a20.html at the site root, supplied by the owner on December 15, 2026. Keep this file and its contents unchanged so Google can confirm ownership. Publishing the file alone does not complete Search Console verification or sitemap submission.
