import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer id="about" className="bg-wood text-white">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8 px-5 py-12 font-serif text-sm leading-[17.5px] font-medium tracking-[0.04em] sm:px-10 md:flex-row md:items-center md:gap-[72px] md:px-[160px] md:py-0 md:min-h-[197px]">
        <ul className="flex shrink-0 flex-row gap-6 md:w-60 md:flex-col md:gap-[17.5px]">
          <li>
            <a href={site.email} className="underline-offset-4 hover:underline">
              Email
            </a>
          </li>
          <li>
            <a href={site.linkedin} className="underline-offset-4 hover:underline">
              Linked In
            </a>
          </li>
        </ul>
        <div className="max-w-[648px] md:py-6">
          <h2 className="sr-only">About Clara</h2>
          {site.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </footer>
  );
}
