import { useState, type FormEvent } from 'react';
import { CheckCircle2, Linkedin, Mail, MapPin, AlertCircle } from 'lucide-react';
import { useSeo } from '@/lib/seo';
import { contact as seo } from '@/lib/seoData';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';

const TOPICS = [
  'Study Concept and Protocol',
  'Feasibility Assessment',
  'Cohort and Endpoint Definitions',
  'Real-World Data Analysis',
  'Interpretation and Manuscript Support',
  'Senior Study Review',
  'Other',
];

type Status = 'idle' | 'submitting' | 'success' | 'error';

export function Contact() {
  useSeo(seo);
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setStatus('submitting');
    setErrorMessage('');

    try {
      const { supabase } = await import('@/lib/supabase');
      const { error } = await supabase.from('contact_enquiries').insert({
        full_name: String(formData.get('full_name') ?? ''),
        work_email: String(formData.get('work_email') ?? ''),
        company: String(formData.get('company') ?? ''),
        job_title: String(formData.get('job_title') ?? '') || null,
        topic: String(formData.get('topic') ?? ''),
        message: String(formData.get('message') ?? ''),
      });
      if (error) throw error;
      setStatus('success');
      form.reset();
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        err instanceof Error && err.message
          ? `Your enquiry could not be sent: ${err.message}`
          : 'Your enquiry could not be sent. Please try again.'
      );
    }
  }

  return (
    <>
      <PageHero
        eyebrow="Let's Talk"
        title="Let's discuss your research question."
        description="Planning an observational study or looking for experienced support with real-world evidence? A short introductory conversation is the best place to begin."
      />

      <section className="bg-ivory py-20 md:py-28">
        <div className="container-site grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <h2 className="font-serif text-2xl text-navy-600 md:text-3xl">Contact information</h2>
            <div className="divider-fine my-8" />
            <address className="not-italic">
              <p className="font-serif text-xl text-navy-600">Mahek Garg, PhD, MS</p>
              <p className="mt-1 text-sm font-semibold text-teal-600">Founder, Meritas Evidence</p>
            </address>
            <ul className="mt-8 space-y-5 text-[0.95rem] text-charcoal/85">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-500" aria-hidden="true" />
                <span>Gurugram, India</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-teal-500" aria-hidden="true" />
                <span className="italic text-charcoal/50">[Add official email address]</span>
              </li>
              <li className="flex items-start gap-3">
                <Linkedin className="mt-0.5 h-4 w-4 shrink-0 text-teal-500" aria-hidden="true" />
                <span className="italic text-charcoal/50">[Add official LinkedIn URL]</span>
              </li>
            </ul>
            <div className="mt-10 rounded-md border border-navy-600/10 bg-white p-6">
              <p className="text-[0.95rem] leading-relaxed text-charcoal/80">
                Enquiries are reviewed personally. You can expect a considered reply — not an automated sequence.
              </p>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="rounded-md border border-navy-600/10 bg-white p-8 shadow-sm md:p-10">
              {status === 'success' ? (
                <div className="py-10 text-center" role="status">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-teal-500" aria-hidden="true" />
                  <h2 className="mt-6 font-serif text-2xl text-navy-600">Thank you — your enquiry has been received.</h2>
                  <p className="mx-auto mt-4 max-w-md text-[0.95rem] leading-relaxed text-charcoal/80">
                    Your message has been saved and will be reviewed personally. If it contains an email address, a reply
                    will follow from that address.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="btn-secondary mt-8"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate={false}>
                  <h2 className="font-serif text-2xl text-navy-600">Send an enquiry</h2>
                  <div className="mt-8 grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="full_name" className="field-label">
                        Full Name <span className="text-teal-600" aria-hidden="true">*</span>
                      </label>
                      <input id="full_name" name="full_name" type="text" required autoComplete="name" className="field-input" placeholder="Jane Smith" />
                    </div>
                    <div>
                      <label htmlFor="work_email" className="field-label">
                        Work Email <span className="text-teal-600" aria-hidden="true">*</span>
                      </label>
                      <input id="work_email" name="work_email" type="email" required autoComplete="email" className="field-input" placeholder="jane@company.com" />
                    </div>
                    <div>
                      <label htmlFor="company" className="field-label">
                        Company / Organisation <span className="text-teal-600" aria-hidden="true">*</span>
                      </label>
                      <input id="company" name="company" type="text" required autoComplete="organization" className="field-input" placeholder="Company name" />
                    </div>
                    <div>
                      <label htmlFor="job_title" className="field-label">
                        Job Title <span className="font-normal text-charcoal/50">(optional)</span>
                      </label>
                      <input id="job_title" name="job_title" type="text" autoComplete="organization-title" className="field-input" placeholder="Your role" />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="topic" className="field-label">
                        What would you like to discuss? <span className="text-teal-600" aria-hidden="true">*</span>
                      </label>
                      <select id="topic" name="topic" required defaultValue="" className="field-input">
                        <option value="" disabled>
                          Select a topic…
                        </option>
                        {TOPICS.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="message" className="field-label">
                        Project Description / Research Question <span className="text-teal-600" aria-hidden="true">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={6}
                        className="field-input resize-y"
                        placeholder="Briefly describe the research question, the data source, and the decision the evidence needs to support."
                      />
                    </div>
                  </div>

                  {status === 'error' && (
                    <p className="mt-6 flex items-start gap-2 rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      {errorMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="btn-primary mt-8 w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === 'submitting' ? 'Sending…' : 'Send Enquiry'}
                  </button>

                  <p className="mt-6 text-[0.9rem] leading-relaxed text-charcoal/70">
                    Privacy note: the details you submit are used solely to respond to your enquiry. They are not shared
                    with third parties and are not added to any mailing list.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
