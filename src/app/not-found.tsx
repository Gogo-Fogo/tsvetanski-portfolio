import Link from 'next/link';
import ui from '@/components/ui/ui.module.css';

export default function NotFound() {
  return (
    <main className={ui.page}>
      <p className={ui.eyebrow}>404</p>
      <h1 className={ui.pageTitle}>Page not found</h1>
      <p className={ui.pageLede}>The link may be out of date. You can search the project list by name, engine or skill.</p>
      <Link href="/projects" className={`${ui.buttonPrimary} mt-6`}>Browse projects</Link>
    </main>
  );
}
