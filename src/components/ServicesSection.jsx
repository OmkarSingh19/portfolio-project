function ServicesSection() {
  return (
    <section
      id="services"
      className="space-y-6 rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-950/80 via-slate-900/45 to-indigo-950/60 p-6 sm:p-8 animate-fade-up animation-delay-300"
    >
      <div className="space-y-2">
        <h2 className="text-lg font-semibold text-white">Services</h2>
        <p className="text-sm text-slate-400">
          End-to-end product development tailored for founders, product teams, and agencies.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <article className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-950/75 via-slate-900/35 to-slate-950/55 p-5 transition duration-300 hover:-translate-y-1 hover:border-indigo-400">
          <h3 className="font-display text-base font-semibold text-white">🚀 Web app development</h3>
          <p className="mt-2 text-sm text-slate-300">
            MVPs, dashboards, and mission-critical tools built with modern frameworks and clean architecture.
          </p>
        </article>
        <article className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-950/75 via-slate-900/35 to-slate-950/55 p-5 transition duration-300 hover:-translate-y-1 hover:border-indigo-400">
          <h3 className="font-display text-base font-semibold text-white">🎨 UI/UX implementation</h3>
          <p className="mt-2 text-sm text-slate-300">
            Translate Figma concepts into accessible, responsive interfaces that feel smooth on every device.
          </p>
        </article>
        <article className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-950/75 via-slate-900/35 to-slate-950/55 p-5 transition duration-300 hover:-translate-y-1 hover:border-indigo-400">
          <h3 className="font-display text-base font-semibold text-white">⚙️ API development &amp; integrations</h3>
          <p className="mt-2 text-sm text-slate-300">
            Design scalable APIs, connect third-party providers, and orchestrate data flows your team can trust.
          </p>
        </article>
        <article className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-950/75 via-slate-900/35 to-slate-950/55 p-5 transition duration-300 hover:-translate-y-1 hover:border-indigo-400">
          <h3 className="font-display text-base font-semibold text-white">🛠️ Maintenance &amp; scaling</h3>
          <p className="mt-2 text-sm text-slate-300">
            Ongoing improvements, performance tuning, and developer enablement to keep releases steady.
          </p>
        </article>
      </div>
      <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-950/70 via-slate-900/30 to-slate-950/40 p-5 animate-fade-up animation-delay-400">
        <h3 className="text-sm font-semibold text-white">Pricing models</h3>
        <ul className="mt-3 space-y-2 text-sm text-slate-300">
          <li>
            <span className="font-semibold text-white">Hourly engagements:</span> Ideal for audits, rapid fixes, or pairing sessions.
          </li>
          <li>
            <span className="font-semibold text-white">Project-based:</span> Fixed-scope builds with collaborative planning and clear milestones.
          </li>
          <li>
            <span className="font-semibold text-white">Retainers:</span> Reserved hours each month for teams needing ongoing support and growth.
          </li>
        </ul>
      </div>
    </section>
  )
}

export default ServicesSection
