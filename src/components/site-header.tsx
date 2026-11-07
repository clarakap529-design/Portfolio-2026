import Link from "next/link";
import { site } from "@/content/site";

const navLinks = [
  { label: site.name, href: "/" },
  { label: "Work", href: "/#work" },
  { label: "About", href: "#about" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full bg-stone">
      <nav
        aria-label="Main"
        className="mx-auto flex h-[72px] w-full max-w-[1280px] items-center gap-6 px-5 sm:gap-[39px] sm:px-10 lg:px-20"
      >
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="font-serif text-sm leading-[17px] font-medium text-black underline-offset-4 hover:underline"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
