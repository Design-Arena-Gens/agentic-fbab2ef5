import type { Metadata } from "next";
import { ButtonLink } from "../../components/ButtonLink";

const services = [
  {
    title: "Paid Social Command Center",
    description:
      "Meta + Instagram ads engineered to hijack attention and convert emotional buyers with creative built for Indian scroll habits.",
    outcomes: ["Offer breakdown testing", "Audience heat-mapping", "Daily creative refresh"],
  },
  {
    title: "Full-Funnel Search & Local",
    description:
      "Capture ready-to-buy demand on Google and YouTube while dominating Maps packs across Ahmedabad neighborhoods.",
    outcomes: ["Intent pyramid keyword strategy", "Smart bidding triggers", "Call tracking + IVR syncing"],
  },
  {
    title: "Conversion Analytics & Automation",
    description:
      "Analytics that tie spend to sales with CRM stitching, marketing automation, and revenue dashboards founders actually read.",
    outcomes: ["Attribution plumbing", "Lifecycle email + WhatsApp automations", "Pipeline impact scorecard"],
  },
  {
    title: "Velocity SEO Sprints",
    description:
      "Technical hygiene and content crafted to rank fast, win local SERPs, and feed retargeting pools with high-intent visitors.",
    outcomes: ["Opportunity gap analysis", "Content velocity roadmap", "Authority partnerships"],
  },
];

export const metadata: Metadata = {
  title: "Services",
  description:
    "Sprint-based performance marketing services covering social, search, SEO, and automation for Ahmedabad brands.",
};

export default function ServicesPage() {
  return (
    <div className="space-y-16 text-slate-100">
      <section className="max-w-3xl space-y-4">
        <p className="text-xs uppercase tracking-[0.35em] text-emerald-200/80">Services</p>
        <h1 className="text-4xl font-semibold text-white">Four sprints to unlock revenue faster than legacy retainers.</h1>
        <p className="text-base leading-relaxed text-slate-300">
          Each sprint is a focused, 30-day engagement designed to install the systems that move money. We run lean, iterate brutally,
          and report like operators, not account managers.
        </p>
      </section>

      <section className="grid gap-8 md:grid-cols-2">
        {services.map((service) => (
          <article key={service.title} className="glass-card flex h-full flex-col justify-between rounded-3xl p-8">
            <div className="space-y-5">
              <h2 className="text-2xl font-semibold text-white">{service.title}</h2>
              <p className="text-sm leading-relaxed text-slate-300">{service.description}</p>
              <ul className="space-y-3 text-sm text-slate-200">
                {service.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-emerald-400" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6">
              <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Sprint length</p>
              <p className="mt-2 text-sm font-medium text-white">30 days - weekly deep-dives - daily async recaps</p>
            </div>
          </article>
        ))}
      </section>

      <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-10">
        <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-center">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.35em] text-emerald-200">Stacked for ROI</p>
            <h2 className="text-3xl font-semibold text-white">We plug into your team as the performance squad you wish you hired earlier.</h2>
            <p className="text-sm text-slate-300">
              You get operators who obsess over pipeline velocity, creative fatigue, and unit economics. No interns, no bait-and-switch.
            </p>
          </div>
          <div className="space-y-4 rounded-3xl border border-emerald-300/30 bg-emerald-300/10 p-6 text-sm text-slate-100">
            <p>- Kickoff in 72 hours once onboarding form is signed.</p>
            <p>- Shared command center with live dashboards and Loom breakdowns.</p>
            <p>- Revenue protection clauses: if we underdeliver, you keep the assets for free.</p>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <div className="text-sm text-slate-300">
            <p className="font-semibold text-white">Need something custom?</p>
            <p>We build bespoke GTM strike teams for launches and category rebrands.</p>
          </div>
          <ButtonLink href="/contact">Plan your stack</ButtonLink>
        </div>
      </section>
    </div>
  );
}
