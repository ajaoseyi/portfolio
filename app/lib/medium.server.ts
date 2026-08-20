import { XMLParser } from 'fast-xml-parser';
import type { Post } from '~/data/portfolio';

const FEED_URL = 'https://medium.com/feed/@samad_dev';
const POST_LIMIT = 5;
const CACHE_TTL_MS = 10 * 60 * 1000;
const WORDS_PER_MINUTE = 200;

let cache: { data: Post[]; expiresAt: number } | null = null;

const parser = new XMLParser({
  cdataPropName: '__cdata',
  ignoreAttributes: true,
});

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, ' ');
}

function estimateReadTime(html: string): string {
  const words = stripHtml(html).trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
  return `${minutes} min`;
}

function formatDate(pubDate: string): string {
  const date = new Date(pubDate);
  return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

function textOf(field: unknown): string {
  if (typeof field === 'string') return field;
  if (field && typeof field === 'object' && '__cdata' in field) {
    return String((field as { __cdata: unknown }).__cdata);
  }
  return '';
}

export async function getMediumPosts(): Promise<Post[] | null> {
  if (cache && cache.expiresAt > Date.now()) {
    return cache.data;
  }

  try {
    const res = await fetch(FEED_URL);
    if (!res.ok) return null;

    const xml = await res.text();
    const parsed = parser.parse(xml);
    const items = parsed?.rss?.channel?.item;
    const itemList = Array.isArray(items) ? items : items ? [items] : [];
    if (itemList.length === 0) return null;

    const posts: Post[] = itemList.slice(0, POST_LIMIT).map((item: Record<string, unknown>) => {
      const content = textOf(item['content:encoded']) || textOf(item.description);
      return {
        d: formatDate(String(item.pubDate ?? '')),
        t: textOf(item.title),
        read: estimateReadTime(content),
        url: String(item.link ?? ''),
      };
    });

    cache = { data: posts, expiresAt: Date.now() + CACHE_TTL_MS };
    return posts;
  } catch {
    return null;
  }
}
