# Aziu Tech — institutional website

Version in Brazilian Portuguese and English. Dependency-free static pages, CyberRadar landing page, accessible navigation, and email-based lead form.

## Vercel

Import `joelbarbosa/aziutech` and select the `master` production branch. Root directory: repository root. Framework preset: Other. Build: `npm run build`. Output: `dist`. Configuration is in `vercel.json`.

`SITE_URL` (optional): supply the final HTTPS custom domain, without a final slash, if different from the Vercel project production URL. The build emits canonical/alternate metadata, Open Graph URLs, robots.txt and sitemap.xml when the canonical URL is available. Vercel's production URL is used automatically if provided by Vercel.

## Local testing

```sh
npm test
npm run build
```

Serve dist with any static server configured to support extensionless URLs. The contact form prepares a mailto link for the visitor's email app (no server or data storage). A copy-message fallback is available.

Product illustrations for KidForge and Cabrii are conceptual; GeoCAR uses a capture from its functional prototype. CyberRadar is in development and its interface is an illustrative concept, not real customer data.

All translations and content: `build.mjs`. Styles, illustrations and client interaction: `assets/`.
