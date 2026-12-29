import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useSeo } from '@/lib/seo';
import { home } from '@/lib/seoData';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { LinkArrow } from '@/components/LinkArrow';
import { HeroVisual } from '@/components/HeroVisual';
import { CapabilityMarquee } from '@/components/CapabilityMarquee';
import { MindMap } from '@/components/MindMap';

function Differentiators() {
  const items = [
    {
      num: '01',
      title: 'End-to-end research',
      body: 'From study concept and protocol development to analysis, interpretation, and manuscript preparation.',
    },
    {
      num: '02',
      title: 'Principal-led execution',
      body: 'The scientist who designs the study also conducts the analysis and leads the interpretation.',
    },
    {
      num: '03',
      title: 'Direct collaboration',
      body: 'Work directly with the person accountable for the scientific quality and delivery of the study.',
    },
  ];
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container-site">
        <div className="grid gap-6 md:grid-cols-3 md:gap-8">
          {items.map((item, i) => (
            <Reveal key={item.num} delay={i * 120}>
              <article className="card h-full border-t-2 border-t-teal-500 hover:border-t-teal-600">
                <p className="font-serif text-2xl text-teal-600">{item.num}</p>
                <h3 className="mt-4 font-serif text-xl text-navy-600">{item.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-charcoal/80">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesOverview() {
  const cards = [
    {
      num: '01.',
      title: 'Study Concept and Protocol',
      body: 'Research question development, study concept, feasibility assessment, protocol development, and statistical analysis plans designed around the decision the evidence needs to inform.',
    },
    {
      num: '02.',
      title: 'Cohort and Endpoint Definitions',
      body: 'Define study populations, cohorts, exposures, comparators, and endpoints. Plan sensitivity analyses upfront to strengthen the study design.',
    },
    {
      num: '03.',
      title: 'Analysis in Real-World Data',
      body: 'Hands-on analysis of treatment patterns, outcomes, disease burden, healthcare resource utilisation and costs, comparative effectiveness, and safety.',
    },
    {
      num: '04.',
      title: 'Interpretation and Dissemination',
      body: 'Interpret findings in context, including their limitations. Deliver reports, presentations, congress abstracts, and manuscripts according to the intended audience.',
    },
  ];
  return (
    <section className="section-tint py-20 md:py-28">
      <div className="container-site">
        <SectionHeading
          eyebrow="Services"
          title="Real-world evidence studies, concept to manuscript."
          description="A focused set of capabilities designed to support the complete lifecycle of observational research."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 md:gap-8">
          {cards.map((c, i) => (
            <Reveal key={c.num} delay={i * 100}>
              <article className="card group h-full">
                <p className="text-sm font-bold tracking-wide text-teal-500">{c.num}</p>
                <h3 className="mt-4 font-serif text-2xl text-navy-600">{c.title}</h3>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-charcoal/80">{c.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12 text-center">
          <LinkArrow to="/services">Explore All Services</LinkArrow>
        </Reveal>
      </div>
    </section>
  );
}

function Approach() {
  const stages = [
    {
      num: '1',
      title: 'Frame the Question',
      body: 'We establish the decision the evidence must inform, identify the relevant population and outcomes, and assess feasibility in the intended data source.',
      points: ['Research question definition', 'Population and outcome identification', 'Feasibility assessment'],
    },
    {
      num: '2',
      title: 'Design Before Analysis',
      body: 'We develop the protocol and statistical analysis plan, defining cohorts, exposure, comparator, endpoints, and sensitivity analyses before analysis begins.',
      points: ['Protocol and analysis plan', 'Cohort and endpoint definitions', 'Sensitivity analyses planned upfront'],
    },
    {
      num: '3',
      title: 'Analyse Hands-On',
      body: 'Analysis is conducted directly in SAS and SQL, with cohort attrition, definitions, and assumptions documented throughout the process.',
      points: ['Hands-on SAS and SQL analysis', 'Cohort attrition documented', 'Assumptions made explicit'],
    },
    {
      num: '4',
      title: 'Interpret and Disseminate',
      body: 'Findings are interpreted in context and delivered as a report, presentation, congress abstract, or manuscript, depending on the intended audience.',
      points: ['Interpretation in context', 'Reports and presentations', 'Congress abstracts and manuscripts'],
    },
  ];
  const [active, setActive] = React.useState(0);
  return (
    <section className="bg-navy-600 py-20 md:py-28">
      <div className="container-site">
        <SectionHeading dark eyebrow="Our Approach" title="A structured approach to credible evidence." />
        <Reveal className="mt-14">
          <div className="relative md:px-2">
            <div className="absolute left-0 right-0 top-7 hidden h-px bg-sage-300/30 md:block" aria-hidden="true" />
            <div
              className="absolute top-7 hidden h-1 -translate-y-1/2 rounded-full bg-gold-400 transition-all duration-500 md:block"
              style={{ left: '0.5rem', width: `calc(${(active / (stages.length - 1)) * 100}% - ${(active / (stages.length - 1)) * 1}rem)` }}
              aria-hidden="true"
            />
            <div className="relative grid grid-cols-2 gap-6 md:grid-cols-4">
              {stages.map((s, i) => {
                const isActive = i === active;
                return (
                  <button
                    key={s.num}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-pressed={isActive}
                    className="group flex flex-col items-start text-left"
                  >
                    <span
                      className={`relative flex h-14 w-14 items-center justify-center rounded-full border-2 font-serif text-xl transition-all duration-300 ${
                        isActive
                          ? 'border-gold-400 bg-gold-400 text-navy-700 shadow-[0_0_24px_rgba(203,174,94,0.45)]'
                          : 'border-sage-300/50 bg-navy-500/40 text-sage-300 group-hover:border-sage-300 group-hover:text-white'
                      }`}
                    >
                      {s.num}
                    </span>
                    <span
                      className={`mt-4 font-serif text-lg transition-colors duration-300 md:text-xl ${
                        isActive ? 'text-gold-300' : 'text-ivory/85 group-hover:text-white'
                      }`}
                    >
                      {s.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="mt-12 min-h-[16rem] rounded-2xl border border-sage-300/20 bg-navy-500/40 p-8 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.5)] md:p-12">
            <div key={active} className="animate-fade-up">
              <p className="eyebrow text-gold-300">Stage {stages[active].num} of {stages.length}</p>
              <h3 className="mt-3 font-serif text-2xl text-white md:text-3xl">{stages[active].title}</h3>
              <p className="mt-4 max-w-2xl text-[1.05rem] leading-relaxed text-ivory/90">{stages[active].body}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-3">
                {stages[active].points.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2.5 rounded-lg bg-navy-600/60 px-4 py-3 text-sm font-semibold text-sage-200 ring-1 ring-sage-300/15"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" aria-hidden="true" />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
        <Reveal className="mt-14">
          <LinkArrow to="/services" className="text-sage-300 hover:text-white">
            Understand Our Approach
          </LinkArrow>
        </Reveal>
      </div>
    </section>
  );
}

function FounderPreview() {
  return (
    <section className="section-tint py-20 md:py-28">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
        <p className="eyebrow">Who We Are</p>
          <h2 className="mt-4 font-serif text-3xl leading-tight md:text-4xl lg:text-[3rem]">
            Scientific leadership. Personal accountability.
          </h2>
          <div className="mt-8 border border-navy-600/10 bg-ivory p-8 md:p-10">
            <p className="font-serif text-2xl text-navy-600">Mahek Garg, PhD, MS</p>
            <p className="mt-1 text-sm font-semibold text-teal-600">Founder and Principal, Meritas Evidence</p>
            <div className="divider-fine my-6" />
            <p className="text-sm leading-relaxed text-charcoal/70">
              Meritas Evidence is founded and led by Mahek Garg, a real-world evidence and health economics and outcomes
              research professional with experience dating back to 2011.
            </p>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-charcoal/80">
              Her work focuses on observational study design and analysis, including cohort identification, treatment
              patterns, line-of-therapy analyses, comparative outcomes, survival, and healthcare resource utilisation
              and costs.
            </p>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-charcoal/80">
              The principal-led model ensures that the scientific reasoning behind a study remains connected from
              initial design through final interpretation.
            </p>
          </div>
          <div className="mt-8">
            <LinkArrow to="/about">Meet the Founder</LinkArrow>
          </div>
        </Reveal>
        <Reveal delay={150} className="relative">
          <div className="relative overflow-hidden rounded-md bg-navy-600 p-10 md:p-14">
            <svg viewBox="0 0 400 400" className="w-full" aria-hidden="true">
              <circle cx="200" cy="160" r="80" fill="none" stroke="#9BAF9E" strokeOpacity="0.4" />
              <circle cx="200" cy="160" r="52" fill="#1D5153" fillOpacity="0.35" />
              <text x="200" y="172" textAnchor="middle" className="fill-white font-serif" fontSize="44">
                MG
              </text>
              <g stroke="#9BAF9E" strokeOpacity="0.35">
                <line x1="200" y1="240" x2="200" y2="330" />
                <line x1="120" y1="300" x2="280" y2="300" />
              </g>
              <circle cx="120" cy="300" r="4" fill="#9BAF9E" />
              <circle cx="280" cy="300" r="4" fill="#9BAF9E" />
            </svg>
            <p className="mt-4 text-center text-xs uppercase tracking-eyebrow text-sage-300">
              Founder &amp; Principal Scientist
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function PublicationsPreview() {
  const pubs = [
    {
      title:
        'Economic Burden and Treatment Patterns among Patients with Mantle Cell Lymphoma in the United States: A Retrospective Study of Administrative Claims Data.',
      journal: 'Current Medical Research and Opinion',
      year: '2025',
      authors: 'Garg M, et al.',
    },
    {
      title:
        'Real-World Treatment Patterns, Healthcare Resource Use, and Costs among Patients with Diffuse Large B-Cell Lymphoma: A Retrospective Analysis of US Claims Data.',
      journal: 'Leukemia & Lymphoma',
      year: '2025',
      authors: 'Garg M, et al.',
    },
    {
      title:
        'Healthcare Costs Associated with Disease Progression of Untreated Chronic Hepatitis C in the United States.',
      journal: 'Journal of Managed Care and Specialty Pharmacy',
      year: '2026',
      authors: 'Jang S, et al. (including Garg M)',
    },
    {
      title:
        'Trends in the Appropriateness of Oral Antibiotic Prescriptions Dispensed in the United States from 2010 to 2018.',
      journal: 'Pharmacotherapy',
      year: '2024',
      authors: 'Garg M, et al.',
    },
  ];
  return (
    <section className="section-tint py-20 md:py-28">
      <div className="container-site">
        <SectionHeading
          eyebrow="Selected Research"
          title="Research grounded in real-world evidence."
          description="Selected peer-reviewed research demonstrating experience across oncology, infectious diseases, treatment patterns, economic burden, and healthcare resource utilisation."
        />
        <div className="mt-12 divide-y divide-navy-600/10 border-y border-navy-600/10">
          {pubs.map((p, i) => (
            <Reveal key={p.title} delay={i * 90}>
              <article className="grid gap-3 py-8 md:grid-cols-[5rem_1fr] md:gap-8">
                <p className="font-serif text-2xl text-teal-600">{String(i + 1).padStart(2, '0')}</p>
                <div>
                  <h3 className="font-serif text-xl leading-snug text-navy-600">{p.title}</h3>
                  <p className="mt-3 text-[0.95rem] text-charcoal/80">
                    <span className="font-semibold text-teal-600">{p.journal}</span> · {p.year} · {p.authors}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12 text-center">
          <LinkArrow to="/publications">View Selected Publications</LinkArrow>
        </Reveal>
      </div>
    </section>
  );
}

function Engagement() {
  const options = [
    {
      title: 'Start with a Pilot',
      body: 'A fixed-scope study concept and protocol synopsis, or feasibility assessment and cohort counts in a named dataset.',
    },
    {
      title: 'Full Study, End-to-End',
      body: 'Concept, protocol, statistical analysis plan, analysis, and write-up of a defined real-world evidence study, led personally throughout.',
    },
    {
      title: 'Senior Study Review',
      body: 'Independent review of a protocol, statistical analysis plan, results, or manuscript before it goes to governance or a journal.',
    },
  ];
  return (
    <section className="bg-mist/60 py-20 md:py-28">
      <div className="container-site">
        <SectionHeading
          align="center"
          eyebrow="Working Together"
          title="A focused engagement. A clear scientific objective."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3 md:gap-8">
          {options.map((o, i) => (
            <Reveal key={o.title} delay={i * 120}>
              <article className="card h-full text-center">
                <h3 className="font-serif text-2xl text-navy-600">{o.title}</h3>
                <div className="divider-fine mx-auto my-5" />
                <p className="text-[0.95rem] leading-relaxed text-charcoal/80">{o.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12 text-center">
          <Link
            to="/contact"
            className="btn-primary"
          >
            Discuss Your Research Needs
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-navy-600 py-24 md:py-32">
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.08]"
        viewBox="0 0 1440 400"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g stroke="#9BAF9E" fill="none">
          {[80, 160, 240, 320].map((y) => (
            <line key={y} x1="0" y1={y} x2="1440" y2={y} />
          ))}
        </g>
      </svg>
      <div className="container-site relative max-w-3xl text-center">
        <Reveal>
          <h2 className="font-serif text-3xl leading-tight text-white md:text-5xl">
            Have a real-world evidence question to answer?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ivory/90 md:text-xl">
            Start with a conversation about the research question, the data source, and the decision your evidence
            needs to support.
          </p>
          <div className="mt-10">
            <Link to="/contact" className="btn-light">
              Discuss a Project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Home() {
  useSeo(home);

  return (
    <>
      <section className="relative overflow-hidden bg-ivory pt-32 md:pt-40">
        <div
          className="pointer-events-none absolute -right-40 -top-24 h-[36rem] w-[36rem] rounded-full bg-sage-100/50 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-site relative grid items-center gap-14 pb-20 md:pb-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <Reveal>
            <p className="eyebrow">Real-World Evidence · Observational Research</p>
            <h1 className="mt-6 font-serif text-4xl leading-[1.12] text-navy-600 md:text-5xl lg:text-[4rem]">
              Evidence that demonstrates value.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-charcoal/85 md:text-xl">
              Meritas Evidence partners with pharmaceutical and biotechnology teams to design and conduct observational
              studies using real-world data — from the initial research question to analysis, interpretation, and
              manuscript.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link to="/contact" className="btn-primary">
                Discuss a Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/services" className="btn-secondary">
                Explore Our Services
              </Link>
            </div>
            <p className="mt-10 text-[0.85rem] font-semibold uppercase tracking-eyebrow text-charcoal/60">
              Principal-led · Scientifically rigorous · End-to-end
            </p>
          </Reveal>
          <Reveal delay={180}>
            <HeroVisual />
          </Reveal>
        </div>
      </section>

      <CapabilityMarquee />

      <section className="section-tint py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Introduction</p>
            <h2 className="mt-4 font-serif text-4xl leading-[1.15] md:text-5xl lg:text-[3.4rem]">
              One focused capability.
              <span className="block italic text-teal-500">End-to-end observational research.</span>
            </h2>
            <div className="divider-fine mt-8" />
          </Reveal>
          <Reveal delay={140}>
            <div className="space-y-5 text-lg leading-relaxed text-charcoal/85">
              <p>
                Meritas Evidence is a <span className="font-serif text-[1.35rem] text-teal-600">principal-led</span>{' '}
                scientific practice specialising in observational research using real-world data.
              </p>
              <p>
                We work with health economics and outcomes research, epidemiology, pharmacoepidemiology, and real-world
                evidence teams in pharmaceutical and biotechnology companies.
              </p>
              <p>
                Our work spans the full study lifecycle — from research question, protocol, and statistical analysis
                plan through cohort and endpoint definition, hands-on analysis, interpretation, and dissemination.
              </p>
              <p className="font-serif text-2xl leading-snug text-navy-600">
                The objective is not simply to analyse data. It is to generate evidence that answers a meaningful
                research or business question.
              </p>
            </div>
          </Reveal>
        </div>
        <Reveal className="mt-16">
          <MindMap />
        </Reveal>
      </section>

      <Differentiators />
      <ServicesOverview />
      <Approach />
      <FounderPreview />
      <PublicationsPreview />
      <Engagement />
      <FinalCta />
    </>
  );
}
