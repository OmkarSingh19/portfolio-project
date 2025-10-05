function AboutSection() {
  return (
    <section
      id="about"
      className="space-y-6 rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-950/80 via-slate-900/45 to-indigo-950/60 p-6 sm:p-8 animate-fade-up animation-delay-400"
    >
      <div className="space-y-3">
        <h2 className="text-lg font-semibold text-white">About me</h2>
        <p className="text-sm leading-relaxed text-slate-300">
          I&apos;m Omkar Singh, a fullstack developer who thrives on delivering polished user experiences backed by dependable infrastructure. From early concepts to production releases, I enjoy collaborating with designers, founders, and product teams to shape features that are thoughtfully architected and effortless to use.
        </p>
        <p className="text-sm leading-relaxed text-slate-400">
          My day-to-day toolkit blends modern frameworks with pragmatic engineering practices—clean component systems on the frontend, scalable APIs on the backend, and automation that keeps releases fast and safe. I value transparent communication, clear priorities, and iterative feedback loops that keep projects moving forward.
        </p>
      </div>
      <dl className="grid gap-3 text-sm text-slate-200 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-800 bg-gradient-to-br from-slate-950/65 via-slate-900/25 to-slate-950/40 px-4 py-3">
          <dt className="text-xs uppercase tracking-wide text-slate-500">Experience</dt>
          <dd className="mt-1 font-medium text-white">Building production-ready web apps</dd>
        </div>
        <div className="rounded-xl border border-slate-800 bg-gradient-to-br from-slate-950/65 via-slate-900/25 to-slate-950/40 px-4 py-3">
          <dt className="text-xs uppercase tracking-wide text-slate-500">Focus</dt>
          <dd className="mt-1 font-medium text-white">Web apps, internal tools, SaaS</dd>
        </div>
        <div className="rounded-xl border border-slate-800 bg-gradient-to-br from-slate-950/65 via-slate-900/25 to-slate-950/40 px-4 py-3">
          <dt className="text-xs uppercase tracking-wide text-slate-500">What I bring</dt>
          <dd className="mt-1 font-medium text-white">End-to-end delivery &amp; mentorship</dd>
        </div>
      </dl>
    </section>
  )
}

export default AboutSection
