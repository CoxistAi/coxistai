'use client'

import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const FAQS = [
  {
    q: 'Can CoxistAi publish or edit my posts?',
    a: 'No. Integrations strictly request read-only OAuth permissions. Tokens are encrypted at rest and immediately revoked when you disconnect a channel.',
  },
  {
    q: 'How do you prevent hallucinated AI targets?',
    a: 'Our backend computes your 28-to-90 day baseline and allowed target range in code. The model proposes OKRs strictly inside those bounds.',
  },
  {
    q: 'What are Identity Pills?',
    a: 'Optional platform-specific tags (like #storytelling on YouTube vs #lifestyle on Instagram) so your goals and summaries reflect what each channel is for.',
  },
  {
    q: 'What happens after the 14-day trial?',
    a: 'If you do not subscribe, the dashboard locks. Connected accounts and stored metrics are kept for 30 days, then deleted.',
  },
]

export function CoxistFaq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0)

  return (
    <div className="max-w-[780px] mx-auto flex flex-col gap-3">
      {FAQS.map((item, idx) => {
        const isOpen = openIdx === idx
        return (
          <div
            key={item.q}
            className={`rounded-[14px] border transition-colors ${
              isOpen
                ? 'bg-white border-zinc-300 shadow-[0_8px_24px_-12px_rgba(15,23,42,0.08)]'
                : 'bg-zinc-50/70 border-zinc-200/80 hover:bg-white hover:border-zinc-300'
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
            >
              <span className="text-[16px] sm:text-[18px] font-medium tracking-[-0.025em] text-zinc-900">
                {item.q}
              </span>
              <ChevronDown
                size={18}
                className={`text-zinc-400 shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-zinc-900' : ''
                }`}
              />
            </button>
            <div
              className={`grid transition-all duration-200 ease-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-6 pb-5 text-[14px] leading-[1.65] text-zinc-500 m-0">{item.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
