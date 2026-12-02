'use client'

import React, { useState } from 'react'
import { Camera, Check, FileText, Globe, Play, Target } from 'lucide-react'
import {
  Stage,
  Window,
  Row,
  Text,
  Meter,
  Roll,
  type Layout,
} from './stageshow'
import { PixelGrid } from './PixelGrid'
import './coxist-look.css'

type Mode = 'split' | 'native' | 'coxist'

const CHANNELS = [
  {
    id: 0,
    name: 'YouTube',
    pill: '#storytelling',
    metric: '384k views',
    delta: '+2.8k subs',
    okr: '+5,200 subs (3.8k baseline)',
    okrPct: '+36%',
    brief: '+24% watch time · 94% retention past 3m.',
  },
  {
    id: 1,
    name: 'Instagram',
    pill: '#reels-hooks',
    metric: '212k reach',
    delta: '+890',
    okr: '+1,400 followers (980 baseline)',
    okrPct: '+42%',
    brief: '+18% shares · add comment CTA next week.',
  },
  {
    id: 2,
    name: 'Facebook',
    pill: '#community',
    metric: '184k reach',
    delta: '+410',
    okr: '+650 followers (480 baseline)',
    okrPct: '+35%',
    brief: '+6% reach · long-form clips steady.',
  },
] as const

