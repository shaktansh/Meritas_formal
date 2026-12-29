/*
# Create contact_enquiries table

1. Plain-English explanation
- Stores enquiries submitted through the "Discuss a Project" contact form on the
  Meritas Evidence website. Each row is one prospective client enquiry.

2. New Tables
- `contact_enquiries`
  - `id` (uuid, primary key, auto-generated)
  - `full_name` (text, not null) — person submitting the enquiry
  - `work_email` (text, not null) — reply-to address
  - `company` (text, not null) — company / organisation
  - `job_title` (text, nullable) — optional
  - `topic` (text, not null) — what the enquiry is about (dropdown value)
  - `message` (text, not null) — project description / research question
  - `created_at` (timestamptz, defaults to now)

3. Security
- Enable RLS on `contact_enquiries`.
- Grant INSERT to `anon` and `authenticated` (public contact form, no sign-in).
- Single INSERT policy for anon + authenticated; no read/update/delete policies,
  so submitted enquiries cannot be read back through the public Data API.
- Only the seven user-provided columns are granted; `id` and `created_at` are
  server-generated.

4. Notes
- Single-tenant, no-auth app: the form is intentionally public.
- Reading enquiries requires service_role access (owner's own tooling).
*/

CREATE TABLE IF NOT EXISTS contact_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  work_email text NOT NULL,
  company text NOT NULL,
  job_title text,
  topic text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_enquiries ENABLE ROW LEVEL SECURITY;

GRANT INSERT (full_name, work_email, company, job_title, topic, message) ON contact_enquiries TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can submit an enquiry" ON contact_enquiries;

CREATE POLICY "Anyone can submit an enquiry"
ON contact_enquiries FOR INSERT
TO anon, authenticated
WITH CHECK (
  full_name IS NOT NULL
  AND work_email IS NOT NULL
  AND company IS NOT NULL
  AND topic IS NOT NULL
  AND message IS NOT NULL
);