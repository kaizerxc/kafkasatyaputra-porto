import { useState, useEffect } from 'react';
import { Award, Image as ImageIcon, Layers, User } from 'lucide-react';

/**
 * SmartImage renders an <img> when the source exists and loads cleanly,
 * and falls back to an underwater-themed placeholder when `src` is missing
 * or fails to load — preventing broken image icons across the site.
 */
export default function SmartImage({
  src,
  alt,
  variant = 'project',
  className = '',
  imgClassName = 'h-full w-full object-cover',
  placeholderLabel,
}) {
  const [hasError, setHasError] = useState(!src);

  useEffect(() => {
    setHasError(!src);
  }, [src]);

  if (!src || hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#061626] via-[#041221] to-[#020B16] text-center ${className}`}
        role="img"
        aria-label={alt || placeholderLabel || 'Image placeholder'}
      >
        {/* Subtle underwater radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background:
              'radial-gradient(circle at 30% 25%, rgba(33, 212, 229, 0.16), transparent 55%), radial-gradient(circle at 75% 80%, rgba(54, 224, 194, 0.12), transparent 50%)',
          }}
        />
        {/* Subtle sonar rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-40 w-40 rounded-full border border-[#21D4E5]/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-64 w-64 rounded-full border border-[#0878C9]/10"
        />

        <div className="relative z-10 flex flex-col items-center gap-3 px-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#21D4E5]/25 bg-[#0878C9]/15 text-[#21D4E5] shadow-[0_0_24px_rgba(33,212,229,0.18)]">
            {variant === 'profile' ? (
              <User className="h-7 w-7" aria-hidden="true" />
            ) : variant === 'certificate' ? (
              <Award className="h-7 w-7" aria-hidden="true" />
            ) : variant === 'project' ? (
              <Layers className="h-7 w-7" aria-hidden="true" />
            ) : (
              <ImageIcon className="h-7 w-7" aria-hidden="true" />
            )}
          </div>
          {placeholderLabel && (
            <span className="font-mono-tech text-xs tracking-wider text-[#8CA8B9]">
              {placeholderLabel}
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#061626] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={() => setHasError(true)}
        className={imgClassName}
      />
    </div>
  );
}
