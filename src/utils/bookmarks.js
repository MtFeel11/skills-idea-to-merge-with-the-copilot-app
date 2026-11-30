const BASE62 = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
const SLUG_PATTERN = /^mona-[0-9a-zA-Z]{4}$/;

export function normalizeUrl(value) {
  if (typeof value !== 'string') throw new TypeError('Enter a valid web address.');

  const input = value.trim();
  if (!input) throw new TypeError('Enter a link before saving.');

  const candidate = input.startsWith('//')
    ? `https:${input}`
    : /^[a-zA-Z][a-zA-Z\d+.-]*:/.test(input)
      ? input
      : `https://${input}`;

  let url;
  try {
    url = new URL(candidate);
  } catch {
    throw new TypeError('Enter a valid web address.');
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new TypeError('Bookmarks must use an http or https address.');
  }
  return url.href;
}

export function readBookmarks(rawValue) {
  if (typeof rawValue !== 'string' || rawValue.trim() === '') return [];

  let parsed;
  try {
    parsed = JSON.parse(rawValue);
  } catch {
    return [];
  }
  if (!Array.isArray(parsed)) return [];

  return parsed.flatMap((bookmark) => {
    if (!bookmark || typeof bookmark !== 'object' || Array.isArray(bookmark)) return [];
    if (typeof bookmark.url !== 'string' || typeof bookmark.slug !== 'string') return [];
    if (!SLUG_PATTERN.test(bookmark.slug)) return [];
    try {
      return [{ url: normalizeUrl(bookmark.url), slug: bookmark.slug }];
    } catch {
      return [];
    }
  });
}

export function formatBookmark(url, slug) {
  return `${url} :: ${slug}`;
}

export function generateSlug(existingSlugs = new Set()) {
  let slug;
  do {
    let suffix = '';
    for (let index = 0; index < 4; index += 1) {
      suffix += BASE62[Math.floor(Math.random() * BASE62.length)];
    }
    slug = `mona-${suffix}`;
  } while (existingSlugs.has(slug));
  return slug;
}
