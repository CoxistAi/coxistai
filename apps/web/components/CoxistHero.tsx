'use client'

import React, { useState } from 'react'
import {
  Camera,
  Check,
  FileText,
  Globe,
  LayoutDashboard,
  Play,
  Tag,
  Target,
  TrendingUp,
} from 'lucide-react'
import {
  Stage,
  Window,
  Row,
  Text,
  Meter,
  Roll,
  Avatar,
  type Act,
  type Layout,
} from './stageshow'
import './coxist-look.css'

type HeroState = {
  tabIndex: number
  accepted: boolean
}

const initial: HeroState = {
  tabIndex: 0,
  accepted: false,
}

const POSTER: HeroState = {
  tabIndex: 0,
  accepted: true,
}

const REST = {
  wide: { x: 470, y: 270 },
  compact: { x: 260, y: 310 },
}

const CHANNEL_DATA = [
  {
    name: 'All channels',
    reach: '1.28M',
    reachDelta: '+18.4%',
    growth: '184.2k',
    growthDelta: '+4,120',
    eng: '8.6%',
    engDelta: '+1.2%',
    chart: [24, 30, 28, 38, 36, 48, 56, 52, 68, 74, 71, 88],
    pills: ['#storytelling', '#creator-growth', '#deep-dive'],
  },
  {
    name: 'YouTube',
    reach: '742k',
    reachDelta: '+24.1%',
    growth: '128.4k',
    growthDelta: '+2,840',
    eng: '9.1%',
    engDelta: '+1.8%',
    chart: [18, 22, 20, 29, 27, 38, 46, 44, 58, 66, 64, 82],
    pills: ['#longform-essays', '#storytelling', '#tutorials'],
  },
  {
    name: 'Instagram',
    reach: '354k',
    reachDelta: '+14.6%',
    growth: '55.8k',
    growthDelta: '+980',
    eng: '9.4%',
    engDelta: '+0.9%',
    chart: [20, 24, 28, 26, 34, 39, 42, 48, 51, 56, 62, 70],
    pills: ['#reels-hooks', '#behind-the-scenes', '#lifestyle'],
  },
  {
    name: 'Facebook',
    reach: '184k',
    reachDelta: '+6.2%',
    growth: '24.1k',
    growthDelta: '+300',
    eng: '6.4%',
    engDelta: '+0.4%',
    chart: [14, 16, 15, 19, 21, 22, 24, 23, 26, 28, 27, 32],
    pills: ['#community-clips', '#highlights', '#updates'],
  },
] as const

function buildSmoothPath(pts: { x: number; y: number }[]) {
  if (!pts.length) return ''
  let d = `M ${pts[0]!.x} ${pts[0]!.y}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i]!
    const p1 = pts[i]!
    const p2 = pts[i + 1]!
    const p3 = pts[i + 2] ?? p2
    const cp1x = p1.x + (p2.x - p0.x) / 6
    const cp1y = p1.y + (p2.y - p0.y) / 6
    const cp2x = p2.x - (p3.x - p1.x) / 6
    const cp2y = p2.y - (p3.y - p1.y) / 6
    d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`
  }
  return d
}

async function script(a: Act<HeroState>) {
  await a.wait(700)

  // Beat 1: Switch to YouTube tab
  await a.move('tab-yt')
  await a.wait(300)
  await a.click()
  await a.set({ tabIndex: 1 })
  await a.wait(950)

  // Beat 2: Return to All channels
  await a.move('tab-all')
  await a.wait(280)
  await a.click()
  await a.set({ tabIndex: 0 })
  await a.wait(650)

  // Beat 3: Accept the bounded AI OKR on the satellite card
  await a.move('accept-okr')
  await a.wait(350)
  await a.click()
  await a.set({ accepted: true })
  await a.wait(950)

  // Beat 4: Rest cursor on open canvas and hold payoff
  await a.move('rest')
  await a.wait(2400)

  // Beat 5: Clean reset
  await a.set({ ...initial })
  await a.wait(450)
}

