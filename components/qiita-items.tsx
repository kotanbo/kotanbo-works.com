import { SITE_OWNER } from 'constants/site';
import type { Item } from 'lib/qiita/types';

export function QiitaItems({ posts }: { posts: Item[] }) {
  if (posts.length === 0) {
    return null;
  }

  const items = posts.map((post) => {
    const { id, title, url } = post;
    return (
      <li key={id}>
        <a href={url}>{title}</a>
      </li>
    );
  });

  return (
    <section id="qiita">
      <h2>Qiita</h2>
      <ul className="alt">{items}</ul>
      <ul className="actions">
        <li>
          <a href={SITE_OWNER.qiitaUrl} className="button">
            Show More Items
          </a>
        </li>
      </ul>
    </section>
  );
}
