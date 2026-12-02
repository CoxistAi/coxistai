import type { Metadata } from 'next'
import Link from 'next/link'
import { PixelGrid } from '../../components/PixelGrid'

export const metadata: Metadata = {
  title: 'Privacy Policy — CoxistAi',
  description:
    'How CoxistAi collects, encrypts, caches, and deletes your creator analytics and OAuth tokens.',
}

const NAV_CTA_CLASS =
  'inline-flex items-center justify-center gap-1.5 p-[10px] text-[14px] font-medium text-white rounded-[8px] border border-[#5a84bd] bg-gradient-to-b from-[#2b86ff] to-[#004eb8] shadow-[inset_0_1px_0_rgba(255,255,255,0.36),inset_0_-1px_0_rgba(0,24,68,0.42),0_3px_10px_rgba(0,99,225,0.28),0_1px_2px_rgba(0,24,68,0.14)] transition-all duration-150 hover:brightness-105 hover:-translate-y-px'

export default function PrivacyPage() {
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
            Legal &amp; Data Disclosures
          </span>
          <h1 className="text-[30px] md:text-[44px] font-medium leading-[1.1] tracking-[-0.04em] text-slate-900 mb-[14px]">
            Privacy Policy
          </h1>
          <p className="text-[14px] text-slate-500">Last updated: November 25, 2026</p>
        </div>
      </header>

      {/* Body */}
      <main className="max-w-[820px] mx-auto px-6 pt-14 pb-20 w-full flex flex-col gap-9">
        <div className="py-5 px-6 bg-slate-50 border border-slate-200 border-l-[3px] border-l-[#0063e1] rounded-[10px] text-[14px] leading-[1.6] text-slate-700">
          <strong className="font-medium text-slate-900">Read-Only Commitment:</strong> CoxistAi
          only requests read-only OAuth permissions for YouTube, Instagram, and Facebook. We never
          publish, edit, or delete content on your behalf, and we never expose your OAuth tokens to
          the browser.
        </div>

        <section className="flex flex-col gap-3">
          <h2 className="text-[22px] font-medium tracking-[-0.03em] text-slate-900 leading-[1.25]">
            1. Information We Collect
          </h2>
          <p className="text-[16px] leading-[1.65] text-slate-600">
            When you create a CoxistAi account and connect your creator channels, we store only what
            is required to render your monitoring dashboard, AI OKR suggestions, and weekly
            summaries:
          </p>
          <ul className="pl-5 list-disc flex flex-col gap-[10px] text-[16px] leading-[1.6] text-slate-600">
            <li>
              <strong className="font-medium text-slate-900">Account Details:</strong> Your
              username, email address, and subscription or trial status.
            </li>
            <li>
              <strong className="font-medium text-slate-900">Encrypted OAuth Tokens:</strong> Access
              and refresh tokens for connected platforms, encrypted at rest and never logged.
            </li>
            <li>
              <strong className="font-medium text-slate-900">
                Analytics &amp; Content Snapshots:
              </strong>{' '}
              Platform metrics (views, impressions, reach, follower growth, engagement) and public
              content metadata (titles, publish dates, captions) cached from scheduled sync jobs.
            </li>
            <li>
              <strong className="font-medium text-slate-900">Identity Pills &amp; OKRs:</strong>{' '}
              Optional channel tags you confirm and your accepted, edited, or dismissed OKRs.
            </li>
          </ul>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-[22px] font-medium tracking-[-0.03em] text-slate-900 leading-[1.25]">
            2. Platform API Data-Use Disclosures
          </h2>
          <p className="text-[16px] leading-[1.65] text-slate-600">
            CoxistAi integrates directly with official Google and Meta APIs. Your use of connected
            integrations is also subject to their respective terms and privacy policies:
          </p>
          <ul className="pl-5 list-disc flex flex-col gap-[10px] text-[16px] leading-[1.6] text-slate-600">
            <li>
              <strong className="font-medium text-slate-900">YouTube API Services:</strong> CoxistAi
              uses the YouTube Data API v3, YouTube Analytics API, and YouTube Reporting API solely
              to display your channel performance. Stored YouTube Data API metadata is refreshed or
              deleted within 30 days.
            </li>
            <li>
              <strong className="font-medium text-slate-900">
                Meta Graph API (Instagram &amp; Facebook):
              </strong>{' '}
              Used solely to retrieve read-only insights and public post metrics for connected
              professional Instagram accounts and Facebook Pages.
            </li>
          </ul>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-[22px] font-medium tracking-[-0.03em] text-slate-900 leading-[1.25]">
            3. Data Retention &amp; Deletion
          </h2>
          <p className="text-[16px] leading-[1.65] text-slate-600">
            You remain in full control of your connected accounts and stored analytics history:
          </p>
          <ul className="pl-5 list-disc flex flex-col gap-[10px] text-[16px] leading-[1.6] text-slate-600">
            <li>
              <strong className="font-medium text-slate-900">Disconnecting a Platform:</strong> Your
              OAuth access and refresh tokens are revoked and deleted immediately. Syncing stops at
              once. Cached metric snapshots are retained for up to 30 days in case you reconnect,
              then deleted.
            </li>
            <li>
              <strong className="font-medium text-slate-900">Trial Expiration:</strong> If your
              14-day free trial ends without a paid subscription, your dashboard locks and stored
              accounts and metrics are kept for 30 days before automatic deletion.
            </li>
            <li>
              <strong className="font-medium text-slate-900">Account Deletion:</strong> Deleting
              your CoxistAi account permanently deletes all tokens, snapshots, identity pills, OKRs,
              and weekly summaries at once.
            </li>
          </ul>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-[22px] font-medium tracking-[-0.03em] text-slate-900 leading-[1.25]">
            4. Security &amp; AI Processing
          </h2>
          <p className="text-[16px] leading-[1.65] text-slate-600">
            All OAuth tokens are encrypted at rest on the server and refreshed automatically without
            leaving our backend services. Weekly summaries and OKR proposals are computed from your
            cached snapshots only; we do not sell your analytics data or use it to train third-party
            advertising models.
          </p>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-[22px] font-medium tracking-[-0.03em] text-slate-900 leading-[1.25]">
            5. Contact
          </h2>
          <p className="text-[16px] leading-[1.65] text-slate-600">
            For privacy inquiries, token revocation requests, or data export questions, contact us
            at <strong className="font-medium text-slate-900">privacy@coxist.ai</strong>.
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
