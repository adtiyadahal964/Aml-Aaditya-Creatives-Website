# New blog articles

Create `<slug>.json` and `<slug>.html` here. The full publishing steps are in the root `README.md`. Draft JSON files are ignored by the public build.

Required JSON fields:

```json
{
  "status": "draft",
  "slug": "your-unique-article-slug",
  "title": "Your approved article title",
  "author": "Aaditya Dahal",
  "publishedAt": "YYYY-MM-DD",
  "image": "/images/blog/your-approved-image.webp",
  "imageAlt": "A factual description of the featured image",
  "description": "A concise, accurate preview of the article",
  "category": "YOUR CATEGORY",
  "seoTitle": "A unique search title for this article | Aaditya Creatives",
  "metaDescription": "A unique search description grounded in the article"
}
```

Replace every placeholder before setting `status` to `published`. The build does not publish this README or a draft article.
