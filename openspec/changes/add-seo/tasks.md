# Implementation Tasks

## 1. Update index.html with SEO Meta Tags

- [x] 1.1 Update `<title>` tag with descriptive website title
- [x] 1.2 Add `<meta name="description">` tag (120-160 characters)
- [x] 1.3 Add Open Graph tags (og:title, og:description, og:type, og:url)
- [x] 1.4 Add Twitter Card tags (twitter:card, twitter:title, twitter:description)
- [x] 1.5 Verify viewport meta tag is present

## 2. Create robots.txt

- [x] 2.1 Create `public/robots.txt` file
- [x] 2.2 Add User-agent: Googlebot directive
- [x] 2.3 Add Allow: / directive for Googlebot
- [x] 2.4 Add Sitemap declaration with full URL
- [x] 2.5 Add Disallow: /api/ directive

## 3. Create sitemap.xml

- [x] 3.1 Create `public/sitemap.xml` file
- [x] 3.2 Add proper XML declaration and urlset namespace
- [x] 3.3 Add home page URL (https://jamic.github.io/my-website/)
- [x] 3.4 Add #about section URL
- [x] 3.5 Add #projects section URL
- [x] 3.6 Add #contact section URL
- [x] 3.7 Set priority and changefreq for each URL

## 4. Semantic HTML Audit

- [x] 4.1 Review App.tsx for semantic structure
- [x] 4.2 Wrap NavigationBar in `<header>` and `<nav>` elements
- [x] 4.3 Wrap main content in `<main>` element
- [x] 4.4 Wrap footer content in `<footer>` element
- [x] 4.5 Verify all sections have proper heading hierarchy (h2)
- [x] 4.6 Add aria-labelledby to section elements

## 5. Verification

- [x] 5.1 Test index.html renders with correct meta tags
- [x] 5.2 Verify robots.txt is accessible at root URL
- [x] 5.3 Verify sitemap.xml is accessible at root URL
- [x] 5.4 Validate sitemap.xml against XML schema
- [x] 5.5 Verify semantic HTML structure using browser DevTools