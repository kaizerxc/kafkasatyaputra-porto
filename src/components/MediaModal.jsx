import { useEffect, useId, useRef, useState } from 'react';
import { Calendar, ExternalLink, X } from 'lucide-react';
import SmartImage from './SmartImage';

/**
 * Accessible modal viewer built on the native <dialog> element.
 * Supports both project detail views (with multi-image gallery switcher)
 * and certificate detail views.
 */
export default function MediaModal({ item, type, onClose }) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    setActiveImageIndex(0);
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (item && !dialog.open) {
      dialog.showModal();
    } else if (!item && dialog.open) {
      dialog.close();
    }
  }, [item]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };

    dialog.addEventListener('close', handleClose);

    // Light-dismiss fallback for browsers without native `closedby="any"` (e.g. Safari)
    let cleanupFallback = () => {};
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const isOutside = (e) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      let pressedOutside = false;
      const onPointerDown = (e) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      cleanupFallback = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      cleanupFallback();
    };
  }, [onClose]);

  const images =
    type === 'project' && item
      ? Array.from(
          new Set(
            [item.thumbnail, ...(Array.isArray(item.gallery) ? item.gallery : [])].filter(Boolean)
          )
        )
      : item?.image
        ? [item.image]
        : [];

  const activeImage = images[activeImageIndex] || '';

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={titleId}
      className="w-full max-w-3xl overflow-visible rounded-3xl"
    >
      {item && (
        <div className="ocean-glass relative max-h-[88dvh] overflow-y-auto rounded-3xl border border-[#21D4E5]/35 p-5 shadow-[0_24px_80px_rgba(2,11,22,0.9),0_0_40px_rgba(8,120,201,0.28)] sm:p-7">
          {/* Header */}
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              {type === 'project' && item.category && (
                <span className="font-mono-tech mb-2 inline-block rounded-full border border-[#21D4E5]/30 bg-[#0878C9]/20 px-3 py-0.5 text-xs text-[#21D4E5]">
                  {item.category}
                </span>
              )}
              {type === 'certificate' && item.issuer && (
                <span className="font-mono-tech mb-2 inline-block rounded-full border border-[#36E0C2]/30 bg-[#36E0C2]/15 px-3 py-0.5 text-xs text-[#36E0C2]">
                  {item.issuer}
                </span>
              )}
              <h1
                id={titleId}
                className="font-display text-2xl font-bold text-[#EAF8FF] sm:text-3xl"
              >
                {item.title}
              </h1>
            </div>

            <button
              type="button"
              autoFocus
              onClick={() => dialogRef.current?.close()}
              aria-label="Close modal"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#21D4E5]/30 bg-[#020B16]/70 text-[#8CA8B9] transition-colors hover:border-[#21D4E5] hover:text-[#EAF8FF]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Primary Media Preview */}
          <div className="overflow-hidden rounded-2xl border border-[#21D4E5]/20 bg-[#020B16]">
            <SmartImage
              src={activeImage}
              alt={item.title}
              variant={type === 'certificate' ? 'certificate' : 'project'}
              className="aspect-[16/10] w-full"
              imgClassName="h-full w-full object-contain bg-[#020B16]"
              placeholderLabel={
                type === 'certificate'
                  ? 'Certificate preview placeholder'
                  : 'Project preview placeholder'
              }
            />
          </div>

          {/* Additional Gallery Thumbnails (when project has multiple images) */}
          {images.length > 1 && (
            <div className="mt-4 flex flex-wrap gap-2.5" role="group" aria-label="Project gallery">
              {images.map((imgSrc, idx) => (
                <button
                  key={`${imgSrc}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  aria-label={`View image ${idx + 1} of ${images.length}`}
                  aria-pressed={idx === activeImageIndex}
                  className={`h-16 w-24 overflow-hidden rounded-xl border transition-all ${
                    idx === activeImageIndex
                      ? 'border-[#21D4E5] ring-2 ring-[#21D4E5]/40'
                      : 'border-[#21D4E5]/20 opacity-70 hover:opacity-100'
                  }`}
                >
                  <SmartImage
                    src={imgSrc}
                    alt={`${item.title} preview ${idx + 1}`}
                    variant="project"
                    className="h-full w-full"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Metadata & Description */}
          <div className="mt-6 space-y-4">
            {item.date && (
              <div className="flex items-center gap-2 text-xs text-[#8CA8B9]">
                <Calendar className="h-4 w-4 text-[#21D4E5]" aria-hidden="true" />
                <span>{item.date}</span>
              </div>
            )}

            {item.description && (
              <p className="text-sm leading-relaxed text-[#EAF8FF]/90 sm:text-base">
                {item.description}
              </p>
            )}

            {type === 'project' && Array.isArray(item.tools) && item.tools.length > 0 && (
              <div>
                <p className="font-mono-tech mb-2 text-xs tracking-wider text-[#8CA8B9] uppercase">
                  Tools Used
                </p>
                <div className="flex flex-wrap gap-2">
                  {item.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-[#21D4E5]/25 bg-[#0878C9]/15 px-3 py-1 text-xs font-medium text-[#21D4E5]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* External link rendered ONLY when a real URL is provided */}
            {type === 'project' && item.link && item.link.trim() !== '' && (
              <div className="pt-2">
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#21D4E5]/50 bg-gradient-to-r from-[#0878C9] to-[#21D4E5] px-5 py-2.5 text-sm font-semibold text-[#020B16] transition-transform hover:scale-[1.02]"
                >
                  <span>Visit Project</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
