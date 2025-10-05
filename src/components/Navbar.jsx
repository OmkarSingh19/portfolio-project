function Navbar({ navLinks }) {
  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5 animate-fade-in">
      <a href="#home" className="text-base font-semibold text-white font-display">
        Omkar Singh
      </a>
      <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
        {navLinks.map(({ label, href }) => (
          <a key={label} href={href} className="transition hover:text-white">
            {label}
          </a>
        ))}
      </div>
      <a
        href="#contact"
        className="inline-flex items-center rounded-full bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400"
      >
        Contact
      </a>
    </nav>
  )
}

export default Navbar
