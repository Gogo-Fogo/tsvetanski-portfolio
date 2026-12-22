'use client';

import dynamic from 'next/dynamic';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

const loadPalette = () => import('@/components/command-palette');
const CommandPalette = dynamic(loadPalette, { ssr: false });

interface PaletteContextValue {
  openPalette: (event?: React.MouseEvent<HTMLButtonElement>) => void;
  /** Start downloading the palette before the first click (hover/focus on the trigger). */
  preloadPalette: () => void;
}

const PaletteContext = createContext<PaletteContextValue>({
  openPalette: () => {},
  preloadPalette: () => {},
});

export function useCommandPalette() {
  return useContext(PaletteContext);
}

export default function CommandPaletteProvider({ children, articles }: {
  children: React.ReactNode;
  articles: { title: string; href: string }[];
}) {
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLElement | null>(null);

  const openPalette = useCallback((event?: React.MouseEvent<HTMLButtonElement>) => {
    opener.current = event?.currentTarget ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    setOpen(true);
  }, []);

  const preloadPalette = useCallback(() => {
    void loadPalette();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (open) setOpen(false);
        else openPalette();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, openPalette]);

  const value = useMemo(() => ({ openPalette, preloadPalette }), [openPalette, preloadPalette]);

  return (
    <PaletteContext.Provider value={value}>
      {children}
      {open ? (
        <CommandPalette
          articles={articles}
          onClose={() => setOpen(false)}
          restoreFocus={() => opener.current?.focus({ preventScroll: true })}
        />
      ) : null}
    </PaletteContext.Provider>
  );
}
