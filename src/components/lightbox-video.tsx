"use client";

import Image from 'next/image';
import { useMemo, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';

type LightboxVideoProps = {
  embedUrl: string;
  portrait?: boolean;
  thumbnailUrl: string;
  title: string;
  popupCaption?: string;
  popupCtaHref?: string;
  popupCtaLabel?: string;
  className?: string;
  roundedClassName?: string;
};

export default function LightboxVideo({
  embedUrl,
  portrait = false,
  thumbnailUrl,
  title,
  popupCaption,
  popupCtaHref,
  popupCtaLabel,
  className,
  roundedClassName = 'rounded-2xl'
}: LightboxVideoProps) {
  const embedParams = 'rel=0&modestbranding=1&playsinline=1&vq=hd1080';
  const embedSrc = embedUrl.includes('?') ? `${embedUrl}&${embedParams}` : `${embedUrl}?${embedParams}`;
  const videoId = embedUrl.split('/embed/')[1]?.split('?')[0] ?? '';
  const fallbackCtaHref = videoId ? `https://youtu.be/${videoId}` : undefined;
  const resolvedCaption = popupCaption ?? title;
  const resolvedCtaHref = popupCtaHref ?? fallbackCtaHref;
  const resolvedCtaLabel = popupCtaLabel ?? (resolvedCtaHref ? 'Open on YouTube' : undefined);
  const hasCaption = resolvedCaption.trim().length > 0;

  const shouldZoomThumbnail =
    thumbnailUrl.includes('hqdefault') ||
    thumbnailUrl.includes('mqdefault') ||
    thumbnailUrl.includes('default');

  const fallbackThumbnails = useMemo(() => {
    const candidates = [thumbnailUrl];

    if (thumbnailUrl.includes('maxresdefault')) {
      candidates.push(thumbnailUrl.replace('maxresdefault', 'hqdefault'));
      candidates.push(thumbnailUrl.replace('maxresdefault', 'mqdefault'));
      candidates.push(thumbnailUrl.replace('maxresdefault', 'default'));
    } else if (thumbnailUrl.includes('hqdefault')) {
      candidates.push(thumbnailUrl.replace('hqdefault', 'mqdefault'));
      candidates.push(thumbnailUrl.replace('hqdefault', 'default'));
    } else if (thumbnailUrl.includes('mqdefault')) {
      candidates.push(thumbnailUrl.replace('mqdefault', 'default'));
    }

    return Array.from(new Set(candidates));
  }, [thumbnailUrl]);

  const [thumbnailState, setThumbnailState] = useState({ source: thumbnailUrl, index: 0 });
  const activeThumbnailIndex = thumbnailState.source === thumbnailUrl ? thumbnailState.index : 0;
  const currentThumbnail = fallbackThumbnails[Math.min(activeThumbnailIndex, fallbackThumbnails.length - 1)];

  const advanceThumbnail = () => {
    setThumbnailState((state) => {
      const currentIndex = state.source === thumbnailUrl ? state.index : 0;
      const nextIndex = Math.min(currentIndex + 1, fallbackThumbnails.length - 1);
      return { source: thumbnailUrl, index: nextIndex };
    });
  };

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className="group relative block h-full w-full cursor-pointer"
          aria-label={`Play ${title}`}
        >
          <Image
            src={currentThumbnail}
            alt={title}
            width={1280}
            height={720}
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className={`${roundedClassName} ${className ?? ''} relative z-0 h-full w-full object-cover ${
              shouldZoomThumbnail ? 'scale-[1.08]' : ''
            }`.trim()}
            onLoad={(event) => {
              const target = event.currentTarget as HTMLImageElement;
              const isPlaceholder = target.naturalWidth <= 120 && target.naturalHeight <= 90;
              if (!isPlaceholder) {
                return;
              }
              advanceThumbnail();
            }}
            onError={advanceThumbnail}
          />
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 z-10 ${roundedClassName} bg-gradient-to-t from-black/40 via-black/10 to-transparent transition-opacity duration-200 group-hover:opacity-90`}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-20 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-black/55 shadow-[0_0_28px_rgba(0,0,0,0.5)] transition-all duration-200 motion-safe:group-hover:scale-105 group-hover:bg-black/65"
          >
            <span className="ml-1 block h-0 w-0 border-y-[10px] border-y-transparent border-l-[16px] border-l-white" />
          </span>
          <span className="sr-only">Open video in lightbox</span>
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm" />
        <Dialog.Content className={`fixed left-1/2 top-[calc(50%+1.5rem)] z-50 w-[90vw] -translate-x-1/2 -translate-y-1/2 outline-none ${portrait ? 'max-w-[37dvh]' : 'max-w-5xl'}`}>
          <Dialog.Title className="sr-only">{title}</Dialog.Title>
          <Dialog.Description className="sr-only">{popupCaption ?? `Video player for ${title}. Press Escape to close.`}</Dialog.Description>
          <Dialog.Close asChild>
            <button
              type="button"
              className="absolute -top-12 right-0 inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-white/85 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
            >
              Close <span aria-hidden="true">✕</span>
            </button>
          </Dialog.Close>
          <div data-lenis-prevent className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain">
            <div className="relative">
              <div
                aria-hidden="true"
                className="video-ambient-glow pointer-events-none absolute inset-0 -z-10 rounded-[2rem]"
              />
              <div className={`w-full overflow-hidden rounded-2xl border border-white/10 bg-black shadow-[0_20px_80px_rgba(0,0,0,0.6)] ${portrait ? 'aspect-[9/16]' : 'aspect-video max-h-[65dvh]'}`}>
                <iframe
                  className="h-full w-full"
                  src={embedSrc}
                  title={title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
              {hasCaption ? (
                <div className="mt-3 rounded-xl border border-white/10 bg-black/55 px-4 py-3 text-sm text-white/85 backdrop-blur-sm">
                  <p className="max-w-[70ch] leading-relaxed">{resolvedCaption}</p>
                  {resolvedCtaHref && resolvedCtaLabel ? (
                    <a
                      href={resolvedCtaHref}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex min-h-11 items-center text-xs font-semibold uppercase tracking-[0.22em] text-white/70 transition-colors hover:text-white"
                    >
                      {resolvedCtaLabel}
                    </a>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
