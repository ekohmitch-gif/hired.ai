import type { Metadata } from 'next';
import Link from 'next/link';
import SubscribeForm from '../SubscribeForm';

const ARTICLE_TITLE = 'How to Write a Cover Letter That Gets Read';
const ARTICLE_DESCRIPTION =
  'A cover letter has one job, connect your real experience to this role in a few short paragraphs. Here is the structure, with what to leave out.';
const ARTICLE_URL = 'https://www.enhancerez.com/blog/how-to-write-a-cover-letter';

export const metadata: Metadata = {
  title: `${ARTICLE_TITLE} | EnhanceRez`,
  description: ARTICLE_DESCRIPTION,
  openGraph: {
    title: `${ARTICLE_TITLE} | EnhanceRez`,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    siteName: 'EnhanceRez',
    type: 'article',
  },
  twitter: {
    card: 'summary',
    title: `${ARTICLE_TITLE} | EnhanceRez`,
    description: ARTICLE_DESCRIPTION,
  },
};

function StepHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight pt-6">
      {children}
    </h2>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="text-sm sm:text-[15px] leading-7 text-slate-600">{children}</p>;
}

export default function CoverLetterArticlePage() {
  return (
    <main className="min-h-screen bg-[#FAFAF9] text-slate-800 font-sans antialiased px-4 py-6 sm:px-6 sm:py-10">
      <div className="max-w-3xl mx-auto">
        <header className="flex justify-between items-center border-b border-slate-200 pb-4">
          <Link href="/" className="text-2xl font-bold font-serif text-slate-900">
            Enhancerez<span className="text-amber-600">.com</span>
          </Link>
          <Link
            href="/blog"
            className="text-xs font-semibold px-3.5 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 transition"
          >
            ← All articles
          </Link>
        </header>

        <article className="space-y-4 pt-6">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
            {ARTICLE_TITLE}
          </h1>

          <P>
            Most cover letters fail in the first two lines. They open with a sentence that could be
            sent to any company, then repeat the resume in paragraph form. A reader who sees dozens
            of applications a week learns to stop reading by the second sentence. The fix is not
            clever writing. It is specificity. A good cover letter proves, quickly, that you read
            this posting and that your real experience connects to it.
          </P>
          <P>
            Keep it short. Three or four paragraphs, under 300 words, is enough for almost every
            role. Every paragraph should earn its place. If a sentence would still be true for a
            different company and a different job, it is probably filler.
          </P>

          <StepHeading>Open on the role, not on yourself</StepHeading>
          <P>
            Name the job and one concrete thing about the company or the work that drew you. A
            product you have used, a customer group you know, a problem the team is solving. Then
            connect it to what you bring in the same breath. That opening tells the reader this
            letter was written for them, which is the whole point of sending one.
          </P>
          <P>
            Skip the formal throat clearing. To whom it may concern and I am writing to express my
            interest waste the most valuable lines on the page. If you know the hiring manager's name,
            use it. If you do not, start with the role itself.
          </P>

          <StepHeading>Prove the match with two examples</StepHeading>
          <P>
            Pick the two requirements the posting repeats most, then give one real example for each.
            Say what you did, who it helped, and what happened. Numbers help when they are true and
            you can explain them in an interview. When you do not know a number, a plain true
            sentence beats a precise sounding invented one.
          </P>
          <P>
            This is the same matching work as tailoring the resume itself. Our guide on{' '}
            <Link
              href="/blog/how-to-tailor-your-resume-to-a-job-description"
              className="text-amber-600 font-semibold hover:underline"
            >
              how to tailor your resume to a job description
            </Link>{' '}
            shows how to find those requirements, and the guide to{' '}
            <Link href="/blog/resume-keywords" className="text-amber-600 font-semibold hover:underline">
              resume keywords
            </Link>{' '}
            shows how to use the posting language without borrowing experience you do not have.
          </P>

          <StepHeading>Close with a clear next step</StepHeading>
          <P>
            End by saying you would welcome a conversation about the role, and thank the reader for
            their time. One or two sentences is enough. Do not apologize for gaps, do not explain
            what you lack, and do not promise skills you cannot show. The letter is a door opener,
            not a confession.
          </P>
          <P>
            Read it out loud before you send. Anything that sounds like a template should be
            rewritten in your own words. Check every claim the way an interviewer would. Could you
            talk about it for two minutes? If not, cut it or make it true.
          </P>

          <StepHeading>When a cover letter matters most</StepHeading>
          <P>
            Some postings ask for one and some do not. When the posting asks, send one, because
            skipping it reads as not following instructions. When it is optional, a short specific
            letter still helps most where the match is not obvious on paper, a career change, a
            first job, or experience from a different setting that transfers. Our guide on{' '}
            <Link
              href="/blog/how-to-write-a-resume-with-no-work-experience"
              className="text-amber-600 font-semibold hover:underline"
            >
              writing a resume with no work experience
            </Link>{' '}
            covers that case.
          </P>
          <P>
            You can draft the letter alongside the resume. EnhanceRez includes a cover letter
            generator, and the free scan checks your resume against the posting first, so the letter
            and the resume tell the same honest story. The free tier includes 3 download credits per
            week. Pro is $12 per month with a 7 day free trial, with unlimited downloads, all 3
            templates, and the Job Application Tracker. See{' '}
            <Link href="/pricing" className="text-amber-600 font-semibold hover:underline">
              pricing
            </Link>{' '}
            for the full breakdown.
          </P>

          <div className="bg-white border border-amber-300 rounded-2xl p-6 mt-8 space-y-3 shadow-sm text-center">
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              Check your match before you write
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed max-w-xl mx-auto">
              Paste your resume and a job description into EnhanceRez and get your Match Rate in
              about 30 seconds. Free, and no account is needed to scan.
            </p>
            <Link
              href="/"
              className="inline-block bg-amber-400 text-slate-950 font-semibold text-sm px-6 py-2.5 rounded-lg hover:bg-amber-300 transition shadow"
            >
              Run the free scan
            </Link>
            <p className="text-[11px] text-slate-500">
              Applying to several roles?{' '}
              <Link href="/pricing" className="text-amber-600 hover:underline">
                See Pro pricing
              </Link>
              .
            </p>
          </div>
        </article>

        <div className="pt-8">
          <SubscribeForm />
        </div>
      </div>

      <footer className="max-w-3xl mx-auto mt-10 border-t border-slate-200 pt-5 pb-2 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-[11px] text-slate-500">
          Enhancerez<span className="text-amber-600">.com</span>, AI Resume Builder
        </p>
        <nav className="flex items-center gap-4 text-[11px] text-slate-500">
          <Link href="/pricing" className="hover:text-amber-600 transition">Pricing</Link>
          <Link href="/blog" className="hover:text-amber-600 transition">Blog</Link>
          <Link href="/terms" className="hover:text-amber-600 transition">Terms</Link>
          <Link href="/privacy" className="hover:text-amber-600 transition">Privacy</Link>
          <Link href="/contact" className="hover:text-amber-600 transition">Contact</Link>
        </nav>
      </footer>
    </main>
  );
}
