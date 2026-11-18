import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BookPreview, type BookPage } from "@/components/book-preview";
import { ProjectTags } from "@/components/project-tags";
import { projectHref, type Project } from "@/content/site";

const container = "mx-auto w-full max-w-[1280px] px-5 sm:px-10 lg:px-20";

function asset(file: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH}/work/security-101/${file}`;
}

const slides = [
  "Primer: the section that introduces Workday security basics",
  "Workday is a secured campus: a hand-drawn city of buildings",
  "Concept: Logan is a manager and needs access to a building, but only for certain floors",
  "Logan's department owns an employee who has a car, and each floor holds different spaces",
  "Logan's security groups control which floors and secured things she can reach",
  "The campus analogy mapped to Workday: security groups, domains, business processes, and secured items",
  "What a security admin needs to assign so Logan can reach the parking spot",
  "Workday is a secured system of record for data",
  "So why is security hard? Assignable roles and security groups",
  "Crash course in domains and business processes",
  "When security matters for UX: a user management screen with masked fields",
  "When security matters for agentic experiences",
];

const pages: BookPage[] = [
  {
    kind: "content",
    label: "Inside cover",
    content: (
      <div className="absolute inset-0 flex flex-col justify-between bg-stone p-[9cqw]">
        <p className="font-mono text-[2.2cqw] tracking-[0.12em] text-olive uppercase">A primer · Workday Security</p>
        <div className="flex flex-col gap-[3cqw]">
          <p className="font-serif text-[8cqw] leading-[1.05] text-ink">Security 101</p>
          <p className="max-w-[80%] font-sans text-[2.8cqw] leading-[1.5] text-black/65">
            A deck I wrote to bring designers and PMs up to speed on how Workday security works, and when it shapes
            the experiences we design.
          </p>
        </div>
        <p className="font-serif text-[2.6cqw] text-chestnut">Turn the page →</p>
      </div>
    ),
  },
  { kind: "image", src: asset("cover.webp"), alt: "Security 101 cover: Introduction to Workday Security for Admins" },
  ...slides.map((alt, i) => ({
    kind: "image" as const,
    src: asset(`slide-${String(i + 1).padStart(2, "0")}.webp`),
    alt,
  })),
];

const spreadCaptions = [
  "Cover",
  "Workday is a secured campus",
  "Who gets in, and where",
  "Security groups, domains & processes",
  "From analogy to system of record",
  "Why security is hard",
  "When security matters for design",
];

export function Security101CaseStudy({ project, next }: { project: Project; next: Project }) {
  return (
    <main className="flex flex-1 flex-col">
      <section aria-labelledby="overview" className="bg-stone">
        <div className={`${container} flex flex-col gap-5 pt-2 pb-10`}>
          <h1 id="overview" className="font-serif text-[32px] leading-[1.5] font-normal text-black sm:text-[40px]">
            {project.title}
          </h1>
          <p className="max-w-[800px] font-sans text-lg leading-[26px] text-black/70 sm:text-xl">{project.summary}</p>
          <ProjectTags tags={project.tags} />
        </div>
      </section>

      <section aria-label="Pages from the deck" className="bg-limestone py-12 sm:py-16">
        <div className={container}>
          <BookPreview pages={pages} spreadCaptions={spreadCaptions} pageAspect={1440 / 1024} />
        </div>
      </section>

      <nav aria-label="Next project" className="py-10">
        <div className={`${container} flex justify-end`}>
          <Link
            href={projectHref(next)}
            className="group flex w-full items-center gap-6 rounded-[4px] border border-black/10 px-6 py-4 transition-colors hover:bg-gray-01 sm:w-auto"
          >
            <div className="flex flex-1 flex-col gap-2 sm:flex-none">
              <p className="font-mono text-xs leading-4 font-medium tracking-[0.08em] text-olive uppercase">
                Next project
              </p>
              <p className="font-sans text-xl leading-7 font-semibold text-ink">{next.title}</p>
            </div>
            <ArrowRight
              aria-hidden
              className="size-6 shrink-0 text-olive transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </nav>
    </main>
  );
}
