import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { useSeo } from '@/lib/seo';
import { publications as seo } from '@/lib/seoData';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';

const PUBLICATIONS = [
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

export function Publications() {
  useSeo(seo);

  return (
    <>
      <PageHero
        eyebrow="Selected Research"
        title="Research grounded in real-world evidence."
        description="Selected peer-reviewed publications reflecting work across treatment patterns, economic burden, healthcare resource utilisation, infectious diseases, and oncology."
      />

      <section className="bg-white py-20 md:py-28">
        <div className="container-site">
          <div className="space-y-8">
            {PUBLICATIONS.map((p, i) => (
              <Reveal key={p.title} delay={i * 90}>
                <article className="card group flex flex-col gap-6 md:flex-row md:items-start md:gap-10">
                  <div className="flex items-center gap-3 md:w-40 md:shrink-0 md:flex-col md:items-start md:gap-2">
                    <span className="flex h-11 w-11 items-center justify-center rounded-sm bg-ivory text-teal-500">
                      <BookOpen className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-serif text-3xl text-teal-600">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <div>
                    <h2 className="font-serif text-xl leading-snug text-navy-600 md:text-2xl">{p.title}</h2>
                    <dl className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.95rem]">
                      <div className="flex items-center gap-2">
                        <dt className="sr-only">Journal</dt>
                        <dd className="font-semibold text-teal-600">{p.journal}</dd>
                      </div>
                      <span className="text-charcoal/30" aria-hidden="true">·</span>
                      <div>
                        <dt className="sr-only">Year</dt>
                        <dd className="text-charcoal/70">{p.year}</dd>
                      </div>
                      <span className="text-charcoal/30" aria-hidden="true">·</span>
                      <div>
                        <dt className="sr-only">Authors</dt>
                        <dd className="text-charcoal/70">{p.authors}</dd>
                      </div>
                    </dl>
                    <p className="mt-4 text-xs italic text-charcoal/45">
                      Publication link available upon request — a "View Publication" button will be added once official
                      DOIs or URLs are supplied.
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-600 py-20 md:py-28">
        <div className="container-site max-w-3xl text-center">
          <Reveal>
            <h2 className="font-serif text-3xl leading-tight text-white md:text-4xl">Research that informs decisions.</h2>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-ivory/90">
              If your team is planning an observational study, the same rigour behind this published work can be applied
              to your research question.
            </p>
            <div className="mt-9">
              <Link to="/contact" className="btn-light">
                Discuss a Research Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
