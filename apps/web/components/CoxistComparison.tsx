'use client'

import React, { useState } from 'react'
import {
  AlertCircle,
  Camera,
  Check,
  FileText,
  Globe,
  Layers,
  Play,
  SlidersHorizontal,
  Tag,
  Target,
  TrendingUp,
  X,
} from 'lucide-react'
import { Stage, Row, Text, Meter, Roll } from './stageshow'
import { PixelGrid } from './PixelGrid'
import './coxist-look.css'

type CompareId = 'unified' | 'identity' | 'okrs' | 'digest'

const CAPABILITIES: {
  id: CompareId
  title: string
  short: string
  nativeTitle: string
  nativePoints: string[]
  coxistTitle: string
  coxistSummary: string
}[] = [
  {
    id: 'unified',
    title: 'Cross-platform view',
    short: '1 unified workspace vs 3 tabs',
    nativeTitle: '3 separate dashboards & date ranges',
    nativePoints: [
      'YouTube Studio (Last 28 days)',
      'Instagram Insights (Last 30 days)',
      'Meta Business Suite (Last 7 days)',
    ],
    coxistTitle: 'Unified YouTube, Instagram & Facebook',
    coxistSummary: 'All three channels synced on one aligned timeframe.',
  },
  {
    id: 'identity',
    title: 'Channel identity',
    short: 'Identity Pills per platform',
    nativeTitle: 'Treats every channel the same',
    nativePoints: [
      'No awareness of channel format',
      'Long-form mixed with short-form',
      'Generic benchmarks with no context',
    ],
    coxistTitle: 'Tailored Identity Pills per channel',
    coxistSummary: 'AI adapts goals to what each channel is actually for.',
  },
  {
    id: 'okrs',
    title: 'AI goal setting',
    short: 'Trend-bounded OKRs',
    nativeTitle: 'Raw metrics with zero next-step guidance',
    nativePoints: [
      'No suggested objectives or targets',
      'Creators guess arbitrary milestones',
      'No baseline or trend guardrails',
    ],
    coxistTitle: 'Math-bounded OKR suggestions',
    coxistSummary: 'Code enforces the envelope; AI proposes clear milestones.',
  },
  {
    id: 'digest',
    title: 'Weekly review',
    short: 'Monday plain-language brief',
    nativeTitle: 'Overwhelming charts & notification noise',
    nativePoints: [
      'Manual spreadsheet exports every week',
      'Hard to spot cross-channel drivers',
      'No clear single action to watch',
    ],
    coxistTitle: 'Monday plain-language digest',
    coxistSummary: 'What changed, top content, and one thing to watch.',
  },
]

