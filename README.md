# RP Electrical Services and Power Systems

A static website for **https://rpelectrical.in/**. Built with HTML, CSS and a small JavaScript file. No build step, package installation, database or paid backend is required.

## Hosting

Publish the repository root as the website directory. Leave the build command empty. `index.html` is the homepage. Keep `assets`, `styles.css`, `main.js`, `site.webmanifest`, `robots.txt`, and `sitemap.xml` in the deployed output.

The `_headers` and `_redirects` files supply caching and canonical redirects on hosts that support this format, such as Cloudflare Pages and Netlify. Other hosts need the equivalent settings in their dashboard. Do not add an SPA catch-all redirect: this site is static, and missing pages should return a real 404.

Connect `rpelectrical.in` and `www.rpelectrical.in` to the host using the DNS records it provides. Set **https://rpelectrical.in** as the primary address, enable HTTPS, and redirect `www` to the primary address. These domain and HTTPS settings must be completed with your domain provider and hosting platform after purchase.

## Search setup after launch

1. Verify `https://rpelectrical.in/` in Google Search Console using the DNS verification record it provides.
2. Submit `https://rpelectrical.in/sitemap.xml` in Search Console.
3. Create or update your Google Business Profile with the same business name, phone number, services, address and service areas. Set the website to `https://rpelectrical.in/`. If customers do not visit your address, use the profile's service-area business settings.
4. Add real business and work photos when available. Keep the published service details and contact information accurate.

The page includes a canonical URL, descriptive title and metadata, social sharing tags, and structured data for the business, website, page and services. All service content is present in HTML and readable without JavaScript. Search indexing and rankings depend on search engines and the site's reputation after launch.

## Business details

- Contact: Rohit Ravindra Pujari, **+91 9284701166**.
- Address: Balaji Chowk, Pashan, Pune, Maharashtra – 411021.
- Service areas: Baner, Balewadi, Aundh, Mhalunge, Susgaon, Pashan, Bavdhan and Warje.
- Services: home and building electricians; commercial and corporate electricians; industrial electricians; 24-hour electrician service; inverter repair, servicing and installation; geyser installation; TV, LED and LCD TV installation.

The inquiry form prepares a WhatsApp message; the customer reviews and sends it in WhatsApp. It does not store inquiries or create an automatic booking.

## Editing

Change content and structured data in `index.html`, appearance in `styles.css`, and the inquiry flow in `main.js`. If the phone number or service areas change, update both visible content and structured data. The WhatsApp number uses the country code without `+`: `919284701166`.

The original supplied logo is preserved at `assets/images/rp-electrical-logo.png`. Smaller WebP versions are used on the website, with PNG icons for browsers and mobile devices. The hero uses responsive WebP images. Old installation photos are retained as source assets and are not loaded by the page.

If the domain changes, update the absolute URLs in `index.html`, `robots.txt`, `sitemap.xml` and `_redirects`. Update the sitemap's `lastmod` date when the page content changes.
