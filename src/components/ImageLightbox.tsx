import {useEffect, useRef} from 'react';
import {ChevronLeft, ChevronRight, X} from 'lucide-react';
import {resolveAssetUrl} from '../utils/boutique';

interface ImageLightboxProps {
  open: boolean;
  images: string[];
  activeIndex: number;
  title: string;
  onChangeIndex: (nextIndex: number) => void;
  onClose: () => void;
}

/**
 * Full-screen keyboard-friendly embroidery and fabric zoom dialog.
 * Supports Escape to close and Left/Right arrow keys when multiple images exist.
 */
export function ImageLightbox({
  open,
  images,
  activeIndex,
  title,
  onChangeIndex,
  onClose,
}: ImageLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const currentRaw = images[activeIndex] || images[0] || '';
  const currentSrc = currentRaw ? resolveAssetUrl(currentRaw, import.meta.env.BASE_URL) : '';
  const canNavigate = images.length > 1;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    if (open) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    if (!open || !canNavigate) {
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % images.length);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, canNavigate, activeIndex, images.length, onChangeIndex]);

  if (!open || !currentSrc) {
    return null;
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      aria-label={`Enlarged photo viewer for ${title}`}
      className="m-auto h-dvh max-h-dvh w-screen max-w-none bg-[#1F1C1A]/95 p-0 text-white backdrop:bg-[#1F1C1A]/90"
    >
      <div className="flex h-full flex-col justify-between p-4 sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <p className="truncate font-display text-xl text-white">
            {title}
            {canNavigate ? (
              <span className="ml-3 font-sans text-xs font-normal tabular-nums text-white/75">
                {activeIndex + 1} / {images.length}
              </span>
            ) : null}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo zoom"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative flex min-h-0 flex-1 items-center justify-center py-4">
          {canNavigate ? (
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex - 1 + images.length) % images.length)}
              aria-label="Previous image"
              className="absolute left-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-sm bg-white/10 text-white transition-colors hover:bg-white/25 sm:left-4"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          ) : null}

          <img
            src={currentSrc}
            alt={`${title} — enlarged view ${activeIndex + 1}`}
            referrerPolicy="no-referrer"
            className="max-h-full max-w-full rounded-sm object-contain"
          />

          {canNavigate ? (
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex + 1) % images.length)}
              aria-label="Next image"
              className="absolute right-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-sm bg-white/10 text-white transition-colors hover:bg-white/25 sm:right-4"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          ) : null}
        </div>

        <p className="text-center text-xs text-white/70">
          {canNavigate ? 'Use arrow keys or buttons to switch photos · Press Esc to close' : 'Press Esc to close'}
        </p>
      </div>
    </dialog>
  );
}
