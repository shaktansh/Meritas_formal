import { Link } from 'react-router-dom';
import { Linkedin, Mail, MapPin } from 'lucide-react';
import { Wordmark } from './Header';

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'About', path: '/about' },
  { label: 'Publications', path: '/publications' },
  { label: 'Contact', path: '/contact' },
];

const SERVICE_LINKS = [
  { label: 'Study Concept and Protocol', path: '/services#study-concept-and-protocol' },
  { label: 'Cohort and Endpoint Definitions', path: '/services#cohort-and-endpoint-definitions' },
  { label: 'Analysis in Real-World Data', path: '/services#analysis-in-real-world-data' },
  { label: 'Interpretation and Dissemination', path: '/services#interpretation-and-dissemination' },
];

export function Footer() {
  return (
    <footer className="bg-navy-600 text-ivory/85">
      <div className="container-site py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Wordmark dark />
            <p className="mt-6 max-w-xs text-[0.95rem] leading-relaxed text-ivory/75">
              A principal-led scientific practice specialising in observational research and real-world evidence for
              pharmaceutical and biotechnology teams.
            </p>
            <p className="mt-6 font-serif text-lg text-sage-300">Evidence that demonstrates value.</p>
          </div>

          <nav aria-label="Footer">
            <h3 className="text-xs font-semibold uppercase tracking-eyebrow text-sage-300">Navigate</h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.path}>
                  <Link to={l.path} className="text-[0.95rem] transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services">
            <h3 className="text-xs font-semibold uppercase tracking-eyebrow text-sage-300">Services</h3>
            <ul className="mt-5 space-y-3">
              {SERVICE_LINKS.map((l) => (
                <li key={l.path}>
                  <Link to={l.path} className="text-[0.95rem] transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-eyebrow text-sage-300">Contact</h3>
            <ul className="mt-5 space-y-4 text-[0.95rem]">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sage-300" aria-hidden="true" />
                <span>Gurugram, India</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sage-300" aria-hidden="true" />
                <span className="italic text-ivory/60">[Add official email address]</span>
              </li>
              <li className="flex items-start gap-3">
                <Linkedin className="mt-0.5 h-4 w-4 shrink-0 text-sage-300" aria-hidden="true" />
                <span className="italic text-ivory/60">[Add official LinkedIn URL]</span>
              </li>
            </ul>
            <Link
              to="/contact"
              className="mt-7 inline-flex items-center rounded-sm bg-teal-500 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-teal-600"
            >
              Discuss a Project
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-[0.85rem] text-ivory/60 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Meritas Evidence. All rights reserved.</p>
          <p>Observational research · Real-world evidence · HEOR</p>
        </div>
      </div>
    </footer>
  );
}
