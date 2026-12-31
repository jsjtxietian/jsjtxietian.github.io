'use strict';

const EXTERNAL_RE = /^https?:\/\//i;

function parseSortTime(dateValue, yearValue, fallbackPost) {
  if (dateValue) {
    const parsed = Date.parse(String(dateValue));
    if (!Number.isNaN(parsed)) return parsed;
  }
  if (fallbackPost && fallbackPost.date) {
    return fallbackPost.date.valueOf();
  }
  if (yearValue != null) {
    const match = String(yearValue).match(/\d{4}/);
    if (match) return Date.UTC(Number(match[0]), 0, 1);
  }
  return 0;
}

function normalizeLinks(links, urlFor) {
  if (!Array.isArray(links)) return [];
  return links
    .filter((link) => link && link.name && link.url)
    .map((link) => {
      const rawUrl = String(link.url);
      const isHttp = EXTERNAL_RE.test(rawUrl);
      return {
        name: String(link.name),
        url: isHttp ? rawUrl : urlFor(rawUrl),
        external: link.external === true || isHttp
      };
    });
}

function normalizeEntry(raw, post, ctx) {
  const cfg = raw && typeof raw === 'object' ? raw : {};
  const urlFor = (target) => ctx.url_for(target);
  const rawUrl = cfg.url || (post ? post.path : '#');
  const isHttp = EXTERNAL_RE.test(String(rawUrl));
  const external = cfg.external === true || isHttp;

  let description = cfg.description || '';
  if (!description && post) {
    description = post.description || (typeof ctx.post_summary === 'function' ? ctx.post_summary(post, 80) : '');
  }

  const defaultType = post && post.tags && post.tags.length ? post.tags.first().name : 'Project';
  const type = cfg.type ? String(cfg.type) : defaultType;
  const year = cfg.year != null
    ? String(cfg.year)
    : (post && post.date ? post.date.format('YYYY') : '');

  return {
    title: cfg.title || (post ? post.title : 'Untitled'),
    subtitle: cfg.subtitle ? String(cfg.subtitle) : '',
    type,
    year,
    description,
    url: isHttp ? String(rawUrl) : urlFor(String(rawUrl)),
    external,
    action: cfg.action ? String(cfg.action) : (external ? 'Visit' : 'Read'),
    links: normalizeLinks(cfg.links, urlFor),
    pinned: cfg.pinned === true,
    order: typeof cfg.order === 'number' ? cfg.order : 0,
    sortTime: parseSortTime(cfg.date, cfg.year, post)
  };
}

// Collects projects from post front-matter (`project:`) and `source/_data/projects.yml`,
// merges them in reverse chronological order, and aggregates category counts.
hexo.extend.helper.register('site_projects', function() {
  const posts = this.site.posts ? this.site.posts.toArray() : [];
  const postsBySlug = new Map();
  const seenPostPaths = new Set();
  const items = [];

  posts.forEach((post) => {
    if (post.slug) postsBySlug.set(post.slug, post);
    if (!post.project) return;
    seenPostPaths.add(post.path);
    items.push(normalizeEntry(post.project, post, this));
  });

  const dataEntries = Array.isArray(this.site.data && this.site.data.projects)
    ? this.site.data.projects
    : [];

  dataEntries.forEach((entry) => {
    if (!entry || typeof entry !== 'object') return;
    const linkedPost = entry.post ? postsBySlug.get(String(entry.post)) : null;
    if (linkedPost && seenPostPaths.has(linkedPost.path)) return;
    if (linkedPost) seenPostPaths.add(linkedPost.path);
    items.push(normalizeEntry(entry, linkedPost, this));
  });

  items.sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
    if (a.order !== b.order) return b.order - a.order;
    if (a.sortTime !== b.sortTime) return b.sortTime - a.sortTime;
    return a.title.localeCompare(b.title, 'zh-CN');
  });

  const typeCounts = new Map();
  items.forEach((item) => {
    if (!item.type) return;
    typeCounts.set(item.type, (typeCounts.get(item.type) || 0) + 1);
  });

  const types = [...typeCounts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => (b.count - a.count) || a.name.localeCompare(b.name, 'en'));

  return { items, types };
});
