/* eslint-disable @next/next/no-img-element -- static export serves files from /public as-is */
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LoopingVideo } from "@/components/looping-video";
import { ProjectMedia } from "@/components/project-media";
import { ProjectTags } from "@/components/project-tags";
import { SectionHeading } from "@/components/section-heading";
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
function Blob({ shape, children }: { shape: 1 | 2 | 3; children: React.ReactNode }) {
  return (
    <div className="relative flex size-[240px] shrink-0 items-center justify-center px-6 py-8 sm:size-[280px]">
      <img src={asset(`blob-${shape}.png`)} alt="" className="absolute inset-0 size-full object-contain" />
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
  /** Where the screenshot sits inside its 245px-tall crop window, as CSS lengths. */
  crop: { width: string; left: string; top: string };
};

function ScreenshotThumb({ shot, className }: { shot: Screenshot; className?: string }) {
  return (
    <figure className={cn("flex min-w-0 flex-col gap-2 text-center text-black", className)}>
      <p className="font-sans text-sm leading-[1.25] font-medium">{shot.title}</p>
      <div className="relative h-[245px] w-full overflow-hidden bg-white shadow-[0_2px_8px_rgba(31,38,46,0.08),0_1px_4px_rgba(31,38,46,0.12)]">
        <img
          src={asset(shot.file)}
          alt={`${shot.title} chart in ${shot.caption.replace(/^Product examples?:\s*/, "")}`}
          width={shot.width}
          height={shot.height}
          loading="lazy"
          className="absolute h-auto max-w-none"
          style={shot.crop}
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
    crop: { width: "117.95%", left: "-2.27%", top: "0px" },
  },
  {
    title: "Directly to Aurora",
    caption: "Product examples: Discovery Boards",
    file: "aurora-discovery-boards.png",
    width: 1780,
    height: 1038,
    crop: { width: "133.8%", left: "-25.28%", top: "-2px" },
  },
  {
    title: "Charts generated thru Cards Framework",
    caption: "Product examples: Any Hub, Strategic Sourcing",
    file: "aurora-cards-framework.png",
    width: 1920,
    height: 1080,
    crop: { width: "127.84%", left: "-22.73%", top: "0px" },
  },
];

const ownLibraries: Screenshot[] = [
  {
    title: "Highcharts",
    caption: "Product example: Resource Scheduling",
    file: "highcharts-resource-scheduling.png",
    width: 2160,
    height: 1365,
    crop: { width: "108.75%", left: "0.1%", top: "5px" },
  },
  {
    title: "D3",
    caption: "Product examples: Prism",
    file: "d3-prism.png",
    width: 1440,
    height: 1090,
    crop: { width: "100.1%", left: "-0.1%", top: "0.5px" },
  },
];

const acquisitionLibraries: Screenshot[] = [
  {
    title: "reCharts",
    caption: "Product examples: Peakon",
    file: "recharts-peakon.png",
    width: 1416,
    height: 876,
    crop: { width: "130.65%", left: "-20.72%", top: "1px" },
  },
  {
    title: "Nivo",
    caption: "Product examples: Vndly",
    file: "nivo-vndly.png",
    width: 1250,
    height: 1899,
    crop: { width: "99.72%", left: "0.28%", top: "-50px" },
  },
  {
    title: "Plotly",
    caption: "Product examples: Sana",
    file: "plotly-sana.png",
    width: 2372,
    height: 2232,
    crop: { width: "98.84%", left: "0px", top: "0px" },
  },
  {
    title: "Highcharts",
    caption: "Product examples: Adaptive Planning",
    file: "highcharts-adaptive-planning.png",
    width: 3060,
    height: 1980,
    crop: { width: "105.78%", left: "-3.18%", top: "0px" },
  },
];

const influenceSteps = [
  {
    icon: "head-brain-white.svg",
    label: "01 - Pragmatic Idea",
    body: [
      "Creating a unified charting library was not on anyone’s roadmap this year, but I thought at the very least all the charts could look the same.",
      "Coincidentally, Workday had a brand refresh underway, which gave me the opportunity to update the color palette under that initiative.",
    ],
  },
  {
    icon: "group-white.svg",
    label: "02 - Design Buy-in",
    body: [
      "I had no authority over any of these teams, so I sought out a designer from each acquisition and pillar to represent their product area.",
      "Together we chose the spectrum and diverging palettes, along with the first eight colors for the categorical series.",
    ],
  },
  {
    icon: "accessibility-white.svg",
    label: "03 - Accessibility",
    body: [
      "I brought in our accessibility team early to clarify what we needed to stay WCAG compliant versus what was nice to have. We also aligned on best practices for interactions, contrast and styling.",
      "I kept them informed throughout, and the work stayed truly collaborative.",
    ],
  },
  {
    icon: "office-tools-white.svg",
    label: "04 - Show, Don’t Tell",
    body: [
      "I needed a way to compare options side by side and take some of the subjectivity out of picking colors, so I built tools in Lovable that showed each palette on real charts.",
      "The tools kept us aligned, made it easy to document decisions, and empowered designers to explore color options on their own.",
    ],
  },
];

const outcomeStats = [
  {
    value: "9+",
    unit: "teams",
    label:
      "team+ aligned on a new accessible color palette, there were featured in all the Rising 2026 demos",
  },
  { value: "2", unit: "libraries", label: "Clearly owned and maintained official Workday libraries" },
  { value: "1", unit: "style guide", label: "1 source of truth for specs" },
  { value: "1", unit: "plugin", label: "Figma plugin" },
];

/* ---------- Usage guidelines flowchart (laid out on a fixed 1130 × 641 canvas) ---------- */

type Arrow = {
  file: string;
  left: number;
  top: number;
  width: number;
  height: number;
  /** How far the SVG's stroke overhangs its box, as a CSS `inset`. */
  inset: string;
  transform?: string;
};

const flowArrows: Arrow[] = [
  { file: "v47.svg", left: 239, top: 89, width: 82, height: 111, inset: "0 -1.83%", transform: "scaleY(-1)" },
  { file: "v66.svg", left: 341, top: 90, width: 84, height: 108, inset: "0 -1.79%" },
  { file: "v67.svg", left: 611, top: 89, width: 64, height: 114, inset: "0 -2.34%", transform: "scaleY(-1)" },
  { file: "v68.svg", left: 725, top: 89, width: 68, height: 114, inset: "0 -2.21%" },
  { file: "v62.svg", left: 816, top: 90, width: 164, height: 112, inset: "0 -0.91%", transform: "scaleX(-1)" },
  { file: "v74.svg", left: 950, top: 89, width: 0, height: 111, inset: "0 -1.5px", transform: "rotate(180deg)" },
  { file: "v49.svg", left: 1009, top: 89, width: 0, height: 112, inset: "0 -1.5px", transform: "rotate(180deg)" },
  { file: "v54.svg", left: 239, top: 239.5, width: 0, height: 204.5, inset: "0 -8.66px" },
  { file: "v45.svg", left: 426, top: 236, width: 0, height: 208, inset: "0 -8.66px" },
  { file: "v46.svg", left: 611, top: 219, width: 0, height: 225, inset: "0 -8.66px" },
  { file: "v70.svg", left: 611, top: 399, width: 150, height: 46, inset: "-3.26% -5.77% 0 0" },
  { file: "v60.svg", left: 793, top: 327, width: 0, height: 117, inset: "0 -8.66px" },
  { file: "v75.svg", left: 825, top: 230, width: 125, height: 214, inset: "0 -1.2% 0 -6.9%" },
  { file: "v63.svg", left: 977, top: 228, width: 0, height: 216, inset: "0 -8.66px" },
  { file: "v50.svg", left: 1009, top: 227, width: 0, height: 217, inset: "0 -8.66px" },
  { file: "group2.svg", left: 239, top: 502, width: 770, height: 40, inset: "0 -1.12%" },
];

const dataSources = [
  { left: 207, width: 260, title: "A “Report definition”.", body: ["Using an existing highly structured", "and formatted tabular data from a Report."] },
  { left: 586, width: 260, title: "A data source.", body: ["Pulling directly from a collection", "of data in a data source."] },
  { left: 901, width: 165, title: "“Somewhere”", body: ["External data or data that", "doesn’t live in OMS"] },
];

const flowColumns = [
  {
    left: 159,
    charts: ["Scatter Plot", "Funnel", "more coming soon"],
    interactions: ["Std Reporting hover tooltips", "Std Reporting on-click details", "Std Reporting drill-down"],
    library: { kind: "RxP Wrapper", name: ["“Data Viz”", "(Highcharts)"] },
  },
  {
    left: 345,
    charts: [
      "Donut",
      "Line",
      "Column: Clustered, Stacked, 100%",
      "Bar: Clustered, Stacked, 100%",
      "Area: Overlaid, Stacked, 100%",
      "Bubble",
      "Waterfall",
      "Heat map",
    ],
    interactions: ["Std Reporting hover tooltips", "Std Reporting on-click details", "Std Reporting drill-down"],
    library: { kind: "GWT Wrapper", name: ["Aurora"] },
  },
  {
    left: 531,
    charts: ["Donut", "Line", "Column: Clustered, Stacked, 100%", "Area: Overlaid, Stacked, 100%", "Bubble", "Scatter plot"],
    interactions: ["Std Aurora hover tooltips", "Std Aurora on-click details", "No drill-down"],
    library: { kind: "Hub’s Card Framework", name: ["Aurora"] },
  },
  {
    left: 713,
    charts: [
      "Trendline",
      "Bar: Clustered, Stacked, 100%, Continuous aspect, Diverging",
      "Waterfall",
      "Heat map",
      "KPI",
      "Pictograph: Vert & Horz, Clustered",
    ],
    interactions: ["Customizable hover tooltips", "Customizable on-click details", "Customizable drill-down"],
    library: { kind: "API", name: ["Aurora"] },
  },
  {
    left: 903,
    intro: "Common charts and...",
    charts: ["Polar Donut", "Pie", "Radial Bar", "Candlestick", "Icicle", "and more..."],
    interactions: ["Customizable hover tooltips", "Customizable on-click details", "Customizable drill-down"],
    library: { kind: "API", name: ["Any bespoke Library"] },
  },
];

const flowRowLabels = [
  { top: 6, text: "Where is your data coming from?" },
  { top: 198, text: "What chart do you want to use?" },
  { top: 454, text: "Desired Interactions" },
  { top: 550, text: "Suggested Library" },
];

function UsageFlowchart() {
  return (
    <div className="-mx-5 overflow-x-auto px-5 sm:-mx-10 sm:px-10 lg:mx-0 lg:px-0">
      <div
        role="img"
        aria-label="Decision tree for choosing a charting library: start from where your data comes from, then the chart you need and the interactions you want, to reach a suggested library."
        className="relative h-[641px] w-[1080px] shrink-0 bg-white font-sans text-black"
      >
        {flowArrows.map((arrow) => (
          <div
            key={arrow.file}
            aria-hidden
            className="absolute"
            style={{
              left: arrow.left,
              top: arrow.top,
              width: arrow.width,
              height: arrow.height,
              transform: arrow.transform,
            }}
          >
            <img src={asset(`flow/${arrow.file}`)} alt="" className="absolute block max-w-none" style={{ inset: arrow.inset }} />
          </div>
        ))}

        {flowRowLabels.map((label) => (
          <p
            key={label.text}
            className="absolute right-[calc(100%-130px)] w-[130px] text-right text-sm leading-[1.25] font-semibold"
            style={{ top: label.top }}
          >
            {label.text}
          </p>
        ))}

        {dataSources.map((source) => (
          <div
            key={source.title}
            className="absolute top-[6px] rounded-[8px] bg-[#eaedf0] px-4 py-3 text-xs leading-[1.25] tracking-[-0.01em]"
            style={{ left: source.left, width: source.width }}
          >
            <p>{source.title}</p>
            <p className="mt-[15px]">
              {source.body.map((line) => (
                <span key={line} className="block whitespace-nowrap">
                  {line}
                </span>
              ))}
            </p>
          </div>
        ))}

        {flowColumns.map((column) => (
          <div key={column.left}>
            <div
              className="absolute top-[198px] w-[160px] rounded-[8px] bg-[#ecfeff] py-2 pr-1 text-xs leading-[1.25]"
              style={{ left: column.left }}
            >
              {column.intro ? <p>{column.intro}</p> : null}
              <ul className="list-disc pl-[18px]">
                {column.charts.map((chart) => (
                  <li key={chart}>{chart}</li>
                ))}
              </ul>
            </div>
            <ul
              className="absolute top-[456px] w-[160px] list-disc pl-[15px] text-[10px] leading-[1.25]"
              style={{ left: column.left }}
            >
              {column.interactions.map((interaction) => (
                <li key={interaction}>{interaction}</li>
              ))}
            </ul>
            <div className="absolute top-[551px] flex w-[160px] flex-col" style={{ left: column.left }}>
              <p className="truncate rounded-t-[2px] bg-[#1f262e] px-1 py-0.5 text-center text-[11px] leading-4 font-bold text-white uppercase">
                {column.library.kind}
              </p>
              <p className="flex h-[54px] flex-col items-center justify-center rounded-b-[8px] border border-[#3b3b3b] bg-white px-4 py-3 text-center text-xs leading-[1.25]">
                {column.library.name.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ColorsGovernanceCaseStudy({ next }: { next: Project }) {
  return (
    <main className="flex flex-1 flex-col">
      <section aria-labelledby="overview" className="bg-stone">
        <div className={container}>
          <h1 id="overview" className="font-serif text-[32px] leading-[1.5] font-normal text-black sm:text-[40px]">
            Charts &amp; Governance
          </h1>
        </div>
        <div className={`${container} flex flex-col gap-10 py-10 md:flex-row`}>
          <div className="flex max-w-[800px] flex-1 flex-col gap-5">
            <div className="flex flex-col gap-[26px] font-sans text-lg leading-[26px] text-black/70 sm:text-xl">
              <p>
                Workday&apos;s data visualization had grown organically across product lines, leaving behind a
                fragmented ecosystem of mismatched styles, conflicting interactions, and no central ownership.
              </p>
              <p>
                As the sole designer on the Reporting team — one of the teams maintaining a charting library — I
                recognized it early on this wasn&apos;t a design debt problem. It was a platform risk.
              </p>
            </div>
            <ProjectTags tags={["Charting", "Design Library", "Accessibility", "Governance"]} />
          </div>
          <dl className="flex shrink-0 flex-col gap-4 border-l border-chestnut pl-6 md:w-[277px]">
            {[
              { label: "Product", value: "Reporting, Charting Libraries" },
              { label: "Timeline", value: "Fall-Winter 2025" },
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
        <SectionTitle id="context">Discovering an issue/context</SectionTitle>
        <div className={`${narrowContainer} flex flex-col items-center gap-10 md:flex-row md:gap-16`}>
          <div className="flex-1 font-sans text-sm leading-[22px] text-black">
            <p>
              I was redesigning Report Writer, a 20-year old custom report builder, when the next feature was
              updating the chart configuration. Besides the clunky and ambiguous ui, I looked closely at Aurora,
              the legacy charting library behind it, and found it <span className="underline">fell short.</span>
            </p>
            <ul className="my-[22px] list-disc pl-[21px]">
              <li>Charts were not natively keyboard accessible</li>
              <li>Color palette was outdated &amp; failed accessibility contracts</li>
              <li>Limited chart types, etc</li>
            </ul>
            <p>
              I wondered whether that was just our problem, so I audited charts across Workday’s products and
              acquisitions to find out. What I found was a pattern: teams had implemented charting in different
              ways, with different libraries, styles, and interactions.
            </p>
          </div>
          <Blob shape={1}>
            The loudest complaint was the color palette, which wasn’t accessible and had been a customer request
            for years.
          </Blob>
        </div>
      </section>

      <section aria-labelledby="friction" className="flex flex-col gap-2 pt-4 pb-10">
        <SectionTitle id="friction">Organizational Friction</SectionTitle>
        <div className={`${container} flex flex-col gap-14 font-sans text-sm text-black`}>
          <div className="flex flex-col gap-6">
            <p>
              I took what I’d found to my Reporting PM, and we started to dig into the{" "}
              <em className="font-medium">why.</em> There are three different ways to access a chart from the
              Aurora library.
            </p>
            <div className="grid gap-x-8 gap-y-10 md:grid-cols-3">
              {auroraEntryPoints.map((shot) => (
                <ScreenshotThumb key={shot.file} shot={shot} />
              ))}
            </div>
          </div>
          <div className="grid items-center gap-x-8 gap-y-10 md:grid-cols-3">
            <p className="leading-[22px]">
              For Workday teams who were not bound to the Aurora library, meant they could choose for their own
              charting library but they often did not want to{" "}
              <em className="font-semibold">own, maintain or pay for it.</em> That often led to decision
              paralysis and calls with me to suggest what library to use.
            </p>
            {ownLibraries.map((shot) => (
              <ScreenshotThumb key={shot.file} shot={shot} />
            ))}
          </div>
          <div className="grid items-center gap-x-8 gap-y-10 sm:grid-cols-2 md:grid-cols-3">
            <p className="leading-[22px] sm:col-span-2 md:col-span-1">
              And acquisitions had their own entrenched charting libraries &amp; unique brand colors &amp;
              interactions.
            </p>
            {acquisitionLibraries.map((shot, i) => (
              <ScreenshotThumb key={shot.file} shot={shot} className={i === 2 ? "md:col-start-2" : undefined} />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="influence" className="flex flex-col gap-2 pt-4 pb-10">
        <SectionTitle id="influence">Influence without Authority</SectionTitle>
        <ol className={`${container} grid gap-10 py-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-16`}>
          {influenceSteps.map((step, i) => (
            <li key={step.icon} className="flex flex-col items-center gap-5">
              <div className="relative flex size-20 items-center justify-center">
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
              <div className="flex w-full flex-col gap-4 text-black">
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
            I needed to build tools that let us preview the colors across common chart types, simulate color blindness, and automate building out the charts we used to make by hand in Figma.
          </p>
          <div className="mx-auto flex w-full max-w-[520px] flex-col gap-14 py-6">
            <LoopingVideo
              src={asset("chart-preview.mp4")}
              poster={asset("chart-preview-poster.jpg")}
              label="Screen recording of the Lovable chart preview tool, adding measures to donut, column, and line charts and simulating color blindness on them"
              width={1040}
              height={956}
              className="h-auto w-full"
            />
            <LoopingVideo
              src={asset("color-blind-simulator.mp4")}
              poster={asset("color-blind-simulator-poster.jpg")}
              label="Screen recording of the Color Blindness Simulator built in Lovable, switching between color vision deficiencies and editing palette colors"
              width={1040}
              height={1070}
              className="h-auto w-full"
            />
          </div>
          <div className="relative mb-4 px-8 py-5">
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 120"
              preserveAspectRatio="none"
              className="absolute inset-0 size-full fill-olive"
            >
              <path d="M18 6C200 0 420 12 620 5S900 2 984 8C996 10 1000 22 998 40C995 70 1000 95 994 108C990 116 978 118 960 116C760 112 560 120 360 114S80 118 22 115C8 114 2 104 3 88C5 60 0 35 4 18C6 10 10 7 18 6Z" />
            </svg>
            <p className="relative font-sans text-sm leading-[30px] text-white">
              We agreed that 4–5 colors was the sweet spot, but the first two were hard to pick. Each acquisition
              preferred to start with its own brand color, and HCM customers wanted friendly colors while FIN
              customers wanted “serious” ones. So we thought to lead with a neutral, followed by a complementary
              color, then an accent.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="guidelines" className="flex flex-col gap-2 pt-4 pb-10">
        <SectionTitle id="guidelines">Usage Guidelines</SectionTitle>
        <div className={`${container} flex flex-col gap-10 py-4`}>
          <p className="font-sans text-sm leading-[22px] text-black/70">Created usage guidelines</p>
          <UsageFlowchart />
        </div>
        <div className={`${narrowContainer} flex flex-col items-center gap-10 md:flex-row md:gap-16`}>
          <p className="flex-1 font-sans text-sm leading-[22px] text-black">BONUS</p>
          <Blob shape={2}>Create style guide &amp; specs in Figma</Blob>
          <Blob shape={3}>Created a figma plug-in to create charts</Blob>
        </div>
      </section>

      <section aria-labelledby="outcome" className="bg-stone py-6">
        <SectionTitle id="outcome-label">And in the end...</SectionTitle>
        <div className={`${container} flex flex-col gap-12 pb-16`}>
          <div className="grid gap-12 md:grid-cols-2">
            <div className="flex flex-col gap-6">
              <SectionHeading id="outcome" number="05" label="Outcome" title="Outcome" />
              <div className="max-w-[418px] font-sans text-base leading-[26.4px] text-muted-foreground">
                <p>
                  I created a shared charting system for Workday: new styling guidelines, plugins, and guidance on
                  which library to use when. Charting still isn’t one library, but it’s no longer unmanaged. There
                  are now three official, maintained options, each with a clear purpose:
                </p>
                <ul className="list-disc pl-6">
                  <li>Reporting library (Highcharts): an updated library for charts backed by reports.</li>
                  <li>
                    IXP charts: ready-made charts that teams can point to directly or use through the Cards
                    Framework.
                  </li>
                  <li>Sana (Plotly): the AI experience keeps its own library, since its charts are generated differently.</li>
                </ul>
                <p>
                  All three follow the same accessible palette and style guidelines, so a chart looks consistent
                  regardless of which one produces it. Designers and developers now have a documented way to
                  choose, instead of each team deciding alone.
                </p>
              </div>
            </div>
            <figure className="flex h-fit flex-col gap-3 border-l border-olive pl-6">
              <blockquote className="font-serif text-xl leading-[1.45] text-ink sm:text-2xl">
                I see three libraries as a stopgap, not the end state. The deeper question is where a chart’s data
                comes from and whether the chart is saved. A chart built in Report Writer and the same chart in
                Workday should be identical, while a chart generated by an AI tool may legitimately differ. Until
                teams can answer how charts are generated and persisted, ownership will stay split. That’s the next
                problem I’d want to solve.
              </blockquote>
              <figcaption className="font-mono text-xs font-medium tracking-[0.08em] text-olive uppercase">
                Name, Title
              </figcaption>
            </figure>
          </div>
          <dl className="grid grid-cols-2 gap-8 lg:flex">
            {outcomeStats.map((stat) => (
              <div key={stat.unit} className="flex flex-col gap-1 border-t border-olive pt-4 lg:w-[251px] lg:last:w-[182px]">
                <dt className="font-sans text-sm leading-[19.6px] text-muted-foreground">{stat.label}</dt>
                <dd className="order-first font-serif leading-[48px] font-semibold whitespace-nowrap text-ink">
                  <span className="mr-3 text-[40px] sm:text-[48px]">{stat.value}</span>
                  <span className="text-2xl">{stat.unit}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <nav aria-label="Next project" className="py-10">
        <div className={`${container} flex justify-end`}>
          <Link
            href={projectHref(next)}
            className="group flex w-full items-center gap-6 rounded-[4px] border border-black/10 px-4 py-2 transition-colors hover:bg-gray-01 sm:w-auto"
          >
            <ProjectMedia image={next.image} tone={next.tone} className="aspect-[3/2] w-32 shrink-0 sm:w-64" />
            <div className="flex flex-1 flex-col gap-2 sm:w-[133px] sm:flex-none">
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
