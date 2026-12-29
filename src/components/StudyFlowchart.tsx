import { Fragment } from 'react';
import { MoveDown, MoveRight } from 'lucide-react';

const STAGES = [
  {
    num: '1',
    title: 'Frame the Question',
    points: ['Decision to inform', 'Population & outcomes', 'Feasibility in the data source'],
  },
  {
    num: '2',
    title: 'Design the Study',
    points: ['Protocol', 'Statistical analysis plan', 'Cohorts, endpoints, sensitivity analyses'],
  },
  {
    num: '3',
    title: 'Analyse Hands-On',
    points: ['SAS & SQL', 'Documented attrition', 'Transparent assumptions'],
  },
  {
    num: '4',
    title: 'Interpret & Disseminate',
    points: ['Context & limitations', 'Audience-ready outputs'],
  },
];

const DELIVERABLES = ['Study Report', 'Research Presentation', 'Congress Abstract', 'Scientific Manuscript'];

export function StudyFlowchart() {
  return (
    <div>
      <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-stretch lg:gap-2">
        {STAGES.map((s, i) => (
          <Fragment key={s.num}>
            <article className="card flex-1 basis-0 p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy-600 font-serif text-base text-sage-300">
                  {s.num}
                </span>
                <h3 className="font-serif text-lg leading-snug text-navy-600">{s.title}</h3>
              </div>
              <ul className="mt-4 space-y-2">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-[0.85rem] text-charcoal/75">
                    <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-sage-400" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
            {i < STAGES.length - 1 && (
              <>
                <MoveRight className="hidden h-6 w-6 self-center text-teal-500 lg:block" aria-hidden="true" />
                <MoveDown className="mx-auto h-6 w-6 text-teal-500 lg:hidden" aria-hidden="true" />
              </>
            )}
          </Fragment>
        ))}
      </div>

      <div className="mt-2 flex flex-col items-center">
        <span className="h-9 w-px bg-sage-300" aria-hidden="true" />
        <div className="w-full rounded-md border border-sage-300/60 bg-ivory px-6 py-5 text-center">
          <p className="text-[0.7rem] font-bold uppercase tracking-eyebrow text-teal-500">Deliverables</p>
          <ul className="mt-3 flex flex-wrap justify-center gap-2.5">
            {DELIVERABLES.map((d) => (
              <li
                key={d}
                className="rounded-full border border-navy-600/15 bg-white px-4 py-1.5 text-xs font-semibold text-navy-600"
              >
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
