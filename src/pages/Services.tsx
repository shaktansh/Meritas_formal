import { Link } from 'react-router-dom';
import { ArrowRight, Database, ShieldCheck, Wrench } from 'lucide-react';
import { useSeo } from '@/lib/seo';
import { services as seo } from '@/lib/seoData';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { StudyFlowchart } from '@/components/StudyFlowchart';

const SERVICES = [
  {
    id: 'study-concept-and-protocol',
    num: '01',
    title: 'Study Concept and Protocol',
    lead: 'Every study begins with a research question and a clear understanding of the decision the evidence needs to inform.',
    items: [
      'Research question refinement.',
      'Study concept development.',
      'Feasibility assessment.',
      'Protocol development.',
      'Statistical analysis plan (SAP).',
      'Alignment of study design with research objectives and available data.',
    ],
    note: 'The study design is developed before analysis begins, so that every analytical choice traces back to the research objective.',
  },
  {
    id: 'cohort-and-endpoint-definitions',
    num: '02',
    title: 'Cohort and Endpoint Definitions',
    lead: 'A credible observational study depends on clearly defined study populations, exposures, comparators, and outcomes.',
    items: [
      'Cohort identification.',
      'Inclusion and exclusion criteria.',
      'Exposure definitions.',
      'Comparator definitions.',
      'Endpoint definitions.',
      'Follow-up definitions.',
      'Sensitivity analyses planned upfront.',
    ],
    note: 'Definitions are documented with clarity and consistency, so the reasoning behind every cohort and endpoint is transparent and reproducible.',
  },
  {
    id: 'analysis-in-real-world-data',
    num: '03',
    title: 'Analysis in Real-World Data',
    lead: 'Meritas Evidence conducts hands-on analysis using SAS and SQL within the relevant secure data environment.',
    items: [
      'Treatment patterns.',
      'Line-of-therapy analyses.',
      'Clinical and economic outcomes.',
      'Disease burden.',
      'Healthcare resource utilisation.',
      'Healthcare costs.',
      'Comparative effectiveness.',
      'Safety outcomes.',
      'Survival analysis.',
    ],
    note: 'Analytical decisions, cohort attrition, definitions, and assumptions are documented throughout the work — not reconstructed afterwards.',
  },
  {
    id: 'interpretation-and-dissemination',
    num: '04',
    title: 'Interpretation and Dissemination',
    lead: 'Statistical findings must be interpreted in the context of the research question, study design, and limitations of the underlying data.',
    items: [
      'Study reports.',
      'Research presentations.',
      'Congress abstracts.',
      'Scientific manuscripts.',
      'Results interpretation and discussion.',
    ],
    note: 'Deliverables communicate what the results do and do not demonstrate — with limitations stated plainly.',
  },
];

