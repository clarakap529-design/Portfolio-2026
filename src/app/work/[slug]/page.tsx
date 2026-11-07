import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ProjectMedia } from "@/components/project-media";
import { ProjectTags } from "@/components/project-tags";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { allProjects, placeholderDetails, projectHref, site } from "@/content/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return allProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = allProjects.find((p) => p.slug === slug);
  return project ? { title: `${project.title} — ${site.name}`, description: project.summary } : {};
}

const container = "mx-auto w-full max-w-[1280px] px-5 sm:px-10 lg:px-20";

function SectionHeading({
  id,
  number,
  label,
  title,
}: {
  id: string;
  number: string;
  label: string;
  title: string;
}) {
  return (
    <div className="flex flex-col gap-3">
      <p className="flex items-center gap-3 font-mono text-xs font-medium tracking-[0.08em] text-olive uppercase">
        <span>{number}</span>
        <span aria-hidden className="h-px w-8 bg-olive/40" />
        <span>{label}</span>
      </p>
      <h2 id={id} className="font-serif text-[28px] leading-[1.2] font-semibold text-ink sm:text-[32px]">
        {title}
      </h2>
    </div>
  );
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = allProjects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = allProjects[index];
  const next = allProjects[(index + 1) % allProjects.length];
  const details = project.details ?? placeholderDetails;
  const { challenge, process, highlights, outcome } = details;

  return (
    <>
      <SiteHeader />

      <main className="flex flex-1 flex-col">
        {/* 01 Overview */}
        <section aria-labelledby="overview" className="bg-stone pb-16 sm:pb-24">
          <div className={`${container} flex flex-col gap-10 pt-8 sm:pt-12`}>
            <Link
              href="/#work"
              className="inline-flex w-fit items-center gap-2 font-sans text-sm font-medium text-black/70 underline-offset-4 hover:text-black hover:underline"
            >
              <ArrowLeft aria-hidden className="size-4" />
              All work
            </Link>

            <div className="flex max-w-[860px] flex-col gap-5">
              <ProjectTags tags={project.tags} />
              <h1
                id="overview"
                className="font-serif text-[36px] leading-[1.15] font-normal text-black sm:text-[52px]"
              >
                {project.title}
              </h1>
              <p className="max-w-[680px] font-sans text-lg leading-[1.55] text-black/70">
                {project.summary}
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-black/10 pt-6 md:grid-cols-4">
              {details.meta.map((item) => (
                <div key={item.label} className="flex flex-col gap-1">
                  <dt className="font-mono text-xs font-medium tracking-[0.08em] text-olive uppercase">
                    {item.label}
                  </dt>
                  <dd className="font-sans text-sm leading-[1.5] text-ink">{item.value}</dd>
                </div>
              ))}
            </dl>

            <ProjectMedia
              image={project.image}
              tone="gray"
              className="aspect-[3/2] sm:aspect-[16/8]"
              imageWidth="w-[86%] sm:w-[72%]"
              placeholderLabel="Hero image"
            />
          </div>
        </section>

        {/* 02 Challenge */}
        <section aria-labelledby="challenge" className="py-16 sm:py-24">
          <div className={`${container} grid items-center gap-10 md:grid-cols-12 md:gap-16`}>
            <div className="flex flex-col gap-6 md:col-span-5">
              <SectionHeading id="challenge" number="02" label="Challenge" title={challenge.heading} />
              {challenge.body.map((paragraph) => (
                <p key={paragraph} className="font-sans text-base leading-[1.65] text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </div>
            <ProjectMedia
              tone="pale"
              className="aspect-[4/3] md:col-span-7"
              placeholderLabel="Context image"
            />
          </div>
        </section>

        {/* 03 Process */}
        <section aria-labelledby="process" className="border-y border-black/5 bg-gray-01 py-16 sm:py-24">
          <div className={`${container} flex flex-col gap-12`}>
            <div className="flex max-w-[680px] flex-col gap-4">
              <SectionHeading id="process" number="03" label="Process" title={process.heading} />
              <p className="font-sans text-base leading-[1.65] text-muted-foreground">{process.intro}</p>
            </div>
            <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
              {process.steps.map((step, i) => (
                <li key={step.title} className="flex flex-col gap-4">
                  <ProjectMedia tone="gray" className="aspect-[4/3]" placeholderLabel={`Step ${i + 1} image`} />
                  <p className="font-mono text-xs font-medium tracking-[0.08em] text-olive uppercase">
                    Step {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="font-sans text-xl leading-7 font-semibold text-ink">{step.title}</h3>
                  <p className="font-sans text-sm leading-[1.6] text-muted-foreground">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 04 Highlights */}
        <section aria-labelledby="highlights" className="py-16 sm:py-24">
          <div className={`${container} flex flex-col gap-10`}>
            <div className="flex max-w-[680px] flex-col gap-4">
              <SectionHeading id="highlights" number="04" label="Highlights" title={highlights.heading} />
              <p className="font-sans text-base leading-[1.65] text-muted-foreground">{highlights.intro}</p>
            </div>
            <ProjectMedia
              image={project.image}
              tone="stone"
              className="aspect-[3/2] sm:aspect-[16/9]"
              imageWidth="w-[86%] sm:w-[80%]"
              placeholderLabel="Key screen"
            />
            <div className="grid gap-10 md:grid-cols-2 md:gap-8">
              {highlights.captions.map((caption, i) => (
                <figure key={caption} className="flex flex-col gap-3">
                  <ProjectMedia tone="pale" className="aspect-[4/3]" placeholderLabel={`Detail ${i + 1}`} />
                  <figcaption className="font-sans text-sm leading-[1.6] text-muted-foreground">
                    {caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 05 Outcome */}
        <section aria-labelledby="outcome" className="bg-stone py-16 sm:py-24">
          <div className={`${container} grid gap-12 md:grid-cols-12 md:gap-16`}>
            <div className="flex flex-col gap-6 md:col-span-5">
              <SectionHeading id="outcome" number="05" label="Outcome" title={outcome.heading} />
              <p className="font-sans text-base leading-[1.65] text-muted-foreground">{outcome.body}</p>
            </div>
            <div className="flex flex-col gap-10 md:col-span-7">
              <dl className="grid grid-cols-3 gap-4 sm:gap-8">
                {outcome.stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col gap-1 border-t-2 border-olive pt-4">
                    <dt className="font-sans text-xs leading-[1.4] text-muted-foreground sm:text-sm">
                      {stat.label}
                    </dt>
                    <dd className="order-first font-serif text-[32px] leading-none font-semibold text-ink sm:text-[48px]">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <figure className="flex flex-col gap-3 border-l-2 border-olive pl-6">
                <blockquote className="font-serif text-xl leading-[1.45] text-ink sm:text-2xl">
                  “{outcome.quote.text}”
                </blockquote>
                <figcaption className="font-mono text-xs font-medium tracking-[0.08em] text-olive uppercase">
                  {outcome.quote.attribution}
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <nav aria-label="Next project" className="py-16 sm:py-20">
          <div className={container}>
            <Link
              href={projectHref(next)}
              className="group flex flex-col gap-6 rounded-[4px] border border-black/10 p-6 transition-colors hover:bg-gray-01 sm:flex-row sm:items-center sm:p-8"
            >
              <ProjectMedia
                image={next.image}
                tone={next.tone}
                className="aspect-[3/2] w-full shrink-0 sm:w-64"
              />
              <div className="flex flex-1 flex-col gap-2">
                <p className="font-mono text-xs font-medium tracking-[0.08em] text-olive uppercase">
                  Next project
                </p>
                <p className="font-sans text-xl leading-7 font-semibold text-ink">{next.title}</p>
                <p className="font-sans text-sm leading-[1.5] text-muted-foreground">{next.summary}</p>
              </div>
              <ArrowRight
                aria-hidden
                className="size-6 shrink-0 text-olive transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </nav>
      </main>

      <SiteFooter />
    </>
  );
}
