import type { Metadata } from 'next'
import Link from 'next/link'
import { PixelGrid } from '../../components/PixelGrid'
import '../landing.css'
import '../legal.css'

export const metadata: Metadata = {
  title: 'Privacy Policy — CoxistAi',
  description:
    'How CoxistAi collects, encrypts, caches, and deletes your creator analytics and OAuth tokens.',
}

export default function PrivacyPage() {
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
          <span className="legal-eyebrow">Legal &amp; Data Disclosures</span>
          <h1 className="legal-h1">Privacy Policy</h1>
          <p className="legal-meta">Last updated: November 25, 2026</p>
        </div>
      </header>

      {/* Body */}
      <main className="legal-main">
        <div className="legal-callout">
          <strong>Read-Only Commitment:</strong> CoxistAi only requests read-only OAuth permissions
          for YouTube, Instagram, and Facebook. We never publish, edit, or delete content on your
          behalf, and we never expose your OAuth tokens to the browser.
        </div>

        <section className="legal-section">
          <h2 className="legal-h2">1. Information We Collect</h2>
          <p className="legal-p">
            When you create a CoxistAi account and connect your creator channels, we store only what
            is required to render your monitoring dashboard, AI OKR suggestions, and weekly
            summaries:
          </p>
          <ul className="legal-list">
            <li>
              <strong>Account Details:</strong> Your username, email address, and subscription or
              trial status.
            </li>
            <li>
              <strong>Encrypted OAuth Tokens:</strong> Access and refresh tokens for connected
              platforms, encrypted at rest and never logged.
            </li>
            <li>
              <strong>Analytics &amp; Content Snapshots:</strong> Platform metrics (views,
              impressions, reach, follower growth, engagement) and public content metadata (titles,
              publish dates, captions) cached from scheduled sync jobs.
            </li>
            <li>
              <strong>Identity Pills &amp; OKRs:</strong> Optional channel tags you confirm and your
              accepted, edited, or dismissed OKRs.
            </li>
          </ul>
        </section>

        <section className="legal-section">
          <h2 className="legal-h2">2. Platform API Data-Use Disclosures</h2>
          <p className="legal-p">
            CoxistAi integrates directly with official Google and Meta APIs. Your use of connected
            integrations is also subject to their respective terms and privacy policies:
          </p>
          <ul className="legal-list">
            <li>
              <strong>YouTube API Services:</strong> CoxistAi uses the YouTube Data API v3, YouTube
              Analytics API, and YouTube Reporting API solely to display your channel performance.
              Stored YouTube Data API metadata is refreshed or deleted within 30 days.
            </li>
            <li>
              <strong>Meta Graph API (Instagram &amp; Facebook):</strong> Used solely to retrieve
              read-only insights and public post metrics for connected professional Instagram
              accounts and Facebook Pages.
            </li>
          </ul>
        </section>

        <section className="legal-section">
          <h2 className="legal-h2">3. Data Retention &amp; Deletion</h2>
          <p className="legal-p">
            You remain in full control of your connected accounts and stored analytics history:
          </p>
          <ul className="legal-list">
            <li>
              <strong>Disconnecting a Platform:</strong> Your OAuth access and refresh tokens are
              revoked and deleted immediately. Syncing stops at once. Cached metric snapshots are
              retained for up to 30 days in case you reconnect, then deleted.
            </li>
            <li>
              <strong>Trial Expiration:</strong> If your 14-day free trial ends without a paid
              subscription, your dashboard locks and stored accounts and metrics are kept for 30
              days before automatic deletion.
            </li>
            <li>
              <strong>Account Deletion:</strong> Deleting your CoxistAi account permanently deletes
              all tokens, snapshots, identity pills, OKRs, and weekly summaries at once.
            </li>
          </ul>
        </section>

        <section className="legal-section">
          <h2 className="legal-h2">4. Security &amp; AI Processing</h2>
          <p className="legal-p">
            All OAuth tokens are encrypted at rest on the server and refreshed automatically without
            leaving our backend services. Weekly summaries and OKR proposals are computed from your
            cached snapshots only; we do not sell your analytics data or use it to train third-party
            advertising models.
          </p>
        </section>

        <section className="legal-section">
          <h2 className="legal-h2">5. Contact</h2>
          <p className="legal-p">
            For privacy inquiries, token revocation requests, or data export questions, contact us at{' '}
            <strong>privacy@coxist.ai</strong>.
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
