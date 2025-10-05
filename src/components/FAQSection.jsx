function FAQSection() {
  return (
    <section
      id="faq"
      className="space-y-6 rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-950/80 via-slate-900/45 to-indigo-950/60 p-6 sm:p-8 animate-fade-up animation-delay-400"
    >
      <div className="space-y-2">
        <h2 className="text-lg font-semibold text-white">FAQ</h2>
        <p className="text-sm text-slate-400">
          Answers to common questions so you know what to expect before we kick things off.
        </p>
      </div>
      <dl className="space-y-4 divide-y divide-slate-800/60">
        <div className="pt-4 first:pt-0">
          <dt className="text-sm font-semibold text-white">How do you communicate during projects?</dt>
          <dd className="mt-2 text-sm text-slate-300">
            I adapt to your team’s workflow—Slack for day-to-day updates, async docs for planning, and scheduled calls for milestones. You’ll always know what’s happening next.
          </dd>
        </div>
        <div className="pt-4">
          <dt className="text-sm font-semibold text-white">What timelines should we expect?</dt>
          <dd className="mt-2 text-sm text-slate-300">
            Discovery sets the schedule, but most small-to-medium builds ship within 4–8 weeks. You get a shared roadmap with checkpoints so we can adjust together.
          </dd>
        </div>
        <div className="pt-4">
          <dt className="text-sm font-semibold text-white">Do you include revisions or ongoing support?</dt>
          <dd className="mt-2 text-sm text-slate-300">
            Yes—each engagement includes iteration cycles, and I offer retainers for continued feature work, maintenance, or developer enablement post-launch.
          </dd>
        </div>
        <div className="pt-4">
          <dt className="text-sm font-semibold text-white">How do payments work?</dt>
          <dd className="mt-2 text-sm text-slate-300">
            For fixed-scope projects, payments are milestone-based (typically 40/40/20). Hourly or retainer engagements are billed monthly with detailed summaries.
          </dd>
        </div>
      </dl>
    </section>
  )
}

export default FAQSection
