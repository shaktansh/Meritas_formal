import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useSeo } from '@/lib/seo';
import { about } from '@/lib/seoData';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';

const TIMELINE = [
  {
    period: 'June 2021 – May 2025',
    title: 'Associate Principal Scientist, Merck Oncology',
    body: 'Outcomes research within a global pharmaceutical team.',
  },
  {
    period: '2016 – 2021',
    title: 'PhD in Health Economics and Outcomes Research',
    body: 'Graduated in 2021, with hands-on real-world evidence study design and industry internships at Genentech and Novartis.',
  },
  {
    period: '2014 – 2016',
    title: 'Business Consultant',
    body: 'Consulting work in the healthcare and life-sciences space, building on earlier analyst experience with Medicare and Medicaid datasets from the first half of 2014.',
  },
  {
    period: '2011 – 2013',
    title: 'MS in Health Economics and Outcomes Research and Research Assistant',
    body: 'Academic foundation for a career in evidence generation.',
  },
];

const PRINCIPLES = [
  'Study design should begin with the decision the evidence needs to inform.',
  'Definitions and assumptions should be established before analysis.',
  'Analytical choices should be documented transparently.',
  'Results should be interpreted with their limitations in mind.',
  'Scientific accountability should remain with the person leading the study.',
];

export function About() {
  useSeo(about);

  return (
    <>
      <PageHero
        eyebrow="About Meritas Evidence"
        title="Scientific expertise. Direct collaboration. Accountable research."
        description="Meritas Evidence was established to provide pharmaceutical and biotechnology teams with focused, principal-led support for observational research using real-world data. The practice is built around a simple principle: the person responsible for designing the study should also understand the analysis, interpret the findings, and remain accountable for the final scientific output."
      />

      <section className="bg-white py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">The Practice</p>
            <h2 className="mt-4 font-serif text-3xl leading-tight md:text-4xl lg:text-[3rem]">
              A principal-led scientific practice.
            </h2>
            <div className="divider-fine mt-8" />
          </Reveal>
          <Reveal delay={140}>
            <div className="space-y-5 text-lg leading-relaxed text-charcoal/85">
              <p>Meritas Evidence is a principal-led scientific practice working with teams in:</p>
              <ul className="flex flex-wrap gap-2.5">
                {[
                  'Health Economics and Outcomes Research (HEOR)',
                  'Epidemiology',
                  'Pharmacoepidemiology',
                  'Real-World Evidence',
                  'Observational Research',
                ].map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-navy-600/15 bg-ivory px-4 py-2 text-xs font-semibold text-navy-600"
                  >
                    {t}
                  </li>
                ))}
              </ul>
              <p>
                The company supports evidence generation for regulatory, payer, patient, commercial, and market-access
                decisions.
              </p>
              <p>Its work covers the complete research lifecycle, from research question to dissemination.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-20 md:py-28">
        <div className="container-site">
          <SectionHeading
            eyebrow="Meet the Founder"
            title="Mahek Garg, PhD, MS"
            description="Founder and Principal, Meritas Evidence."
          />
          <div className="mt-14 grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <Reveal>
              <div className="relative overflow-hidden rounded-md bg-navy-600">
                <div className="flex aspect-[4/5] flex-col items-center justify-center p-8 text-center">
                  <svg viewBox="0 0 200 200" className="w-40" aria-hidden="true">
                    <circle cx="100" cy="80" r="46" fill="none" stroke="#DCC68A" strokeOpacity="0.6" />
                    <circle cx="100" cy="80" r="30" fill="#B8963F" fillOpacity="0.45" />
                    <text x="100" y="90" textAnchor="middle" className="fill-white font-serif" fontSize="26">
                      MG
                    </text>
                    <line x1="40" y1="160" x2="160" y2="160" stroke="#DCC68A" strokeOpacity="0.5" />
                    <circle cx="40" cy="160" r="3.5" fill="#DCC68A" />
                    <circle cx="160" cy="160" r="3.5" fill="#DCC68A" />
                  </svg>
                  <p className="mt-6 text-xs uppercase tracking-eyebrow text-sage-300">
                    Founder portrait placeholder — photograph to be supplied
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={140}>
              <div className="space-y-5 text-lg leading-relaxed text-charcoal/85">
                <p>
                  Mahek Garg is a real-world evidence and health economics and outcomes research professional whose
                  experience dates back to 2011.
                </p>
                <p>
                  She has worked across observational study design and analysis, with a focus on cohort identification,
                  treatment-pattern and line-of-therapy analyses, comparative outcomes, survival, and healthcare
                  resource utilisation and costs.
                </p>
                <p>
                  Her experience includes working with administrative claims, electronic health records, inpatient
                  datasets, Medicare, Medicaid, and IBM MarketScan, using SAS and SQL.
                </p>
                <p>Her work has particular depth in oncology and infectious diseases.</p>
                <p className="font-semibold text-navy-600">
                  As founder of Meritas Evidence, she brings this experience into a principal-led model where clients
                  work directly with the scientist responsible for the research.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-navy-600 py-20 md:py-28">
        <div className="container-site">
          <SectionHeading dark eyebrow="Professional Journey" title="A career built on evidence generation." />
          <div className="relative mt-16">
            <span className="absolute left-[0.4rem] top-2 h-[calc(100%-1rem)] w-px bg-sage-300/50 md:left-1/2" aria-hidden="true" />
            <ol className="space-y-14">
              {TIMELINE.map((t, i) => (
                <li key={t.period} className="relative md:grid md:grid-cols-2 md:gap-16">
                  <span
                    className="absolute left-0 top-2 h-3.5 w-3.5 rounded-full border-2 border-sage-300 bg-navy-600 md:left-1/2 md:-translate-x-1/2"
                    aria-hidden="true"
                  />
                  <Reveal
                    className={`pl-8 md:pl-0 ${
                      i % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:col-start-2 md:pl-16'
                    }`}
                  >
                    <p className="text-xs font-semibold uppercase tracking-eyebrow text-sage-300">{t.period}</p>
                    <h3 className="mt-3 font-serif text-xl text-white md:text-2xl">{t.title}</h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-ivory/85">{t.body}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
          <Reveal className="mt-16">
            <p className="max-w-3xl text-[0.9rem] leading-relaxed text-ivory/70">
              Merck, Genentech, and Novartis are part of the founder's professional history. They are not clients,
              partners, or endorsements of Meritas Evidence.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="container-site">
          <SectionHeading
            align="center"
            eyebrow="Experience and Research Contributions"
            title="Experience you can examine."
          />
          <div className="mt-14 grid gap-8 sm:grid-cols-3">
            {[
              { stat: 'Since 2011', label: 'HEOR and real-world evidence experience' },
              { stat: '14', label: 'Peer-reviewed manuscripts' },
              { stat: '26', label: 'Presentations and published abstracts' },
            ].map((m, i) => (
              <Reveal key={m.stat} delay={i * 120}>
                <div className="border-t-2 border-teal-500 pt-8 text-center">
                  <p className="font-serif text-4xl text-teal-600 md:text-5xl">{m.stat}</p>
                  <p className="mx-auto mt-4 max-w-[16rem] text-[0.95rem] text-charcoal/80">{m.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 text-center">
            <p className="text-xs italic text-charcoal/50">
              Manuscript and abstract figures are shown pending final confirmation before publication.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-20 md:py-28">
        <div className="container-site">
          <SectionHeading eyebrow="Working Philosophy" title="The reasoning behind the evidence matters." />
          <ol className="mt-14 space-y-0 border-t border-navy-600/10">
            {PRINCIPLES.map((p, i) => (
              <Reveal key={p} delay={i * 80}>
                <li className="flex items-baseline gap-6 border-b border-navy-600/10 py-7 md:gap-10">
                  <span className="font-serif text-2xl text-teal-600">{String(i + 1).padStart(2, '0')}</span>
                  <p className="max-w-2xl text-base leading-relaxed text-charcoal/80 md:text-lg">{p}</p>
                </li>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-12 text-center">
            <Link to="/contact" className="btn-primary">
              Discuss a Research Project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
