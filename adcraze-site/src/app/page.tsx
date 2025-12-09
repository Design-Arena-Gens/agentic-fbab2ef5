import { ButtonLink } from "../components/ButtonLink";

const sprintSteps = [
  "Audit the entire funnel and isolate leakage",
  "Build a money map aligning offers, creatives, and spend",
  "Launch multi-channel experiments with ruthless daily optimizations",
  "Report clear ROI and scale the winning cells",
];

const performanceMetrics = [
  { label: "Avg. Pipeline Lift", value: "+312%", detail: "Unlocked within first 60 days across local D2C brands." },
  { label: "Acquisition Cost", value: "-42%", detail: "Lowered through ruthless creative refresh and smart bid stacking." },
  { label: "Experiment Velocity", value: "18 tests/mo", detail: "Each grounded in hard numbers, never just gut feel." },
];

const whySwitchReasons = [
  "Full-funnel, multi-channel execution in Ahmedabad, crafted for Gujarat's buying behaviour.",
  "Daily optimizations, not Monday check-ins. We ship loom recaps and dashboards that speak to revenue.",
  "On-call founders who join your war room, because we are still proving ourselves every day.",
];

const numbersWeTrack = [
  { title: "Acquisition Cost Delta", text: "Micro-bid adjustments and creative fatigue alerts keep CAC trending down." },
  { title: "Offer-to-Lead Velocity", text: "Every sprint ends with a debrief on which hooks and offers punched above weight." },
  { title: "Attribution Confidence", text: "We stitch Meta, Google, and CRM data to prove profit, not just click volume." },
];

export default function Home() {
  return (
    <div className="space-y-20 text-slate-100">
      <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-8">
          <p className="text-sm font-semibold uppercase tracking-[0.45em] text-emerald-300/80">
            Performance Marketing - Ahmedabad
          </p>
          <h1 className="text-balance text-4xl font-semibold leading-tight text-white md:text-5xl lg:text-6xl">
            Hungry for every click to convert. We build acquisition engines that ship ROI, not vanity metrics.
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-slate-300">
            Adcraze is the performance partner for ambitious founders who are done waiting for sleepy agencies to care. We blend
            social, search, and local domination into launch-ready sprints designed to prove pipeline growth in 30 days or less.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <ButtonLink href="/contact">Book a Growth Call</ButtonLink>
            <ButtonLink href="/services" variant="secondary">
              See Our Sprints
            </ButtonLink>
          </div>
          <div className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 px-5 py-6 backdrop-blur md:flex-row md:items-center md:gap-10">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Headline win</p>
              <p className="mt-2 text-2xl font-semibold text-white">4.6x ROAS on hyperlocal launch within 21 days.</p>
            </div>
            <div className="hidden h-12 w-px bg-white/10 md:block" />
            <p className="max-w-sm text-sm text-slate-300">
              We built the inbound funnel, rewired the paid mix, and armed sales with conversion-ready leads. Your turn?
            </p>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-8">
          <div className="absolute -left-28 top-16 h-72 w-72 rounded-full bg-emerald-400/30 blur-3xl" />
          <div className="absolute -right-20 top-32 h-60 w-60 rounded-full bg-indigo-500/30 blur-3xl" />
          <div className="relative space-y-6">
            <h2 className="text-sm font-semibold uppercase tracking-[0.45em] text-emerald-200/90">The Adcraze Sprint</h2>
            <ol className="space-y-5 text-sm text-slate-200">
              {sprintSteps.map((item, index) => (
                <li key={item} className="flex items-start gap-4">
                  <span className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-emerald-300">
                    {index + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
            <div className="rounded-2xl border border-emerald-300/40 bg-emerald-300/10 p-4 text-xs uppercase tracking-[0.3em] text-emerald-200">
              Zero retainers. Zero excuses. Just sprint-based growth.
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {performanceMetrics.map((metric) => (
          <div key={metric.label} className="glass-card rounded-3xl p-6">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-400">{metric.label}</p>
            <p className="mt-4 text-3xl font-semibold text-white">{metric.value}</p>
            <p className="mt-2 text-sm text-slate-300">{metric.detail}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-5">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300/80">Why founders switch</p>
          <h2 className="text-3xl font-semibold text-white md:text-4xl">We built Adcraze because complacent agencies stopped fighting for the close.</h2>
          <p className="text-base leading-relaxed text-slate-300">
            Every client we meet is frustrated. Campaigns run on autopilot. Dashboards packed with fluff. So we threw out retainers and
            built a sprint model anchored in accountability. We obsess over the boring stuff: conversion math, offer sequencing,
            attribution plumbing, so you can obsess over product and customers.
          </p>
          <div className="grid gap-4 text-sm text-slate-200">
            {whySwitchReasons.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-6 rounded-3xl border border-white/10 bg-white/[0.04] p-8">
          <h3 className="text-lg font-semibold text-white">The numbers we track, daily</h3>
          <div className="space-y-5 text-sm text-slate-200">
            {numbersWeTrack.map((item) => (
              <div key={item.title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{item.title}</p>
                <p className="mt-2 text-sm text-slate-200">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-emerald-300/30 bg-emerald-300/10 p-10 text-center md:text-left">
        <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-center">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.35em] text-emerald-200">Founder Pledge</p>
            <h2 className="text-3xl font-semibold text-white">
              &ldquo;We will earn our keep in the first sprint, or we walk away.&rdquo;
            </h2>
            <p className="text-sm text-emerald-50/80">
              You get a 30-day growth sprint with a pipeline impact scorecard. If we do not earn your confidence, you keep the
              blueprint and the assets. No retainers. No lock-ins.
            </p>
          </div>
          <div className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-white/10 bg-[#10141d]/70 p-6">
            <p className="text-sm uppercase tracking-[0.35em] text-emerald-200">Ready to act?</p>
            <p className="text-lg font-semibold text-white">Let&apos;s plan your launch sprint.</p>
            <ButtonLink href="/contact">Fill the 3-minute brief</ButtonLink>
          </div>
        </div>
      </section>
    </div>
  );
}
