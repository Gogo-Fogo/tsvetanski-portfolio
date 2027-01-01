'use client';

import { useEffect, useRef } from 'react';
import styles from './ui.module.css';

/** Long enough that a pointer passing over the card doesn't start a download. */
const HOVER_DELAY = 160;

/**
 * Silent clip that plays once over a card's still while the card is hovered or has keyboard focus.
 * Clips stay under five seconds and don't loop (WCAG 2.2.2). Nothing downloads until the first
 * hover. Touch screens and visitors who prefer reduced motion keep the still.
 */
export default function HoverClip({ src, position }: { src: string; position?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    const card = video?.closest('a');
    if (!video || !card) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer = 0;
    let wanted = false;

    const start = () => {
      if (wanted || reducedMotion.matches) return;
      wanted = true;
      timer = window.setTimeout(() => {
        if (!video.src) video.src = src;
        video.currentTime = 0;
        // Rejected when the visitor leaves before the clip is ready. The still stays up.
        video.play().catch(() => {});
      }, HOVER_DELAY);
    };
    const hide = () => {
      delete video.dataset.playing;
    };
    const stop = () => {
      wanted = false;
      window.clearTimeout(timer);
      video.pause();
      hide();
    };
    const show = () => {
      if (wanted) video.dataset.playing = '';
    };
    const onMotionChange = () => {
      if (reducedMotion.matches) stop();
    };
    const onEnter = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') start();
    };
    const onFocus = () => {
      if (card.matches(':focus-visible')) start();
    };

    card.addEventListener('pointerenter', onEnter);
    card.addEventListener('pointerleave', stop);
    card.addEventListener('focus', onFocus);
    card.addEventListener('blur', stop);
    video.addEventListener('playing', show);
    video.addEventListener('ended', hide);
    video.addEventListener('error', hide);
    reducedMotion.addEventListener('change', onMotionChange);
    return () => {
      stop();
      card.removeEventListener('pointerenter', onEnter);
      card.removeEventListener('pointerleave', stop);
      card.removeEventListener('focus', onFocus);
      card.removeEventListener('blur', stop);
      video.removeEventListener('playing', show);
      video.removeEventListener('ended', hide);
      video.removeEventListener('error', hide);
      reducedMotion.removeEventListener('change', onMotionChange);
    };
  }, [src]);

  return (
    <video
      ref={ref}
      className={styles.cardClip}
      style={position ? { objectPosition: position } : undefined}
      muted
      playsInline
      preload="none"
      disablePictureInPicture
      disableRemotePlayback
      tabIndex={-1}
      aria-hidden="true"
    />
  );
}
