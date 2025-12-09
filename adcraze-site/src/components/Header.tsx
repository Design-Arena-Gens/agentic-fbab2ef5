'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ButtonLink } from "./ButtonLink";

const navItems = [
  { href: "/services", label: "Services" },
  { href: "/results", label: "Results" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="border-b border-white/10 bg-[#0F1115]/80 backdrop-blur supports-[backdrop-filter]:bg-[#0F1115]/65">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-white">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-emerald-400 text-slate-900 shadow-lg">
            AC
          </span>
          Adcraze
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-300 md:flex">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative transition-colors hover:text-white ${
                  isActive ? "text-white after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:bg-emerald-400" : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="hidden md:block">
          <ButtonLink href="/contact">Book Growth Call</ButtonLink>
        </div>
      </div>
    </header>
  );
}
