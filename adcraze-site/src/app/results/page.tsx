import type { Metadata } from "next";
import { ButtonLink } from "../../components/ButtonLink";

const caseStudies = [
  {
    name: "Hyperlocal Grocer",
    headline: "4.6x ROAS in 21 days",
    narrative:
      "Launched meta + search funnels targeting 5km radii, combined with WhatsApp reorder flows. Daily creative swaps kept CPMs under control while offline conversions synced back into ads manager for ROAS clarity.",
    metrics: ["Cost per lead down 58%", "Average order value up 22%", "76% retention after first purchase"],
  },
  {
    name: "Boutique Fitness Chain",
    headline: "82% occupancy at new studio",
    narrative:
      "Built an urgency driven launch campaign with neighbourhood influencers, Google Local campaigns, and high-converting landing pages. CRM automations nurtured trials into paid memberships in under 48 hours.",
    metrics: ["Lead-to-booking speed 32h", "Ad spend recouped in 9 days", "170+ member waitlist"]
  },
  {
    name: "D2C Ayurveda Brand",
    headline: "3x revenue quarter-on-quarter",
    narrative:
      "Rebuilt offer ladder, introduced creator led content, and scaled winning angles across Meta and YouTube. Search catchment with branded + competitor conquest helped own intent traffic.",
    metrics: ["Blended CAC down 38%", "Repeat purchase rate up 27%", "Top funnel CTR improved 64%"],
  },
];

const proofPoints = [
  {
    title: "Operator-first reporting",
    description:
      "You get a command center showing spend, revenue, payback period, and creative fatigue warnings. No fluff charts, only actions.",
  },
  {
    title: "Rapid experimentation",
    description:
      "18 structured tests per month across creative, audiences, funnels, and offers. Each sprint ships learnings into the next.",
  },
  {
    title: "Creative that sells",
    description:
      "We script, design, and edit thumb-stopping content with Gujarati + Hindi hooks to spark action in under 3 seconds.",
  },
];

export const metadata: Metadata = {
  title: "Results",
  description: "Case studies and performance proof from brands partnering with Adcraze in Ahmedabad.",
};

export default function ResultsPage() {
  return (
    <div className="space-y-16 text-slate-100">
      <section className="max-w-3xl space-y-4">
        <p className="text-xs uppercase tracking-[0.35em] text-emerald-200/80">Results</p>
        <h1 className="text-4xl font-semibold text-white">Outcomes that make our rivals uncomfortable.</h1>
        <p className="text-base leading-relaxed text-slate-300">
          We exist to move revenue needles. Here are the sprints that keep our team restless, and our clients loyal.
        </p>
      </section>

      <section className="grid gap-8">
        {caseStudies.map((study) => (
          <article key={study.name} className="rounded-3xl border border-white/10 bg-white/[0.04] p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-emerald-200">{study.name}</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">{study.headline}</h2>
              </div>
              <div className="rounded-full border border-emerald-200/30 bg-emerald-200/10 px-4 py-1 text-xs uppercase tracking-[0.3em] text-emerald-100">
                Sprint + Scale
              </div>
            </div>
            <div className="mt-6 grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-start">
              <p className="text-sm leading-relaxed text-slate-300">{study.narrative}</p>
              <ul className="space-y-3 text-sm text-slate-100">
                {study.metrics.map((metric) => (
                  <li key={metric} className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    <span>{metric}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {proofPoints.map((proof) => (
          <div key={proof.title} className="glass-card rounded-3xl p-6">
            <p className="text-xs uppercase tracking-[0.35em] text-emerald-200/80">{proof.title}</p>
            <p className="mt-4 text-sm text-slate-300">{proof.description}</p>
          </div>
        ))}
      </section>

      <section className="rounded-3xl border border-emerald-300/30 bg-emerald-300/10 p-10 text-center md:text-left">
        <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr] md:items-center">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.35em] text-emerald-200">Let&apos;s build your case study</p>
            <h2 className="text-3xl font-semibold text-white">We only need one sprint to prove our hunger.</h2>
            <p className="text-sm text-emerald-50/80">
              Share your pipeline goals and we will map the experiments needed to hit them. If we miss, you keep the sprint plan and assets.
            </p>
          </div>
          <div className="flex flex-col items-center gap-4 rounded-3xl border border-white/10 bg-[#10141d]/70 p-6">
            <p className="text-sm uppercase tracking-[0.35em] text-emerald-200">Transparent from day one</p>
            <p className="text-lg font-semibold text-white">Get the scorecard template we use internally.</p>
            <ButtonLink href="/contact">Request the template</ButtonLink>
          </div>
        </div>
      </section>
    </div>
  );
}
