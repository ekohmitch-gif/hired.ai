import type { Metadata } from 'next';
import Link from 'next/link';
import SubscribeForm from './SubscribeForm';

export const metadata: Metadata = {
  title: 'Blog, EnhanceRez | AI Resume Builder',
  description:
    'Practical guides from EnhanceRez on resumes and job applications, covering how to tailor your resume, understand ATS match scores, use resume keywords honestly, and judge AI resume builders.',
  openGraph: {
    title: 'Blog, EnhanceRez | AI Resume Builder',
    description:
      'Practical guides from EnhanceRez on resumes and job applications, covering how to tailor your resume, understand ATS match scores, use resume keywords honestly, and judge AI resume builders.',
    url: 'https://www.enhancerez.com/blog',
    siteName: 'EnhanceRez',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Blog, EnhanceRez | AI Resume Builder',
    description:
      'Practical guides from EnhanceRez on resumes and job applications, covering how to tailor your resume, understand ATS match scores, use resume keywords honestly, and judge AI resume builders.',
  },
};

const ARTICLES = [
  {
    href: '/blog/how-to-tailor-your-resume-to-a-job-description',
    title: 'How to Tailor Your Resume to a Job Description (So It Passes the ATS)',
    description:
      'A step by step guide to matching your resume to each posting: mirror the language, lead with results, and check your match before you send.',
  },
  {
    href: '/blog/what-is-a-good-ats-match-score',
    title: 'What Is a Good ATS Match Score? (And What to Do If Yours Is Low)',
    description:
      'What a match score measures, what the ranges tend to mean, why a perfect score is not the goal, and the honest steps to raise a low score.',
  },
  {
    href: '/blog/resume-keywords',
    title: 'Resume Keywords: What They Are, Where to Find Them, and How to Use Them',
    description:
      'What keywords are, where to mine them from a posting, how to place them naturally in your summary, skills, and bullets, and why stuffing hurts.',
  },
  {
    href: '/blog/how-to-write-a-resume-with-no-work-experience',
    title: 'How to Write a Resume When You Have No Work Experience',
    description:
      'No job history does not mean no resume. Build one from school, training, volunteering, and everyday work, without inventing anything.',
  },
  {
    href: '/blog/how-to-write-a-cover-letter',
    title: 'How to Write a Cover Letter That Gets Read',
    description:
      'Connect your real experience to this role in a few short paragraphs. The structure that works, and what to leave out.',
  },
  {
    href: '/blog/are-ai-resume-builders-worth-it',
    title: 'Are AI Resume Builders Worth It? An Honest Look at What They Can and Cannot Do',
    description:
      'What AI builders help with, what they cannot do, why fabricated detail is the main risk, and how to evaluate one before you pay.',
  },
];

export default function BlogIndexPage() {
  return (
    <main className="min-h-screen bg-[#FAFAF9] text-slate-800 font-sans antialiased px-4 py-6 sm:px-6 sm:py-10">
      <div className="max-w-3xl mx-auto space-y-6">
        <header className="flex justify-between items-center border-b border-slate-200 pb-4">
          <Link href="/" className="text-2xl font-bold font-serif text-slate-900">
            Enhancerez<span className="text-amber-600">.com</span>
          </Link>
          <Link
            href="/"
            className="text-xs font-semibold px-3.5 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 transition"
          >
            ← Back to home
          </Link>
        </header>

        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Blog</h1>
          <p className="text-xs text-slate-500 leading-relaxed">
            Plain, practical guides on resumes and job applications. No fluff, and no advice we
            would not give a friend who is applying this week.
          </p>
        </div>

        <div className="space-y-4">
          {ARTICLES.map((a) => (
            <Link
              key={a.href}
              href={a.href}
              className="block bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-2 shadow-sm hover:border-amber-300 transition"
            >
              <h2 className="text-lg font-bold text-slate-900 leading-snug">{a.title}</h2>
              <p className="text-sm text-slate-500 leading-relaxed">{a.description}</p>
              <p className="text-xs text-amber-600 font-semibold">Read the guide →</p>
            </Link>
          ))}
        </div>

        <SubscribeForm />
      </div>

      {/* Site Footer */}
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