export function CoxistHero() {
  const [manualTab, setManualTab] = useState<number | null>(null)
  const [manualAccepted, setManualAccepted] = useState<boolean | null>(null)
  const [period, setPeriod] = useState<'7d' | '28d' | '90d'>('28d')
  const [activePill, setActivePill] = useState<string>('#storytelling')
  const [hoverPoint, setHoverPoint] = useState<number | null>(null)

  const periodFactor = period === '7d' ? 0.28 : period === '90d' ? 2.9 : 1

  return (
    <Stage
      width={1060}
      height={520}
      compact={{ below: 640, width: 358, height: 470 }}
      initial={initial}
      poster={POSTER}
      script={script}
      theme="dark"
      unframed
      cursor={{ at: REST, ripple: true }}
      className="look-coxist [&_.ss-stage]:bg-transparent [&_.ss-stage]:border-0 [&_.ss-stage]:shadow-none [&_.ss-stage]:overflow-visible"
    >
      {(s, _rect, layout: Layout) => {
        const compact = layout === 'compact'
        const activeTab = manualTab ?? s.tabIndex
        const isAccepted = manualAccepted ?? s.accepted
        const ch = CHANNEL_DATA[activeTab] ?? CHANNEL_DATA[0]!

        const scaleMetric = (val: string) => {
          if (period === '28d') return val
          const num = parseFloat(val)
          if (Number.isNaN(num)) return val
          const suffix = val.replace(/[0-9.]/g, '')
          const scaled = num * periodFactor
          if (suffix === 'k' && scaled >= 1000) {
            return `${(scaled / 1000).toFixed(2)}M`
          }
          return `${scaled >= 100 ? Math.round(scaled) : scaled.toFixed(1)}${suffix}`
        }

        const displayReach = scaleMetric(ch.reach)
        const displayGrowth = ch.growth
        const displayEng = ch.eng

        // Interactive SVG chart geometry
        const chartW = compact ? 136 : 196
        const chartH = 40
        const coords = ch.chart.map((v, i) => ({
          x: 4 + (i / (ch.chart.length - 1)) * (chartW - 8),
          y:
            6 +
            (1 -
              Math.min(
                98,
                Math.max(8, v * (period === '7d' ? 0.85 : period === '90d' ? 1.08 : 1)),
              ) /
                100) *
              (chartH - 12),
        }))
        const linePath = buildSmoothPath(coords)
        const areaPath = `${linePath} L ${coords[coords.length - 1]!.x} ${chartH} L ${coords[0]!.x} ${chartH} Z`
        const activePtIdx = hoverPoint ?? coords.length - 1
        const activeCoord = coords[activePtIdx] ?? coords[coords.length - 1]!

        const sidebar = (
          <div className="flex flex-col h-full px-3 pb-3.5">
            <div className="flex items-center justify-between px-1.5 pt-1 pb-4">
              <div className="flex items-center gap-2">
                <img src="/svglogo.svg" alt="" width={18} height={18} className="invert" />
                <span className="text-[14px] font-medium text-white tracking-[-0.025em]">
                  CoxistAi
                </span>
              </div>
              <span className="px-1.5 py-0.5 rounded-full text-[9px] font-medium bg-sky-500/15 text-sky-300 border border-sky-400/30">
                PRO
              </span>
            </div>

            <div className="flex flex-col gap-1">
              {[
                { icon: LayoutDashboard, label: 'Overview', tab: 0 },
                { icon: Play, label: 'YouTube', tab: 1 },
                { icon: Camera, label: 'Instagram', tab: 2 },
                { icon: Globe, label: 'Facebook', tab: 3 },
                { icon: Target, label: 'OKRs', tab: null },
                { icon: FileText, label: 'Weekly Brief', tab: null },
              ].map(({ icon: NavIcon, label, tab }) => {
                const isActive = tab !== null && activeTab === tab
                return (
                  <span
                    key={label}
                    role="button"
                    tabIndex={0}
                    onClick={() => tab !== null && setManualTab(tab)}
                    onKeyDown={(e) =>
                      (e.key === 'Enter' || e.key === ' ') && tab !== null && setManualTab(tab)
                    }
                    className={`flex items-center gap-2 h-7 px-2 rounded-[6px] text-[12px] font-medium transition-colors cursor-pointer select-none ${
                      isActive
                        ? 'bg-white/10 text-white'
                        : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04]'
                    }`}
                  >
                    <NavIcon size={13} strokeWidth={1.75} />
                    <span>{label}</span>
                  </span>
                )
              })}
            </div>

            <div className="mt-auto pt-3 border-t border-zinc-800/80 flex items-center gap-2 px-1">
              <Avatar name="Maya Lin" size={24} />
              <div className="flex flex-col leading-tight">
                <span className="text-[11px] font-medium text-zinc-200">Maya Lin</span>
                <span className="text-[10px] text-zinc-500">14-day trial</span>
              </div>
            </div>
          </div>
        )

        const toolbar = (
          <div className="flex items-center gap-1.5">
            {(['7d', '28d', '90d'] as const).map((p) => (
              <span
                key={p}
                role="button"
                tabIndex={0}
                onClick={() => setPeriod(p)}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setPeriod(p)}
                className={`inline-flex items-center px-2 py-0.5 rounded-[6px] text-[11px] font-medium border transition-colors cursor-pointer select-none ${
                  period === p
                    ? 'bg-sky-500/20 text-sky-300 border-sky-400/40'
                    : 'bg-zinc-800/90 text-zinc-400 border-zinc-700 hover:text-zinc-200'
                }`}
              >
                {p}
              </span>
            ))}
          </div>
        )

        return (
          <>
            {/* Main Dark App Window */}
            <Window
              title="Creator Overview"
              sidebar={compact ? undefined : sidebar}
              sidebarWidth={184}
              toolbar={toolbar}
              className="!border !border-zinc-700/70 !shadow-[0_28px_60px_-14px_rgba(0,0,0,0.42)]"
              style={{
                position: 'absolute',
                left: compact ? 8 : 12,
                top: compact ? 8 : 12,
                width: compact ? 342 : 980,
                height: compact ? 350 : 484,
              }}
            >
              <div className="px-4 py-3 flex flex-col gap-3">
                {/* Interactive Channel Tabs + Identity Pills */}
                <div className="flex items-center justify-between gap-2 border-b border-zinc-800 pb-2.5">
                  <div className="flex items-center gap-1 bg-zinc-900/90 p-0.5 rounded-[8px] border border-zinc-800">
                    {CHANNEL_DATA.slice(0, compact ? 2 : 4).map((item, idx) => {
                      const targetName =
                        idx === 0 ? 'tab-all' : idx === 1 ? 'tab-yt' : undefined
                      const active = activeTab === idx
                      return (
                        <span
                          key={item.name}
                          role="button"
                          tabIndex={0}
                          data-target={targetName}
                          onClick={() => setManualTab(idx)}
                          onKeyDown={(e) =>
                            (e.key === 'Enter' || e.key === ' ') && setManualTab(idx)
                          }
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] text-[11px] font-medium transition-all cursor-pointer select-none ${
                            active
                              ? 'bg-zinc-700/90 text-white shadow-xs'
                              : 'text-zinc-400 hover:text-zinc-200'
                          }`}
                        >
                          {item.name}
                        </span>
                      )
                    })}
                  </div>

                  {!compact && (
                    <div className="flex items-center gap-1.5">
                      <Tag size={11} className="text-zinc-500" />
                      {ch.pills.slice(0, 2).map((pill) => {
                        const selected = activePill === pill
                        return (
                          <span
                            key={pill}
                            role="button"
                            tabIndex={0}
                            onClick={() => setActivePill(pill)}
                            onKeyDown={(e) =>
                              (e.key === 'Enter' || e.key === ' ') && setActivePill(pill)
                            }
                            className={`px-2 py-0.5 rounded-full text-[10px] font-medium border transition-colors cursor-pointer select-none ${
                              selected
                                ? 'bg-violet-500/25 text-violet-200 border-violet-400/50'
                                : 'bg-violet-500/10 text-violet-300 border-violet-400/25 hover:bg-violet-500/20'
                            }`}
                          >
                            {pill}
                          </span>
                        )
                      })}
                    </div>
                  )}
                </div>

                {/* Metrics Grid with Interactive Multi-Color Sparkline */}
                <div className={`grid ${compact ? 'grid-cols-2' : 'grid-cols-[1.5fr_1fr_1fr]'} gap-2.5`}>
                  {/* Primary Reach + Interactive Chart */}
                  <div className="rounded-[10px] bg-zinc-900/75 border border-zinc-800/90 p-3 flex flex-col justify-between">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] font-medium text-zinc-400">
                        Combined reach ({period})
                      </span>
                      <span className="px-1.5 py-0.5 rounded-full text-[10px] font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                        {ch.reachDelta}
                      </span>
                    </div>
                    <div className="text-[22px] font-medium text-white tracking-[-0.03em] leading-tight mb-1">
                      <Roll>{displayReach}</Roll>
                    </div>
                    <svg
                      viewBox={`0 0 ${chartW} ${chartH}`}
                      className="w-full h-[38px] overflow-visible cursor-crosshair"
                      onMouseMove={(e) => {
                        const r = e.currentTarget.getBoundingClientRect()
                        const rel = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width))
                        setHoverPoint(Math.round(rel * (coords.length - 1)))
                      }}
                      onMouseLeave={() => setHoverPoint(null)}
                    >
                      <defs>
                        <linearGradient id="hero-area-grad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.35" />
                          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                        </linearGradient>
                        <linearGradient id="hero-line-grad" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#38bdf8" />
                          <stop offset="100%" stopColor="#a78bfa" />
                        </linearGradient>
                      </defs>
                      <path d={areaPath} fill="url(#hero-area-grad)" />
                      <path
                        d={linePath}
                        fill="none"
                        stroke="url(#hero-line-grad)"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <circle
                        cx={activeCoord.x}
                        cy={activeCoord.y}
                        r="3.5"
                        fill="#38bdf8"
                        stroke="#ffffff"
                        strokeWidth="1.5"
                      />
                    </svg>
                  </div>

                  {/* Audience Growth */}
                  <div className="rounded-[10px] bg-zinc-900/75 border border-zinc-800/90 p-3 flex flex-col justify-between">
                    <span className="text-[11px] font-medium text-zinc-400">
                      Audience growth
                    </span>
                    <div className="text-[22px] font-medium text-white tracking-[-0.03em] my-1">
                      <Roll>{displayGrowth}</Roll>
                    </div>
                    <span className="self-start px-2 py-0.5 rounded-full text-[10px] font-medium bg-sky-500/15 text-sky-300 border border-sky-400/30">
                      {ch.growthDelta} net
                    </span>
                  </div>

                  {/* Engagement */}
                  {!compact && (
                    <div className="rounded-[10px] bg-zinc-900/75 border border-zinc-800/90 p-3 flex flex-col justify-between">
                      <span className="text-[11px] font-medium text-zinc-400">
                        Engagement rate
                      </span>
                      <div className="text-[22px] font-medium text-white tracking-[-0.03em] my-1">
                        <Roll>{displayEng}</Roll>
                      </div>
                      <span className="self-start px-2 py-0.5 rounded-full text-[10px] font-medium bg-pink-500/15 text-pink-300 border border-pink-400/30">
                        {ch.engDelta} vs prior
                      </span>
                    </div>
                  )}
                </div>

                {/* Top Performing Content List */}
                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between px-1 pb-1">
                    <span className="text-[11px] font-medium uppercase tracking-[0.05em] text-zinc-400">
                      Top Performing Content
                    </span>
                    <span className="text-[11px] text-zinc-500">Ranked by reach</span>
                  </div>

                  <div className="flex flex-col rounded-[10px] bg-zinc-900/50 border border-zinc-800/80 divide-y divide-zinc-800/70 overflow-hidden">
                    <Row
                      pad={10}
                      lead={
                        <span className="w-6 h-6 rounded-[6px] bg-red-500/15 border border-red-400/30 flex items-center justify-center text-red-300">
                          <Play size={12} strokeWidth={1.8} />
                        </span>
                      }
                      title={<Text>How I scaled to 100k without ads</Text>}
                      subtitle={<Text>YouTube · 384k views · 94% retention</Text>}
                      meta={
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                          +2.8k subs
                        </span>
                      }
                    />
                    <Row
                      pad={10}
                      lead={
                        <span className="w-6 h-6 rounded-[6px] bg-pink-500/15 border border-pink-400/30 flex items-center justify-center text-pink-300">
                          <Camera size={12} strokeWidth={1.8} />
                        </span>
                      }
                      title={<Text>3 creator mistakes to stop in 2026</Text>}
                      subtitle={<Text>Instagram Reel · 212k plays · 18.2k shares</Text>}
                      meta={
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                          +890
                        </span>
                      }
                    />
                    <Row
                      pad={10}
                      lead={
                        <span className="w-6 h-6 rounded-[6px] bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-blue-300">
                          <Globe size={12} strokeWidth={1.8} />
                        </span>
                      }
                      title={<Text>Behind the scenes: studio workflow</Text>}
                      subtitle={<Text>Facebook · 142k reach · 4.1k shares</Text>}
                      meta={
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-sky-500/15 text-sky-300 border border-sky-400/30">
                          +410
                        </span>
                      }
                    />
                  </div>
                </div>
              </div>
            </Window>

            {/* Satellite Card: Grounded AI OKR Engine (straddling right edge) */}
            <div
              className="z-10 rounded-[14px] bg-[#242429] border border-zinc-700/90 p-4 flex flex-col gap-3 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.65)]"
              style={{
                position: 'absolute',
                right: compact ? 8 : 12,
                bottom: compact ? 8 : 16,
                width: compact ? 342 : 292,
              }}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-medium tracking-[0.06em] uppercase text-sky-300">
                  <Target size={11} />
                  <span>AI OKR Engine</span>
                </span>
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-medium border transition-colors ${
                    isAccepted
                      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30'
                      : 'bg-amber-500/15 text-amber-300 border-amber-400/30'
                  }`}
                >
                  {isAccepted && <Check size={10} strokeWidth={2.5} />}
                  {isAccepted ? 'Accepted' : 'Suggested'}
                </span>
              </div>

              <div className="text-[14px] font-medium tracking-[-0.025em] text-white leading-[1.3]">
                Scale YouTube velocity
              </div>

              <div className="flex flex-col gap-1.5 px-3 py-2.5 bg-zinc-900/90 border border-zinc-800 rounded-[10px]">
                <div className="flex justify-between text-[12px] font-medium text-zinc-200">
                  <span className="inline-flex items-center gap-1">
                    <TrendingUp size={12} className="text-sky-400" />
                    <span>+5,200 net subs</span>
                  </span>
                  <span className="text-sky-300">{isAccepted ? '74%' : '42%'}</span>
                </div>
                <Meter value={isAccepted ? 74 : 42} tone="accent" />
                <div className="text-[10px] text-zinc-500">
                  Baseline 3.8k/mo · bounded target
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[11px] text-zinc-400">Nov 1 – Nov 30</span>
                <span
                  role="button"
                  tabIndex={0}
                  data-target="accept-okr"
                  onClick={() => setManualAccepted(!isAccepted)}
                  onKeyDown={(e) =>
                    (e.key === 'Enter' || e.key === ' ') && setManualAccepted(!isAccepted)
                  }
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] text-[11px] font-medium border transition-all cursor-pointer select-none ${
                    isAccepted
                      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30 hover:bg-emerald-500/20'
                      : 'bg-gradient-to-b from-[#2b86ff] to-[#004eb8] text-white border-[#5a84bd] shadow-[inset_0_1px_0_rgba(255,255,255,0.3),inset_0_-1px_0_rgba(0,24,68,0.4)] hover:brightness-105'
                  }`}
                >
                  {isAccepted && <Check size={11} strokeWidth={2.5} />}
                  <span>{isAccepted ? 'Accepted' : 'Accept OKR'}</span>
                </span>
              </div>
            </div>

            <div
              data-target="rest"
              style={{
                position: 'absolute',
                left: compact ? REST.compact.x : REST.wide.x,
                top: compact ? REST.compact.y : REST.wide.y,
                width: 4,
                height: 4,
                pointerEvents: 'none',
              }}
            />
          </>
        )
      }}
    </Stage>
  )
}
