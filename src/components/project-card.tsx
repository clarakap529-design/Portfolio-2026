import Link from "next/link";
import { ProjectMedia } from "@/components/project-media";
import { ProjectTags } from "@/components/project-tags";
import { buttonVariants } from "@/components/ui/button";
import { projectHref, type Project } from "@/content/site";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  project: Project;
  size?: "feature" | "compact";
};

export function ProjectCard({ project, size = "feature" }: ProjectCardProps) {
  const isFeature = size === "feature";
  const href = projectHref(project);

  return (
    <article className="flex flex-col">
      <Link
        href={href}
        aria-label={`View ${project.title}`}
        className="group block rounded-[4px] transition-[filter] hover:brightness-[0.97] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
      >
        <ProjectMedia
          image={project.image}
          tone={project.tone}
          className={isFeature ? "aspect-[3/2] sm:aspect-[1120/451]" : "aspect-[3/2]"}
          imageWidth={isFeature ? "w-[86%] sm:w-[72%]" : "w-[86%]"}
          imageTop={isFeature ? undefined : "top-[18%]"}
        />
      </Link>

      <div
        className={cn(
          "flex flex-col items-start gap-3 py-4",
          isFeature && "max-w-[900px]",
        )}
      >
        <h1 className="font-sans text-xl leading-7 font-semibold text-ink">
          {project.title}
        </h1>
        <p className="font-sans text-sm leading-[1.5] font-normal text-muted-foreground">
          {project.summary}
        </p>
        <ProjectTags tags={project.tags} />
        <Link
          href={href}
          className={cn(
            buttonVariants(),
            "h-auto rounded-xl bg-olive px-4 py-2 font-sans text-sm leading-5 font-medium hover:bg-olive/90",
          )}
        >
          View
          <span className="sr-only"> {project.title}</span>
        </Link>
      </div>
    </article>
  );
}
