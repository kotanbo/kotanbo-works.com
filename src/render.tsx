import { readdir } from 'node:fs/promises';
import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import { App } from './app';
import { getRepositories } from '../lib/github';
import { getPosts } from '../lib/qiita';
import { SITE_METADATA } from '../constants/site';
import type { SiteData } from './site-data';

export async function loadSiteData(): Promise<SiteData> {
  const [repositories, posts, files] = await Promise.all([
    getRepositories(),
    getPosts(),
    readdir(new URL('../public/images/nomad/', import.meta.url))
  ]);
  return {
    repositories: repositories.map(({ id, name, description, url }) => ({
      id,
      name,
      description,
      url
    })),
    posts: posts.map(({ id, title, url }) => ({ id, title, url })),
    images: files
      .filter((file) => /\.(jpe?g|png|webp|gif|avif)$/i.test(file))
      .sort()
      .map((file) => ({ src: `images/nomad/${encodeURIComponent(file)}`, alt: '' }))
  };
}

export async function render(template: string, data?: SiteData) {
  data ??= await loadSiteData();
  const url = new URL(process.env.PUBLIC_URL || SITE_METADATA.url);
  const head = renderToStaticMarkup(
    <>
      <title>{SITE_METADATA.title}</title>
      <meta name="description" content={SITE_METADATA.description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url.href} />
      <meta property="og:title" content={SITE_METADATA.title} />
      <meta property="og:description" content={SITE_METADATA.description} />
      <meta property="og:site_name" content={SITE_METADATA.title} />
      <meta property="og:image" content={new URL('opengraph-image.jpg', url).href} />
      <meta property="og:image:width" content="350" />
      <meta property="og:image:height" content="350" />
      <meta property="og:image:type" content="image/jpeg" />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={SITE_METADATA.title} />
      <meta name="twitter:description" content={SITE_METADATA.description} />
      <meta name="twitter:image" content={new URL('twitter-image.jpg', url).href} />
    </>
  );
  return template
    .replace('<!--head-->', () => head)
    .replace('<!--app-->', () => renderToString(<App data={data} />))
    .replace('<!--data-->', () => JSON.stringify(data).replace(/</g, '\\u003c'));
}
