import { GalleryItems } from './items';
import type { SiteData } from '../../src/site-data';

export function Gallery({ images }: Pick<SiteData, 'images'>) {
  return (
    <div>
      <GalleryItems images={images} />
    </div>
  );
}
