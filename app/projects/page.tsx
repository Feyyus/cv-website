import type { Metadata } from "next";
import { content } from "@/lib/content";
import { ProjectCard } from "@/components/project-card";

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
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
