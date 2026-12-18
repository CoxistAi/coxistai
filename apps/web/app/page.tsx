import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CoxistHero } from "../components/CoxistHero";
import { CoxistBento } from "../components/CoxistBento";
import { ConnectMap } from "../components/ClonedComponent/ConnectMap/ConnectMap";
import { CoxistPricing } from "../components/CoxistPricing";
import { CoxistFaq } from "../components/CoxistFaq";
import { PixelGrid } from "../components/PixelGrid";
import { LiquidMetalButton } from "../components/ui/liquid-metal-button";
import { Agentation } from "agentation";

const CTA_CLASS = "t-surface-primary h-10 px-[14px]";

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

          <h1 className="text-[36px] md:text-[56px]  font-medium leading-[1.06] tracking-[-0.04em] max-w-[820px] mb-5 text-slate-900">
            All your <span className="text-[#0063e1]"> creator metrics </span>{" "}
            <br /> in one view. <br />
            {/* <span >AI goals that make sense.</span> */}
          </h1>

          <p className="text-[16px] leading-[1.6] tracking-[-0.01em] text-slate-500 max-w-[640px] mb-[30px]">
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

          <div className="w-full max-w-[1060px]">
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

        <ConnectMap />
      </section>

      {/* Pricing */}
      <section
        id="pricing"
        className="relative bg-slate-50 border-y border-slate-100 py-20 px-6 overflow-hidden"
      >
        <PixelGrid theme="light" cellSize={28} />
        <div className="relative z-10 text-center max-w-[640px] mx-auto mb-10">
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

        <div className="relative z-10 max-w-[1120px] mx-auto">
          <CoxistPricing />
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

        <CoxistFaq />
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
