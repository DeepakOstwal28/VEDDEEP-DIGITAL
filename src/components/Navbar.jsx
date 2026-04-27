import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { brand } from '../assets/siteData';

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="navbar-glass fixed inset-x-0 top-0 z-50 transition-colors duration-300">
      <div className="section-shell flex h-20 items-center justify-between">
        <a href="#top" className="group flex items-center gap-4 transition-transform duration-200 hover:scale-105">
          <img 
            src={brand.logo} 
            alt={brand.name}
            className="h-14 w-auto max-w-[140px] object-contain"
          />
          <div className="hidden sm:block">
            <p className="text-sm font-semibold tracking-[0.15em] text-white uppercase">{brand.name}</p>
            <p className="text-xs text-slate-400 italic">{brand.tagline}</p>
          </div>
        </a>

        <nav className="hidden items-center gap-2 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-amber-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden rounded-full border border-amber-300/20 bg-gradient-to-r from-amber-400/15 via-orange-400/10 to-cyan-400/10 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_16px_60px_rgba(245,158,11,0.12)] transition duration-300 hover:-translate-y-0.5 hover:bg-white/10 lg:inline-flex"
        >
          Start Preserving
        </a>

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10 lg:hidden"
          aria-label="Toggle navigation"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div className={`overflow-hidden border-t border-amber-200/10 bg-[#06070bf2] lg:hidden ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
        <nav className="section-shell flex flex-col gap-2 py-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="rounded-2xl border border-white/8 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/10 hover:text-amber-100"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
