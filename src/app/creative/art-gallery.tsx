'use client';

import * as Dialog from '@radix-ui/react-dialog';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import Image from 'next/image';
import { useRef, useState } from 'react';
import type { AnimationPiece } from './animation-gallery';
import styles from './creative.module.css';

interface GalleryProps {
  pieces: AnimationPiece[];
  label: string;
  visible?: number;
  curated?: boolean;
}

export default function ArtGallery({ pieces, label, visible = 4, curated = false }: GalleryProps) {
  const [index, setIndex] = useState<number | null>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const active = index === null ? null : pieces[index];
  const move = (step: number) => setIndex((i) => i === null ? null : (i + step + pieces.length) % pieces.length);

  function tile(piece: AnimationPiece, position: number) {
    return (
      <li key={piece.src} className={styles.tile}>
        <button
          type="button"
          aria-label={`Open image ${piece.title}`}
          aria-haspopup="dialog"
          onClick={(event) => { opener.current = event.currentTarget; setIndex(position); }}
        >
          <Image src={piece.src} alt="" width={piece.width} height={piece.height} sizes="(min-width: 1024px) 300px, 45vw" />
          <span className={styles.tileCaption}>{piece.title}</span>
        </button>
      </li>
    );
  }

  return (
    <Dialog.Root open={active !== null} onOpenChange={(open) => { if (!open) setIndex(null); }}>
      <ul className={curated ? styles.curatedGrid : styles.masonry}>
        {pieces.slice(0, visible).map(tile)}
      </ul>
      {pieces.length > visible ? (
        <details className={styles.more}>
          <summary className={styles.moreSummary}>Browse all {pieces.length} {label}</summary>
          <ul className={styles.masonry}>{pieces.slice(visible).map((piece, i) => tile(piece, visible + i))}</ul>
        </details>
      ) : null}
      {active && index !== null ? (
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/85" />
          <Dialog.Content
            data-lenis-prevent
            className={styles.viewer}
            onCloseAutoFocus={(event) => { event.preventDefault(); opener.current?.focus({ preventScroll: true }); }}
            onKeyDown={(event) => {
              if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
              event.preventDefault();
              move(event.key === 'ArrowLeft' ? -1 : 1);
            }}
          >
            <div className={styles.viewerControls}>
              {pieces.length > 1 ? (
                <>
                  <button type="button" aria-label="Previous image" onClick={() => move(-1)}><ArrowLeft size={20} /></button>
                  <span>{index + 1} / {pieces.length}</span>
                  <button type="button" aria-label="Next image" onClick={() => move(1)}><ArrowRight size={20} /></button>
                </>
              ) : null}
              <Dialog.Close aria-label="Close gallery" className="ml-auto"><X size={22} /></Dialog.Close>
            </div>
            <Image key={active.src} src={active.src} alt={active.title} width={active.width} height={active.height} sizes="90vw" />
            <div aria-live="polite" aria-atomic="true">
              <Dialog.Title className="font-semibold">{active.title}</Dialog.Title>
              <Dialog.Description className="text-sm text-white/85">{active.note}</Dialog.Description>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      ) : null}
    </Dialog.Root>
  );
}
