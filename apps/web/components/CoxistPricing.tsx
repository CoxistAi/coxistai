'use client'

import React, { useState } from 'react'
import { Check, Lock, ShieldCheck } from 'lucide-react'
import { Roll } from './stageshow'
import { PixelGrid } from './PixelGrid'

export function CoxistPricing() {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('yearly')
  const price = billing === 'yearly' ? '$24' : '$29'

  return (
    <div className="flex flex-col items-center w-full">
      {/* Interactive Billing Toggle */}
      <div className="inline-flex items-center gap-1 p-1 rounded-full bg-zinc-100 border border-zinc-200/90 mb-10">
        <button
          type="button"
          onClick={() => setBilling('monthly')}
          className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-all cursor-pointer ${
            billing === 'monthly'
              ? 'bg-white text-zinc-900 shadow-xs'
              : 'text-zinc-500 hover:text-zinc-800'
          }`}
        >
          Monthly
        </button>
        <button
          type="button"
          onClick={() => setBilling('yearly')}
          className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[13px] font-medium transition-all cursor-pointer ${
            billing === 'yearly'
              ? 'bg-white text-zinc-900 shadow-xs'
              : 'text-zinc-500 hover:text-zinc-800'
          }`}
        >
          <span>Yearly</span>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-500/15 text-emerald-700 border border-emerald-200">
            Save 17%
          </span>
        </button>
      </div>

      {/* Pricing Card (Dark Editorial Surface matching Bento & Hero) */}
      <div className="relative overflow-hidden w-full max-w-[460px] rounded-[22px] bg-[#18181b] border border-zinc-800 p-8 sm:p-9 shadow-[0_24px_56px_-14px_rgba(15,23,42,0.28)]">
        <PixelGrid theme="dark" cellSize={28} />

        <div className="relative z-10 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[22px] font-medium tracking-[-0.03em] text-white">Creator Pro</h3>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
              14-day free trial
            </span>
          </div>

          <p className="text-[14px] text-zinc-400 mb-6">
            Full access to unified monitoring, Identity Pills, bounded OKRs, and weekly digests.
          </p>

          <div className="flex items-baseline gap-2 mb-6 pb-6 border-b border-zinc-800">
            <span className="text-[48px] font-medium tracking-[-0.04em] leading-none text-white">
              <Roll>{price}</Roll>
            </span>
            <span className="text-[14px] text-zinc-400">
              / month {billing === 'yearly' ? '· billed $288/yr' : '· billed monthly'}
            </span>
          </div>

          <ul className="flex flex-col gap-3 mb-7 list-none">
            {[
              'YouTube, Instagram & Facebook read-only OAuth sync',
              'Daily automated snapshots + manual refresh',
              'Custom & AI-suggested Identity Pills per channel',
              'Trend-bounded AI OKR suggestions',
              'Monday plain-language performance digest',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-[14px] text-zinc-300">
                <span className="w-4 h-4 rounded-full bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-300 shrink-0">
                  <Check size={10} strokeWidth={2.5} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <a href="#pricing" className="t-surface-primary w-full h-11 px-4 mb-4">
            Start 14-day free trial
          </a>

          <div className="flex items-center justify-center gap-4 text-[12px] text-zinc-500">
            <span className="inline-flex items-center gap-1">
              <ShieldCheck size={13} className="text-zinc-400" />
              No card required upfront
            </span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <Lock size={12} className="text-zinc-400" />
              Cancel anytime
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
