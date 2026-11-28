/* eslint-disable @next/next/no-img-element -- static export serves files from /public as-is */
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LoopingVideo } from "@/components/looping-video";
import { ProjectTags } from "@/components/project-tags";
import { SectionLabel } from "@/components/section-label";
import { projectHref, type Project } from "@/content/site";
import { cn } from "@/lib/utils";

const container = "mx-auto w-full max-w-[1280px] px-5 sm:px-10 lg:px-20";
const narrowContainer = "mx-auto w-full max-w-[1280px] px-5 sm:px-10 lg:px-40";

function asset(file: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH}/work/colors-governance/${file}`;
}

function SectionTitle({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <div className="flex h-16 flex-col justify-center">
      <SectionLabel id={id}>{children}</SectionLabel>
    </div>
  );
}

/** White headline set on the green blob shape. */
function Blob({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex size-[240px] shrink-0 items-center justify-center px-6 py-8 sm:size-[280px]">
      <img src={asset("blob.png")} alt="" className="absolute inset-0 size-full object-contain" />
      <p className="relative text-center font-serif text-lg leading-[22px] font-bold text-white">{children}</p>
    </div>
  );
}

type Screenshot = {
  title: string;
  caption: string;
  file: string;
  width: number;
  height: number;
};

function ScreenshotThumb({ shot, className }: { shot: Screenshot; className?: string }) {
  return (
    <figure className={cn("flex min-w-0 flex-col gap-2 text-center text-black", className)}>
      <p className="font-sans text-sm leading-[1.25] font-medium">{shot.title}</p>
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-white shadow-[0_2px_8px_rgba(31,38,46,0.08),0_1px_4px_rgba(31,38,46,0.12)]">
        <img
          src={asset(shot.file)}
          alt={`${shot.title} chart in ${shot.caption.replace(/^Product examples?:\s*/, "")}`}
          width={shot.width}
          height={shot.height}
          loading="lazy"
          className="absolute inset-0 size-full object-cover object-top"
        />
      </div>
      <figcaption className="font-sans text-xs leading-[1.25]">{shot.caption}</figcaption>
    </figure>
  );
}

const auroraEntryPoints: Screenshot[] = [
  {
    title: "Through report-backed charts",
    caption: "Product examples: Report Writer, Dashboards",
    file: "aurora-report-writer.png",
    width: 2222,
    height: 1994,
  },
  {
    title: "Directly to Aurora",
    caption: "Product examples: Discovery Boards",
    file: "aurora-discovery-boards.png",
    width: 1780,
    height: 1038,
  },
  {
    title: "Charts generated thru Cards Framework",
    caption: "Product examples: Any Hub, Strategic Sourcing",
    file: "aurora-cards-framework.png",
    width: 1920,
    height: 1080,
  },
];

const ownLibraries: Screenshot[] = [
  {
    title: "Highcharts",
    caption: "Product example: Resource Scheduling",
    file: "highcharts-resource-scheduling.png",
    width: 2160,
    height: 1365,
  },
  {
    title: "D3",
    caption: "Product examples: Prism",
    file: "d3-prism.png",
    width: 1440,
    height: 1090,
  },
];

const acquisitionLibraries: Screenshot[] = [
  {
    title: "reCharts",
    caption: "Product examples: Peakon",
    file: "recharts-peakon.png",
    width: 1416,
    height: 876,
  },
  {
    title: "Nivo",
    caption: "Product examples: Vndly",
    file: "nivo-vndly.png",
    width: 1250,
    height: 1899,
  },
  {
    title: "Plotly",
    caption: "Product examples: Sana",
    file: "plotly-sana.png",
    width: 2372,
    height: 2232,
  },
];

/** Subtly hand-drawn rectangle, stretched to fit its container. */
const cardOutline =
  "M14 4C250 2 500 5 750 3S960 4 986 4C994 5 997 10 997 18C996 45 998 80 997 104C997 112 993 116 985 116C750 117 500 115 250 117S40 116 15 116C7 116 3 112 3 104C4 80 2 45 3 18C3 9 7 4 14 4Z";

const influenceSteps = [
  {
    icon: "head-brain-white.svg",
    label: "01 - Pragmatic Idea",
    body: [
      "A unified charting library wasn’t on anyone’s roadmap, but I thought that, at the very least, all our charts could look the same. I also anticipated the problem growing when the design team started preparing for Rising.",
      "Workday’s brand refresh was already underway, so I proposed updating the chart palette as part of it.",
    ],
  },
  {
    icon: "group-white.svg",
    label: "02 - Design Buy-in",
    body: [
      "I had no authority over any of these teams, so I sought out 11 designers to represent acquisitions and product pillars, plus the design system team.",
      "Together we chose the spectrum and diverging palettes, along with the first eight colors for the categorical series.",
    ],
  },
  {
    icon: "accessibility-white.svg",
    label: "03 - Accessibility",
    body: [
      "I brought in our accessibility team early to clarify what we needed to stay WCAG compliant versus what was nice-to-have. For charts, that meant at least a 3:1 contrast ratio for essential graphical elements under Success Criterion 1.4.11 (Non-text Contrast) at Level AA. We also aligned on best practices for interactions, contrast, and styling.",
    ],
  },
];

const outcomeStats = [
  { value: "9+", unit: "teams", label: "Aligned on the new accessible palette, featured in every Rising 2026 demo" },
  { value: "2", unit: "libraries", label: "Official, owned and maintained, with acquisitions migrating over" },
  { value: "1", unit: "palette", label: "Now Workday’s accessible standard for charts" },
];

/* ---------- Usage guidelines flowchart (laid out on a fixed 1130 × 641 canvas) ---------- */

const deliverables = [
  {
    title: "Accessible Color Palette",
    body: "A shared, WCAG-compliant palette that replaced the fragmented color sets across product lines.",
    file: "artifacts/accessible-palette-comparison.png",
    alt: "Side-by-side comparison of the old Aurora color palette and the new accessible color palette, each shown on a bar chart, donut chart, funnel, and line chart. The new palette uses deeper, higher-contrast colors.",
    fullSize: true,
  },
  {
    title: "Style guide",
    body: "One source of truth for chart specs, colors and interactions.",
    file: "artifacts/style-guide.webp",
    alt: "Charting style guide in Figma: typography for bar, donut, funnel, and waterfall charts, plus hover and selected state styles for markers, legends, categories, and axis labels.",
    fullSize: true,
    imageClassName: "object-cover object-left-top origin-top-left [transform:translate(-3.1%,-7.9%)_scale(1.4)]",
  },
  {
    title: "Decision tree",
    body: "Which chart library to use, based on where the data comes from.",
    file: "artifacts/decision-tree.png",
    alt: "Decision tree for choosing a charting library: start from where your data comes from, then the chart you need and the interactions you want, to reach a suggested library.",
    fullSize: true,
    imageClassName: "object-contain scale-[0.88]",
  },
  {
    title: "Figma plugin",
    body: "Generates on-palette charts, so designers stop building them by hand.",
    file: "artifacts/figma-plugin-poster.jpg",
    video: "artifacts/figma-plugin.mp4",
    alt: "Screen recording of the Chart Plugin in Figma: picking a chart type, adjusting measures and axes, and creating an on-palette chart",
    fullSize: false,
  },
];

export function ColorsGovernanceCaseStudy({ next }: { next: Project }) {
  return (
    <main className="flex flex-1 flex-col">
      <section aria-labelledby="overview" className="bg-stone">
        <div className={container}>
          <h1 id="overview" className="font-serif text-[32px] leading-[1.5] font-normal text-black sm:text-[40px]">
            Charts &amp; Standards
          </h1>
        </div>
        <div className={`${container} flex flex-col gap-10 py-10 md:flex-row`}>
          <div className="flex max-w-[800px] flex-1 flex-col gap-5">
            <div className="flex flex-col gap-[26px] font-sans text-base leading-[24px] text-black/70 sm:text-lg sm:leading-[26px]">
              <p>
                For 20 years, Workday&apos;s charts grew across product lines with no owner or plan, and most palettes
                failed accessibility standards. Working in Reporting, a team that maintained one of the charting
                libraries, I recognized this was a platform maintenance risk, not just design debt.
              </p>
              <p>
                I proposed a short-term plan to align on one accessible palette (timed to the brand refresh and Workday
                Rising 2026) and escalated to design leadership, who prioritized library unification as a project.
                Workday products have adopted the palette, and acquisitions are planning to adopt it and migrate to one
                of the two official libraries.
              </p>
            </div>
            <ProjectTags tags={["Charting", "Design Library", "Accessibility"]} />
          </div>
          <dl className="flex shrink-0 flex-col gap-4 border-l border-chestnut pl-6 md:w-[277px]">
            {[
              { label: "Role", value: "Sole designer in Reporting; self-initiated, cross-team effort." },
              {
                label: "Partners",
                value: (
                  <>
                    1 Reporting PM
                    <br />
                    11 peer designers
                    <br />
                    Accessibility Team
                  </>
                ),
              },
              { label: "Product", value: "Reporting, Charting Libraries" },
              { label: "Timeline", value: "Summer-Winter 2025" },
              { label: "Tools", value: "Figma, Lovable" },
            ].map((item) => (
              <div key={item.label} className="flex flex-col gap-1">
                <dt className="font-mono text-xs leading-4 font-medium tracking-[0.08em] text-chestnut uppercase">
                  {item.label}
                </dt>
                <dd className="font-sans text-sm leading-[21px] text-ink">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="context" className="flex flex-col gap-2 pt-4 pb-10">
        <SectionTitle id="context">Discovering the problem</SectionTitle>
        <div className={`${narrowContainer} flex flex-col items-center gap-10 md:flex-row md:gap-16`}>
          <div className="flex-1 font-sans text-sm leading-[22px] text-black">
            <p>
              While working on Report Writer, a 20-year-old custom report builder, I evaluated the usability of its
              chart configuration for a redesign.
            </p>
            <p className="mt-[22px]">
              Besides the clunky and ambiguous UI, I looked closely at Aurora, the legacy charting library behind it,
              and found it fell short.
            </p>
            <ul className="my-[22px] list-disc pl-[21px]">
              <li>Charts were not natively keyboard accessible</li>
              <li>The color palette failed WCAG contrast requirements</li>
              <li>The color palette was never updated with the last 6 brand refreshes</li>
              <li>Chart types were too limited for what product teams needed</li>
              <li>Interactions and drill-tos were too rigid to support variations</li>
            </ul>
            <p>
              I wondered whether that was just our problem, so I audited charts across Workday’s products and
              acquisitions to find out. What I found was a pattern: teams had implemented charting in different
              ways, with different libraries, styles, and interactions.
            </p>
          </div>
          <Blob>
            The loudest and oldest customer complaint was the inaccessible charting color palette.
          </Blob>
        </div>
      </section>

      <section aria-labelledby="friction" className="flex flex-col gap-2 pt-4 pb-10">
        <SectionTitle id="friction">Organizational Friction</SectionTitle>
        <div className={`${container} flex flex-col gap-14 font-sans text-sm text-black`}>
          <div className="flex flex-col gap-6">
            <p>
              I took what I’d found to my Reporting PM, and we started to dig into the{" "}
              <em className="font-medium">why.</em>
            </p>
            <div className="flex flex-col gap-1">
              <p className="text-base font-bold">
                1. Product teams can access the Aurora library 3 different ways
              </p>
              <p>
                There was not standardized access or implementation guideline in using Workday&apos;s official
                Aurora charting library
              </p>
            </div>
            <div className="grid gap-x-8 gap-y-10 md:grid-cols-3">
              {auroraEntryPoints.map((shot) => (
                <ScreenshotThumb key={shot.file} shot={shot} />
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <p className="text-base font-bold">
                2. Products with too many options stalled out in their decision
              </p>
              <p>
                Teams not using report-backed charts or the Cards Framework were free to point their APIs at
                whatever library they wanted. Many didn’t want to{" "}
                <em className="font-semibold">pay for a license or maintain a bespoke library,</em> so they
                stalled in decision paralysis or waited for an easier option to appear.
              </p>
            </div>
            <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 md:grid-cols-[repeat(2,calc((100%-64px)/3))] md:justify-center">
              {ownLibraries.map((shot) => (
                <ScreenshotThumb key={shot.file} shot={shot} />
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <p className="text-base font-bold">
                3. Acquisitions brought their own charting libraries
              </p>
              <p>
                Each came with entrenched libraries, unique brand colors, and interaction patterns. Customers moving
                between products saw the same data styled and behaving differently, which made Workday feel
                like a fragmented, disjointed experience.
              </p>
            </div>
            <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 md:grid-cols-3">
              {acquisitionLibraries.map((shot) => (
                <ScreenshotThumb key={shot.file} shot={shot} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="influence" className="flex flex-col gap-2 pt-4 pb-10">
        <SectionTitle id="influence">Influence without Authority</SectionTitle>
        <ol className={`${container} flex flex-col gap-6 py-4`}>
          {influenceSteps.map((step, i) => (
            <li
              key={step.icon}
              className="relative mx-auto flex w-full max-w-[880px] flex-col items-start gap-5 px-8 py-7 sm:flex-row sm:gap-8 sm:px-10"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 1000 120"
                preserveAspectRatio="none"
                className={cn(
                  "absolute inset-0 size-full overflow-visible fill-white stroke-[#cfc5ae]",
                  i % 2 === 1 && "-scale-x-100",
                )}
              >
                <path vectorEffect="non-scaling-stroke" strokeWidth={2} d={cardOutline} />
              </svg>
              <div className="relative flex size-20 shrink-0 items-center justify-center">
                <img
                  src={asset(`icons/circle-${i + 1}.png`)}
                  alt=""
                  className="absolute inset-0 size-full object-contain"
                />
                <img
                  src={asset(`icons/${step.icon}`)}
                  alt=""
                  width={56}
                  height={56}
                  className="relative size-14"
                />
              </div>
              <div className="relative flex w-full flex-col gap-4 text-black">
                <p className="font-serif text-lg leading-[22px] text-chestnut">{step.label}</p>
                <div className="flex flex-col gap-[22px] font-sans text-sm leading-[22px]">
                  {step.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="tools" className="bg-pale py-4">
        <div className={`${container} flex flex-col gap-3`}>
          <h2 id="tools" className="font-serif text-2xl font-medium tracking-[0.04em] text-ink">
            TOOLS
          </h2>
          <p className="max-w-[1072px] font-sans text-sm leading-[22px] text-black">
            I built internal tools to take the guesswork out of choosing colors. They let us compare palettes side
            by side on common chart types, simulate color blindness, and automate the charts we used to build by
            hand in Figma.
          </p>
          <div className="mx-auto w-full max-w-[520px] py-6">
            <LoopingVideo
              src={asset("chart-preview.mp4")}
              poster={asset("chart-preview-poster.jpg")}
              label="Screen recording of the Lovable chart preview tool, adding measures to donut, column, and line charts and simulating color blindness on them"
              width={1040}
              height={956}
              className="h-auto w-full"
            />
          </div>
          <div className="relative px-8 py-5">
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 120"
              preserveAspectRatio="none"
              className="absolute inset-0 size-full fill-olive"
            >
              <path d={cardOutline} />
            </svg>
            <p className="relative font-sans text-sm leading-[30px] text-white">
              We went through many initial iterations before my design committee agreed that 4–5 colors was the
              sweet spot, but the first two were hard to pick. Each acquisition preferred to start with its own
              brand color, and HCM customers wanted friendly colors while FIN customers wanted “serious” ones. So
              we thought to lead with a neutral, followed by a complementary color, then an accent.
            </p>
          </div>
          <div className="mx-auto w-full max-w-[520px] py-6">
            <LoopingVideo
              src={asset("color-blind-simulator.mp4")}
              poster={asset("color-blind-simulator-poster.jpg")}
              label="Screen recording of the Color Blindness Simulator built in Lovable, switching between color vision deficiencies and editing palette colors"
              width={1040}
              height={1070}
              className="h-auto w-full"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="delivered" className="flex flex-col gap-2 pt-4 pb-10">
        <SectionTitle id="delivered">What I delivered (to the design org)</SectionTitle>
        <div className={`${container} flex flex-col gap-8 py-4 font-sans text-sm text-black`}>
          <p className="max-w-[720px] leading-[22px]">
            With the palette settled, I packaged it so any team could pick the right chart and apply it
            consistently.
          </p>
          <ul className="flex flex-col gap-14">
            {deliverables.map((item) => {
              const media =
                "video" in item && item.video ? (
                  <LoopingVideo
                    src={asset(item.video)}
                    poster={asset(item.file)}
                    label={item.alt}
                    width={1200}
                    height={746}
                    className="aspect-[1080/641] h-auto w-full bg-[#e8f4fc] object-cover object-bottom"
                  />
                ) : (
                  <img
                    src={asset(item.file)}
                    alt={item.alt}
                    width={1080}
                    height={641}
                    loading="lazy"
                    className={cn(
                      "aspect-[1080/641] w-full bg-white",
                      "imageClassName" in item ? item.imageClassName : "object-contain",
                    )}
                  />
                );
              return (
                <li
                  key={item.title}
                  className="grid items-center gap-6 md:grid-cols-[minmax(0,600px)_minmax(0,300px)] md:gap-12"
                >
                  <div className="overflow-hidden border border-[#c5c5c5]">
                    {item.fullSize ? (
                      <a
                        href={asset(item.file)}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open the full-size ${item.title.toLowerCase()} in a new tab`}
                        className="block transition-opacity hover:opacity-85"
                      >
                        {media}
                      </a>
                    ) : (
                      media
                    )}
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-serif text-xl leading-7 text-chestnut">{item.title}</h3>
                    <p className="leading-[22px]">{item.body}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section aria-labelledby="outcome" className="bg-stone py-6">
        <SectionTitle id="outcome">Outcomes</SectionTitle>
        <div className={`${container} flex flex-col gap-12 pb-16`}>
          <div className="flex w-full flex-col gap-4 font-sans text-base leading-[26.4px] text-muted-foreground md:w-2/3">
            <p>
              After I raised the fragmentation issue to design leadership, it became an organizational priority. A
              year later, Workday now has two official charting libraries, each clearly owned and maintained by
              different teams, and acquisitions are encouraged to adopt them or migrate over.
            </p>
            <p>
              The new color palette has become Workday’s alternative accessible color palette option and has been
              adopted across the entire product suite.
            </p>
          </div>
          <dl className="grid gap-8 sm:grid-cols-3 sm:gap-6 lg:gap-10">
            {outcomeStats.map((stat) => (
              <div key={stat.unit} className="flex flex-col gap-1 border-t border-olive pt-4">
                <dt className="font-sans text-sm leading-[19.6px] text-muted-foreground">{stat.label}</dt>
                <dd className="order-first font-serif leading-[40px] font-semibold whitespace-nowrap text-ink">
                  <span className="mr-2 text-[32px]">{stat.value}</span>
                  <span className="text-xl">{stat.unit}</span>
                </dd>
              </div>
            ))}
          </dl>
          <blockquote className="relative px-8 py-5">
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 120"
              preserveAspectRatio="none"
              className="absolute inset-0 size-full fill-chestnut"
            >
              <path d={cardOutline} />
            </svg>
            <p className="relative font-sans text-sm leading-[30px] text-white">
              Looking back, the style guide mattered most as a foundation, not a document. It now underpins
              Workday’s design MCP: designers ask Cursor for a “Workday chart,” and the palette and styling rules I
              wrote shape what comes back. The usage guidelines are still where people start to understand
              report-backed charts.
            </p>
          </blockquote>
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
