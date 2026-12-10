import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, writeFile, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { blogDirectoryContent, loadNewBlogArticles } from '../build.mjs';

const root = new URL('../dist/', import.meta.url);
const slugs = [
  'simple-digital-marketing-strategy-small-business',
  'how-small-businesses-can-use-ai-in-digital-marketing',
  'why-facebook-ads-may-not-be-getting-results'
];

test('the blog listing retains existing articles and includes all published file articles', async () => {
  const html = await readFile(new URL('blog/index.html', root), 'utf8');
  const added = await loadNewBlogArticles();
  const expectedCount = slugs.length + added.length;
  assert.match(html, /data-blog-filter="all"/);
  assert.match(html, /data-blog-filter="AI &amp; DIGITAL MARKETING"/);
  assert.equal((html.match(/<article class="editorial-article-card/g) || []).length, expectedCount);
  assert.equal((html.match(/<time datetime="2026-10-30">/g) || []).length, 3);
  for (const slug of slugs) assert.match(html, new RegExp(`/blog/${slug}/`));
  assert.equal((html.match(/<picture class="blog-thumbnail-picture/g) || []).length, expectedCount);
  for (const article of added) assert.ok(html.includes(`/blog/${article.slug}/`));
});

test('each existing article keeps its URL and unique SEO metadata', async () => {
  const descriptions = new Set();
  for (const slug of slugs) {
    const html = await readFile(new URL(`blog/${slug}/index.html`, root), 'utf8');
    assert.match(html, new RegExp(`<link rel="canonical" href="https://www\\.aadityadahal1\\.com\\.np/blog/${slug}/"`));
    assert.match(html, /<meta property="og:type" content="article">/);
    assert.match(html, /<meta property="article:published_time" content="2026-10-30">/);
    assert.match(html, /<time datetime="2026-10-30">/);
    assert.match(html, /"datePublished":"2026-10-30"/);
    assert.match(html, /"name":"Aaditya Dahal"/);
    assert.match(html, /class="blog-thumbnail-picture article-hero-image"/);
    assert.match(html, /href="\/blog\/">← Return to all articles/);
    const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
    assert.ok(description);
    assert.ok(!descriptions.has(description));
    descriptions.add(description);
  }
});

test('the sitemap includes published articles and legal pages but excludes utility and redirect routes', async () => {
  const xml = await readFile(new URL('sitemap.xml', root), 'utf8');
  for (const slug of slugs) assert.ok(xml.includes(`https://www.aadityadahal1.com.np/blog/${slug}/`));
  for (const route of ['privacy', 'terms']) assert.ok(xml.includes(`<loc>https://www.aadityadahal1.com.np/${route}/</loc>`));
  for (const route of ['thank-you', 'projects', 'services/google-ads']) assert.ok(!xml.includes(`https://www.aadityadahal1.com.np/${route}/`));
});

test('the directory has a useful empty state', () => {
  const html = blogDirectoryContent([]);
  assert.match(html, /No articles are published yet/);
  assert.doesNotMatch(html, /data-blog-article/);
});

test('draft metadata stays unpublished while complete published metadata loads', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'aaditya-blog-test-'));
  try {
    await writeFile(join(directory, 'unpublished-note.json'), JSON.stringify({status:'draft',slug:'unpublished-note'}));
    await writeFile(join(directory, 'published-note.json'), JSON.stringify({
      status:'published',slug:'published-note',title:'Test publication fixture',author:'Aaditya Dahal',publishedAt:'2026-12-07',
      image:'/images/blog/simple-digital-marketing-strategy-1440.webp',imageAlt:'Test image',
      description:'Test excerpt',category:'TEST CATEGORY',seoTitle:'Test fixture title',metaDescription:'Test fixture description'
    }));
    await writeFile(join(directory, 'published-note.html'), '<h2>Fixture heading</h2><p>Fixture body.</p>');
    const articles = await loadNewBlogArticles(pathToFileURL(`${directory}${sep}`));
    assert.deepEqual(articles.map(article => article.slug), ['published-note']);
    assert.match(articles[0].content, /Fixture body/);
  } finally {
    const target = resolve(directory);
    if (!target.startsWith(`${resolve(tmpdir())}${sep}`)) throw new Error('Refusing to remove test data outside the temporary directory');
    await rm(target, {recursive:true,force:true});
  }
});
