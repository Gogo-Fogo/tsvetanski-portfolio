import { Fragment } from 'react';
import ui from '@/components/ui/ui.module.css';
import { CONTACT_EMAIL, GITHUB_URL, INSTAGRAM_URL, ITCH_URL, LINKEDIN_URL } from '@/content/contact';
import { pageMetadata, SITE_URL } from '@/content/project-helpers';
import styles from './verify.module.css';

const title = 'Verify it’s me';
const description = 'Georgi Tsvetanski’s official accounts, and how to check a message that claims to be from him.';

export const metadata = pageMetadata({ title, description, path: '/verify' });

const accounts = [
  { label: 'Website', href: SITE_URL },
  { label: 'Email', href: `mailto:${CONTACT_EMAIL}` },
  { label: 'LinkedIn', href: LINKEDIN_URL },
  { label: 'GitHub', href: GITHUB_URL },
  { label: 'Instagram', href: INSTAGRAM_URL },
  { label: 'itch.io', href: ITCH_URL },
];

const readable = (href: string) => href.replace(/^(mailto:|https:\/\/(www\.)?)/, '').replace(/\/$/, '');

export default function VerifyPage() {
  return (
    <main className={ui.page}>
      <div className={styles.column}>
        <h1 className={ui.pageTitle}>{title}</h1>
        <p className={ui.pageLede}>These are my official accounts. If a message came from anywhere else, check with me first.</p>

        <h2 className={styles.heading}>My accounts</h2>
        <dl className={styles.accounts}>
          {accounts.map(({ label, href }) => (
            <Fragment key={label}>
              <dt>{label}</dt>
              <dd><a href={href}>{readable(href)}</a></dd>
            </Fragment>
          ))}
        </dl>

        <h2 className={styles.heading}>Got a suspicious message?</h2>
        <p>
          Email <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Is this you?')}`}>{CONTACT_EMAIL}</a> and
          include a screenshot. I don’t send email from an @tsvetanski.com address, and I’ll never ask you for a
          password, a login code or payment to look at my work.
        </p>

        <h2 className={styles.heading}>Found a security problem?</h2>
        <p>Send it to the same address with “Security” in the subject. Please don’t post it publicly until I’ve fixed it.</p>
      </div>
    </main>
  );
}
