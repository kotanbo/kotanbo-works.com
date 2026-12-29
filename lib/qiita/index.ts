import { QIITA_API_BASE_URL } from 'lib/constants';
import type { Item } from './types';

const key = process.env.QIITA_API_TOKEN;
if (!key) {
  throw new Error('QIITA_API_TOKEN is required. Set it in .env.local or the build environment.');
}

export async function getPosts(): Promise<Item[]> {
  const endpoint = new URL('authenticated_user/items', QIITA_API_BASE_URL);
  endpoint.searchParams.set('page', '1');
  endpoint.searchParams.set('per_page', '100');
  const result = await fetch(endpoint, {
    headers: { Authorization: `Bearer ${key}` }
  });

  if (!result.ok) {
    throw new Error(`Qiita API request failed: ${result.status}`);
  }
  const body: Item[] | { message: string } = await result.json();
  if ('message' in body) {
    throw new Error(body.message);
  }

  return body;
}
