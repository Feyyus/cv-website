import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { content } from "@/lib/content";

export function generateStaticParams() {
  return content.projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata(
  props: PageProps<"/projects/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = content.projects.find((p) => p.slug === slug);

  return { title: project?.title ?? "Проект" };
}

export default async function ProjectPage(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  const project = content.projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">{project.title}</h1>
      <p className="max-w-xl leading-relaxed text-zinc-700 dark:text-zinc-300">
        {project.description}
      </p>
      <ul className="flex flex-wrap gap-2 text-xs text-zinc-500 dark:text-zinc-400">
        {project.stack.map((tech) => (
          <li
            key={tech}
            className="rounded-full border border-black/10 px-2 py-0.5 dark:border-white/10"
          >
            {tech}
          </li>
        ))}
      </ul>
    </div>
  );
}
