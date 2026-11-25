// Edit this file to change the words, links, and projects on the site.
// Leave a link as "#" until you have a real destination for it.

export const site = {
  name: "Clara K.",
  title: "Clara K. — Principal UX Designer",
  description:
    "Principal UX Designer for enterprise reporting, analytics, and security. I untangle complex systems, then design what they become.",
  role: "Principal UX Designer | Enterprise, Reporting, Analytics & Security.",
  email: "#",
  linkedin: "#",
  about: [
    "Hi, thanks for visiting. I have 12+ years crafting enterprise UX, most recently designing AI-driven products at scale. I’m a strong advocate for human-centered AI — technology that amplifies human judgment, not replaces it.",
    "I’m actively building my AI fluency: using Lovable as part of my design workflow, and expanding into Cursor to build things like a chart-generating Figma plugin and this portfolio site.",
  ],
};

/** The words on a project's details page. Images reuse the project's `image` until you add more. */
export type ProjectDetails = {
  meta: { label: string; value: string }[];
  challenge: { heading: string; body: string[] };
  process: { heading: string; intro: string; steps: { title: string; body: string }[] };
  highlights: { heading: string; intro: string; captions: [string, string] };
  outcome: {
    heading: string;
    body: string;
    stats: { value: string; label: string }[];
    quote: { text: string; attribution: string };
  };
};

export type Project = {
  /** The page address: /work/<slug>/. Use lowercase words joined by hyphens. */
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  /** Panel background color behind the image. */
  tone: "pale" | "stone" | "gray";
  /**
   * Optional screenshot in /public, e.g. "/work/security.png". It sits centered near the
   * top of the panel and is cropped by the panel's bottom edge, so a ~3:2 image works best.
   */
  image?: string;
  /** Leave out to show the placeholder details page. */
  details?: ProjectDetails;
};

const placeholderSummary =
  "Call out a feature, benefit, or value of your site, then link to a page where people can learn more about it.";

export const placeholderDetails: ProjectDetails = {
  meta: [
    { label: "Role", value: "Principal UX Designer" },
    { label: "Timeline", value: "6 months · 2025" },
    { label: "Team", value: "2 designers, 6 engineers, 1 PM" },
    { label: "Tools", value: "Figma, Cursor, Lovable" },
  ],
  challenge: {
    heading: "The challenge",
    body: [
      "Describe the problem in a sentence or two. Who was struggling, what were they trying to do, and why did the existing experience get in their way?",
      "Add the business context: what was at stake, what constraints shaped the work, and how you knew it was worth solving.",
    ],
  },
  process: {
    heading: "Process",
    intro: "A short line about how you approached the work and who you brought along.",
    steps: [
      {
        title: "Discover",
        body: "Interviews, audits, and data that showed where the real friction was.",
      },
      {
        title: "Define",
        body: "The principles, flows, and decisions that framed the solution.",
      },
      {
        title: "Deliver",
        body: "Prototypes, testing, and the hand-off that got it shipped.",
      },
    ],
  },
  highlights: {
    heading: "Design highlights",
    intro: "Walk through the key screens and the reasoning behind them.",
    captions: [
      "Caption for a detail view — what to notice and why it matters.",
      "Caption for a second detail — an edge case, state, or interaction.",
    ],
  },
  outcome: {
    heading: "Outcome",
    body: "Summarize what shipped and what changed for people as a result. Close with what you learned or would do next.",
    stats: [
      { value: "40%", label: "Faster task completion" },
      { value: "3×", label: "More weekly active users" },
      { value: "92", label: "System usability score" },
    ],
    quote: {
      text: "A short quote from a customer, stakeholder, or teammate about the impact of the work.",
      attribution: "Name, Title",
    },
  },
};

export const recentWork: Project[] = [
  {
    slug: "security",
    title: "Security",
    summary: placeholderSummary,
    tags: ["Security", "Platform", "Systems"],
    tone: "stone",
  },
  {
    slug: "reporting-analysis",
    title: "Reporting Analysis",
    summary: placeholderSummary,
    tags: ["Agentic", "Reporting"],
    tone: "stone",
  },
  {
    slug: "colors-governance",
    title: "Charts & Standards",
    summary: placeholderSummary,
    tags: ["Charting", "Design Library", "Accessibility"],
    tone: "stone",
    image: "/work/colors-governance.png",
  },
];

export const caseStudies: Project[] = [
  {
    slug: "project-4",
    title: "Security 101",
    summary:
      "Though I was new to the Security pillar, I quickly became the team’s subject matter expert and was asked to level up my peers. Security 101 is the course I built to do it.",
    tags: ["Security", "Platform"],
    tone: "gray",
    image: "/work/project-4.png",
  },
  {
    slug: "project-5",
    title: "project 5",
    summary: placeholderSummary,
    tags: ["Security", "Platform", "Systems"],
    tone: "gray",
  },
];

export const allProjects = [...recentWork, ...caseStudies];

export function projectHref(project: Project) {
  return `/work/${project.slug}/`;
}