export function CoxistComparison() {
  const [activeId, setActiveId] = useState<CompareId>('unified')
  const [okrAccepted, setOkrAccepted] = useState(false)
  const [pillChannel, setPillChannel] = useState<'yt' | 'ig'>('yt')

  const current = CAPABILITIES.find((c) => c.id === activeId) ?? CAPABILITIES[0]!

  return (
    <div className="flex flex-col gap-5 w-full">
      {/* Interactive Capability Selector */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {CAPABILITIES.map((cap) => {
          const active = cap.id === activeId
          return (
            <button
              key={cap.id}
              type="button"
              onClick={() => setActiveId(cap.id)}
              className={`text-left p-4 rounded-[14px] border transition-all cursor-pointer ${
                active
                  ? 'bg-[#18181b] border-zinc-800 text-white shadow-[0_12px_28px_-10px_rgba(15,23,42,0.3)]'
                  : 'bg-zinc-50 border-zinc-200/90 text-zinc-700 hover:bg-zinc-100 hover:border-zinc-300'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span
                  className={`text-[14px] font-medium tracking-[-0.02em] ${
                    active ? 'text-white' : 'text-zinc-900'
                  }`}
                >
                  {cap.title}
                </span>
                <span
                  className={`w-2 h-2 rounded-full ${
                    active ? 'bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.8)]' : 'bg-zinc-300'
                  }`}
                />
              </div>
              <div className={`text-[12px] ${active ? 'text-zinc-400' : 'text-zinc-500'}`}>
                {cap.short}
              </div>
            </button>
          )
        })}
      </div>

      {/* Split Comparison Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Left: Native Platform Dashboards (Fragmented) */}
        <div className="rounded-[22px] bg-[#f4f4f5] border border-zinc-200/90 p-6 sm:p-7 flex flex-col justify-between min-h-[310px]">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-red-500/10 text-red-600 border border-red-200">
                <X size={11} strokeWidth={2.5} />
                Native Dashboards
              </span>
              <span className="text-[12px] text-zinc-400">Fragmented workflow</span>
            </div>

            <h3 className="text-[20px] font-medium tracking-[-0.03em] text-zinc-900 mb-2">
              {current.nativeTitle}
            </h3>
            <p className="text-[14px] text-zinc-500 mb-5">
              Switching tabs, reconciling mismatched date windows, and guessing what to aim for next.
            </p>
          </div>

          {/* Native Pain Visual */}
          <div className="flex flex-col gap-2.5">
            {current.nativePoints.map((pt) => (
              <div
                key={pt}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-[10px] bg-white border border-zinc-200/80 text-[13px] text-zinc-600"
              >
                <span className="inline-flex items-center gap-2">
                  <AlertCircle size={14} className="text-red-400 shrink-0" />
                  <span>{pt}</span>
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-zinc-100 text-zinc-500 border border-zinc-200">
                  Manual
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: CoxistAi Unified Interactive Stage (Dark Aesthetic) */}
        <div className="relative overflow-hidden rounded-[22px] bg-[#18181b] border border-zinc-800 p-6 sm:p-7 flex flex-col justify-between min-h-[310px]">
          <PixelGrid theme="dark" cellSize={28} />

          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                <Check size={11} strokeWidth={2.5} />
                CoxistAi
              </span>
              <span className="inline-flex items-center gap-1.5 text-[12px] text-sky-300">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                Interactive preview
              </span>
            </div>

            <h3 className="text-[20px] font-medium tracking-[-0.03em] text-white mb-2">
              {current.coxistTitle}
            </h3>
            <p className="text-[14px] text-zinc-400 mb-5">{current.coxistSummary}</p>
          </div>

          {/* Interactive Stageshow Preview */}
          <div className="relative z-10 rounded-[14px] bg-[#202024] border border-zinc-700/70 p-4 shadow-[0_16px_36px_-10px_rgba(0,0,0,0.55)]">
            <Stage
              width={440}
              height={146}
              theme="dark"
              className="look-coxist [&_.ss-stage]:bg-transparent [&_.ss-stage]:w-full"
            >
              {() => {
                if (activeId === 'unified') {
                  return (
                    <div className="flex flex-col divide-y divide-zinc-800/70">
                      <Row
                        pad={8}
                        lead={
                          <span className="w-5 h-5 rounded-[5px] bg-red-500/15 border border-red-400/30 flex items-center justify-center text-red-300">
                            <Play size={10} />
                          </span>
                        }
                        title={<Text>YouTube Studio</Text>}
                        subtitle={<Text>Last 28 days · 384k views</Text>}
                        meta={
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                            Aligned
                          </span>
                        }
                      />
                      <Row
                        pad={8}
                        lead={
                          <span className="w-5 h-5 rounded-[5px] bg-pink-500/15 border border-pink-400/30 flex items-center justify-center text-pink-300">
                            <Camera size={10} />
                          </span>
                        }
                        title={<Text>Instagram Creator</Text>}
                        subtitle={<Text>Last 28 days · 212k reach</Text>}
                        meta={
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                            Aligned
                          </span>
                        }
                      />
                      <Row
                        pad={8}
                        lead={
                          <span className="w-5 h-5 rounded-[5px] bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-blue-300">
                            <Globe size={10} />
                          </span>
                        }
                        title={<Text>Facebook Page</Text>}
                        subtitle={<Text>Last 28 days · 184k reach</Text>}
                        meta={
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-sky-500/15 text-sky-300 border border-sky-400/30">
                            Synced
                          </span>
                        }
                      />
                    </div>
                  )
                }

                if (activeId === 'identity') {
                  const pills =
                    pillChannel === 'yt'
                      ? ['#longform-storytelling', '#tutorials', '#deep-dive']
                      : ['#reels-hooks', '#behind-the-scenes', '#lifestyle']
                  return (
                    <div className="flex flex-col justify-between h-full py-1">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 bg-zinc-900/90 p-0.5 rounded-[7px] border border-zinc-700/80">
                          {(
                            [
                              { id: 'yt', label: 'YouTube' },
                              { id: 'ig', label: 'Instagram' },
                            ] as const
                          ).map((item) => (
                            <span
                              key={item.id}
                              role="button"
                              tabIndex={0}
                              onClick={() => setPillChannel(item.id)}
                              onKeyDown={(e) =>
                                (e.key === 'Enter' || e.key === ' ') && setPillChannel(item.id)
                              }
                              className={`px-2.5 py-1 rounded-[5px] text-[11px] font-medium transition-colors cursor-pointer select-none ${
                                pillChannel === item.id
                                  ? 'bg-zinc-700 text-white'
                                  : 'text-zinc-400 hover:text-zinc-200'
                              }`}
                            >
                              {item.label}
                            </span>
                          ))}
                        </div>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-violet-500/15 text-violet-300 border border-violet-400/30">
                          <Tag size={10} />
                          Channel context
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-1.5 my-2">
                        {pills.map((p) => (
                          <span
                            key={p}
                            className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-sky-500/15 text-sky-200 border border-sky-400/30"
                          >
                            {p}
                          </span>
                        ))}
                      </div>

                      <div className="text-[11px] text-zinc-400">
                        <Roll>
                          {pillChannel === 'yt'
                            ? 'AI optimizes OKRs for retention & subscriber depth.'
                            : 'AI optimizes OKRs for shares & hook velocity.'}
                        </Roll>
                      </div>
                    </div>
                  )
                }

                if (activeId === 'okrs') {
                  return (
                    <div className="flex flex-col justify-between h-full py-1">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-white">
                          <TrendingUp size={13} className="text-sky-400" />
                          <span>Gain +5,200 net YouTube subscribers</span>
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-sky-500/15 text-sky-300 border border-sky-400/30">
                          +36%
                        </span>
                      </div>

                      <Meter value={okrAccepted ? 78 : 44} tone="accent" />

                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1 text-[11px] text-zinc-400">
                          <SlidersHorizontal size={11} />
                          <span>Computed envelope: +15% to +45%</span>
                        </span>
                        <span
                          role="button"
                          tabIndex={0}
                          onClick={() => setOkrAccepted(!okrAccepted)}
                          onKeyDown={(e) =>
                            (e.key === 'Enter' || e.key === ' ') && setOkrAccepted(!okrAccepted)
                          }
                          className={`inline-flex items-center gap-1 px-3 py-1 rounded-[7px] text-[11px] font-medium border transition-all cursor-pointer select-none ${
                            okrAccepted
                              ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30'
                              : 'bg-gradient-to-b from-[#2b86ff] to-[#004eb8] text-white border-[#5a84bd]'
                          }`}
                        >
                          {okrAccepted && <Check size={11} strokeWidth={2.5} />}
                          <span>{okrAccepted ? 'Accepted' : 'Accept OKR'}</span>
                        </span>
                      </div>
                    </div>
                  )
                }

                return (
                  <div className="flex flex-col justify-between h-full py-1">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-white">
                        <FileText size={12} className="text-sky-400" />
                        <span>Weekly Performance Brief · Week 47</span>
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-amber-500/15 text-amber-300 border border-amber-400/30">
                        1 thing to watch
                      </span>
                    </div>

                    <p className="text-[12px] leading-[1.5] text-zinc-300 m-0">
                      Reach rose <strong className="text-white font-medium">+18.4%</strong> led by
                      your YouTube deep-dive (94% retention). Instagram Reel comments dipped 12%—add
                      a prompt in next week&apos;s caption.
                    </p>

                    <div className="flex items-center gap-2 text-[10px] text-zinc-400">
                      <span className="inline-flex items-center gap-1">
                        <Target size={10} className="text-emerald-400" />
                        Traced to 7-day snapshots
                      </span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <Layers size={10} className="text-sky-400" />
                        Zero estimated metrics
                      </span>
                    </div>
                  </div>
                )
              }}
            </Stage>
          </div>
        </div>
      </div>
    </div>
  )
}
