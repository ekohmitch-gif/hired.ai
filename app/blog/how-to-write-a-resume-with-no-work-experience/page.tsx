import type { Metadata } from 'next';
import Link from 'next/link';
import SubscribeForm from '../SubscribeForm';

const ARTICLE_TITLE = 'How to Write a Resume When You Have No Work Experience';
const ARTICLE_DESCRIPTION =
  'No job history does not mean no resume. Build one from school, training, volunteering, and everyday work, without inventing anything.';
const ARTICLE_URL =
  'https://www.enhancerez.com/blog/how-to-write-a-resume-with-no-work-experience';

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

export default function NoWorkExperienceArticlePage() {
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
            A blank work history section stops a lot of people before they start. The worry is
            understandable. Every job posting seems to ask for experience, and the resume is
            supposed to prove it. But a resume with no paid jobs is not an empty resume. It is a
            resume that has to draw on different material, and the material is usually there once
            you look for it.
          </P>
          <P>
            The mistake is to leave the page blank or to fill it with invented jobs. Both fail for
            the same reason. A blank page gives the reader nothing to judge. An invented job gives
            them something that falls apart the moment anyone asks about it. The honest middle path
            is to show real things you have done, even if nobody paid you for them, and to describe
            them the way you would describe a job.
          </P>

          <StepHeading>Start with what you have actually done</StepHeading>
          <P>
            School projects count when they involved real work. So does training, a certificate
            course, volunteer work, helping run a family business, church or community work,
            coaching, tutoring, and caring for family. Short term or informal work counts too, if
            you can describe what you did and what changed because of it. The test is simple. Could
            you talk about it for two minutes if an interviewer asked? If yes, it belongs on the
            page.
          </P>
          <P>
            Put the strongest material first. For most people with no work history, that means
            education goes near the top, with the school, the dates, and anything concrete you
            finished. A course, a certification, or a project with a clear result is worth naming.
            Then add a section for projects, volunteering, or relevant experience, and give each
            entry the same shape a job would get. One line for what it was and when, then two or
            three lines for what you did.
          </P>

          <StepHeading>Write actions and outcomes, not titles</StepHeading>
          <P>
            Say what you did, who it helped, and what happened next. Organized a food drive at
            school that collected donations for 40 families tells a reader far more than
            Volunteering. Built a small website for a family member shop and kept the opening hours
            and menu up to date is a real result, even though nobody paid for it. Keep every line
            true. If you do not know a number, leave it out. A plain true sentence beats a precise
            sounding invented one every time.
          </P>
          <P>
            Skills belong on the page, but only the ones you can actually use. A skills list is a
            promise. If you list a tool, a language, or a piece of software, expect to be asked
            about it. List the ones tied to something you have done, and leave out the ones you only
            read about once. Two honest skills are worth more than ten borrowed ones. Our guide to{' '}
            <Link href="/blog/resume-keywords" className="text-amber-600 font-semibold hover:underline">
              resume keywords
            </Link>{' '}
            shows how to place those skills so a reader finds them.
          </P>

          <StepHeading>Use the job posting as your guide</StepHeading>
          <P>
            Read the posting slowly, note the words it repeats, and check which of your experiences
            match. If the posting asks for customer service and you have helped customers at a
            school event, a church welcome desk, or a family shop, that is the match to write
            about. The point is not to copy the posting. The point is to show the reader the overlap
            between what they need and what you have already done. The same method works for every
            application, and our guide on{' '}
            <Link
              href="/blog/how-to-tailor-your-resume-to-a-job-description"
              className="text-amber-600 font-semibold hover:underline"
            >
              how to tailor your resume to a job description
            </Link>{' '}
            walks through it step by step.
          </P>
          <P>
            A short summary at the top helps, kept to two or three sentences. Say what you are
            looking for and what you bring. A new graduate might write that they recently finished a
            computer science degree and are looking for a first support role, with hands on practice
            from coursework and a part time campus job. That is enough. It sets the direction, and
            the rest of the page fills it in.
          </P>

          <StepHeading>What to leave out</StepHeading>
          <P>
            Do not pad the page with a long list of hobbies unless a hobby shows a skill the job
            needs. Do not use a fancy template that hides a thin page behind design. Do not write
            references available on request as a line of its own. And do not apologize for having
            no experience anywhere on the page. The resume is not the place to explain what you
            lack. It is the place to show what you have.
          </P>
          <P>
            Length matters less than most people think. One page is right for a first resume. If
            you have to stretch to fill it, you are probably listing things that do not help. If
            you have to cut to fit, cut the weakest entries first, not the strongest.
          </P>

          <StepHeading>Check it before you send</StepHeading>
          <P>
            When the draft is done, read it out loud. Anything that sounds vague or borrowed should
            be rewritten in your own words. Ask someone who knows your work to check it for truth.
            Then run it against a real posting to see which skills are missing, and add only the
            ones you can honestly claim.
          </P>
          <P>
            You can check your own draft the same way. Paste your resume and the job description
            into the free scan on{' '}
            <Link href="/" className="text-amber-600 font-semibold hover:underline">
              EnhanceRez
            </Link>{' '}
            and see your match rate in about 30 seconds, with the skills the posting asks for listed
            plainly. It costs nothing to scan, and no account is needed to try it. The free tier
            includes 3 download credits per week for the versions you tailor. For people applying
            often, Pro is $12 per month with a 7 day free trial, with unlimited downloads, all 3
            templates, and the Job Application Tracker. See{' '}
            <Link href="/pricing" className="text-amber-600 font-semibold hover:underline">
              pricing
            </Link>{' '}
            for the full breakdown.
          </P>

          <div className="bg-white border border-amber-300 rounded-2xl p-6 mt-8 space-y-3 shadow-sm text-center">
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              Check your first resume before you send it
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
