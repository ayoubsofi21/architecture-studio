import { alts, photos, photoUrl } from '../../data/photos.ts';
import type { PhotoId } from '../../data/types.ts';
import { useLocale } from '../../hooks/useLocale.ts';

interface Props {
  id: PhotoId;
  /** Rendered width, so the browser picks the smallest sufficient file. */
  sizes: string;
  className?: string;
  priority?: boolean;
  decorative?: boolean;
}

export function Photo({ id, sizes, className = '', priority = false, decorative = false }: Props) {
  const { localize } = useLocale();
  const { widths, width, height } = photos[id];
  return (
    <img
      src={photoUrl(id, width)}
      srcSet={widths.map((w) => `${photoUrl(id, w)} ${w}w`).join(', ')}
      sizes={sizes}
      width={width}
      height={height}
      alt={decorative ? '' : localize(alts[id])}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      className={`bg-sand object-cover ${className}`}
    />
  );
}
