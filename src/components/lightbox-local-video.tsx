"use client";

import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';

type LightboxLocalVideoProps = {
  src: string;
  portrait?: boolean;
  title: string;
  poster: string;
  captions?: string;
  popupCaption?: string;
  popupCtaHref?: string;
  popupCtaLabel?: string;
  triggerLabel?: string;
  className?: string;
  roundedClassName?: string;
};

export default function LightboxLocalVideo({
  src,
  portrait = false,
  title,
  poster,
  captions,
  popupCaption,
  popupCtaHref,
  popupCtaLabel,
  triggerLabel = 'Play Gameplay Video',
  className,
  roundedClassName = 'rounded-2xl'
}: LightboxLocalVideoProps) {
  const [failed, setFailed] = useState(false);
  const resolvedCaption = popupCaption ?? title;
  const resolvedCtaLabel = popupCtaHref && popupCtaLabel ? popupCtaLabel : undefined;
  const hasCaption = resolvedCaption.trim().length > 0;

  return (
    <Dialog.Root onOpenChange={() => setFailed(false)}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className="group relative block h-full w-full cursor-pointer"
          aria-label={`Play ${title}`}
        >
          <video
            poster={poster}
            muted
            playsInline
            preload="none"
            onContextMenu={(event) => event.preventDefault()}
            aria-hidden="true"
            className={`${roundedClassName} ${className ?? ''} relative z-0 h-full w-full bg-black object-contain`.trim()}
          />
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 z-10 ${roundedClassName} bg-gradient-to-t from-black/40 via-black/10 to-transparent transition-opacity duration-200 group-hover:opacity-90`}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-20 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-black/55 shadow-[0_0_28px_rgba(0,0,0,0.5)] transition-[transform,background-color] duration-200 motion-safe:group-hover:scale-105 group-hover:bg-black/65"
          >
            <span className="ml-1 block h-0 w-0 border-y-[10px] border-y-transparent border-l-[16px] border-l-white" />
          </span>
          <span className="pointer-events-none absolute bottom-4 left-4 z-20 rounded-full border border-white/25 bg-black/60 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/85 shadow-[0_0_18px_rgba(0,0,0,0.35)]">
            {triggerLabel}
          </span>
          <span className="sr-only">Open video in lightbox</span>
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm" />
        <Dialog.Content className={`fixed left-1/2 top-[calc(50%+1.5rem)] z-50 w-[90vw] -translate-x-1/2 -translate-y-1/2 outline-none ${portrait ? 'max-w-[37dvh]' : 'max-w-5xl'}`}>
          <Dialog.Title className="sr-only">{title}</Dialog.Title>
          <Dialog.Description className="sr-only">{`Video player for ${title}. Press Escape to close.`}</Dialog.Description>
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
                {failed ? (
                  <div role="alert" className="grid h-full place-content-center justify-items-center gap-2 p-3 text-center text-sm text-white">
                    <p>Video couldn’t load.</p>
                    <button type="button" className="min-h-11 px-3 underline" onClick={() => setFailed(false)}>Try again</button>
                  </div>
                ) : (
                  <video
                    src={src}
                    poster={poster}
                    aria-label={title}
                    className="h-full w-full bg-black object-contain"
                    controls
                    controlsList="nodownload"
                    onContextMenu={(event) => event.preventDefault()}
                    onError={() => setFailed(true)}
                    playsInline
                    autoPlay
                  >
                    {captions && <track kind="captions" src={captions} srcLang="en" label="English" />}
                  </video>
                )}
              </div>
              {hasCaption ? (
                <div className="mt-3 rounded-xl border border-white/10 bg-black/55 px-4 py-3 text-sm text-white/85 backdrop-blur-sm">
                  <p className="max-w-[70ch] leading-relaxed">{resolvedCaption}</p>
                  {popupCtaHref && resolvedCtaLabel ? (
                    <a
                      href={popupCtaHref}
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

