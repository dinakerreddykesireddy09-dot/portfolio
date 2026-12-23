import { useState } from 'react'

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-10 bg-slate-900/90 backdrop-blur border-b border-slate-700">
      <div className="max-w-4xl mx-auto flex items-center justify-between h-16 px-4">
        <a href="#home" className="font-mono font-bold text-slate-100">
          DR<span className="text-teal-400">.</span>
        </a>

        <nav className="hidden sm:flex gap-8 text-sm text-slate-300">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-teal-400">
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="sm:hidden text-slate-300 text-2xl leading-none"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      {open && (
        <nav className="sm:hidden flex flex-col px-4 pb-4 gap-4 text-slate-300">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-teal-400"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}

export default Navbar
