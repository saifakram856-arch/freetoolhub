# FreeToolHub — Cloudflare Pages starter

## Included
- Premium responsive dark homepage
- 30 browser-based utilities with working core interactions
- Search, category filters, sorting and modal tool interface
- SEO metadata, WebSite JSON-LD, robots.txt and sitemap template
- About, Privacy and Terms starter pages
- No build step required

## Before launch
1. Replace every `https://YOUR-DOMAIN.example` and `hello@YOUR-DOMAIN.example` placeholder with your real domain/email.
2. Review Privacy, Terms and About pages. The privacy template is not legal advice and must match the services you actually enable.
3. Test every tool on current Chrome, Firefox, Safari and mobile browsers.
4. PDF merge/page count uses pdf-lib from jsDelivr CDN. For stronger reliability, self-host and pin the dependency.
5. QR generation calls api.qrserver.com; do not encode private data. Consider replacing with a locally bundled QR library.
6. Newsletter is a demo only; it does not store or send emails. Connect a consent-compliant email provider before collecting addresses.
7. Add your domain to Cloudflare Pages and submit the sitemap in Google Search Console.

## Deploy to Cloudflare Pages
1. Create a GitHub repository and upload the contents of this folder. Keep `index.html` at the repository root.
2. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git.
3. Select your repository.
4. Framework preset: None. Build command: leave blank. Build output directory: `/` (or `.` if prompted for a relative path).
5. Deploy, then add your custom domain under Pages → Custom domains.
6. Replace domain placeholders with your real domain and redeploy.
7. Confirm `/robots.txt` and `/sitemap.xml` load.

## SEO limitation to resolve before submitting sitemap
This first release has a modal tool interface on the homepage. It does not yet have 30 separate, crawlable tool landing pages. The sitemap currently lists only the homepage and legal pages. The next implementation step is to create 30 standalone HTML tool pages with unique titles, descriptions, canonical URLs, helpful instructions and internal links, then regenerate the sitemap. Do not claim the 30 tool slugs are live until those pages exist.

## Tool list (30)
Image: image compressor, image resizer, image to Base64, color picker, JPG to PNG.
PDF: PDF merger, PDF page counter.
Text: word counter, case converter, remove line breaks, text reverser, character frequency, Lorem Ipsum.
Developer: JSON formatter, JSON minifier, Base64 encoder/decoder, URL encoder/decoder, HTML entity encoder, UUID generator, password generator, timestamp converter.
Calculators: percentage, age, BMI, EMI, GST.
SEO/Web: URL slug, meta tag generator, robots.txt generator, QR code generator.
