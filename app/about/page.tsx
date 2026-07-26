import type { Metadata } from "next";
import { content } from "@/lib/content";

export const metadata: Metadata = {
  title: "Обо мне",
};

export default function AboutPage() {
  const { site, skills, experience, education } = content;

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-16 px-6 py-16">
      <section className="flex flex-col gap-3">
        <h1 className="text-3xl font-semibold tracking-tight">Обо мне</h1>
        <p className="max-w-xl leading-relaxed">{site.bio}</p>
        <p className="max-w-xl leading-relaxed text-zinc-600 dark:text-zinc-400">
          {site.hobbies}
        </p>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-sm font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          Навыки
        </h2>
        <dl className="grid gap-4 sm:grid-cols-2">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category}>
              <dt className="mb-1 font-medium">{category}</dt>
              <dd className="flex flex-wrap gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                {items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-black/10 px-2 py-0.5 dark:border-white/10"
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-sm font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          Опыт
        </h2>
        {experience.map((job) => (
          <div key={`${job.company}-${job.period}`} className="flex flex-col gap-2">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-semibold">
                {job.role} · {job.company}
              </h3>
              <span className="text-sm text-zinc-500 dark:text-zinc-400">
                {job.period}
              </span>
            </div>
            <ul className="list-disc pl-5 leading-relaxed text-zinc-700 dark:text-zinc-300">
              {job.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            <ul className="flex flex-wrap gap-2 text-xs text-zinc-500 dark:text-zinc-400">
              {job.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-black/10 px-2 py-0.5 dark:border-white/10"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-sm font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          Образование
        </h2>
        {education.map((edu) => (
          <div
            key={edu.school}
            className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1"
          >
            <div>
              <h3 className="font-semibold">{edu.school}</h3>
              <p className="text-zinc-600 dark:text-zinc-400">{edu.program}</p>
            </div>
            <span className="text-sm text-zinc-500 dark:text-zinc-400">
              {edu.period}
            </span>
          </div>
        ))}
      </section>
    </div>
  );
}
