import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'About', path: '/about' },
  { label: 'Publications', path: '/publications' },
  { label: 'Contact', path: '/contact' },
];

export function Wordmark({ dark = false }: { dark?: boolean }) {
  return (
    <Link to="/" className="inline-flex flex-col leading-none" aria-label="Meritas Evidence — Home">
      <span className={`font-serif text-[1.45rem] tracking-wide ${dark ? 'text-white' : 'text-navy-600'}`}>
        Meritas <span className="text-teal-500">Evidence</span>
      </span>
      <span
        className={`mt-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.28em] ${dark ? 'text-sage-300' : 'text-teal-600/80'}`}
      >
        Real-World Evidence
      </span>
    </Link>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'bg-ivory/95 shadow-[0_1px_0_rgba(20,45,56,0.08),0_8px_24px_-16px_rgba(20,45,56,0.25)] backdrop-blur' : 'bg-transparent'
      }`}
    >
      <div className="container-site flex h-20 items-center justify-between">
        <Wordmark />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `relative text-sm font-semibold transition-colors duration-200 after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-0 after:bg-teal-500 after:transition-all after:duration-200 hover:text-teal-600 after:hover:w-full ${
                  isActive ? 'text-teal-600 after:w-full' : 'text-navy-600'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            className="ml-2 inline-flex items-center rounded-sm bg-teal-500 px-5 py-2.5 text-sm font-bold text-white transition-all duration-200 hover:bg-teal-600 hover:shadow-md"
          >
            Discuss a Project
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-navy-600 transition-colors hover:bg-navy-600/5 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <nav
          className="border-t border-navy-600/10 bg-ivory px-6 pb-10 pt-4 shadow-lg lg:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col">
            {NAV_ITEMS.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `block border-b border-navy-600/10 py-4 text-base font-semibold ${
                      isActive ? 'text-teal-600' : 'text-navy-600'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link
            to="/contact"
            className="mt-6 inline-flex w-full items-center justify-center rounded-sm bg-teal-500 px-6 py-3.5 text-sm font-bold text-white"
          >
            Discuss a Project
          </Link>
        </nav>
      )}
    </header>
  );
}
