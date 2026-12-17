# Spa website (frontend only)

Open `index.html` in a browser to preview. There is nothing to install or build.

## Adding your details

| What | Where |
|---|---|
| Phone, WhatsApp number, WhatsApp message, opening hours | `js/config.js` |
| Spa name, tagline, address, prices, text | `index.html` (search for `Your Spa Name`, `[` and `₹ —`) |
| Rating and reviews | `index.html` (search for `–.–` and `Guest review`) |
| Photos, logo, map | Put files in `assets/img/`, then replace each `<div class="ph …">…</div>` with an `<img>` that has `alt` text |
| Colours and fonts | Top of `css/styles.css` |

## Publishing securely

- Host on any static host with HTTPS. Security headers are ready in `_headers` (Netlify, Cloudflare Pages),
  `vercel.json` (Vercel) and `.htaccess` (Apache, cPanel).
- The security policy blocks anything loaded from another site, and inline scripts and styles.
  If you later add an embedded map, analytics or web fonts from another service, the policy must allow it.
- Everything in this folder is visible to visitors, so never put passwords or private keys in it.
