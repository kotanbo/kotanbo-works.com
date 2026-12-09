import type { Repository } from '../lib/github/types';
import type { Item } from '../lib/qiita/types';

export type SiteData = {
  repositories: Repository[];
  posts: Item[];
  images: { src: string; alt: string }[];
};
