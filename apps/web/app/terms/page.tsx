import type { Metadata } from 'next'
import Link from 'next/link'
import { PixelGrid } from '../../components/PixelGrid'

export const metadata: Metadata = {
  title: 'Terms of Service — CoxistAi',
  description:
    'Terms governing the use of CoxistAi cross-platform creator monitoring, free trials, and AI guidance.',
}

const NAV_CTA_CLASS =
  'inline-flex items-center justify-center gap-1.5 p-[10px] text-[14px] font-medium text-white rounded-[8px] border border-[#5a84bd] bg-gradient-to-b from-[#2b86ff] to-[#004eb8] shadow-[inset_0_1px_0_rgba(255,255,255,0.36),inset_0_-1px_0_rgba(0,24,68,0.42),0_3px_10px_rgba(0,99,225,0.28),0_1px_2px_rgba(0,24,68,0.14)] transition-all duration-150 hover:brightness-105 hover:-translate-y-px'

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/88 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-[1120px] mx-auto px-6 py-[14px] flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-[10px]">
            <img src="/svglogo.svg" alt="CoxistAi" width={28} height={28} className="h-7 w-7" />
            <img src="/textlogo.svg" alt="CoxistAi" className="h-6 w-auto" />
          </Link>

          <div className="hidden md:flex items-center gap-7">
            <Link
              href="/#features"
              className="text-[14px] font-medium tracking-[-0.01em] text-slate-500 hover:text-slate-900 transition-colors"
            >
              Features
            </Link>
            <Link
              href="/#comparison"
              className="text-[14px] font-medium tracking-[-0.01em] text-slate-500 hover:text-slate-900 transition-colors"
            >
              Why CoxistAi
            </Link>
            <Link
              href="/#pricing"
              className="text-[14px] font-medium tracking-[-0.01em] text-slate-500 hover:text-slate-900 transition-colors"
            >
              Pricing
            </Link>
            <Link
              href="/#faq"
              className="text-[14px] font-medium tracking-[-0.01em] text-slate-500 hover:text-slate-900 transition-colors"
            >
              FAQ
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/#pricing" className={NAV_CTA_CLASS}>
              Start free trial
            </Link>
          </div>
        </div>
      </nav>

      {/* Header */}
      <header className="relative w-full overflow-hidden border-b border-slate-200 bg-slate-50">
        <PixelGrid theme="light" cellSize={28} />
        <div className="relative z-10 max-w-[820px] mx-auto px-6 pt-14 pb-12">
          <span className="inline-block text-[12px] font-medium uppercase tracking-[0.06em] text-[#0063e1] mb-3">
            Legal &amp; Subscriptions
          </span>
          <h1 className="text-[30px] md:text-[44px] font-medium leading-[1.1] tracking-[-0.04em] text-slate-900 mb-[14px]">
            Terms of Service
          </h1>
          <p className="text-[14px] text-slate-500">Last updated: November 25, 2026</p>
        </div>
      </header>

      {/* Body */}
      <main className="max-w-[820px] mx-auto px-6 pt-14 pb-20 w-full flex flex-col gap-9">
        <div className="py-5 px-6 bg-slate-50 border border-slate-200 border-l-[3px] border-l-[#0063e1] rounded-[10px] text-[14px] leading-[1.6] text-slate-700">
          <strong className="font-medium text-slate-900">Guidance Only:</strong> CoxistAi provides
          analytics aggregation, trend-bounded OKR suggestions, and weekly plain-language summaries
          for informational guidance. We never guarantee or promise specific view counts, reach,
          subscriber growth, or revenue.
        </div>

        <section className="flex flex-col gap-3">
          <h2 className="text-[22px] font-medium tracking-[-0.03em] text-slate-900 leading-[1.25]">
            1. Acceptance of Terms
          </h2>
          <p className="text-[16px] leading-[1.65] text-slate-600">
            By creating an account or connecting a creator platform to CoxistAi, you agree to these
            Terms of Service and our{' '}
            <Link href="/privacy" className="text-[#0063e1] underline">
              Privacy Policy
            </Link>
            . You must be authorized to access and connect the YouTube, Instagram, or Facebook
            accounts you link to your workspace.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-[22px] font-medium tracking-[-0.03em] text-slate-900 leading-[1.25]">
            2. Service Scope &amp; Platform Integrations
          </h2>
          <ul className="pl-5 list-disc flex flex-col gap-[10px] text-[16px] leading-[1.6] text-slate-600">
            <li>
              <strong className="font-medium text-slate-900">Read-Only Access:</strong> CoxistAi
              connects to YouTube, Instagram (professional Business or Creator accounts), and
              Facebook Pages using read-only OAuth scopes.
            </li>
            <li>
              <strong className="font-medium text-slate-900">Metric Availability:</strong> Analytics
              definitions and sync delays vary by platform (for example, YouTube Analytics reporting
              delays). If a platform API does not expose a metric, CoxistAi displays it as
              unavailable rather than estimating it.
            </li>
            <li>
              <strong className="font-medium text-slate-900">Rate Limits:</strong> Manual data
              refreshes and on-demand AI OKR regenerations are subject to fair-use rate limits to
              ensure service reliability.
            </li>
          </ul>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-[22px] font-medium tracking-[-0.03em] text-slate-900 leading-[1.25]">
            3. 14-Day Free Trial &amp; Paid Subscriptions
          </h2>
          <ul className="pl-5 list-disc flex flex-col gap-[10px] text-[16px] leading-[1.6] text-slate-600">
            <li>
              <strong className="font-medium text-slate-900">Free Trial:</strong> New accounts
              receive a 14-day free trial with full access to the monitoring dashboard and AI
              features.
            </li>
            <li>
              <strong className="font-medium text-slate-900">Lockout on Expiration:</strong> If you
              do not subscribe when your trial ends, access to the dashboard and AI endpoints locks
              until a paid plan is activated. Stored accounts and metrics are retained for 30 days
              before deletion.
            </li>
            <li>
              <strong className="font-medium text-slate-900">Billing &amp; Cancellation:</strong>{' '}
              Paid subscriptions are billed monthly or yearly. You may cancel at any time, and
              access continues through the end of your current billing period.
            </li>
          </ul>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-[22px] font-medium tracking-[-0.03em] text-slate-900 leading-[1.25]">
            4. AI Features &amp; Disclaimers
          </h2>
          <p className="text-[16px] leading-[1.65] text-slate-600">
            OKR suggestions and weekly plain-language summaries are generated from your cached
            platform snapshots and optional Identity Pills. While numerical baselines and target
            envelopes are computed in code to prevent fabricated metrics, AI-generated text is
            advisory only and you are solely responsible for your content and publishing decisions.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-[22px] font-medium tracking-[-0.03em] text-slate-900 leading-[1.25]">
            5. Contact
          </h2>
          <p className="text-[16px] leading-[1.65] text-slate-600">
            Questions regarding these Terms may be directed to{' '}
            <strong className="font-medium text-slate-900">support@coxist.ai</strong>.
          </p>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-10 px-6 mt-auto">
        <div className="max-w-[1120px] mx-auto flex flex-wrap items-center justify-between gap-5">
          <div className="inline-flex items-center gap-[10px]">
            <img src="/svglogo.svg" alt="" width={22} height={22} className="h-[22px] w-[22px]" />
            <img src="/textlogo.svg" alt="CoxistAi" className="h-[19px] w-auto" />
          </div>

          <div className="text-[14px] text-slate-400">
            © {new Date().getFullYear()} CoxistAi. Cross-platform creator intelligence.
          </div>

          <div className="flex items-center gap-6 text-[14px] text-slate-500">
            <Link href="/" className="hover:text-slate-900 transition-colors">
              Home
            </Link>
            <Link href="/privacy" className="hover:text-slate-900 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-slate-900 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
