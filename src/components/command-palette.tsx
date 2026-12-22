"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Command } from "cmdk";
import { X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { categories, categoryIds } from "@/content/categories";
import { allProjects } from "@/content/project-helpers";
import { CONTACT_EMAIL as EMAIL } from "@/content/contact";
import { projectKeywords, searchRank } from "@/content/search";

interface PaletteItem {
  id: string;
  label: string;
  hint?: string;
  keywords?: readonly string[];
  run: () => void;
}

interface CommandPaletteProps {
  articles: { title: string; href: string }[];
  onClose: () => void;
  restoreFocus: () => void;
}

const itemClass =
  "flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm text-[var(--foreground)] data-[selected=true]:bg-[var(--surface-muted)]";
const groupClass =
  "mb-2 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-[var(--muted)]";

export default function CommandPalette({ articles, onClose, restoreFocus }: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selection, setSelection] = useState("");
  const go = (href: string) => () => router.push(href);

  const pages: PaletteItem[] = [
    { id: "home", label: "Home", keywords: ["start", "landing"], run: go("/") },
    { id: "projects", label: "All projects", keywords: ["work", "portfolio", "career"], run: go("/projects") },
    ...categoryIds.map((id) => ({
      id: `category-${id}`,
      label: `${categories[id].label} projects`,
      keywords: [id, categories[id].description],
      run: go(`/projects?category=${id}`),
    })),
    { id: "creative", label: "Creative gallery", keywords: ["video", "art", "illustration"], run: go("/creative") },
    { id: "animation", label: "Animation", keywords: ["reel", "3D", "rigging"], run: go("/animation") },
    { id: "writing", label: "Writing", keywords: ["USG Blog Archive", "articles"], run: go("/writing") },
    { id: "about", label: "About", keywords: ["bio", "experience", "education", "degrees"], run: go("/about") },
  ];

  const projectItems: PaletteItem[] = allProjects().map((project) => ({
    id: project.slug,
    label: project.title,
    hint: project.href.startsWith("https://") ? "External site ↗" : project.status,
    keywords: projectKeywords(project),
    run: project.href.startsWith("https://") ? () => window.location.assign(project.href) : go(project.href),
  }));

  const posts = articles.map(({ title, href }) => ({
    id: href, label: title, hint: "Article", run: go(href),
  }));

  const contact: PaletteItem[] = [
    { id: "resume", label: "Open resume (PDF)", keywords: ["cv", "resume"], run: () => window.open("/resume.pdf", "_blank", "noopener") },
    { id: "contact", label: "Contact", run: go("#contact") },
    {
      id: "copy-email", label: "Copy email address", keywords: ["mail"],
      run: async () => {
        try {
          await navigator.clipboard.writeText(EMAIL);
          toast.success("Email address copied");
        } catch {
          toast.error(`Couldn't copy. The address is ${EMAIL}`);
        }
      },
    },
    { id: "email", label: "Write an email", keywords: ["mailto"], run: () => window.location.assign(`mailto:${EMAIL}`) },
  ];

  const groups = [
    { heading: "Pages", items: pages },
    { heading: "Contact", items: contact },
    { heading: "Projects", items: projectItems },
    { heading: "Writing", items: posts },
  ];
  const matches = query.trim()
    ? groups.flatMap(({ items }) => items)
        .map((item) => ({ item, rank: searchRank(query, item.label, item.keywords) }))
        .filter(({ rank }) => rank > 0)
        .sort((a, b) => b.rank - a.rank)
        .map(({ item }) => item)
    : null;
  const visible = matches ? [{ heading: "Results", items: matches }] : groups;
  const first = visible[0].items[0]?.id ?? "";

  return (
    <Dialog.Root open onOpenChange={(open) => { if (!open) onClose(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-sm" />
        <Dialog.Content
          onCloseAutoFocus={(event) => { event.preventDefault(); restoreFocus(); }}
          className="fixed left-1/2 top-[5%] z-[80] w-[92vw] max-w-xl -translate-x-1/2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-0 shadow-[var(--shadow-strong)] outline-none md:top-[12%]"
        >
          <Dialog.Title className="sr-only">Search the site</Dialog.Title>
          <Dialog.Description className="sr-only">Find a page, project or article, then press Enter to open it.</Dialog.Description>
          <Command loop shouldFilter={false} value={selection || first} onValueChange={setSelection}>
            <div className="flex items-center border-b border-[var(--border)]">
              <Command.Input
                value={query}
                onValueChange={(value) => { setQuery(value); setSelection(""); }}
                placeholder="Search projects and pages…"
                aria-label="Search projects and pages"
                className="h-12 min-w-0 flex-1 bg-transparent pl-4 text-base text-[var(--foreground)] outline-none placeholder:text-[var(--muted)]"
              />
              <Dialog.Close aria-label="Close search" className="grid size-11 place-items-center rounded-full">
                <X aria-hidden="true" size={19} />
              </Dialog.Close>
            </div>
            <Command.List data-lenis-prevent className="max-h-[60dvh] overflow-y-auto overscroll-contain p-2">
              {matches?.length === 0 ? (
                <div role="status" className="px-3 py-6 text-sm text-[var(--muted)]">No matches. Try an engine, a genre or a project name.</div>
              ) : visible.map(({ heading, items }) => (
                <Command.Group key={heading} heading={heading} className={groupClass}>
                  {items.map((item) => (
                    <Command.Item key={item.id} value={item.id} onSelect={() => { onClose(); item.run(); }} className={itemClass}>
                      <span>{item.label}</span>
                      {item.hint ? <span className="shrink-0 text-xs text-[var(--muted)]">{item.hint}</span> : null}
                    </Command.Item>
                  ))}
                </Command.Group>
              ))}
            </Command.List>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
