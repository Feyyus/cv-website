import Link from "next/link";
import type { Project } from "@/lib/content";
import { TagList } from "@/components/tag-list";

export function ProjectCard({
  project,
  headingLevel: Heading = "h2",
}: {
  project: Project;
  headingLevel?: "h2" | "h3";
}) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col gap-2 rounded-xl border border-black/10 p-6 transition-colors hover:bg-black/2 dark:border-white/10 dark:hover:bg-white/4"
    >
      <Heading className="text-xl font-semibold group-hover:underline">
        {project.title}
      </Heading>
      <p className="text-zinc-600 dark:text-zinc-400">{project.summary}</p>
      <div className="pt-2">
        <TagList items={project.stack} />
      </div>
    </Link>
  );
}
