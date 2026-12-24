# Japanese Asian Spa website

A static, frontend-only website. There is nothing to install or build.

## Folder structure

```
public/                  everything that goes on the live website
  index.html             the page
  css/styles.css         colours, fonts and layout
  js/config.js           phone, WhatsApp number and opening hours
  js/main.js             page behaviour
  assets/
    images/              logo, hero, therapies/, sessions/ and gallery/ photos (all square)
    fonts/               heading font (Marck Script) and its licence
    icons/               browser and phone home-screen icons
    textures/            background textures
  _headers               security headers for Netlify and Cloudflare Pages
  .htaccess              security headers for Apache and cPanel
docs/                    working notes, not published
  seo words.txt          keyword list for SEO
  image-credits.md       where each photo and the heading font came from
vercel.json              security headers and publish folder for Vercel
```

## Preview

Open `public/index.html` in a browser, or serve the `public` folder with any static server.

## Adding details

| What | Where |
|---|---|
| Phone and WhatsApp numbers | `phone`, `phoneAlt` and `whatsapp` in `public/js/config.js`. The number is also written in `public/index.html` |
| Opening hours (24-hour time) | `opensAt`, `closesAt` and `weekendClosesAt` (Saturday and Sunday) in `public/js/config.js` drive the "open now" badge. The hours are also written in `public/index.html` |
| WhatsApp message | `whatsappMessage` in `public/js/config.js`. `{service}` is replaced with the chosen therapy |
| Address | Search `public/index.html` for `T-Block` |
| Reviews | There is no reviews section yet, so no placeholder text shows. When real reviews are ready, restore the section from the earlier version of `public/index.html` (`git show 87e62e7:public/index.html`) and fill it with real guest quotes |
| Therapy details (the "View details" pop-ups) | Search `public/index.html` for `data-details-dialog`. Each therapy has its own pop-up text. Review the wording with the spa |
| Photos | Replace the files in `public/assets/images/` with the spa's own photos. Keep the same file names and make them square (1:1), at least 800 × 800. Update the `alt` text in `public/index.html` to match |
| Map | The Google Maps frame and links in the `visit` section of `public/index.html`. The pin is set by the coordinates in those addresses |
| Colours and fonts | Top of `public/css/styles.css` |

The hero, gallery, Couple Massage, Balinese and massage session photos are the spa's own. The other therapy and session photos are free stock images used as stand-ins.

Prices are not shown yet.

## Publishing

- The site is live at https://www.japaneseasianspa.com. The address without `www` and the old `spa-consultancy.vercel.app` address redirect to it. If the domain ever changes, update the canonical, `og:url`, `og:image` and structured data in `public/index.html`, `public/robots.txt`, `public/sitemap.xml` and the redirect in `vercel.json`.
- Publish the `public` folder on a host with HTTPS. Set the publish or output folder to `public`.
- Security headers are included for Netlify and Cloudflare Pages (`_headers`), Vercel (`vercel.json`) and Apache (`.htaccess`).
- The security policy blocks anything loaded from another site, except the Google Maps frame in the Visit section. That frame is from Google and may set cookies. If you add analytics or fonts from another service, the policy must allow them too.
- On Apache, redirect HTTP to HTTPS once the certificate is active.
