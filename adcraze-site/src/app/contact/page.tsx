import type { Metadata } from "next";

const faqs = [
  {
    question: "What happens on the strategy call?",
    answer:
      "We audit your current performance setup, dissect targets, and outline the first 30-day sprint with projected metrics.",
  },
  {
    question: "Do you charge retainers?",
    answer:
      "No. We work on sprint-based engagements with a clearly defined scope, deliverables, and success metrics.",
  },
  {
    question: "How fast can we start?",
    answer:
      "Once we sign off the sprint blueprint, onboarding takes 72 hours. Ads and automations launch inside week one.",
  },
];

export const metadata: Metadata = {
  title: "Book a Growth Call",
  description: "Share your growth goals and book a 30-minute strategy session with the Adcraze founders.",
};

export default function ContactPage() {
  return (
    <div className="space-y-16 text-slate-100">
      <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-5">
          <p className="text-xs uppercase tracking-[0.35em] text-emerald-200/80">Start here</p>
          <h1 className="text-4xl font-semibold text-white">Book a 30-minute growth lab with the founders.</h1>
          <p className="text-base leading-relaxed text-slate-300">
            Complete the quick brief and we will respond within 24 hours with a calendar link. Expect a tactical conversation
            grounded in your numbers, not a fluff pitch.
          </p>
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-sm text-slate-200">
            <p className="font-semibold text-white">What to prepare</p>
            <ul className="mt-3 space-y-2">
              <li className="flex items-start gap-3"><span className="mt-1 h-2 w-2 rounded-full bg-emerald-400" />Latest revenue and CAC targets</li>
              <li className="flex items-start gap-3"><span className="mt-1 h-2 w-2 rounded-full bg-emerald-400" />Links to current ads, landing pages, or dashboards</li>
              <li className="flex items-start gap-3"><span className="mt-1 h-2 w-2 rounded-full bg-emerald-400" />Any non-negotiables around geography, language, or brand guidelines</li>
            </ul>
          </div>
        </div>
        <form className="glass-card grid gap-4 rounded-3xl p-8 text-sm text-slate-200" action="https://formspree.io/f/mayzkbqz" method="POST">
          <div className="grid gap-2">
            <label htmlFor="name" className="text-xs uppercase tracking-[0.35em] text-slate-400">Your name</label>
            <input
              id="name"
              name="name"
              required
              className="rounded-xl border border-white/10 bg-[#0F1115] px-4 py-3 text-white focus:border-emerald-400 focus:outline-none"
            />
          </div>
          <div className="grid gap-2">
            <label htmlFor="email" className="text-xs uppercase tracking-[0.35em] text-slate-400">Email</label>
            <input
              id="email"
              type="email"
              name="email"
              required
              className="rounded-xl border border-white/10 bg-[#0F1115] px-4 py-3 text-white focus:border-emerald-400 focus:outline-none"
            />
          </div>
          <div className="grid gap-2">
            <label htmlFor="company" className="text-xs uppercase tracking-[0.35em] text-slate-400">Brand / Company</label>
            <input
              id="company"
              name="company"
              className="rounded-xl border border-white/10 bg-[#0F1115] px-4 py-3 text-white focus:border-emerald-400 focus:outline-none"
            />
          </div>
          <div className="grid gap-2">
            <label htmlFor="goal" className="text-xs uppercase tracking-[0.35em] text-slate-400">Primary growth goal</label>
            <textarea
              id="goal"
              name="goal"
              rows={4}
              required
              className="rounded-xl border border-white/10 bg-[#0F1115] px-4 py-3 text-white focus:border-emerald-400 focus:outline-none"
            />
          </div>
          <div className="grid gap-2">
            <label htmlFor="budget" className="text-xs uppercase tracking-[0.35em] text-slate-400">Monthly ad spend</label>
            <select
              id="budget"
              name="budget"
              className="rounded-xl border border-white/10 bg-[#0F1115] px-4 py-3 text-white focus:border-emerald-400 focus:outline-none"
            >
              <option value="Under 1L">Under INR 1L</option>
              <option value="1L-5L">INR 1L - INR 5L</option>
              <option value="5L-10L">INR 5L - INR 10L</option>
              <option value="10L+">INR 10L+</option>
            </select>
          </div>
          <button
            type="submit"
            className="mt-2 inline-flex items-center justify-center rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold tracking-wide text-slate-900 shadow-[0_0_28px_rgba(16,185,129,0.45)] transition hover:bg-emerald-300"
          >
            Submit & request call
          </button>
          <p className="text-xs text-slate-400">
            We reply within 24 hours from Vastral, Ahmedabad. If we are not the right fit, we will point you to someone who is.
          </p>
        </form>
      </section>

      <section className="grid gap-8 md:grid-cols-3">
        {faqs.map((faq) => (
          <article key={faq.question} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
            <p className="text-xs uppercase tracking-[0.35em] text-emerald-200/80">{faq.question}</p>
            <p className="mt-4 text-sm text-slate-300">{faq.answer}</p>
          </article>
        ))}
      </section>

      <section className="rounded-3xl border border-emerald-300/30 bg-emerald-300/10 p-10 text-center md:text-left">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.35em] text-emerald-200">Visit us</p>
          <h2 className="text-3xl font-semibold text-white">Drop by our command center in Vastral.</h2>
          <p className="text-sm text-emerald-50/80">Adcraze HQ - Nr. Vastral Metro, Ahmedabad, Gujarat 382418</p>
          <p className="text-sm text-emerald-50/80">hello@adcraze.in - +91 97234 56789</p>
        </div>
      </section>
    </div>
  );
}
