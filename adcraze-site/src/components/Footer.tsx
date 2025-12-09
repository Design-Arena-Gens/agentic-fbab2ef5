import Link from "next/link";

const footerLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com" },
  { label: "Instagram", href: "https://www.instagram.com" },
  { label: "hello@adcraze.in", href: "mailto:hello@adcraze.in" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0B0D10]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white/80">Adcraze</p>
          <p className="mt-2 max-w-md text-sm text-slate-400">
            Performance-first marketing partner for Ahmedabad brands hungry for rapid growth.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-5 text-sm text-slate-300">
          {footerLinks.map((link) => (
            <Link key={link.href} href={link.href} className="transition-colors hover:text-white" target="_blank">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
