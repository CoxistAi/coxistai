import type { Metadata } from 'next'
import Link from 'next/link'
import { PixelGrid } from '../../components/PixelGrid'
import '../landing.css'
import '../legal.css'

export const metadata: Metadata = {
  title: 'Terms of Service — CoxistAi',
  description:
    'Terms governing the use of CoxistAi cross-platform creator monitoring, free trials, and AI guidance.',
}

export default function TermsPage() {
  return (
    <div className="lp-root">
      {/* Navigation */}
      <nav className="lp-nav">
        <div className="lp-nav-inner">
          <Link href="/" className="lp-brand">
            <img src="/svglogo.svg" alt="CoxistAi" width={28} height={28} />
            <img src="/textlogo.svg" alt="CoxistAi" height={20} />
          </Link>

          <div className="lp-nav-links">
            <Link href="/#features" className="lp-nav-link">
              Features
            </Link>
            <Link href="/#comparison" className="lp-nav-link">
              Why CoxistAi
            </Link>
            <Link href="/#pricing" className="lp-nav-link">
              Pricing
            </Link>
            <Link href="/#faq" className="lp-nav-link">
              FAQ
            </Link>
          </div>

          <div className="lp-nav-actions">
            <Link href="/#pricing" className="lp-btn-primary">
              Start free trial
            </Link>
          </div>
        </div>
      </nav>

      {/* Header */}
      <header className="legal-header-band">
        <PixelGrid theme="light" cellSize={28} />
        <div className="legal-header-inner">
          <span className="legal-eyebrow">Legal &amp; Subscriptions</span>
          <h1 className="legal-h1">Terms of Service</h1>
          <p className="legal-meta">Last updated: November 25, 2026</p>
        </div>
      </header>

      {/* Body */}
      <main className="legal-main">
        <div className="legal-callout">
          <strong>Guidance Only:</strong> CoxistAi provides analytics aggregation, trend-bounded
          OKR suggestions, and weekly plain-language summaries for informational guidance. We never
          guarantee or promise specific view counts, reach, subscriber growth, or revenue.
        </div>

        <section className="legal-section">
          <h2 className="legal-h2">1. Acceptance of Terms</h2>
          <p className="legal-p">
            By creating an account or connecting a creator platform to CoxistAi, you agree to these
            Terms of Service and our{' '}
            <Link href="/privacy" style={{ color: '#0063e1', textDecoration: 'underline' }}>
              Privacy Policy
            </Link>
            . You must be authorized to access and connect the YouTube, Instagram, or Facebook
            accounts you link to your workspace.
          </p>
        </section>

        <section className="legal-section">
          <h2 className="legal-h2">2. Service Scope &amp; Platform Integrations</h2>
          <ul className="legal-list">
            <li>
              <strong>Read-Only Access:</strong> CoxistAi connects to YouTube, Instagram
              (professional Business or Creator accounts), and Facebook Pages using read-only OAuth
              scopes.
            </li>
            <li>
              <strong>Metric Availability:</strong> Analytics definitions and sync delays vary by
              platform (for example, YouTube Analytics reporting delays). If a platform API does not
              expose a metric, CoxistAi displays it as unavailable rather than estimating it.
            </li>
            <li>
              <strong>Rate Limits:</strong> Manual data refreshes and on-demand AI OKR regenerations
              are subject to fair-use rate limits to ensure service reliability.
            </li>
          </ul>
        </section>

        <section className="legal-section">
          <h2 className="legal-h2">3. 14-Day Free Trial &amp; Paid Subscriptions</h2>
          <ul className="legal-list">
            <li>
              <strong>Free Trial:</strong> New accounts receive a 14-day free trial with full access
              to the monitoring dashboard and AI features.
            </li>
            <li>
              <strong>Lockout on Expiration:</strong> If you do not subscribe when your trial ends,
              access to the dashboard and AI endpoints locks until a paid plan is activated. Stored
              accounts and metrics are retained for 30 days before deletion.
            </li>
            <li>
              <strong>Billing &amp; Cancellation:</strong> Paid subscriptions are billed monthly or
              yearly. You may cancel at any time, and access continues through the end of your
              current billing period.
            </li>
          </ul>
        </section>

        <section className="legal-section">
          <h2 className="legal-h2">4. AI Features &amp; Disclaimers</h2>
          <p className="legal-p">
            OKR suggestions and weekly plain-language summaries are generated from your cached
            platform snapshots and optional Identity Pills. While numerical baselines and target
            envelopes are computed in code to prevent fabricated metrics, AI-generated text is
            advisory only and you are solely responsible for your content and publishing decisions.
          </p>
        </section>

        <section className="legal-section">
          <h2 className="legal-h2">5. Contact</h2>
          <p className="legal-p">
            Questions regarding these Terms may be directed to <strong>support@coxist.ai</strong>.
          </p>
        </section>
      </main>

      {/* Footer */}
      <footer className="lp-footer">
        <div className="lp-footer-inner">
          <div className="lp-brand">
            <img src="/svglogo.svg" alt="" width={22} height={22} />
            <img src="/textlogo.svg" alt="CoxistAi" height={16} />
          </div>

          <div className="lp-footer-copy">
            © {new Date().getFullYear()} CoxistAi. Cross-platform creator intelligence.
          </div>

          <div className="lp-footer-links">
            <Link href="/">Home</Link>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
