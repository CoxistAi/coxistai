import React from 'react'
import Link from 'next/link'
import { ArrowRight, Check, ShieldCheck, X } from 'lucide-react'
import { CoxistHero } from '../components/CoxistHero'
import { CoxistBento } from '../components/CoxistBento'
import { PixelGrid } from '../components/PixelGrid'
import './landing.css'

export default function HomePage() {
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
            <a href="#features" className="lp-nav-link">
              Features
            </a>
            <a href="#comparison" className="lp-nav-link">
              Why CoxistAi
            </a>
            <a href="#pricing" className="lp-nav-link">
              Pricing
            </a>
            <a href="#faq" className="lp-nav-link">
              FAQ
            </a>
          </div>

          <div className="lp-nav-actions">
            <a href="#pricing" className="lp-btn-ghost">
              Sign in
            </a>
            <a href="#pricing" className="lp-btn-primary">
              Start free trial
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="lp-hero-band">
        <PixelGrid theme="light" cellSize={28} className="lp-pixel-mask" />
        <header className="lp-hero">
        <div className="lp-eyebrow">
          <img src="/svglogo.svg" alt="" width={14} height={14} />
          <span>v1 · Cross-platform monitoring + bounded AI OKRs</span>
        </div>

        <h1 className="lp-h1">
          All your creator metrics in one view.{' '}
          <span className="lp-h1-accent">AI goals that make sense.</span>
        </h1>

        <p className="lp-lead">
          Connect YouTube, Instagram, and Facebook in one clean dashboard. Set channel-specific
          identity pills, get trend-bounded OKRs, and read a plain-language digest every Monday.
        </p>

        <div className="lp-cta-row">
          <a href="#pricing" className="lp-btn-hero">
            <span>Start 14-day free trial</span>
            <ArrowRight size={16} strokeWidth={2} />
          </a>
          <a href="#features" className="lp-btn-outline">
            Explore features
          </a>
        </div>

        <div className="lp-trust">
          <span className="lp-trust-item">
            <Check size={14} strokeWidth={2.5} className="lp-trust-icon" />
            14-day full trial
          </span>
          <span className="lp-trust-item">
            <ShieldCheck size={14} strokeWidth={2.2} className="lp-trust-icon" />
            Read-only OAuth permissions
          </span>
          <span className="lp-trust-item">
            <Check size={14} strokeWidth={2.5} className="lp-trust-icon" />
            No credit card upfront
          </span>
        </div>

        <div className="lp-stage-slot">
          <CoxistHero />
        </div>
        </header>
      </div>

      {/* Bento Features Section */}
      <section id="features" className="lp-section">
        <div className="lp-section-head">
          <div className="lp-section-tag">Core Capabilities</div>
          <h2 className="lp-h2">One dashboard. Grounded goals. Zero guesswork.</h2>
          <p className="lp-sub">
            Every number is computed from cached snapshots. Missing API metrics are labeled
            unavailable, never estimated.
          </p>
        </div>

        <CoxistBento />
      </section>

      {/* Comparison Matrix */}
      <section id="comparison" className="lp-section" style={{ paddingTop: 16 }}>
        <div className="lp-section-head">
          <div className="lp-section-tag">Comparison</div>
          <h2 className="lp-h2">Why creators leave native tabs behind</h2>
        </div>

        <div className="lp-table-wrap">
          <table className="lp-table">
            <thead>
              <tr>
                <th>Capability</th>
                <th>Native Platform Dashboards</th>
                <th className="is-coxist">CoxistAi</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Cross-platform view</strong>
                </td>
                <td>
                  <span className="lp-cell-flex">
                    <X size={15} className="icon-bad" />
                    Three separate logins and date ranges
                  </span>
                </td>
                <td className="is-coxist">
                  <span className="lp-cell-flex">
                    <Check size={15} className="icon-good" />
                    Unified YouTube, Instagram, and Facebook tabs
                  </span>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Channel identity</strong>
                </td>
                <td>
                  <span className="lp-cell-flex">
                    <X size={15} className="icon-bad" />
                    No context on how each channel differs
                  </span>
                </td>
                <td className="is-coxist">
                  <span className="lp-cell-flex">
                    <Check size={15} className="icon-good" />
                    Identity Pills per connected platform
                  </span>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>AI goal setting</strong>
                </td>
                <td>
                  <span className="lp-cell-flex">
                    <X size={15} className="icon-bad" />
                    No target guidance or next-step OKRs
                  </span>
                </td>
                <td className="is-coxist">
                  <span className="lp-cell-flex">
                    <Check size={15} className="icon-good" />
                    Trend-bounded OKRs inside computed envelopes
                  </span>
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Weekly review</strong>
                </td>
                <td>
                  <span className="lp-cell-flex">
                    <X size={15} className="icon-bad" />
                    Raw charts without plain-language context
                  </span>
                </td>
                <td className="is-coxist">
                  <span className="lp-cell-flex">
                    <Check size={15} className="icon-good" />
                    Weekly summary of what changed and what to watch
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="lp-pricing-band">
        <PixelGrid theme="light" cellSize={28} />
        <div className="lp-section-head">
          <div className="lp-section-tag">Pricing</div>
          <h2 className="lp-h2">Start free for 14 days</h2>
          <p className="lp-sub">Full access to all three platforms, AI OKRs, and weekly digests.</p>
        </div>

        <div className="lp-pricing-card">
          <h3 className="lp-plan-name">Creator Pro</h3>
          <p className="lp-plan-desc">Everything included for multi-platform creators.</p>

          <div className="lp-price-row">
            <span className="lp-price-num">$29</span>
            <span className="lp-price-unit">/ month (or $24/mo billed yearly)</span>
          </div>

          <span className="lp-trial-pill">14-day free trial included</span>

          <ul className="lp-plan-list">
            <li className="lp-plan-item">
              <Check size={15} className="icon-good" />
              <span>YouTube, Instagram &amp; Facebook read-only sync</span>
            </li>
            <li className="lp-plan-item">
              <Check size={15} className="icon-good" />
              <span>Custom &amp; AI-suggested Identity Pills</span>
            </li>
            <li className="lp-plan-item">
              <Check size={15} className="icon-good" />
              <span>Bounded AI OKR suggestions per platform</span>
            </li>
            <li className="lp-plan-item">
              <Check size={15} className="icon-good" />
              <span>Weekly plain-language performance digest</span>
            </li>
          </ul>

          <a href="#pricing" className="lp-btn-plan">
            Start 14-day free trial
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="lp-section">
        <div className="lp-section-head">
          <div className="lp-section-tag">FAQ</div>
          <h2 className="lp-h2">Common questions</h2>
        </div>

        <div className="lp-faq-grid">
          <div className="lp-faq-card">
            <h4 className="lp-faq-q">Can CoxistAi publish or edit my posts?</h4>
            <p className="lp-faq-a">
              No. Integrations strictly request read-only OAuth permissions. Tokens are encrypted at
              rest and immediately revoked when you disconnect a channel.
            </p>
          </div>

          <div className="lp-faq-card">
            <h4 className="lp-faq-q">How do you prevent hallucinated AI targets?</h4>
            <p className="lp-faq-a">
              Our backend computes your 28-to-90 day baseline and allowed target range in code. The
              model proposes OKRs strictly inside those bounds.
            </p>
          </div>

          <div className="lp-faq-card">
            <h4 className="lp-faq-q">What are Identity Pills?</h4>
            <p className="lp-faq-a">
              Optional platform-specific tags (like #storytelling on YouTube vs #lifestyle on
              Instagram) so your goals and summaries reflect what each channel is for.
            </p>
          </div>

          <div className="lp-faq-card">
            <h4 className="lp-faq-q">What happens after the 14-day trial?</h4>
            <p className="lp-faq-a">
              If you do not subscribe, the dashboard locks. Connected accounts and stored metrics
              are kept for 30 days, then deleted.
            </p>
          </div>
        </div>
      </section>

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
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
