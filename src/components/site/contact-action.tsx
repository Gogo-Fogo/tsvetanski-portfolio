'use client';

import * as Dialog from '@radix-ui/react-dialog';
import { ChevronDown, FileText, Linkedin, Mail, X } from 'lucide-react';
import { type ReactNode, useSyncExternalStore } from 'react';
import ContactFormPreview from '@/components/contact-form-preview';
import CopyEmailButton from '@/components/copy-email-button';
import { CONTACT_EMAIL, LINKEDIN_URL } from '@/content/contact';
import styles from './contact.module.css';

const noSubscribe = () => () => {};

/** Before hydration the same target still takes visitors to the plain contact links. */
export default function ContactAction({ children, className }: { children: ReactNode; className: string }) {
  const interactive = useSyncExternalStore(noSubscribe, () => true, () => false);
  if (!interactive) return <a href="#contact" className={className}>{children}</a>;

  return (
    <Dialog.Root>
      <Dialog.Trigger className={className}>{children}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className={styles.overlay} />
        <Dialog.Content className={styles.sheet} data-lenis-prevent>
          <div className={styles.heading}>
            <Dialog.Title>Contact Georgi</Dialog.Title>
            <Dialog.Close aria-label="Close contact" className={styles.close}>
              <X size={21} aria-hidden="true" />
            </Dialog.Close>
          </div>
          <div className={styles.body}>
            <Dialog.Description asChild>
              <a className={styles.address} href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </Dialog.Description>
            <div className={styles.actions}>
              <a className={styles.email} href={`mailto:${CONTACT_EMAIL}`}>
                <Mail aria-hidden="true" size={19} /> Email Georgi
              </a>
              <CopyEmailButton email={CONTACT_EMAIL} />
            </div>
            <div className={styles.links}>
              <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">
                <Linkedin aria-hidden="true" size={18} /> LinkedIn
              </a>
              <a href="/resume.pdf" target="_blank" rel="noreferrer">
                <FileText aria-hidden="true" size={18} /> Resume (PDF)
              </a>
            </div>
            <details
              className={styles.draft}
              onToggle={({ currentTarget }) => {
                if (currentTarget.open) currentTarget.scrollIntoView({ block: 'nearest' });
              }}
            >
              <summary>Draft a message <ChevronDown aria-hidden="true" size={18} /></summary>
              <ContactFormPreview />
            </details>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
