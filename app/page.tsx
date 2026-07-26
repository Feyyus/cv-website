import Link from "next/link";
import { content } from "@/lib/content";
import { SectionHeading } from "@/components/section-heading";
import { ProjectCard } from "@/components/project-card";
import { SceneMount } from "@/components/scene/scene-mount";

export default function Home() {
  const { site, projects } = content;

  return (
    <>
      <SceneMount />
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
          <SectionHeading>Проект</SectionHeading>
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} headingLevel="h3" />
          ))}
        </section>
      </div>
    </>
  );
}
