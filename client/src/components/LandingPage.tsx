import type { FC } from 'react'

interface LandingPageProps {
  onStartTrial: () => void
  onSignUp: () => void
}

export const LandingPage: FC<LandingPageProps> = ({ onStartTrial, onSignUp }) => {
  const scrollToId = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      {/* Navbar */}
      <header className="border-b border-slate-800/60 bg-slate-950/80 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-sky-500 to-emerald-400 flex items-center justify-center shadow-lg shadow-sky-500/30">
              <span className="text-xs font-bold tracking-tight">IP</span>
            </div>
            <span className="text-lg font-semibold tracking-tight">InspectPin</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <button
              type="button"
              onClick={() => scrollToId('features')}
              className="text-slate-300 hover:text-white"
            >
              Features
            </button>
            <button
              type="button"
              onClick={() => scrollToId('pricing')}
              className="text-slate-300 hover:text-white"
            >
              Pricing
            </button>
          </nav>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onSignUp}
              className="hidden md:inline-flex px-3 py-1.5 text-sm rounded-lg border border-slate-700 text-slate-100 hover:bg-slate-800"
            >
              Sign Up
            </button>
            <button
              type="button"
              onClick={onStartTrial}
              className="inline-flex px-4 py-2 text-sm font-semibold rounded-lg bg-sky-500 text-slate-950 shadow-md shadow-sky-500/40 hover:bg-sky-400"
            >
              Start Free Trial
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="max-w-6xl mx-auto px-4 pb-16 pt-10 md:pt-16 space-y-20">
        <section className="grid gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] items-center">
          <div className="space-y-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1 text-xs text-slate-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Purpose-built for building inspectors
            </p>
            <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-white">
              Building Inspections
              <span className="block bg-gradient-to-r from-sky-400 to-emerald-300 bg-clip-text text-transparent">
                Made Simple
              </span>
            </h1>
            <p className="text-slate-300 text-sm md:text-base max-w-xl">
              InspectPin turns your floor plans into interactive inspection maps. Drop pins, attach photos, and track
              every defect across your building in one clean, visual workspace.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onStartTrial}
                className="px-5 py-2.5 rounded-lg bg-sky-500 text-slate-950 text-sm font-semibold shadow-lg shadow-sky-500/40 hover:bg-sky-400"
              >
                Start Free Trial
              </button>
              <button
                type="button"
                onClick={onSignUp}
                className="px-5 py-2.5 rounded-lg border border-slate-700 text-slate-100 text-sm font-medium hover:bg-slate-900"
              >
                Sign Up
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
              <span>No credit card required</span>
              <span className="h-1 w-1 rounded-full bg-slate-700" />
              <span>Designed for on-site workflows</span>
            </div>
          </div>

          {/* Simple illustration */}
          <div className="relative">
            <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 p-4 shadow-xl shadow-sky-900/40">
              <div className="flex items-center justify-between mb-3">
                <div className="h-2 w-16 rounded-full bg-slate-700" />
                <div className="flex gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-700" />
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-700" />
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-700" />
                </div>
              </div>
              <div className="rounded-xl bg-slate-900 border border-slate-800 p-4">
                <div className="aspect-[4/3] rounded-lg bg-slate-950 border border-slate-800 relative overflow-hidden">
                  <div className="absolute inset-6 border border-dashed border-slate-700/80 rounded-lg" />
                  <div className="absolute inset-10 grid grid-cols-3 gap-3">
                    <div className="rounded-md border border-slate-800 bg-slate-900/80" />
                    <div className="rounded-md border border-slate-800 bg-slate-900/80" />
                    <div className="rounded-md border border-slate-800 bg-slate-900/80" />
                    <div className="rounded-md border border-slate-800 bg-slate-900/80" />
                    <div className="rounded-md border border-slate-800 bg-slate-900/80" />
                    <div className="rounded-md border border-slate-800 bg-slate-900/80" />
                  </div>
                  {/* Pins */}
                  <div className="absolute left-10 top-9 h-4 w-4 rounded-full bg-red-500 shadow-[0_0_0_6px_rgba(239,68,68,0.2)] border border-slate-900" />
                  <div className="absolute right-16 top-16 h-4 w-4 rounded-full bg-yellow-400 shadow-[0_0_0_6px_rgba(250,204,21,0.2)] border border-slate-900" />
                  <div className="absolute left-1/3 bottom-10 h-4 w-4 rounded-full bg-sky-400 shadow-[0_0_0_6px_rgba(56,189,248,0.2)] border border-slate-900" />
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-slate-300">
                  <span>Level 3 – West Wing</span>
                  <span className="text-slate-500">5 open defects</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="space-y-8">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">Everything in one canvas</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: 'Pin defects on floor plans',
                body: 'Drop pins directly onto building layouts to mark issues as you walk the site.',
              },
              {
                title: 'Photo documentation',
                body: 'Attach rich photo evidence to each pin so problems are impossible to miss.',
              },
              {
                title: 'Organized inspection records',
                body: 'Keep every inspection structured, searchable, and ready to share.',
              },
              {
                title: 'Faster reporting',
                body: 'Instantly visualize where problems exist and export insights in minutes.',
              },
            ].map((f) => (
              <article
                key={f.title}
                className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 shadow-sm shadow-slate-900/40"
              >
                <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-slate-800 text-sky-400">
                  <span className="text-lg">●</span>
                </div>
                <h3 className="text-sm font-semibold text-white mb-1.5">{f.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{f.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="space-y-6">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">How it works</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                step: '1',
                title: 'Upload floor plan',
                body: 'Start with a PDF or image of your layout – InspectPin turns it into an interactive canvas.',
              },
              {
                step: '2',
                title: 'Place pins to mark defects',
                body: 'Tap anywhere on the plan to drop a pin and categorize the issue.',
              },
              {
                step: '3',
                title: 'Add photos and notes',
                body: 'Attach photos, notes, and context so your team knows exactly what to fix.',
              },
            ].map((item) => (
              <article
                key={item.step}
                className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 shadow-sm shadow-slate-900/40"
              >
                <div className="mb-3 inline-flex h-7 w-7 items-center justify-center rounded-full bg-sky-500/10 text-xs font-semibold text-sky-400 border border-sky-500/40">
                  {item.step}
                </div>
                <h3 className="text-sm font-semibold text-white mb-1.5">{item.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="space-y-6">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white">Simple pricing</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {/* Free */}
            <article className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 flex flex-col gap-4">
              <div>
                <h3 className="text-sm font-semibold text-white">Free Trial</h3>
                <p className="mt-1 text-xs text-slate-400">Try the full platform for 30 days.</p>
              </div>
              <div className="text-3xl font-semibold text-white">
                $0 <span className="text-sm font-normal text-slate-400">/ 1 month</span>
              </div>
              <ul className="text-xs text-slate-300 space-y-1.5">
                <li>• Full platform access</li>
                <li>• Upload floor plans</li>
                <li>• Pin defects</li>
                <li>• Upload photos</li>
              </ul>
              <button
                type="button"
                onClick={onStartTrial}
                className="mt-2 inline-flex justify-center rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-100 hover:bg-slate-900"
              >
                Start Free Trial
              </button>
            </article>

            {/* Pro */}
            <article className="rounded-2xl border border-sky-500/60 bg-sky-500/10 p-6 flex flex-col gap-4 shadow-[0_0_40px_rgba(56,189,248,0.25)]">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-white">Pro Plan</h3>
                  <p className="mt-1 text-xs text-sky-100/80">For teams running inspections every week.</p>
                </div>
                <span className="rounded-full bg-sky-500/20 px-2 py-0.5 text-[10px] font-semibold text-sky-200 border border-sky-500/50">
                  Most popular
                </span>
              </div>
              <div className="text-3xl font-semibold text-white">
                $5 <span className="text-sm font-normal text-sky-100/80">/ month</span>
              </div>
              <ul className="text-xs text-sky-50 space-y-1.5">
                <li>• Unlimited inspections</li>
                <li>• Unlimited photo uploads</li>
                <li>• Long-term project storage</li>
                <li>• Priority support</li>
              </ul>
              <button
                type="button"
                onClick={onSignUp}
                className="mt-2 inline-flex justify-center rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-sky-400 shadow-md shadow-sky-500/50"
              >
                Sign Up
              </button>
            </article>
          </div>
        </section>

        {/* CTA */}
        <section className="rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-900 to-slate-950 p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl md:text-2xl font-semibold text-white">Start Inspecting Smarter Today</h2>
            <p className="mt-2 text-sm text-slate-300">
              Upload your first floor plan in minutes and see every defect in context.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onStartTrial}
              className="px-5 py-2.5 rounded-lg bg-sky-500 text-slate-950 text-sm font-semibold shadow-md shadow-sky-500/50 hover:bg-sky-400"
            >
              Start Free Trial
            </button>
            <button
              type="button"
              onClick={onSignUp}
              className="px-5 py-2.5 rounded-lg border border-slate-700 text-slate-100 text-sm font-medium hover:bg-slate-900"
            >
              Sign Up
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950/90">
        <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <span>InspectPin</span>
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => scrollToId('features')}
              className="hover:text-slate-200"
            >
              Features
            </button>
            <button
              type="button"
              onClick={() => scrollToId('pricing')}
              className="hover:text-slate-200"
            >
              Pricing
            </button>
            <button type="button" onClick={onSignUp} className="hover:text-slate-200">
              Sign Up
            </button>
          </div>
          <span>© {new Date().getFullYear()} InspectPin. All rights reserved.</span>
        </div>
      </footer>
    </div>
  )
}

