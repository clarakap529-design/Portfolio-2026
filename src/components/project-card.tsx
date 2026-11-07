import { buttonVariants } from "@/components/ui/button";
import type { Project } from "@/content/site";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  project: Project;
  size?: "feature" | "compact";
};

export function ProjectCard({ project, size = "feature" }: ProjectCardProps) {
  const isFeature = size === "feature";

  return (
    <article className="flex flex-col">
      <a
        href={project.href}
        aria-label={`View ${project.title}`}
        className={cn(
          "group relative block overflow-hidden rounded-[4px] transition-[filter] hover:brightness-[0.97] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
          project.tone === "stone" ? "bg-stone-card" : "bg-pale",
          isFeature ? "aspect-[3/2] sm:aspect-[1120/451]" : "aspect-[3/2]",
        )}
      >
        {project.image ? (
          // eslint-disable-next-line @next/next/no-img-element -- static export serves files from /public as-is
          <img
            src={`${process.env.NEXT_PUBLIC_BASE_PATH}${project.image}`}
            alt=""
            className={cn(
              "absolute top-[7%] left-1/2 w-[86%] -translate-x-1/2 rounded-[8px] shadow-[0_4px_16px_rgba(0,0,0,0.12)] transition-transform duration-500 group-hover:-translate-y-1",
              isFeature && "sm:w-[72%]",
            )}
          />
        ) : null}
      </a>

      <div
        className={cn(
          "flex flex-col items-start gap-3 py-4",
          isFeature && "max-w-[900px]",
        )}
      >
        <h1 className="font-serif text-2xl leading-[30px] font-bold tracking-[0.04em] text-ink">
          {project.title}
        </h1>
        <p className="text-base leading-[1.45] font-medium tracking-[-0.005em] text-muted-foreground sm:text-lg">
          {project.summary}
        </p>
        <ul aria-label="Tags" className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-[4px] bg-pale px-3 py-1 font-mono text-sm leading-5 font-medium tracking-[-0.02em] text-olive"
            >
              {tag}
            </li>
          ))}
        </ul>
        <a
          href={project.href}
          className={cn(
            buttonVariants(),
            "h-auto rounded-xl bg-olive px-4 py-2 font-serif text-sm leading-5 font-bold hover:bg-olive/90",
          )}
        >
          View
          <span className="sr-only"> {project.title}</span>
        </a>
      </div>
    </article>
  );
}
