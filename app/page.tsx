import Link from "next/link";
import { content } from "@/lib/content";

export default function Home() {
  const { site, projects } = content;

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-16 px-6 py-16">
      <section className="flex flex-col gap-4">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {site.name}
        </h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          {site.title} · {site.location}
        </p>
        <p className="max-w-xl leading-relaxed">{site.bio}</p>
        <div className="flex gap-4 pt-2 text-sm">
          <Link
            href="/projects"
            className="rounded-full bg-foreground px-5 py-2 font-medium text-background transition-colors hover:opacity-90"
          >
            Проекты
          </Link>
          <Link
            href="/about"
            className="rounded-full border border-black/10 px-5 py-2 font-medium transition-colors hover:bg-black/4 dark:border-white/15 dark:hover:bg-white/6"
          >
            Обо мне
          </Link>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-sm font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          Проект
        </h2>
        {projects.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="group flex flex-col gap-2 rounded-xl border border-black/10 p-6 transition-colors hover:bg-black/2 dark:border-white/10 dark:hover:bg-white/4"
          >
            <h3 className="text-xl font-semibold group-hover:underline">
              {project.title}
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400">{project.summary}</p>
            <ul className="flex flex-wrap gap-2 pt-2 text-xs text-zinc-500 dark:text-zinc-400">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-black/10 px-2 py-0.5 dark:border-white/10"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </Link>
        ))}
      </section>
    </div>
  );
}
