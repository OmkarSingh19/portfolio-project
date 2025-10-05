function HeroSection() {
  return (
    <header
      id="home"
      className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-950/95 via-slate-900/60 to-slate-950/30 p-8 sm:p-12 animate-fade-up"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute -left-10 top-0 h-64 w-64 rounded-full bg-gradient-to-br from-indigo-500/40 via-blue-500/20 to-transparent blur-3xl" />
        <div className="absolute right-6 bottom-6 h-52 w-52 rounded-full bg-gradient-to-br from-fuchsia-500/25 via-purple-500/20 to-transparent blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-indigo-400/30 to-transparent" />
      </div>

      <div className="relative z-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-center">
        <div className="space-y-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-slate-200 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-indigo-400 to-sky-400" />
            Omkar Singh • Fullstack Engineer
          </span>
          <div className="space-y-6">
            <h1 className="font-display text-4xl font-semibold leading-[1.1] text-white sm:text-5xl">
              Premium web products delivered with calm precision.
            </h1>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg sm:leading-8">
              I partner with teams to design, build, and launch modern web apps that feel effortless to use and simple to scale, without sacrificing polish or reliability.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-rose-500 px-7 py-3 text-sm font-semibold text-white shadow-[0_12px_40px_-20px_rgba(129,140,248,0.8)] transition hover:from-indigo-400 hover:via-violet-500 hover:to-rose-400"
            >
              View Recent Projects
            </a>
            <a
              href="#about"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-7 py-3 text-sm font-semibold text-slate-100 backdrop-blur transition hover:border-indigo-400/50 hover:bg-indigo-500/10 hover:text-white"
            >
              About Omkar
            </a>
          </div>
          <dl className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left backdrop-blur">
              <dt className="text-xs uppercase tracking-wide text-slate-400">Flagship Launches</dt>
              <dd className="mt-1 text-lg font-semibold text-white">25+</dd>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left backdrop-blur">
              <dt className="text-xs uppercase tracking-wide text-slate-400">Average Uptime</dt>
              <dd className="mt-1 text-lg font-semibold text-white">99.98%</dd>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left backdrop-blur">
              <dt className="text-xs uppercase tracking-wide text-slate-400">Clients Renew</dt>
              <dd className="mt-1 text-lg font-semibold text-white">92%</dd>
            </div>
          </dl>
        </div>

        <div className="space-y-5 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
              Current Focus
            </p>
            <p className="text-base font-medium text-white">
              Fractional product partner for teams shipping ambitious launches.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-indigo-500/20 via-fuchsia-500/20 to-sky-500/20 p-5 text-sm text-slate-100 shadow-[0_25px_45px_-35px_rgba(99,102,241,0.45)]">
            <p className="font-semibold text-white">Currently booking Q3 builds</p>
            <p className="mt-2 text-slate-200">
              Let&apos;s plan a release that pairs thoughtful design with reliable delivery.
            </p>
            <a
              href="mailto:omkab4716@gmail.com"
              className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-indigo-200 transition hover:text-white"
            >
              Book a Session
              <span aria-hidden className="text-base">→</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}

export default HeroSection
