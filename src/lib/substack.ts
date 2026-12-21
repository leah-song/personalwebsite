// Reads your Substack RSS feed when the site is built.
// New posts show up the next time the site deploys (any push to GitHub).

export type Post = {
  title: string;
  subtitle: string;
  url: string;
  date: Date;
  minutes: number;
};

const decode = (s: string) =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .trim();

const tag = (xml: string, name: string) => {
  const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return m ? decode(m[1]) : '';
};

export async function getPosts(feedUrl: string, limit = 3): Promise<Post[]> {
  try {
    const res = await fetch(feedUrl, { headers: { 'user-agent': 'personal-site-build' } });
    if (!res.ok) throw new Error(`Feed returned ${res.status}`);
    const xml = await res.text();
    const items = xml.split('<item>').slice(1);
    return items.slice(0, limit).map((item) => {
      const body = tag(item, 'content:encoded').replace(/<[^>]+>/g, ' ');
      const words = body.split(/\s+/).filter(Boolean).length;
      return {
        // Straight quotes: the heading font draws curly ones extra wide.
        title: tag(item, 'title').replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"'),
        subtitle: tag(item, 'description'),
        url: tag(item, 'link'),
        date: new Date(tag(item, 'pubDate')),
        minutes: Math.max(1, Math.round(words / 230)),
      };
    });
  } catch (err) {
    // Don't fail the whole site if Substack is unreachable; the section falls back to a link.
    console.warn(`[writing] Could not load Substack feed: ${err}`);
    return [];
  }
}
