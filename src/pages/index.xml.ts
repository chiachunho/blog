import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { render } from 'astro:content';
import { SITE } from '../config';
import { getPosts, postUrl } from '../lib/posts';

// Kept at /index.xml so existing Hugo RSS subscribers keep working.
// Hugo published full post content (rssFullContent: true), so the feed does too.
export async function GET(context: APIContext) {
  const posts = await getPosts();
  const container = await AstroContainer.create();
  const items = await Promise.all(
    posts.map(async (p) => {
      const { Content } = await render(p);
      const html = await container.renderToString(Content);
      // Feed readers resolve root-relative URLs (images under /_astro/) unreliably: make them absolute.
      const content = html.replace(/(src|href)="\/(?!\/)/g, `$1="${new URL('/', context.site!).href}`);
      return {
        title: p.data.title,
        description: p.data.description,
        pubDate: p.data.date,
        link: postUrl(p),
        categories: [...p.data.categories, ...p.data.tags],
        content,
      };
    }),
  );
  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site!,
    items,
  });
}
