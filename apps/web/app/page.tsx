import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { CoxistHero } from "../components/CoxistHero";
import { CoxistBento } from "../components/CoxistBento";
import { CoxistComparison } from "../components/CoxistComparison";
import { PixelGrid } from "../components/PixelGrid";
import { LiquidMetalButton } from "../components/ui/liquid-metal-button";
import { Agentation } from "agentation";


const CTA_CLASS = "t-surface-primary h-10 px-[16px]";

const NAV_CTA_CLASS = "t-surface-primary h-8 px-[14px]";

const SECONDARY_BTN_CLASS = "t-surface-secondary h-10 px-[14px]";

const NAV_SECONDARY_CLASS = "t-surface-secondary h-8 px-[12px]";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0f172a]">
       {process.env.NODE_ENV === "development" && <Agentation />}
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/88 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-[1120px] mx-auto px-6 py-[14px] flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-[10px]">
            <img
              src="/svglogo.svg"
              alt="CoxistAi"
              width={24}
              height={24}
              className="h-7 w-7"
            />
            <img src="/textlogo.svg" alt="CoxistAi" className="h-5 w-auto" />
          </Link>

          <div className="hidden md:flex items-center gap-7">
            <a
              href="#features"
              className="text-[14px] font-medium tracking-[-0.01em] text-slate-500 hover:text-slate-900 transition-colors"
            >
              Features
            </a>
            <a
              href="#comparison"
              className="text-[14px] font-medium tracking-[-0.01em] text-slate-500 hover:text-slate-900 transition-colors"
            >
              Why CoxistAi
            </a>
            <a
              href="#pricing"
              className="text-[14px] font-medium tracking-[-0.01em] text-slate-500 hover:text-slate-900 transition-colors"
            >
              Pricing
            </a>
            <a
              href="#faq"
              className="text-[14px] font-medium tracking-[-0.01em] text-slate-500 hover:text-slate-900 transition-colors"
            >
              FAQ
            </a>
          </div>

          <div className="flex items-center gap-3">
            <a href="#pricing" className={NAV_SECONDARY_CLASS}>
              Sign in
            </a>
            <a href="#pricing" className={NAV_CTA_CLASS}>
              Start free trial
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative w-full overflow-hidden">
        <PixelGrid
          theme="light"
          cellSize={28}
          className="[mask-image:radial-gradient(ellipse_85%_65%_at_50%_30%,#000_40%,transparent_100%)]"
        />
        <header className="relative z-10 max-w-[1120px] mx-auto px-6 pt-16 pb-[72px] w-full flex flex-col items-center text-center">
          <div className="mb-6">
            <LiquidMetalButton
              label="v1 · Cross-platform monitoring + bounded AI OKRs"
              height={36}
              width={348}
            />
          </div>

          <h1 className="text-[36px] md:text-[56px] font-medium leading-[1.06] tracking-[-0.04em] max-w-[820px] mb-5 text-slate-900">
            All your creator metrics in one view.{" "}
            <span className="text-[#0063e1]">AI goals that make sense.</span>
          </h1>

          <p className="text-[18px] leading-[1.6] tracking-[-0.01em] text-slate-500 max-w-[640px] mb-[30px]">
            Connect YouTube, Instagram, and Facebook in one clean dashboard. Set
            channel-specific identity pills, get trend-bounded OKRs, and read a
            plain-language digest every Monday.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mb-11">
            <a href="#pricing" className={CTA_CLASS}>
              <span>Start 14-day free trial</span>
              <ArrowRight size={16} strokeWidth={2} />
            </a>
            <a href="#features" className={SECONDARY_BTN_CLASS}>
              Explore features
            </a>
          </div>

          <div className="w-full max-w-[920px]">
            <CoxistHero />
          </div>
        </header>
      </div>

      {/* Bento Features Section */}
      <section
        id="features"
        className="max-w-[1120px] mx-auto px-6 py-[72px] w-full"
      >
        <div className="text-center max-w-[640px] mx-auto mb-12">
          <div className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#0063e1] mb-[10px]">
            Core Capabilities
          </div>
          <h2 className="text-[28px] md:text-[38px] font-medium tracking-[-0.035em] leading-[1.12] mb-[14px] text-slate-900">
            One dashboard. Grounded goals. Zero guesswork.
          </h2>
          <p className="text-[16px] leading-[1.6] text-slate-500">
            Every number is computed from cached snapshots. Missing API metrics
            are labeled unavailable, never estimated.
          </p>
        </div>

        <CoxistBento />
      </section>

      {/* Comparison Showcase */}
      <section
        id="comparison"
        className="max-w-[1120px] mx-auto px-6 pt-4 pb-[72px] w-full"
      >
        <div className="text-center max-w-[640px] mx-auto mb-12">
          <div className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#0063e1] mb-[10px]">
            Comparison
          </div>
          <h2 className="text-[28px] md:text-[38px] font-medium tracking-[-0.035em] leading-[1.12] mb-[14px] text-slate-900">
            Why creators leave native tabs behind
          </h2>
          <p className="text-[16px] leading-[1.6] text-slate-500">
            Select a capability below to compare fragmented native analytics
            against CoxistAi.
          </p>
        </div>

        <CoxistComparison />
      </section>

      {/* Pricing */}
      <section
        id="pricing"
        className="relative bg-slate-50 border-y border-slate-100 py-20 px-6 overflow-hidden"
      >
        <PixelGrid theme="light" cellSize={28} />
        <div className="relative z-10 text-center max-w-[640px] mx-auto mb-12">
          <div className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#0063e1] mb-[10px]">
            Pricing
          </div>
          <h2 className="text-[28px] md:text-[38px] font-medium tracking-[-0.035em] leading-[1.12] mb-[14px] text-slate-900">
            Start free for 14 days
          </h2>
          <p className="text-[16px] leading-[1.6] text-slate-500">
            Full access to all three platforms, AI OKRs, and weekly digests.
          </p>
        </div>

        <div className="relative z-10 max-w-[440px] mx-auto bg-white border-2 border-[#0063e1] rounded-[20px] p-9 shadow-[0_20px_40px_-12px_rgba(0,99,225,0.14)]">
          <h3 className="text-[22px] font-medium tracking-[-0.03em] mb-1.5 text-slate-900">
            Creator Pro
          </h3>
          <p className="text-[14px] text-slate-500 mb-6">
            Everything included for multi-platform creators.
          </p>

          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-[48px] font-medium tracking-[-0.04em] leading-none text-slate-900">
              $29
            </span>
            <span className="text-[14px] text-slate-500">
              / month (or $24/mo billed yearly)
            </span>
          </div>

          <span className="inline-block text-[12px] font-medium text-green-700 bg-green-100 px-[10px] py-1 rounded-[6px] mb-6">
            14-day free trial included
          </span>

          <ul className="flex flex-col gap-3 mb-7 list-none">
            <li className="flex items-center gap-[10px] text-[14px] text-slate-700">
              <Check size={15} className="text-green-600 shrink-0" />
              <span>YouTube, Instagram &amp; Facebook read-only sync</span>
            </li>
            <li className="flex items-center gap-[10px] text-[14px] text-slate-700">
              <Check size={15} className="text-green-600 shrink-0" />
              <span>Custom &amp; AI-suggested Identity Pills</span>
            </li>
            <li className="flex items-center gap-[10px] text-[14px] text-slate-700">
              <Check size={15} className="text-green-600 shrink-0" />
              <span>Bounded AI OKR suggestions per platform</span>
            </li>
            <li className="flex items-center gap-[10px] text-[14px] text-slate-700">
              <Check size={15} className="text-green-600 shrink-0" />
              <span>Weekly plain-language performance digest</span>
            </li>
          </ul>

          <a href="#pricing" className={`w-full ${CTA_CLASS}`}>
            Start 14-day free trial
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="max-w-[1120px] mx-auto px-6 py-[72px] w-full"
      >
        <div className="text-center max-w-[640px] mx-auto mb-12">
          <div className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#0063e1] mb-[10px]">
            FAQ
          </div>
          <h2 className="text-[28px] md:text-[38px] font-medium tracking-[-0.035em] leading-[1.12] text-slate-900">
            Common questions
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="border border-slate-200 rounded-[14px] p-6 bg-white">
            <h4 className="text-[18px] font-medium tracking-[-0.025em] mb-2 text-slate-900">
              Can CoxistAi publish or edit my posts?
            </h4>
            <p className="text-[14px] leading-[1.6] text-slate-500">
              No. Integrations strictly request read-only OAuth permissions.
              Tokens are encrypted at rest and immediately revoked when you
              disconnect a channel.
            </p>
          </div>

          <div className="border border-slate-200 rounded-[14px] p-6 bg-white">
            <h4 className="text-[18px] font-medium tracking-[-0.025em] mb-2 text-slate-900">
              How do you prevent hallucinated AI targets?
            </h4>
            <p className="text-[14px] leading-[1.6] text-slate-500">
              Our backend computes your 28-to-90 day baseline and allowed target
              range in code. The model proposes OKRs strictly inside those
              bounds.
            </p>
          </div>

          <div className="border border-slate-200 rounded-[14px] p-6 bg-white">
            <h4 className="text-[18px] font-medium tracking-[-0.025em] mb-2 text-slate-900">
              What are Identity Pills?
            </h4>
            <p className="text-[14px] leading-[1.6] text-slate-500">
              Optional platform-specific tags (like #storytelling on YouTube vs
              #lifestyle on Instagram) so your goals and summaries reflect what
              each channel is for.
            </p>
          </div>

          <div className="border border-slate-200 rounded-[14px] p-6 bg-white">
            <h4 className="text-[18px] font-medium tracking-[-0.025em] mb-2 text-slate-900">
              What happens after the 14-day trial?
            </h4>
            <p className="text-[14px] leading-[1.6] text-slate-500">
              If you do not subscribe, the dashboard locks. Connected accounts
              and stored metrics are kept for 30 days, then deleted.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-10 px-6 mt-auto">
        <div className="max-w-[1120px] mx-auto flex flex-wrap items-center justify-between gap-5">
          <div className="inline-flex items-center gap-[10px]">
            <img
              src="/svglogo.svg"
              alt=""
              width={22}
              height={22}
              className="h-[22px] w-[22px]"
            />
            <img
              src="/textlogo.svg"
              alt="CoxistAi"
              className="h-[19px] w-auto"
            />
          </div>

          <div className="text-[14px] text-slate-400">
            © {new Date().getFullYear()} CoxistAi. Cross-platform creator
            intelligence.
          </div>

          <div className="flex items-center gap-6 text-[14px] text-slate-500">
            <a
              href="#features"
              className="hover:text-slate-900 transition-colors"
            >
              Features
            </a>
            <a
              href="#pricing"
              className="hover:text-slate-900 transition-colors"
            >
              Pricing
            </a>
            <a href="#faq" className="hover:text-slate-900 transition-colors">
              FAQ
            </a>
            <Link
              href="/privacy"
              className="hover:text-slate-900 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-slate-900 transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
