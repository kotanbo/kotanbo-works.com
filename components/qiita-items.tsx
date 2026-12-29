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
      <a className="profile-link" href={SITE_OWNER.qiitaUrl}>
        qiita.com/kotanbo <span aria-hidden="true">↗</span>
      </a>
      <details className="activity-details">
        <summary>記事一覧（{posts.length}）</summary>
        <ul className="activity-list">{items}</ul>
      </details>
    </section>
  );
}
