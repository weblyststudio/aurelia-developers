import { ArrowUpRight } from "lucide-react";
import { Logo } from "./ui";
import { AGENCY, BRAND, NAV_LINKS, waLink } from "@/lib/site";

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
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-2xl text-[11px] leading-relaxed text-mist/80">
            {BRAND.full} — Demo Showcase. All projects, prices, approvals and figures shown are
            illustrative only and do not constitute an offer. Authority names (LDA, CDA, DHA) are
            referenced as examples of regulatory approval and imply no affiliation.
          </p>
          <a
            href={waLink(AGENCY.message, AGENCY.whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-gold/30 px-4 py-2 text-xs text-ivory/70 transition-colors hover:border-gold hover:text-ivory sm:self-auto"
          >
            Built by
            <span className="font-semibold text-gold">{AGENCY.name}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-gold transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
