import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useRef, type KeyboardEvent, type PointerEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { alts, photos, photoUrl } from '../../data/photos.ts';
import type { PhotoId } from '../../data/types.ts';
import { useLocale } from '../../hooks/useLocale.ts';

interface Props {
  images: PhotoId[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

const buttonClass = 'grid size-12 place-items-center border border-ivory/30 transition-colors hover:bg-ivory/10';

export function Lightbox({ images, index, onIndexChange, onClose }: Props) {
  const { t } = useTranslation();
  const { localize, isRtl } = useLocale();
  const dialog = useRef<HTMLDialogElement>(null);
  const swipeStart = useRef<number | null>(null);
  const image = images[index];

  useEffect(() => {
    const element = dialog.current;
    const opener = document.activeElement;
    element?.showModal();
    return () => {
      element?.close();
      if (opener instanceof HTMLElement) opener.focus();
    };
  }, []);

  const step = (delta: number) => onIndexChange((index + delta + images.length) % images.length);
  /** +1 when moving towards the right means "next" in the current direction. */
  const forward = isRtl ? -1 : 1;

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowRight') step(forward);
    if (event.key === 'ArrowLeft') step(-forward);
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
    }
  };

  const onPointerUp = (event: PointerEvent) => {
    if (swipeStart.current === null) return;
    const distance = event.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(distance) > 50) step(distance < 0 ? forward : -forward);
  };

  if (!image) return null;

  return (
    <dialog
      ref={dialog}
      aria-label={t('lightbox.label')}
      onKeyDown={onKeyDown}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="m-0 h-dvh max-h-none w-full max-w-none bg-charcoal text-ivory backdrop:bg-charcoal"
    >
      <div className="flex h-full flex-col gap-4 p-4">
        <div className="flex items-center justify-between">
          <p aria-live="polite" className="text-sm tabular-nums">
            {t('lightbox.counter', { current: index + 1, total: images.length })}
          </p>
          <button type="button" onClick={onClose} aria-label={t('lightbox.close')} className={buttonClass}>
            <X aria-hidden className="size-5" />
          </button>
        </div>

        <figure
          className="flex min-h-0 flex-1 touch-pan-y flex-col items-center justify-center gap-3"
          onPointerDown={(event) => (swipeStart.current = event.clientX)}
          onPointerUp={onPointerUp}
        >
          <img
            key={image}
            src={photoUrl(image, photos[image].width)}
            width={photos[image].width}
            height={photos[image].height}
            alt={localize(alts[image])}
            draggable={false}
            className="min-h-0 w-full flex-1 object-contain"
          />
          <figcaption className="text-center text-sm text-sand">{localize(alts[image])}</figcaption>
        </figure>

        {images.length > 1 && (
          <div className="flex justify-center gap-3">
            <button type="button" onClick={() => step(-1)} aria-label={t('lightbox.previous')} className={buttonClass}>
              <ChevronLeft aria-hidden className="size-5 rtl:-scale-x-100" />
            </button>
            <button type="button" onClick={() => step(1)} aria-label={t('lightbox.next')} className={buttonClass}>
              <ChevronRight aria-hidden className="size-5 rtl:-scale-x-100" />
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}
