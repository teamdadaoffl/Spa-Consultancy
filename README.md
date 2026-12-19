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
    images/              logo
    icons/               browser and phone home-screen icons
    textures/            background textures
  _headers               security headers for Netlify and Cloudflare Pages
  .htaccess              security headers for Apache and cPanel
docs/                    working notes, not published
  seo words.txt          keyword list for SEO
vercel.json              security headers and publish folder for Vercel
```

## Preview

Open `public/index.html` in a browser, or serve the `public` folder with any static server.

## Adding details

| What | Where |
|---|---|
| Phone and WhatsApp numbers | `phone` and `whatsapp` in `public/js/config.js` |
| Opening hours (24-hour time) | `opensAt` and `closesAt` in `public/js/config.js`. Leave them as `null` to hide the "open now" badge |
| WhatsApp message | `whatsappMessage` in `public/js/config.js`. `{service}` is replaced with the chosen therapy |
| Address, area, city, tagline | Search `public/index.html` for text in `[square brackets]` |
| Reviews | Search `public/index.html` for `Guest review` |
| Photos and map | Put files in `public/assets/images/`, then replace each `<div class="ph …">` with an `<img>` that has `alt` text |
| Colours and fonts | Top of `public/css/styles.css` |

Prices are not shown yet.

## Publishing

- Publish the `public` folder on a host with HTTPS. Set the publish or output folder to `public`.
- Security headers are included for Netlify and Cloudflare Pages (`_headers`), Vercel (`vercel.json`) and Apache (`.htaccess`).
- The security policy blocks anything loaded from another site. If you add an embedded map, analytics or fonts from another service, the policy must allow it.
- On Apache, redirect HTTP to HTTPS once the certificate is active.