export function CoxistComparison() {
  const [mode, setMode] = useState<Mode>('split')
  const [activeChannel, setActiveChannel] = useState<number>(0)
  const [okrAccepted, setOkrAccepted] = useState<boolean>(false)

  const selected = CHANNELS[activeChannel] ?? CHANNELS[0]!

  return (
    <div className="flex flex-col items-center gap-6 w-full">
      {/* Interactive Mode Switcher */}
      <div className="inline-flex items-center gap-1 p-1 rounded-full bg-zinc-100 border border-zinc-200/90">
        {(
          [
            { id: 'split', label: 'Side by side' },
            { id: 'native', label: '3 native tabs' },
            { id: 'coxist', label: '1 CoxistAi view' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setMode(item.id)}
            className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-all cursor-pointer ${
              mode === item.id
                ? 'bg-white text-zinc-900 shadow-xs'
                : 'text-zinc-500 hover:text-zinc-800'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Stageshow Comparison Stage (Cohesive Dark Surface) */}
      <div className="relative overflow-hidden w-full max-w-[1040px] rounded-[22px] bg-[#18181b] border border-zinc-800 shadow-[0_24px_56px_-16px_rgba(15,23,42,0.28)]">
        <PixelGrid theme="dark" cellSize={28} />

        <Stage
          width={1040}
          height={420}
          compact={{ below: 700, width: 358, height: 500 }}
          theme="dark"
          className="look-coxist relative z-10 [&_.ss-stage]:bg-transparent [&_.ss-stage]:overflow-hidden"
        >
          {(_s, _rect, layout: Layout) => {
            const compact = layout === 'compact'
            const showNative = mode === 'split' || mode === 'native'
            const showCoxist = mode === 'split' || mode === 'coxist'

            return (
              <>
                {/* Left: 3 Disjointed Native Browser Windows */}
                {showNative && (
                  <div
                    style={{
                      position: 'absolute',
                      left: compact ? 16 : mode === 'native' ? 180 : 28,
                      top: compact ? 18 : 34,
                      width: compact ? 326 : mode === 'native' ? 680 : 446,
                      height: compact ? 200 : 352,
                      transition: 'all 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  >
                    {/* Window 1: YouTube Studio */}
                    <div
                      role="button"
                      tabIndex={0}
                      onMouseEnter={() => setActiveChannel(0)}
                      onClick={() => setActiveChannel(0)}
                      onKeyDown={(e) =>
                        (e.key === 'Enter' || e.key === ' ') && setActiveChannel(0)
                      }
                      className="cursor-pointer"
                      style={{
                        position: 'absolute',
                        left: 0,
                        top: 0,
                        width: compact ? 250 : 344,
                        height: compact ? 142 : 214,
                        zIndex: activeChannel === 0 ? 5 : 1,
                        transition: 'transform 0.25s ease',
                        transform: activeChannel === 0 ? 'translateY(-2px)' : 'none',
                      }}
                    >
                      <Window
                        chrome="hairline"
                        url="studio.youtube.com"
                        receded={activeChannel !== 0}
                        className="w-full h-full !border !border-zinc-700/80 !shadow-[0_18px_36px_-10px_rgba(0,0,0,0.6)]"
                      >
                        <div className="p-3.5 flex flex-col justify-between bg-[#202024] h-full">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-medium text-zinc-300">
                              Channel analytics
                            </span>
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-amber-500/15 text-amber-300 border border-amber-400/30">
                              Last 28d
                            </span>
                          </div>
                          <div>
                            <div className="text-[20px] font-medium text-white tracking-[-0.025em]">
                              384,200 views
                            </div>
                            <div className="text-[11px] text-zinc-400">
                              Watch time: 18.4k hrs · +2,840 subs
                            </div>
                          </div>
                          <div className="flex items-center justify-between pt-2 border-t border-zinc-800 text-[10px] text-zinc-500">
                            <span>No cross-channel view</span>
                            <span>No OKR target</span>
                          </div>
                        </div>
                      </Window>
                    </div>

                    {/* Window 2: Instagram Insights */}
                    <div
                      role="button"
                      tabIndex={0}
                      onMouseEnter={() => setActiveChannel(1)}
                      onClick={() => setActiveChannel(1)}
                      onKeyDown={(e) =>
                        (e.key === 'Enter' || e.key === ' ') && setActiveChannel(1)
                      }
                      className="cursor-pointer"
                      style={{
                        position: 'absolute',
                        left: compact ? 36 : 54,
                        top: compact ? 28 : 68,
                        width: compact ? 250 : 344,
                        height: compact ? 142 : 214,
                        zIndex: activeChannel === 1 ? 5 : 2,
                        transition: 'transform 0.25s ease',
                        transform: activeChannel === 1 ? 'translateY(-2px)' : 'none',
                      }}
                    >
                      <Window
                        chrome="hairline"
                        url="instagram.com/insights"
                        receded={activeChannel !== 1}
                        className="w-full h-full !border !border-zinc-700/80 !shadow-[0_18px_36px_-10px_rgba(0,0,0,0.6)]"
                      >
                        <div className="p-3.5 flex flex-col justify-between bg-[#202024] h-full">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-medium text-zinc-300">
                              Accounts reached
                            </span>
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-pink-500/15 text-pink-300 border border-pink-400/30">
                              Last 30d
                            </span>
                          </div>
                          <div>
                            <div className="text-[20px] font-medium text-white tracking-[-0.025em]">
                              212,400 reach
                            </div>
                            <div className="text-[11px] text-zinc-400">
                              Shares: 18.2k · +890 followers
                            </div>
                          </div>
                          <div className="flex items-center justify-between pt-2 border-t border-zinc-800 text-[10px] text-zinc-500">
                            <span>Different 30d window</span>
                            <span>No weekly brief</span>
                          </div>
                        </div>
                      </Window>
                    </div>

                    {/* Window 3: Meta Business Suite */}
                    <div
                      role="button"
                      tabIndex={0}
                      onMouseEnter={() => setActiveChannel(2)}
                      onClick={() => setActiveChannel(2)}
                      onKeyDown={(e) =>
                        (e.key === 'Enter' || e.key === ' ') && setActiveChannel(2)
                      }
                      className="cursor-pointer"
                      style={{
                        position: 'absolute',
                        left: compact ? 72 : 108,
                        top: compact ? 56 : 136,
                        width: compact ? 250 : 344,
                        height: compact ? 142 : 214,
                        zIndex: activeChannel === 2 ? 5 : 3,
                        transition: 'transform 0.25s ease',
                        transform: activeChannel === 2 ? 'translateY(-2px)' : 'none',
                      }}
                    >
                      <Window
                        chrome="hairline"
                        url="business.facebook.com"
                        receded={activeChannel !== 2}
                        className="w-full h-full !border !border-zinc-700/80 !shadow-[0_18px_36px_-10px_rgba(0,0,0,0.6)]"
                      >
                        <div className="p-3.5 flex flex-col justify-between bg-[#202024] h-full">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-medium text-zinc-300">
                              Page performance
                            </span>
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-zinc-700/60 text-zinc-300 border border-zinc-600">
                              Last 7d
                            </span>
                          </div>
                          <div>
                            <div className="text-[20px] font-medium text-white tracking-[-0.025em]">
                              42,100 reach
                            </div>
                            <div className="text-[11px] text-zinc-400">
                              Engaged: 2.9k · +110 followers
                            </div>
                          </div>
                          <div className="flex items-center justify-between pt-2 border-t border-zinc-800 text-[10px] text-zinc-500">
                            <span>Manual CSV export</span>
                            <span>No channel identity</span>
                          </div>
                        </div>
                      </Window>
                    </div>
                  </div>
                )}

                {/* Right: 1 Unified CoxistAi Window */}
                {showCoxist && (
                  <div
                    style={{
                      position: 'absolute',
                      right: compact ? 16 : mode === 'coxist' ? 150 : 28,
                      top: compact ? 236 : 26,
                      width: compact ? 326 : mode === 'coxist' ? 740 : 512,
                      height: compact ? 248 : 370,
                      transition: 'all 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  >
                    <Window
                      url="app.coxist.ai/overview"
                      toolbar={
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                          Last 28d · aligned
                        </span>
                      }
                      className="w-full h-full !border !border-zinc-700/80 !shadow-[0_28px_56px_-14px_rgba(0,0,0,0.75)]"
                    >
                      <div className="p-4 flex flex-col gap-3 bg-[#202024] h-full">
                        {/* Unified Interactive Channel Rows */}
                        <div className="flex flex-col rounded-[10px] bg-zinc-900/60 border border-zinc-800 divide-y divide-zinc-800/80 overflow-hidden">
                          {CHANNELS.map((ch) => {
                            const isSelected = activeChannel === ch.id
                            const IconComp =
                              ch.id === 0 ? Play : ch.id === 1 ? Camera : Globe
                            const iconColors =
                              ch.id === 0
                                ? 'bg-red-500/15 border-red-400/30 text-red-300'
                                : ch.id === 1
                                  ? 'bg-pink-500/15 border-pink-400/30 text-pink-300'
                                  : 'bg-blue-500/15 border-blue-400/30 text-blue-300'

                            return (
                              <div
                                key={ch.name}
                                role="button"
                                tabIndex={0}
                                onClick={() => setActiveChannel(ch.id)}
                                onKeyDown={(e) =>
                                  (e.key === 'Enter' || e.key === ' ') && setActiveChannel(ch.id)
                                }
                                className="cursor-pointer"
                              >
                                <Row
                                  pad={8}
                                  selected={isSelected}
                                  lead={
                                    <span
                                      className={`w-6 h-6 rounded-[6px] border flex items-center justify-center ${iconColors}`}
                                    >
                                      <IconComp size={11} />
                                    </span>
                                  }
                                  title={<Text>{ch.name}</Text>}
                                  subtitle={
                                    <Text>{`${ch.pill} · ${ch.metric}`}</Text>
                                  }
                                  meta={
                                    <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                                      {ch.delta}
                                    </span>
                                  }
                                />
                              </div>
                            )
                          })}
                        </div>

                        {/* Bounded OKR + Weekly Digest Footer */}
                        {!compact && (
                          <div className="grid grid-cols-2 gap-2.5 mt-auto">
                            <div className="rounded-[10px] bg-zinc-900/80 border border-zinc-800 p-3 flex flex-col gap-1.5">
                              <div className="flex items-center justify-between text-[11px] font-medium text-zinc-200">
                                <span className="inline-flex items-center gap-1">
                                  <Target size={11} className="text-sky-400" />
                                  <span>{selected.name} OKR</span>
                                </span>
                                <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-sky-500/15 text-sky-300 border border-sky-400/30">
                                  {selected.okrPct}
                                </span>
                              </div>
                              <Meter value={okrAccepted ? 86 : 62} tone="accent" />
                              <div className="flex items-center justify-between pt-0.5">
                                <span className="text-[10px] text-zinc-400">
                                  <Roll>{selected.okr}</Roll>
                                </span>
                                <span
                                  role="button"
                                  tabIndex={0}
                                  onClick={() => setOkrAccepted(!okrAccepted)}
                                  onKeyDown={(e) =>
                                    (e.key === 'Enter' || e.key === ' ') &&
                                    setOkrAccepted(!okrAccepted)
                                  }
                                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-[5px] text-[10px] font-medium border cursor-pointer select-none ${
                                    okrAccepted
                                      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30'
                                      : 'bg-zinc-800 text-zinc-200 border-zinc-700 hover:bg-zinc-700'
                                  }`}
                                >
                                  {okrAccepted && <Check size={9} strokeWidth={2.5} />}
                                  <span>{okrAccepted ? 'Accepted' : 'Accept'}</span>
                                </span>
                              </div>
                            </div>

                            <div className="rounded-[10px] bg-zinc-900/80 border border-zinc-800 p-3 flex flex-col justify-between gap-1">
                              <div className="flex items-center justify-between text-[11px] font-medium text-zinc-200">
                                <span className="inline-flex items-center gap-1">
                                  <FileText size={11} className="text-sky-400" />
                                  <span>Monday brief</span>
                                </span>
                                <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-amber-500/15 text-amber-300 border border-amber-400/30">
                                  Week 47
                                </span>
                              </div>
                              <span className="text-[11px] text-zinc-300 leading-snug">
                                <Roll>{selected.brief}</Roll>
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    </Window>
                  </div>
                )}
              </>
            )
          }}
        </Stage>

        {/* Bottom Caption Bar */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 border-t border-zinc-800 bg-zinc-900/50 text-[12px]">
          <div className="px-6 py-3.5 text-zinc-400 border-b sm:border-b-0 sm:border-r border-zinc-800">
            <strong className="font-medium text-zinc-200">Native tabs:</strong> 3 separate logins,
            mismatched 7d / 28d / 30d windows, zero target guidance.
          </div>
          <div className="px-6 py-3.5 text-zinc-400">
            <strong className="font-medium text-white">CoxistAi:</strong> 1 aligned view,
            channel Identity Pills, math-bounded OKRs, and Monday briefs.
          </div>
        </div>
      </div>
    </div>
  )
}
