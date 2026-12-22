'use client';

import { Mail } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import ContactAction from '@/components/site/contact-action';

/** The header stays reachable on small screens. Use the gutter only where it fits. */
export default function FloatingContactBubble() {
  const pathname = usePathname();
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const footer = document.getElementById('contact');
    if (!footer) return;
    const observer = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting));
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  if (pathname === '/') return null;

  return (
    <div hidden={footerVisible} className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[calc((var(--gutter)-44px)/2)] z-40 hidden min-[1280px]:block">
      <ContactAction className="grid size-[44px] place-items-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] shadow-[var(--shadow-strong)] hover:border-[var(--ui-strong)]">
        <Mail aria-hidden="true" size={21} />
        <span className="sr-only">Contact Georgi</span>
      </ContactAction>
    </div>
  );
}
