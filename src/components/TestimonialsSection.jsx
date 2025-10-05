function TestimonialsSection({ testimonials }) {
  return (
    <section
      id="testimonials"
      className="space-y-6 rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-950/80 via-slate-900/45 to-indigo-950/60 p-6 sm:p-8 animate-fade-up animation-delay-300"
    >
      <div className="space-y-2">
        <h2 className="text-lg font-semibold text-white">What clients say</h2>
        <p className="text-sm text-slate-400">
          Partnerships built on trust, transparency, and consistently shipped value.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {testimonials.map(({ quote, name, role }) => (
          <blockquote
            key={name}
            className="flex h-full flex-col justify-between rounded-xl border border-slate-800 bg-gradient-to-br from-slate-950/70 via-slate-900/30 to-slate-950/50 p-5 transition duration-300 hover:-translate-y-1 hover:border-indigo-400"
          >
            <p className="text-sm leading-relaxed text-slate-200">“{quote}”</p>
            <footer className="mt-6 space-y-0.5">
              <span className="block text-sm font-semibold text-white">{name}</span>
              <span className="text-xs uppercase tracking-wide text-slate-500">{role}</span>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  )
}

export default TestimonialsSection
