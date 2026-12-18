# SEO implementation

The public site uses `https://www.educationalsociety.in` as its canonical origin. Route metadata is managed centrally in `src/utils/seo.js` and applied by the Vue Router navigation hook.

## Included

- Per-route title, description, robots and canonical URL handling.
- Open Graph and Twitter Card tags using the 1200x630 `public/og-image.png`.
- Organization, WebSite, WebPage and BreadcrumbList JSON-LD on every route.
- Course JSON-LD for course detail routes using the published course catalog data.
- Visible breadcrumbs in the public application shell.
- Public-only canonical URLs in `public/sitemap.xml`.
- `noindex,nofollow` for authenticated areas and account flows.
- `public/robots.txt` allows public content and blocks `/admin/` and `/student/`.

## Google Search Console

1. Add `https://www.educationalsociety.in` as a Domain or URL-prefix property.
2. Verify ownership using one of Google's offered verification methods.
3. Open **Sitemaps**, submit `sitemap.xml`, and confirm it is processed successfully.
4. Use **URL Inspection** for the homepage, courses index and each course URL. Request indexing after the production deployment.
5. Review Page indexing, HTTPS, Core Web Vitals and enhancements reports regularly.

This is a Vue/Vite client-rendered application. The production build is valid and the initial document includes homepage metadata, but route-specific content and JSON-LD are updated after JavaScript navigation. If crawl or social previews show incomplete content, add an origin/server prerendering layer for the public routes before relying on SEO traffic.

## Maintenance

When adding an indexable public route, add its route metadata and canonical URL to `public/sitemap.xml`. Do not add authenticated, transactional, duplicate, or utility routes to the sitemap. Course schema must only use facts published in `src/data/courseCatalog.js`.
