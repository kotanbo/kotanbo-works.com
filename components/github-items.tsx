import { SITE_OWNER } from 'constants/site';
import type { Repository } from 'lib/github/types';

export function GithubItems({ repositories }: { repositories: Repository[] }) {
  if (repositories.length === 0) {
    return null;
  }

  const items = repositories.map((repository) => {
    const { id, name, description, url } = repository;
    return (
      <li key={id}>
        <a href={url}>{name}</a>
        <br />
        <span>{description}</span>
      </li>
    );
  });

  return (
    <section id="github">
      <h2>GitHub</h2>
      <a className="profile-link" href={SITE_OWNER.githubUrl}>
        github.com/kotanbo <span aria-hidden="true">↗</span>
      </a>
      <details className="activity-details">
        <summary>リポジトリ一覧（{repositories.length}）</summary>
        <ul className="activity-list">{items}</ul>
      </details>
    </section>
  );
}
