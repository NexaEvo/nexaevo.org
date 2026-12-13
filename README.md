# nexaevo.org

Introduction page for **NexaEvo**, an independent game studio (tổ chức làm game
độc lập) in Ho Chi Minh City. Its first game, Thế Trận, is featured with a
link to its itch.io page.

Static site, no build step: `index.html`, `site.css` (the page), `tokens.css`
(colours, type, spacing, the `@font-face` rules) and `base.css` (shared base
rules). Plain JavaScript inside `index.html` handles the language toggle and the
header that steps aside on scroll; with scripting off the Vietnamese page is
complete and the toggle is hidden.

## Content

- Vietnamese by default, full English through the VI/EN toggle (also picked from
  the browser language on first visit, `?lang=vi|en` forces one; the choice is
  remembered in `localStorage` under `nexaevo.lang`). Every visible string, the
  `<title>`, the meta description, `alt` and `aria-label` texts and `html lang`
  switch together. English strings live in the `EN` object at the end of
  `index.html`; Vietnamese is the markup itself.
- Sections: hero (logo, headline, contact actions), who NexaEvo is, Thế Trận
  (with its itch.io link), four principles that will not change, who should get in
  touch, footer.
- Studio introduction: `/studio/` (Vietnamese) and `/studio/en/` (English), linked
  from the About section in the selected language. Both article pages work without JavaScript.
- The homepage's `#du-an` section lists games as `.game-feature` articles. For
  a future game, add another article with its own image, copy, links and English
  keys. The Thế Trận visual is an uncropped 1920×1080 capture from the public
  playtest (bundle `index-DQCF1wCE.js`, Neo interface, Relief Board, Neo Command
  pieces). Use an image at the same aspect ratio and supply responsive WebPs.
  The one-shot scan stays decorative; the image and links work without it.
- The homepage controller opening uses the official NexaEvo mark unmodified
  (`assets/nexaevo-controller.svg`). The SVG overlay aligns to the original
  viewBox: D-pad, lower face button, then a short spark at the upper face button.
  The sequence is optional and replayable, and never intercepts scrolling.
  The cue is a normal `#du-an` link with smooth navigation when motion is enabled.
- Contact: `hphung10499@gmail.com` (mailto) and `0964 013 606`
  (`tel:+84964013606`). Ho Chi Minh City, Vietnam.
- No invented figures, quotes, logos, team members or awards; no trackers, no
  third-party requests.
- `og-game.png` (1200 x 630) is the social preview, rendered in headless Chrome
  from the page's own tokens, fonts and logo.
- JSON-LD: one `Organization` (name, url, logo, email, telephone, address).

## Design

Dark warm-black ground, one ember signal colour with an acid second ink for
focus rings and the press shadow on buttons, the logo shown on a static
scanline screen in the hero. Display face Bungee, text face Chivo, both
self-hosted from `fonts/` under the SIL Open Font License (`fonts/OFL-*.txt`),
split by Google Fonts' unicode ranges so the Vietnamese subset loads only when
needed. Respects `prefers-reduced-motion`; no horizontal scroll from 320 px up.

## Kept from the old site

`papers/alarm-policy-sensitivity/` (the old research preprint page, with
`og-research-2.png`, `assets/alarm-policy-p1.webp`) stays so the DOI link keeps
resolving. It is not linked from the home page and is no longer in
`sitemap.xml`.

## Local preview

```bash
python3 -m http.server 8080
# open http://localhost:8080  (or http://localhost:8080/?lang=en)
```

## Hosting

Hosted on April's server (`77.216.162.159`) behind nginx since 2026-12-01.
The previous host (`37.60.226.153`) no longer serves the site.

- Checkout: `/root/NexaEvo/nexaevo.org`.
- Web root: `/var/www/nexaevo.org`, published by `./deploy.sh [branch]`
  (fetch, checkout, fast-forward pull, rsync; default branch `main`).
- nginx: `nginx/nexaevo.org.conf` -> `/etc/nginx/sites-available/nexaevo.org`
  (HTTP and `www` redirect to `https://nexaevo.org`);
  `nginx/00-default-deny.conf` drops requests for any other name, including TLS
  handshakes to the bare IP.
- TLS: Let's Encrypt via certbot DNS-01 (`dns-cloudflare` plugin, credentials in
  `/root/.secrets/cloudflare.ini`), renewed by `certbot.timer`; a deploy hook
  reloads nginx.
- DNS: Cloudflare zone `nexaevo.org`, A records for `@` and `www` -> `77.216.162.159`,
  proxy off. The Cloudflare API token only works from this server's IPv4, so
  `/etc/gai.conf` prefers IPv4 for outgoing connections.
