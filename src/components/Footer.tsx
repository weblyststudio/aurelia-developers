import { Logo } from "./ui";
import { BRAND, NAV_LINKS } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-obsidian pb-28 pt-14 sm:pb-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-mist">{BRAND.tagline}.</p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-3 text-sm sm:grid-cols-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-ivory/70 transition-colors hover:text-gold">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="gold-hairline my-8 h-px" />
        <p className="text-[11px] leading-relaxed text-mist/80">
          {BRAND.full} — Demo Showcase. All projects, prices, approvals and figures shown are
          illustrative only and do not constitute an offer. Authority names (LDA, CDA, DHA) are
          referenced as examples of regulatory approval and imply no affiliation.
        </p>
      </div>
    </footer>
  );
}
