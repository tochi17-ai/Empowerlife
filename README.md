# Empower Life Skills, LLC — website

Static site for empowerlifeskills.org. No framework and no build step: the
files in `src/` are served as they are.

- `src/*.html` — the five public pages plus the form thank-you page
- `src/assets/styles.css`, `src/assets/site.js` — shared stylesheet and behaviour
- `src/assets/img/` — logo and photography (JPEG + WebP at 800px and 1200px)
- `src/assets/empower-life-skills-family-flyer.pdf` — consumer/family flyer

## Deploying

The Vercel project `empower-life-skills` builds from this repository with the
root directory set to `src`. Pushing to `main` deploys to empowerlifeskills.org.

## Known open items

- Privacy Policy, Terms of Service, HIPAA and Accessibility pages are drafted
  but unpublished, pending legal review. The footer says so, and they are
  deliberately absent from `sitemap.xml`.
- `www.empowerlifeskills.org` has no DNS record and does not resolve. Links,
  canonical tags and the sitemap all use the apex domain. To make www work,
  add a CNAME for `www` pointing at `cname.vercel-dns.com`.
