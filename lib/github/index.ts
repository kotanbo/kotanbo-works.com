import { GITHUB_GRAPHQL_API_ENDPOINT } from 'lib/constants';
import { GithubRepositoriesOperation, Repository } from './types';
import { getRepositoriesQuery } from './queries/repository';

const endpoint = `${GITHUB_GRAPHQL_API_ENDPOINT}`;
const key = process.env.GH_API_TOKEN;
if (!key) {
  throw new Error('GH_API_TOKEN is required. Set it in .env.local or the build environment.');
}

type ExtractVariables<T> = T extends { variables: object } ? T['variables'] : never;

export async function githubFetch<T>({
  headers,
  query,
  variables
}: {
  headers?: HeadersInit;
  query: string;
  variables?: ExtractVariables<T>;
}): Promise<{ status: number; body: T } | never> {
  try {
    const result = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `bearer ${key}`,
        ...headers
      },
      body: JSON.stringify({
        ...(query && { query }),
        ...(variables && { variables })
      })
    });

    if (!result.ok) {
      throw new Error(`github API request failed: ${result.status}`);
    }
    const body = await result.json();
    if (body.errors) {
      throw body.errors[0];
    }

    return {
      status: result.status,
      body
    };
  } catch (e) {
    throw {
      error: e,
      query
    };
  }
}

export async function getRepositories(): Promise<Repository[]> {
  const res = await githubFetch<GithubRepositoriesOperation>({
    query: getRepositoriesQuery
  });

  return res.body.data.viewer.repositories.nodes;
}
