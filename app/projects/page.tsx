import type { Metadata } from "next";
import Link from "next/link";
import { content } from "@/lib/content";

export const metadata: Metadata = {
  title: "Проекты",
};

export default function ProjectsPage() {
  const { projects } = content;

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Проекты</h1>
      <div className="flex flex-col gap-4">
        {projects.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="group flex flex-col gap-2 rounded-xl border border-black/10 p-6 transition-colors hover:bg-black/2 dark:border-white/10 dark:hover:bg-white/4"
          >
            <h2 className="text-xl font-semibold group-hover:underline">
              {project.title}
            </h2>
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
      </div>
    </div>
  );
}