function ServiceDetail({ service, flip }: { service: (typeof SERVICES)[number]; flip: boolean }) {
  return (
    <section id={service.id} className={`scroll-mt-28 py-16 md:py-24 ${flip ? 'bg-white' : 'bg-ivory'}`}>
      <div className="container-site">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div>
              <p className="font-serif text-4xl text-teal-600">{service.num}</p>
              <h2 className="mt-5 font-serif text-3xl leading-tight md:text-4xl">{service.title}</h2>
              <p className="mt-6 text-lg leading-relaxed text-charcoal/85">{service.lead}</p>
              <p className="mt-6 border-l-2 border-sage-300 pl-5 text-[0.95rem] leading-relaxed text-charcoal/80">
                {service.note}
              </p>
            </div>
            <div className="self-start rounded-md border border-navy-600/10 bg-white p-8 shadow-sm md:p-10">
              <h3 className="text-xs font-semibold uppercase tracking-eyebrow text-teal-500">
                {service.id === 'interpretation-and-dissemination' ? 'Deliverables may include' : 'Meritas Evidence supports'}
              </h3>
              <ul className="mt-6 grid gap-3.5 sm:grid-cols-2">
                {service.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[0.95rem] text-charcoal/85">
                    <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Services() {
  useSeo(seo);

  return (
    <>
      <PageHero
        eyebrow="Our Capabilities"
        title="Observational research, from concept to manuscript."
        description="We design and conduct observational studies using real-world data, supporting pharmaceutical and biotechnology teams throughout the evidence-generation lifecycle."
      />

      <section className="section-tint py-16 md:py-24">
        <div className="container-site">
          <SectionHeading
            eyebrow="How a Study Flows"
            title="The path from research question to published evidence."
            description="Every engagement follows the same disciplined sequence — each stage completed and documented before the next begins."
          />
          <Reveal className="mt-14">
            <StudyFlowchart />
          </Reveal>
        </div>
      </section>

      {SERVICES.map((s, i) => (
        <ServiceDetail key={s.id} service={s} flip={i % 2 === 1} />
      ))}

      <section className="bg-white py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow">Data and Tools</p>
            <h2 className="mt-4 font-serif text-3xl leading-tight md:text-4xl">Working with real-world data.</h2>
            <p className="mt-6 text-[0.95rem] leading-relaxed text-charcoal/80">
              Experience working with a range of real-world data environments and sources:
            </p>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {[
                'Administrative claims data',
                'Electronic health records (EHR)',
                'Inpatient datasets',
                'Medicare',
                'Medicaid',
                'IBM MarketScan',
              ].map((d) => (
                <li
                  key={d}
                  className="flex items-center gap-2 rounded-full border border-navy-600/15 bg-ivory px-4 py-2 text-xs font-semibold text-navy-600"
                >
                  <Database className="h-3.5 w-3.5 text-teal-500" aria-hidden="true" />
                  {d}
                </li>
              ))}
            </ul>
            <p className="mt-8 border-l-2 border-sage-300 pl-5 text-[0.9rem] leading-relaxed text-charcoal/75">
              These are data environments and sources with which the founder has experience. Meritas Evidence does not
              own these datasets and does not independently provide access to them.
            </p>
            <div className="mt-8 flex items-start gap-4 rounded-md bg-ivory p-6">
              <Wrench className="mt-0.5 h-5 w-5 shrink-0 text-teal-500" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-bold text-navy-600">Tools</h3>
                <p className="mt-1 text-[0.95rem] text-charcoal/80">
                  SAS and SQL — used directly, hands-on, within the secure analysis environment.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <p className="eyebrow">Therapy Areas</p>
            <h2 className="mt-4 font-serif text-3xl leading-tight md:text-4xl">
              Experience across complex therapeutic areas.
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {['Oncology', 'Infectious diseases', 'Hepatitis C virus (HCV)', 'Antibiotics'].map((t) => (
                <li
                  key={t}
                  className="rounded-md border border-navy-600/10 bg-ivory px-6 py-5 font-serif text-lg text-navy-600 transition-colors hover:border-teal-500/40"
                >
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[0.95rem] leading-relaxed text-charcoal/80">
              The methods used in observational research can transfer across therapeutic areas. New areas are approached
              through careful study of the clinical context, data, and research question.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-navy-600 py-20 md:py-28">
        <div className="container-site">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <Reveal>
              <ShieldCheck className="h-10 w-10 text-sage-300" aria-hidden="true" />
              <h2 className="mt-6 font-serif text-3xl leading-tight text-white md:text-4xl">
                Your data stays in your secure environment.
              </h2>
            </Reveal>
            <Reveal delay={140}>
                  <div className="space-y-5 text-lg leading-relaxed text-ivory/90">
                  <p>
                  Analysis is carried out inside the client's or data vendor's secure data environment, under their
                  data-use and confidentiality terms.
                  </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-md border border-white/15 bg-navy-500/40 p-6">
                    <p className="text-xs font-semibold uppercase tracking-eyebrow text-sage-300">Never leaves</p>
                    <p className="mt-2 text-[0.95rem] text-ivory/90">Patient-level data does not move to Meritas Evidence.</p>
                  </div>
                  <div className="rounded-md border border-white/15 bg-navy-500/40 p-6">
                    <p className="text-xs font-semibold uppercase tracking-eyebrow text-sage-300">Only output</p>
                    <p className="mt-2 text-[0.95rem] text-ivory/90">
                      Only approved aggregate outputs leave the environment.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-20 md:py-28">
        <div className="container-site">
          <SectionHeading align="center" eyebrow="Engagement Models" title="Three ways to work together." />
          <div className="mt-12 grid gap-6 md:grid-cols-3 md:gap-8">
            {[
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
            ].map((o, i) => (
              <Reveal key={o.title} delay={i * 120}>
                <article className="card h-full">
                  <p className="font-serif text-2xl text-teal-600">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="mt-4 font-serif text-2xl text-navy-600">{o.title}</h3>
                  <p className="mt-4 text-[0.95rem] leading-relaxed text-charcoal/80">{o.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 text-center">
            <Link to="/contact" className="btn-primary">
              Let's Discuss Your Study
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
