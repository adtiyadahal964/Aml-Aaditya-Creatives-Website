# Aaditya Creatives

A static, responsive portfolio and business website for Aaditya. The site includes Home, About, Services, six service detail pages, Blog, Contact, Free Consultation, and clearly marked Privacy Policy and Terms placeholders. Legacy project and service URLs redirect to the current service directory.

## Edit and preview

- Edit page copy and templates in `build.mjs`.
- Edit visual styles in `dist/style.css` and menu or inquiry behavior in `dist/site.js`.
- Service and consultation images are stored in `dist/images/services/`. Keep their descriptions accurate and use clean, licensed source images.
- Run `node build.mjs` after changing `build.mjs` to regenerate the HTML in `dist/`.
- Run `npm test` to test the server-side form validation and email-delivery behavior without sending real email.
- On Windows, run `.\preview.ps1` to rebuild the site, start the preview server in the background, and verify it at `http://127.0.0.1:4173/`. The link remains available after the terminal command finishes, until the Node process is stopped or the computer restarts.
- Alternatively, run `node server.mjs` for a foreground preview session.
- Review the local preview before committing or pushing website changes to GitHub.

## Publish a blog article with Codex

The three existing articles remain in `build.mjs`. New articles use two files in `content/blog/`: `<slug>.json` for metadata and `<slug>.html` for the article body. Ask Codex to create both files, review the factual claims, and build the site. This uses the current HTML article format and needs no CMS or extra package.

1. Choose a unique lowercase slug, such as `practical-email-planning`. Keep the JSON and HTML filenames identical to the slug. Existing article URLs must remain unchanged.
2. Copy an approved image into `dist/images/blog/`. Use an image you own or may publish; the JSON `image` value must be its root-relative path. Provide accurate alternative text.
3. Create `content/blog/<slug>.json` with `status` set to `draft` while writing. Required fields are `slug`, `title`, `author`, `publishedAt` (YYYY-MM-DD), `image`, `imageAlt`, `description`, `category`, `seoTitle`, and `metaDescription`. The optional `canonical` must equal `https://www.aadityadahal1.com.np/blog/<slug>/` if supplied. Record the actual publication date; do not guess it.
4. Write the body in `content/blog/<slug>.html` using semantic `<h2>`, `<h3>`, `<p>`, `<ul>`, and `<ol>` elements. The template supplies the `<h1>`, author/date line, featured image, navigation, and consultation link. Check every external link and claim before publishing. Content is trusted repository HTML, so do not add scripts or untrusted embeds.
5. Set `status` to `published` only when the article and image are ready. Run `npm run build`, inspect `/blog/` and `/blog/<slug>/` locally, and check `dist/sitemap.xml`. The build automatically adds published articles to the listing, category filters, related articles, individual routes, SEO metadata, and sitemap. Drafts generate no public article route and never enter the sitemap. Changing a published article back to `draft` removes its generated route on the next build.
6. Run `npm test`, review the generated files, commit, and push the approved article. Rebuild after every metadata or article edit.

If there are no published articles, the listing shows a branded empty message. New article metadata and HTML are validated during the build; an invalid published entry stops the build instead of silently producing a broken page.

## Form delivery

The Contact and Free Consultation forms post to the same-origin Vercel Function at `/api/submit-form`. The function validates the request and sends email through Resend. The browser displays success only after Resend returns an accepted email ID.

Configure these variables in the Aaditya Creatives Vercel project for Production and any Preview environment used for form testing:

- `RESEND_API_KEY` — store as a secret.
- `FORM_FROM_EMAIL` — a sender address on a domain verified in Resend.
- `FORM_TO_EMAIL` — the inbox that receives form submissions.

Never place the API key in browser code, generated HTML, Git, or a public environment variable. Environment changes require a new Vercel deployment. The endpoint includes server-side validation, a honeypot, a 64 KB body limit, an eight-second provider timeout, a best-effort per-instance rate limit, and a Resend idempotency key. Configure a Vercel Firewall rate-limit rule for `/api/submit-form` if durable rate limiting is required across serverless instances.

## Details needed before public launch

1. Configure the three form environment variables and redeploy the production site.
2. Submit one Contact request and one Free Consultation request, then confirm both appear in Vercel logs, Resend, and the configured inbox.
3. Replace the SEO placeholder with a clean image that Aaditya owns or is licensed to use. The supplied watermarked SEO image is intentionally excluded.
4. Review and approve the final Privacy Policy and Terms wording for the business.
5. Keep the verified LinkedIn, Facebook, Instagram, and WhatsApp profile links current.
