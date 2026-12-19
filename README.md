# Abdullateef Yusuf Ajelende Agricultural Enterprises (AYAAE) — Website

A modern, fast, mobile-responsive, SEO-friendly business website for **Abdullateef Yusuf Ajelende Agricultural Enterprises**, located at **Yankura Market, Nigeria**.

Built with semantic HTML5, modular CSS3, and lightweight dependency-free JavaScript for fast loading on low-bandwidth mobile connections.

## Pages Included

1. **`index.html` (Home):** Hero section with business name, headline, supporting copy, Call / WhatsApp / View Products buttons, main product categories, Why Choose Us, and call to action.
2. **`about.html` (About Us):** Business introduction, commitments, and customer groups served (no invented history, awards, or unverified claims).
3. **`products.html` (Products):** Filterable catalogue with product cards for:
   - 1115 Diesel Engine
   - Lister Engine
   - N110 Rice Mill
   - A11 Grinding Mill
   - No. 1 Rice Huller Machine
   - Agricultural Machine Spare Parts
   
   Each card includes an illustrative image placeholder, short description, `"Contact us for current price and availability"` note, `"Request Price"` button (pre-selects the product on the Contact form), and product-specific WhatsApp enquiry button.
4. **`services.html` (Services):** Agricultural machinery sales, equipment distribution, spare-parts supply, product enquiries & customer assistance, and bulk & dealer enquiries.
5. **`contact.html` (Contact):** Direct contact details, click-to-call (`tel:+2348067621011`), WhatsApp (`https://wa.me/2348067621011`), validated price-request form with WhatsApp handoff, and Yankura Market map placeholder.

## Folder Structure

```text
ayaae-website/
├── index.html
├── about.html
├── products.html
├── services.html
├── contact.html
├── site.webmanifest
├── robots.txt
├── sitemap.xml
├── server.js               # Zero-dependency local preview server
├── package.json
├── README.md
└── assets/
    ├── css/
    │   └── styles.css      # Design system (deep green, warm gold, white, dark grey)
    ├── js/
    │   └── main.js         # Mobile nav, dynamic year, product filter, form validation
    └── images/
        ├── logo-ayaae.svg
        ├── logo-ayaae-light.svg
        ├── favicon.svg
        ├── hero-machinery.webp / .jpg
        ├── product-1115-diesel-engine.webp / .jpg
        ├── product-lister-engine.webp / .jpg
        ├── product-n110-rice-mill.webp / .jpg
        ├── product-a11-grinding-mill.webp / .jpg
        ├── product-no1-rice-huller.webp / .jpg
        └── product-spare-parts.webp / .jpg
```

## Running Locally

No build step or package installation is required.

- **Option 1 (Node.js):**
  ```bash
  node server.js
  ```
  Then open `http://localhost:3000`.
- **Option 2 (Direct):** Double-click `index.html` in your file browser.

## Placeholders to Replace Before Going Live

1. **Product & Hero Photographs (`assets/images/`):**
   Current images are AI-generated illustrative placeholders (labelled on the site as illustrative photos). Replace them with real photographs of your machines and shop at Yankura Market, keeping the same filenames (recommended sizes: hero `1280×720`, product cards `800×600`, in both `.webp` and `.jpg`). Once replaced, remove the `Illustrative photo placeholder` badges and the hero/products placeholder notes if desired.
2. **Logo (`assets/images/logo-ayaae.svg` and `logo-ayaae-light.svg`):**
   Currently a clean `AYAAE` monogram placeholder. Replace with your final official logo if you have one.
3. **Exact Map Location (`contact.html`):**
   Locate the `MAP EMBED PLACEHOLDER` comment in `contact.html` and replace the `.map-placeholder` block with your verified Google Maps `<iframe>` embed once exact stall coordinates are available.
4. **Email Address, Exact Shop/Stall Number & Opening Hours (`contact.html`):**
   Update the three clearly marked placeholder lines in the Direct Contact card once confirmed.
5. **Live Domain URL (`robots.txt` and `sitemap.xml`):**
   Replace `https://YOUR-DOMAIN.example` with your real domain name (and optionally add `<link rel="canonical">` tags to each page and update `og:image` to an absolute URL).
6. **Optional Contact Form Backend (`assets/js/main.js`):**
   By default, the contact form validates every field and gives the visitor a one-tap **Send This Enquiry on WhatsApp** button containing their full enquiry details. To also deliver submissions to an email inbox, set `FORM_ENDPOINT` at the top of `assets/js/main.js` to your form handler URL (e.g., Formspree, Web3Forms, or your own backend API). Never commit secret API keys into client-side JavaScript.

## Deployment

Because this is a pure static website, it deploys quickly and cheaply on any modern host:

- **Netlify:** Drag and drop the `ayaae-website` folder onto Netlify Drop, or connect a Git repository with no build command and publish directory `.`.
- **Vercel / Cloudflare Pages:** Connect the repository with framework preset **Other / None**, no build command, and output directory `.`.
- **GitHub Pages:** Push the folder to a repository and enable Pages on the root branch.
- **cPanel / Shared Hosting:** Upload the contents of `ayaae-website` directly into `public_html`.

Always enable **HTTPS** and confirm that `tel:+2348067621011` and `https://wa.me/2348067621011` open correctly on a real mobile phone.

## Security & Performance Notes

- No private credentials, secrets, or API keys are stored in the frontend code.
- External links using `target="_blank"` include `rel="noopener noreferrer"`.
- Zero frontend JavaScript frameworks — fast first paint and low data usage on Nigerian mobile networks.
- All images use `<picture>` with modern WebP + JPEG fallback, explicit `width`/`height` attributes (preventing layout shifts), and lazy loading for below-the-fold images.
