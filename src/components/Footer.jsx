function Footer({ links }) {
  return (
    <footer
      id="contact"
      className="space-y-3 rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-950/80 via-slate-900/45 to-indigo-950/60 p-6 sm:p-8 animate-fade-up animation-delay-500"
    >
      <h2 className="text-lg font-semibold text-white">Get in touch</h2>
      <p className="text-sm text-slate-400">
        Available for freelance work, full-time opportunities, and technical collaborations.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {links.map(({ label, href, display }) => (
          <a
            key={label}
            href={href}
            className="rounded-xl border border-slate-800 bg-gradient-to-br from-slate-950/70 via-slate-900/30 to-slate-950/45 px-4 py-3 transition hover:border-indigo-400"
          >
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              {label}
            </span>
            <p className="mt-1 text-sm font-medium text-slate-100">
              {display ?? label}
            </p>
          </a>
        ))}
      </div>
    </footer>
  )
}

export default Footer
