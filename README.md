# RetailSupport (retailsupport.online)

Independent, brand-neutral retail customer support site. Operated by A.B. TEXTILES. Helpline: (888) 882-5870.

## Design system: "Textile"

- **Palette:** linen `#F6F0E4` ground, paper `#FFFDF8` cards, indigo dye `#1F2F63` (text, borders, dark sections), madder red `#C8402A` (calls to action), saffron `#F4B63F` (highlights, stats bar), sage `#3F7D5C` (status).
- **Type:** Fraunces (serif headings) and Figtree (body), via Google Fonts.
- **Elements:** stitched dashed borders, hard offset "patch" shadows, a garment-tag call card with a punched hole, woven-check background (`assets/images/weave.svg`), and floating sewing motifs (spool, button, needle).
- **Logo:** stitched "R" on an indigo tag with a dashed saffron seam and a madder thread tail (`assets/images/logo.svg`, also the favicon).

All colors live in `:root` at the top of `assets/css/style.css`.

## Structure

```text
index.html            home: hero + call card, stats, issues, coverage, free tools, steps, why us, CTA, FAQ
refund-calculator/    refund timing tool
claim-letter/         claim message builder
privacy/ terms/ cookies/ refund-policy/
assets/css/style.css  all styles
assets/js/main.js     nav, FAQ accordion, scroll reveal, tools
assets/css/popup.css  popup styles (lazy-loaded)
assets/js/popup.js    call-to-action popup (lazy-loaded)
assets/images/        logo, og-image, button, spool, needle, weave
assets/icons/         favicons, apple-touch, android and maskable icons
404.html  robots.txt  sitemap.xml  site.webmanifest  llms.txt  humans.txt
.well-known/security.txt  CNAME  .nojekyll  .github/workflows/pages.yml
```

## Call-to-action popup

Not part of the initial page load. `main.js` fetches `popup.css` and `popup.js` only when a trigger fires: 20 seconds on page, 50% scroll (after 6 s), or desktop exit intent (after 8 s). It shows once per visit, never on legal pages, and stays hidden for 24 hours after being closed (7 days after a call tap). Non-modal, keyboard accessible, closes with Esc.

## Before each release

- Bump the `?v=` on `style.css` and `main.js` in every page.
- Update `lastmod` in `sitemap.xml`.
- Regenerate `og-image.png` and icons if the logo changes.

No build step. Preview with `python3 -m http.server 8123`.

## Rules

- Never name any retailer or marketplace in copy.
- Phone number appears in text and as `tel:+18888825870` links; search and replace to change.
- Google Tag Manager (GTM-NTTDN8LP) is loaded on every page, including 404.html. Keep the Privacy and Cookie pages in sync with any tags added in the container.
