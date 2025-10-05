function ProjectsSection({ projects }) {
  return (
    <section
      id="projects"
      className="space-y-6 rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-950/80 via-slate-900/45 to-indigo-950/60 p-6 sm:p-8 animate-fade-up animation-delay-400"
    >
      <div className="space-y-2">
        <h2 className="text-lg font-semibold text-white">Featured Work</h2>
        <p className="text-sm text-slate-400">
          A snapshot of recent builds highlighting product strategy, engineering depth, and visual polish.
        </p>
      </div>
      <div className="grid gap-5 sm:grid-cols-3">
        {projects.map(({ title, description, image }) => (
          <article
            key={title}
            className="overflow-hidden rounded-xl border border-slate-800 bg-gradient-to-br from-slate-950/75 via-slate-900/35 to-slate-950/55 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-400/80 hover:shadow-lg hover:shadow-indigo-500/10"
          >
            <img src={image} alt={title} className="h-36 w-full object-cover" loading="lazy" />
            <div className="space-y-2 px-4 py-3">
              <h3 className="text-sm font-semibold text-white">{title}</h3>
              <p className="text-xs text-slate-400">{description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default ProjectsSection
