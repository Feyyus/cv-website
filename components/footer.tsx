import { content } from "@/lib/content";

export function Footer() {
  const { links } = content.site;

  return (
    <footer className="border-t border-black/10 dark:border-white/10">
      <div className="mx-auto flex max-w-3xl flex-col gap-2 px-6 py-8 text-sm text-zinc-600 dark:text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {new Date().getFullYear()} {content.site.name}</p>
        <ul className="flex gap-4">
          <li>
            <a href={`mailto:${links.email}`} className="hover:underline">
              Email
            </a>
          </li>
          <li>
            <a href={links.github} target="_blank" rel="noopener noreferrer" className="hover:underline">
              GitHub
            </a>
          </li>
          <li>
            <a href={links.telegram} target="_blank" rel="noopener noreferrer" className="hover:underline">
              Telegram
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
