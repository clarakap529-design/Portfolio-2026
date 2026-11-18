import Image from "next/image";
import { ProjectCard } from "@/components/project-card";
import { SectionLabel } from "@/components/section-label";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { caseStudies, recentWork, site } from "@/content/site";
import profile from "@/assets/profile.jpg";

export default function Home() {
  return (
    <>
      <SiteHeader />

      <div id="top" className="bg-stone">
        <section className="mx-auto flex max-w-[1280px] flex-col items-start gap-8 px-5 pt-6 pb-14 sm:px-10 md:flex-row md:items-center md:gap-16 md:px-[120px] md:pt-6 md:pb-12">
          <Image
            src={profile}
            alt="Portrait of Clara smiling outdoors"
            priority
            className="size-40 shrink-0 rounded-full object-cover sm:size-52 md:size-[266px]"
          />
          <div className="flex flex-col gap-3 md:py-[72px]">
            <h1 className="max-w-[627px] font-serif text-[28px] leading-[1.25] font-normal text-black sm:text-4xl sm:leading-[45px]">
              Hi, my name is Clara.
              <br />I <strong className="font-bold">untangle</strong> complex
              systems, then <strong className="font-bold">design</strong> what
              they become.
            </h1>
            <p className="font-serif text-lg leading-[1.25] text-black sm:text-xl xl:whitespace-nowrap">
              {site.role}
            </p>
          </div>
        </section>
      </div>

      <main className="flex flex-1 flex-col gap-12 py-10 sm:gap-[72px]">
        <section aria-labelledby="work" className="flex flex-col gap-12 sm:gap-[72px]">
          <SectionLabel id="work">Recent Work:</SectionLabel>
          {recentWork.map((project) => (
            <div key={project.title} className="mx-auto w-full max-w-[1280px] px-5 sm:px-10 lg:px-20">
              <ProjectCard project={project} />
            </div>
          ))}
        </section>

        <section aria-labelledby="case-studies" className="flex flex-col gap-12 sm:gap-[72px]">
          <SectionLabel id="case-studies">Case Studies</SectionLabel>
          <div className="mx-auto grid w-full max-w-[1280px] gap-12 px-5 sm:px-10 md:grid-cols-2 md:gap-10 lg:px-20">
            {caseStudies.map((project) => (
              <ProjectCard key={project.title} project={project} size="compact" />
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
