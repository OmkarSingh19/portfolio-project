function ProcessSection() {
  return (
    <section
      id="process"
      className="space-y-6 rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-950/80 via-slate-900/45 to-indigo-950/60 p-6 sm:p-8 animate-fade-up animation-delay-300"
    >
      <div className="space-y-2">
        <h2 className="text-lg font-semibold text-white">Process</h2>
        <p className="text-sm text-slate-400">
          A transparent, collaborative workflow that keeps projects moving and stakeholders aligned.
        </p>
      </div>
      <ol className="grid gap-4 sm:grid-cols-2">
        <li className="flex gap-4 rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-950/75 via-slate-900/35 to-slate-950/55 p-5 transition duration-300 hover:-translate-y-1 hover:border-indigo-400">
          <span className="text-sm font-semibold text-indigo-400">01</span>
          <div className="space-y-2">
            <h3 className="font-display text-base font-semibold text-white">Discovery &amp; planning</h3>
            <p className="text-sm text-slate-300">
              Clarify goals, audiences, and constraints. We agree on scope, timeline, and success metrics before any code is written.
            </p>
          </div>
        </li>
        <li className="flex gap-4 rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-950/75 via-slate-900/35 to-slate-950/55 p-5 transition duration-300 hover:-translate-y-1 hover:border-indigo-400">
          <span className="text-sm font-semibold text-indigo-400">02</span>
          <div className="space-y-2">
            <h3 className="font-display text-base font-semibold text-white">Design &amp; prototyping</h3>
            <p className="text-sm text-slate-300">
              Translate ideas into flows, wireframes, and UI prototypes. Iterate quickly to align on the experience and reduce surprises later.
            </p>
          </div>
        </li>
        <li className="flex gap-4 rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-950/75 via-slate-900/35 to-slate-950/55 p-5 transition duration-300 hover:-translate-y-1 hover:border-indigo-400">
          <span className="text-sm font-semibold text-indigo-400">03</span>
          <div className="space-y-2">
            <h3 className="font-display text-base font-semibold text-white">Development</h3>
            <p className="text-sm text-slate-300">
              Implement the frontend and backend, integrate services, and set up automation for deployments and quality checks.
            </p>
          </div>
        </li>
        <li className="flex gap-4 rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-950/75 via-slate-900/35 to-slate-950/55 p-5 transition duration-300 hover:-translate-y-1 hover:border-indigo-400">
          <span className="text-sm font-semibold text-indigo-400">04</span>
          <div className="space-y-2">
            <h3 className="font-display text-base font-semibold text-white">Testing &amp; feedback</h3>
            <p className="text-sm text-slate-300">
              Run QA, gather feedback from stakeholders, and refine details until the product feels reliable and intuitive.
            </p>
          </div>
        </li>
        <li className="flex gap-4 rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-950/75 via-slate-900/35 to-slate-950/55 p-5 transition duration-300 hover:-translate-y-1 hover:border-indigo-400 sm:col-span-2">
          <span className="text-sm font-semibold text-indigo-400">05</span>
          <div className="space-y-2">
            <h3 className="font-display text-base font-semibold text-white">Launch &amp; support</h3>
            <p className="text-sm text-slate-300">
              Deploy to production, monitor outcomes, and provide ongoing improvements or mentoring for internal teams.
            </p>
          </div>
        </li>
      </ol>
    </section>
  )
}

export default ProcessSection
