import { GITHUB_GRAPHQL_API_ENDPOINT } from 'lib/constants';
import type { GithubRepositoriesOperation, Repository } from './types';
import { getRepositoriesQuery } from './queries/repository';

const key = process.env.GH_API_TOKEN;
if (!key) {
  throw new Error('GH_API_TOKEN is required. Set it in .env.local or the build environment.');
}

export async function getRepositories(): Promise<Repository[]> {
  const result = await fetch(GITHUB_GRAPHQL_API_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `bearer ${key}`
    },
    body: JSON.stringify({ query: getRepositoriesQuery })
  });

  if (!result.ok) {
    throw new Error(`GitHub API request failed: ${result.status}`);
  }
  const body: GithubRepositoriesOperation & { errors?: { message: string }[] } =
    await result.json();
  if (body.errors?.length) {
    throw new Error(body.errors[0].message);
  }

  return body.data.viewer.repositories.nodes;
}
