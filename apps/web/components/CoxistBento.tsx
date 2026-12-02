'use client'

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  BarChart3,
  Camera,
  Check,
  FileText,
  Globe,
  Layers,
  LayoutDashboard,
  Play,
  RefreshCw,
  SlidersHorizontal,
  Tag,
  Target,
  TrendingUp,
} from 'lucide-react'
import {
  Stage,
  Window,
  Text,
  Row,
  Card,
  Meter,
  Connector,
  Count,
  Roll,
  States,
  useReducedMotion,
  type Act,
} from './stageshow'
import { PixelGrid } from './PixelGrid'
import './coxist-look.css'

const STEP = 110
const LEAD = 380

type Beat = { on: boolean }
const before: Beat = { on: false }
const after: Beat = { on: true }
const beat = (i: number) => async (a: Act<Beat>) => {
  await a.wait(LEAD + i * STEP)
  await a.set({ on: true })
}

/* Measure picture slot width so the hero Stage bleeds cleanly to the tile edge */
function usePictureWidth() {
  const ref = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(560)
  useLayoutEffect(() => {
    const node = ref.current
    if (!node) return
    const measure = () => setWidth(Math.max(1, node.getBoundingClientRect().width))
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return [ref, width] as const
}

/* Trigger once when scrolled into view for native page-type Stat tile */
function useInView<T extends Element>(delay: number) {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let t = 0
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return
        io.disconnect()
        t = window.setTimeout(() => setSeen(true), delay)
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      clearTimeout(t)
    }
  }, [delay])
  return [ref, seen] as const
}

/* ---------------- Tile 1 (2 cols): Dark Interactive Multi-Channel Sync Hero ---------------- */

type Period = '7d' | '28d' | '90d'
const PERIOD_STATS: Record<Period, { all: string; yt: string; ig: string; fb: string }> = {
  '7d': { all: '204k reach', yt: '98k views', ig: '64k reach', fb: '42k reach' },
  '28d': { all: '780k reach', yt: '384k views', ig: '212k reach', fb: '184k reach' },
  '90d': { all: '2.29M reach', yt: '1.14M views', ig: '640k reach', fb: '510k reach' },
}

function SyncHeroTile() {
  const [picture, width] = usePictureWidth()
  const [period, setPeriod] = useState<Period>('28d')
  const [selectedRow, setSelectedRow] = useState<number>(1)
  const [syncing, setSyncing] = useState(false)
  const wide = width >= 480

  const handleRefresh = () => {
    setSyncing(true)
    window.setTimeout(() => setSyncing(false), 650)
  }

  return (
    <section
      className="relative overflow-hidden rounded-[22px] bg-[#18181b] border border-zinc-800 h-[390px] sm:h-[380px] sm:col-span-2 transition-colors hover:border-zinc-700"
      data-dark
      data-crop
    >
      <PixelGrid theme="dark" cellSize={28} />
      <p className="relative z-10 max-w-[440px] px-7 pt-6 text-[16px] leading-[24px] tracking-[-0.015em] text-zinc-400 m-0">
        <strong className="font-medium tracking-[-0.025em] text-white">
          Every channel, synced.
        </strong>{' '}
        Click a timeframe or channel to inspect live read-only snapshots.
      </p>

      <div ref={picture} className="absolute bottom-0 left-0 w-full z-10">
        <Stage<Beat>
          width={width}
          height={286}
          theme="dark"
          initial={before}
          poster={after}
          play="once"
          script={beat(0)}
          className="look-coxist [&_.ss-stage]:bg-transparent [&_.ss-stage]:overflow-hidden"
        >
          {(s) => {
            const stats = PERIOD_STATS[period]
            const verifiedBadge = (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                <Check size={11} strokeWidth={2.5} />
                Verified
              </span>
            )

            const list = (
              <div className="flex flex-col">
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedRow(0)}
                  onKeyDown={(e) => e.key === 'Enter' && setSelectedRow(0)}
                  className="cursor-pointer"
                >
                  <Row
                    pad={10}
                    selected={selectedRow === 0}
                    lead={
                      <span className="w-6 h-6 rounded-[6px] bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-sky-300">
                        <Layers size={12} strokeWidth={1.8} />
                      </span>
                    }
                    title={<Text>Combined Overview</Text>}
                    subtitle={
                      <span className="inline-flex items-center gap-1 text-[11px] text-zinc-400">
                        <span>208.3k audience ·</span>
                        <Roll>{stats.all}</Roll>
                      </span>
                    }
                    meta={
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-sky-500/15 text-sky-300 border border-sky-400/30">
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                        Live
                      </span>
                    }
                  />
                </div>
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedRow(1)}
                  onKeyDown={(e) => e.key === 'Enter' && setSelectedRow(1)}
                  className="cursor-pointer"
                >
                  <Row
                    pad={10}
                    selected={selectedRow === 1}
                    lead={
                      <span className="w-6 h-6 rounded-[6px] bg-red-500/15 border border-red-400/30 flex items-center justify-center text-red-300">
                        <Play size={12} strokeWidth={1.8} />
                      </span>
                    }
                    title={<Text>YouTube Studio</Text>}
                    subtitle={
                      <span className="inline-flex items-center gap-1 text-[11px] text-zinc-400">
                        <span>128.4k subs ·</span>
                        <Roll>{stats.yt}</Roll>
                      </span>
                    }
                    meta={
                      <States
                        value={syncing ? 'sync' : s.on ? 'ok' : 'sync'}
                        align="end"
                        states={{
                          sync: (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-amber-500/15 text-amber-300 border border-amber-400/30">
                              Syncing
                            </span>
                          ),
                          ok: verifiedBadge,
                        }}
                      />
                    }
                  />
                </div>
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedRow(2)}
                  onKeyDown={(e) => e.key === 'Enter' && setSelectedRow(2)}
                  className="cursor-pointer"
                >
                  <Row
                    pad={10}
                    selected={selectedRow === 2}
                    lead={
                      <span className="w-6 h-6 rounded-[6px] bg-pink-500/15 border border-pink-400/30 flex items-center justify-center text-pink-300">
                        <Camera size={12} strokeWidth={1.8} />
                      </span>
                    }
                    title={<Text>Instagram Creator</Text>}
                    subtitle={
                      <span className="inline-flex items-center gap-1 text-[11px] text-zinc-400">
                        <span>55.8k followers ·</span>
                        <Roll>{stats.ig}</Roll>
                      </span>
                    }
                    meta={verifiedBadge}
                  />
                </div>
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedRow(3)}
                  onKeyDown={(e) => e.key === 'Enter' && setSelectedRow(3)}
                  className="cursor-pointer"
                >
                  <Row
                    pad={10}
                    selected={selectedRow === 3}
                    lead={
                      <span className="w-6 h-6 rounded-[6px] bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-blue-300">
                        <Globe size={12} strokeWidth={1.8} />
                      </span>
                    }
                    title={<Text>Facebook Page</Text>}
                    subtitle={
                      <span className="inline-flex items-center gap-1 text-[11px] text-zinc-400">
                        <span>24.1k followers ·</span>
                        <Roll>{stats.fb}</Roll>
                      </span>
                    }
                    meta={verifiedBadge}
                  />
                </div>
              </div>
            )

            const toolbar = (
              <div className="flex items-center gap-1.5">
                {(['7d', '28d', '90d'] as Period[]).map((p) => (
                  <span
                    key={p}
                    role="button"
                    tabIndex={0}
                    onClick={() => setPeriod(p)}
                    onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setPeriod(p)}
                    className={`inline-flex items-center justify-center px-2.5 py-1 rounded-[6px] text-[11px] font-medium border transition-colors cursor-pointer select-none ${
                      period === p
                        ? 'bg-sky-500/20 text-sky-300 border-sky-400/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
                        : 'bg-zinc-800/90 text-zinc-400 border-zinc-700 hover:text-zinc-200 hover:bg-zinc-800'
                    }`}
                  >
                    {p}
                  </span>
                ))}
                <span
                  role="button"
                  tabIndex={0}
                  onClick={handleRefresh}
                  onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleRefresh()}
                  title="Refresh snapshot"
                  className="w-6 h-6 inline-flex items-center justify-center rounded-[6px] border border-zinc-700 bg-zinc-800/90 text-zinc-300 hover:bg-zinc-700 transition-colors cursor-pointer"
                >
                  <RefreshCw size={11} className={syncing ? 'animate-spin text-sky-400' : ''} />
                </span>
              </div>
            )

            if (!wide) {
              return (
                <Window
                  title="Channels"
                  toolbar={toolbar}
                  className="!border !border-zinc-700/70 !shadow-[0_24px_48px_-12px_rgba(0,0,0,0.65)]"
                  style={{
                    position: 'absolute',
                    top: 24,
                    left: 24,
                    width: width + 24,
                    height: 320,
                  }}
                >
                  {list}
                </Window>
              )
            }

            return (
              <Window
                title="Channels"
                sidebarWidth={152}
                toolbar={toolbar}
                className="!border !border-zinc-700/70 !shadow-[0_24px_48px_-12px_rgba(0,0,0,0.65)]"
                style={{
                  position: 'absolute',
                  top: 24,
                  left: 28,
                  width: Math.max(720, width + 28),
                  height: 340,
                }}
                sidebar={
                  <nav className="flex flex-col gap-1 px-3 py-1.5">
                    <div className="flex items-center gap-2 mb-3 pl-1">
                      <img src="/svglogo.svg" alt="" width={16} height={16} className="invert" />
                      <span className="text-[12px] font-medium tracking-[-0.02em] text-zinc-100">
                        CoxistAi
                      </span>
                    </div>
                    {[
                      { icon: LayoutDashboard, label: 'Overview', active: false },
                      { icon: Layers, label: 'Channels', active: true },
                      { icon: Target, label: 'OKRs', active: false },
                      { icon: BarChart3, label: 'Digest', active: false },
                    ].map(({ icon: NavIcon, label, active }) => (
                      <span
                        key={label}
                        className={`flex items-center gap-2 px-2 h-7 rounded-[6px] text-[12px] font-medium ${
                          active ? 'bg-white/10 text-white' : 'text-zinc-400'
                        }`}
                      >
                        <NavIcon size={13} strokeWidth={1.75} />
                        <span>{label}</span>
                      </span>
                    ))}
                  </nav>
                }
              >
                {list}
              </Window>
            )
          }}
        </Stage>
      </div>
    </section>
  )
}

/* ---------------- Tile 2 (1 col): Colorful Interactive Momentum Graph + 14-Day Trial ---------------- */

const TRIAL_POINTS = [
  { day: 1, reach: 18, yt: 12, ig: 10, label: '18.2k' },
  { day: 2, reach: 22, yt: 15, ig: 13, label: '22.4k' },
  { day: 3, reach: 20, yt: 14, ig: 16, label: '20.8k' },
  { day: 4, reach: 29, yt: 21, ig: 18, label: '29.1k' },
  { day: 5, reach: 34, yt: 24, ig: 23, label: '34.6k' },
  { day: 6, reach: 31, yt: 22, ig: 26, label: '31.9k' },
  { day: 7, reach: 44, yt: 32, ig: 29, label: '44.5k' },
  { day: 8, reach: 49, yt: 35, ig: 34, label: '49.2k' },
  { day: 9, reach: 56, yt: 41, ig: 37, label: '56.8k' },
  { day: 10, reach: 54, yt: 39, ig: 42, label: '54.1k' },
  { day: 11, reach: 66, yt: 49, ig: 45, label: '66.4k' },
  { day: 12, reach: 73, yt: 54, ig: 50, label: '73.9k' },
  { day: 13, reach: 82, yt: 60, ig: 58, label: '82.5k' },
  { day: 14, reach: 92, yt: 68, ig: 65, label: '92.4k' },
]

function buildSmoothSvgPath(pts: { x: number; y: number }[]) {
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

function TrialStatTile() {
  const reduced = useReducedMotion()
  const [ref, seen] = useInView<HTMLDivElement>(LEAD + STEP)
  const [activeIdx, setActiveIdx] = useState(13)
  const svgRef = useRef<SVGSVGElement>(null)

  const W = 280
  const H = 112
  const padX = 8
  const padY = 12

  const toCoords = (vals: number[]) =>
    vals.map((v, i) => ({
      x: padX + (i / (vals.length - 1)) * (W - padX * 2),
      y: padY + (1 - v / 100) * (H - padY * 2),
    }))

  const reachPts = toCoords(TRIAL_POINTS.map((p) => p.reach))
  const ytPts = toCoords(TRIAL_POINTS.map((p) => p.yt))
  const igPts = toCoords(TRIAL_POINTS.map((p) => p.ig))

  const reachPath = buildSmoothSvgPath(reachPts)
  const ytPath = buildSmoothSvgPath(ytPts)
  const igPath = buildSmoothSvgPath(igPts)

  const reachArea = `${reachPath} L ${reachPts[reachPts.length - 1]!.x} ${H} L ${reachPts[0]!.x} ${H} Z`
  const currentPt = TRIAL_POINTS[activeIdx] ?? TRIAL_POINTS[13]!
  const activeReachCoord = reachPts[activeIdx] ?? reachPts[13]!
  const activeYtCoord = ytPts[activeIdx] ?? ytPts[13]!
  const activeIgCoord = igPts[activeIdx] ?? igPts[13]!

  const handleScrub = (e: React.MouseEvent<SVGSVGElement>) => {
    const svg = svgRef.current
    if (!svg) return
    const rect = svg.getBoundingClientRect()
    const relX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
    const idx = Math.round(relX * (TRIAL_POINTS.length - 1))
    setActiveIdx(idx)
  }

  return (
    <section
      className="relative overflow-hidden rounded-[22px] bg-[#18181b] border border-zinc-800 h-[340px] sm:h-[380px] flex flex-col justify-between p-7 transition-colors hover:border-zinc-700"
      data-dark
    >
      <PixelGrid theme="dark" cellSize={28} />

      <div ref={ref} className="relative z-10 flex flex-col">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[12px] font-medium uppercase tracking-[0.06em] text-zinc-400">
            14-day full trial
          </span>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-sky-500/15 text-sky-300 border border-sky-400/30">
            Day {currentPt.day} · {currentPt.label}
          </span>
        </div>

        <div className="text-[48px] font-medium leading-none tracking-[-0.04em] text-white whitespace-nowrap mb-2">
          <Count value={seen || reduced ? currentPt.day : 0} duration={900} />
          <span className="text-[22px] font-medium tracking-[-0.02em] text-zinc-400 ml-1.5">
            days
          </span>
        </div>

        <p className="text-[14px] leading-[20px] tracking-[-0.01em] text-zinc-400 m-0">
          Scrub the 14-day growth curve across YouTube, Instagram &amp; reach.
        </p>
      </div>

      <div className="relative z-10 mt-2">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          onMouseMove={handleScrub}
          onMouseLeave={() => setActiveIdx(13)}
          className="w-full h-[112px] overflow-visible cursor-crosshair select-none"
        >
          <defs>
            <linearGradient id="trial-reach-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.38" />
              <stop offset="60%" stopColor="#6366f1" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#18181b" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="trial-reach-stroke" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="50%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#a78bfa" />
            </linearGradient>
            <linearGradient id="trial-ig-stroke" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#f472b6" />
              <stop offset="100%" stopColor="#fb7185" />
            </linearGradient>
            <linearGradient id="trial-yt-stroke" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#34d399" />
            </linearGradient>
          </defs>

          {[28, 56, 84].map((y) => (
            <line
              key={y}
              x1={padX}
              y1={y}
              x2={W - padX}
              y2={y}
              stroke="rgba(255,255,255,0.06)"
              strokeDasharray="3 3"
            />
          ))}

          <path d={reachArea} fill="url(#trial-reach-fill)" />

          <path
            d={igPath}
            fill="none"
            stroke="url(#trial-ig-stroke)"
            strokeWidth="1.75"
            strokeLinecap="round"
            opacity="0.85"
          />
          <path
            d={ytPath}
            fill="none"
            stroke="url(#trial-yt-stroke)"
            strokeWidth="1.75"
            strokeLinecap="round"
            opacity="0.85"
          />

          <path
            d={reachPath}
            fill="none"
            stroke="url(#trial-reach-stroke)"
            strokeWidth="2.5"
            strokeLinecap="round"
            style={{ filter: 'drop-shadow(0 0 8px rgba(56, 189, 248, 0.45))' }}
          />

          <line
            x1={activeReachCoord.x}
            y1={6}
            x2={activeReachCoord.x}
            y2={H}
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1"
          />

          <circle
            cx={activeIgCoord.x}
            cy={activeIgCoord.y}
            r="3.5"
            fill="#f472b6"
            stroke="#18181b"
            strokeWidth="1.5"
          />
          <circle
            cx={activeYtCoord.x}
            cy={activeYtCoord.y}
            r="3.5"
            fill="#34d399"
            stroke="#18181b"
            strokeWidth="1.5"
          />
          <circle
            cx={activeReachCoord.x}
            cy={activeReachCoord.y}
            r="5"
            fill="#38bdf8"
            stroke="#ffffff"
            strokeWidth="1.5"
            style={{ filter: 'drop-shadow(0 0 8px rgba(56, 189, 248, 0.9))' }}
          />
        </svg>

        <div className="flex items-center justify-between text-[11px] text-zinc-400 pt-2 border-t border-zinc-800/80">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-sky-400" />
            Reach
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            YouTube
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-pink-400" />
            Instagram
          </span>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Tile 3 (1 col): Dark Interactive Identity Pills ---------------- */

const CHANNEL_PILLS = [
  ['#storytelling', '#deep-dive', '#creator-growth'],
  ['#reels-hooks', '#behind-the-scenes', '#lifestyle'],
]

function IdentityPillsTile() {
  const [channelIdx, setChannelIdx] = useState(0)
  const [selectedPill, setSelectedPill] = useState('#storytelling')
  const [customAdded, setCustomAdded] = useState(false)

  const basePills = CHANNEL_PILLS[channelIdx] ?? CHANNEL_PILLS[0]!
  const extraPill = channelIdx === 0 ? '#tutorials' : '#daily-vlogs'
  const pills = customAdded ? [...basePills, extraPill] : basePills

  return (
    <section
      className="relative overflow-hidden rounded-[22px] bg-[#18181b] border border-zinc-800 h-[320px] flex flex-col justify-between p-7 transition-colors hover:border-zinc-700"
      data-dark
    >
      <PixelGrid theme="dark" cellSize={28} />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[12px] font-medium uppercase tracking-[0.06em] text-zinc-400">
            Channel voice
          </span>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-violet-500/15 text-violet-300 border border-violet-400/30">
            AI suggested
          </span>
        </div>
        <p className="text-[16px] leading-[24px] tracking-[-0.015em] text-zinc-400 m-0">
          <strong className="font-medium tracking-[-0.025em] text-white">
            Identity pills.
          </strong>{' '}
          Switch channels to tailor your AI context.
        </p>
      </div>

      <div className="relative z-10 rounded-[14px] bg-[#202024] border border-zinc-700/70 p-4 flex flex-col gap-3 shadow-[0_12px_28px_-8px_rgba(0,0,0,0.45)]">
        <div className="flex items-center justify-between gap-2">
          <div
            style={{ borderRadius: 8 }}
            className="flex items-center gap-1 bg-zinc-900/90 p-0.5 border border-zinc-700/80"
          >
            {['YouTube', 'Instagram'].map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => {
                  setChannelIdx(idx)
                  setSelectedPill(CHANNEL_PILLS[idx]?.[0] ?? '')
                }}
                style={{ borderRadius: 6 }}
                className={`px-2.5 py-1 text-[11px] font-medium transition-all cursor-pointer ${
                  channelIdx === idx
                    ? 'bg-zinc-700 text-white shadow-xs'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <span className="w-6 h-6 rounded-[6px] bg-violet-500/15 border border-violet-400/30 flex items-center justify-center text-violet-300">
            <Tag size={12} strokeWidth={1.8} />
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5 items-center">
          {pills.map((pill) => {
            const active = selectedPill === pill
            return (
              <button
                key={pill}
                type="button"
                onClick={() => setSelectedPill(pill)}
                style={{ borderRadius: 999 }}
                className={`px-2.5 py-1 text-[11px] font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'bg-sky-500/20 text-sky-300 border-sky-400/40'
                    : 'bg-zinc-800/80 text-zinc-300 border-zinc-700 hover:bg-zinc-800'
                }`}
              >
                {pill}
              </button>
            )
          })}
        </div>

        <button
          type="button"
          onClick={() => {
            setCustomAdded((v) => !v)
            if (!customAdded) setSelectedPill(extraPill)
          }}
          className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-[8px] border border-dashed border-zinc-700 bg-zinc-900/60 text-[11px] text-zinc-400 hover:border-zinc-500 hover:text-zinc-200 transition-colors cursor-pointer"
        >
          <span>{customAdded ? `✓ Added ${extraPill}` : `+ Add ${extraPill}...`}</span>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-zinc-800 text-zinc-300 border border-zinc-700">
            {pills.length}/5 pills
          </span>
        </button>
      </div>
    </section>
  )
}

/* ---------------- Tile 4 (1 col): Dark Interactive Bounded OKR ---------------- */

function BoundedOkrTile() {
  const [accepted, setAccepted] = useState(false)
  const [targetPct, setTargetPct] = useState(36)

  return (
    <section
      className="relative overflow-hidden rounded-[22px] bg-[#18181b] border border-zinc-800 h-[320px] flex flex-col justify-between p-7 transition-colors hover:border-zinc-700"
      data-dark
    >
      <PixelGrid theme="dark" cellSize={28} />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[12px] font-medium uppercase tracking-[0.06em] text-zinc-400">
            Math-bounded goals
          </span>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
            +{targetPct}% target
          </span>
        </div>
        <p className="text-[16px] leading-[24px] tracking-[-0.015em] text-zinc-400 m-0">
          <strong className="font-medium tracking-[-0.025em] text-white">
            Bounded OKRs.
          </strong>{' '}
          Targets computed from your trend, never invented.
        </p>
      </div>

      <div className="relative z-10 rounded-[14px] bg-[#202024] border border-zinc-700/70 p-4 flex flex-col gap-3 shadow-[0_12px_28px_-8px_rgba(0,0,0,0.45)]">
        <div className="flex items-center justify-between text-[13px] font-medium tracking-[-0.02em] text-zinc-100">
          <span className="inline-flex items-center gap-1.5">
            <TrendingUp size={13} className="text-sky-400" />
            <span>Gain +{Math.round(3800 * (1 + targetPct / 100)).toLocaleString()} subs</span>
          </span>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-sky-500/15 text-sky-300 border border-sky-400/30">
            +{targetPct}%
          </span>
        </div>

        <Stage<Beat>
          width={240}
          height={8}
          theme="dark"
          initial={before}
          poster={after}
          play="once"
          script={beat(3)}
          className="look-coxist [&_.ss-stage]:bg-transparent"
        >
          {(s) => (
            <Meter
              value={accepted ? 82 : s.on ? Math.min(92, targetPct * 1.8) : 28}
              tone="accent"
            />
          )}
        </Stage>

        <div className="flex items-center justify-between text-[11px] text-zinc-400 bg-zinc-900/70 border border-zinc-700/80 rounded-[8px] px-2.5 py-1">
          <span className="inline-flex items-center gap-1">
            <SlidersHorizontal size={10} className="text-zinc-400" />
            <span>Bounds: +15% to +45%</span>
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setTargetPct((v) => Math.max(15, v - 5))}
              style={{ borderRadius: 5 }}
              className="w-5 h-5 bg-zinc-800 border border-zinc-700 text-zinc-200 flex items-center justify-center hover:bg-zinc-700 cursor-pointer"
            >
              −
            </button>
            <button
              type="button"
              onClick={() => setTargetPct((v) => Math.min(45, v + 5))}
              style={{ borderRadius: 5 }}
              className="w-5 h-5 bg-zinc-800 border border-zinc-700 text-zinc-200 flex items-center justify-center hover:bg-zinc-700 cursor-pointer"
            >
              +
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between pt-0.5">
          <span className="text-[11px] text-zinc-400">Baseline 3.8k/mo</span>
          <button
            type="button"
            onClick={() => setAccepted((a) => !a)}
            style={{ borderRadius: 8 }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-medium border transition-all cursor-pointer ${
              accepted
                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30 hover:bg-emerald-500/20'
                : 'bg-gradient-to-b from-[#2b86ff] to-[#004eb8] text-white border-[#5a84bd] shadow-[inset_0_1px_0_rgba(255,255,255,0.3),inset_0_-1px_0_rgba(0,24,68,0.4)] hover:brightness-105'
            }`}
          >
            {accepted && <Check size={11} strokeWidth={2.5} />}
            <span>{accepted ? 'Accepted' : 'Accept OKR'}</span>
          </button>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Tile 5 (1 col): Dark Interactive Monday Brief Diagram ---------------- */

const BRIEF_NOTES: Record<string, { metric: string; note: string; tag: string }> = {
  yt: { metric: '+24% watch time', note: 'Long-form retention 94%', tag: 'Top driver' },
  ig: { metric: '+18% shares', note: 'Reels hook velocity up', tag: '1 to watch' },
  fb: { metric: '+6% reach', note: 'Page shares steady', tag: 'On track' },
}

function MondayBriefTile() {
  const [activeSrc, setActiveSrc] = useState<'yt' | 'ig' | 'fb'>('yt')
  const info = BRIEF_NOTES[activeSrc] ?? BRIEF_NOTES.yt!

  return (
    <section
      className="relative overflow-hidden rounded-[22px] bg-[#18181b] border border-zinc-800 h-[320px] flex flex-col justify-between p-7 transition-colors hover:border-zinc-700"
      data-dark
    >
      <PixelGrid theme="dark" cellSize={28} />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[12px] font-medium uppercase tracking-[0.06em] text-zinc-400">
            Weekly summary
          </span>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-amber-500/15 text-amber-300 border border-amber-400/30">
            Week 47
          </span>
        </div>
        <p className="text-[16px] leading-[24px] tracking-[-0.015em] text-zinc-400 m-0">
          <strong className="font-medium tracking-[-0.025em] text-white">
            Monday briefs.
          </strong>{' '}
          Hover or click a channel to trace its weekly insight.
        </p>
      </div>

      <div className="relative z-10 w-full flex items-center justify-center">
        <Stage<Beat>
          width={284}
          height={158}
          theme="dark"
          initial={before}
          poster={after}
          play="once"
          script={beat(4)}
          className="look-coxist [&_.ss-stage]:bg-transparent [&_.ss-stage]:overflow-visible"
        >
          {(s, rect) => {
            const rYt = rect('src-yt')
            const rIg = rect('src-ig')
            const rFb = rect('src-fb')
            const rBrief = rect('dst-brief')

            return (
              <>
                <div className="flex items-center justify-between w-full h-full">
                  <div className="flex flex-col gap-2.5 items-start">
                    {(
                      [
                        { id: 'yt', label: 'YouTube', dot: 'bg-emerald-400' },
                        { id: 'ig', label: 'Instagram', dot: 'bg-pink-400' },
                        { id: 'fb', label: 'Facebook', dot: 'bg-sky-400' },
                      ] as const
                    ).map((ch) => (
                      <span
                        key={ch.id}
                        role="button"
                        tabIndex={0}
                        data-target={`src-${ch.id}`}
                        onMouseEnter={() => setActiveSrc(ch.id)}
                        onClick={() => setActiveSrc(ch.id)}
                        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setActiveSrc(ch.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium border transition-colors cursor-pointer select-none ${
                          activeSrc === ch.id
                            ? 'bg-sky-500/20 text-sky-200 border-sky-400/40 shadow-[0_0_12px_rgba(56,189,248,0.18)]'
                            : 'bg-zinc-800/90 text-zinc-300 border-zinc-700 hover:bg-zinc-800'
                        }`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${ch.dot}`} />
                        {ch.label}
                      </span>
                    ))}
                  </div>

                  <Card
                    data-target="dst-brief"
                    pad="small"
                    gap={6}
                    className="w-[144px] !bg-[#202024] !border !border-zinc-700/70 !shadow-[0_12px_28px_-8px_rgba(0,0,0,0.45)] text-[12px] tracking-[-0.01em]"
                  >
                    <div className="flex items-center justify-between text-[11px] font-medium text-zinc-400">
                      <span className="inline-flex items-center gap-1">
                        <FileText size={11} className="text-sky-400" />
                        <span>Summary</span>
                      </span>
                    </div>
                    <div className="text-[13px] font-medium text-white leading-tight">
                      <Roll>{info.metric}</Roll>
                    </div>
                    <div className="text-[10px] text-zinc-400 leading-tight">
                      <Roll>{info.note}</Roll>
                    </div>
                    <div className="pt-1">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-amber-500/15 text-amber-300 border border-amber-400/30">
                        {info.tag}
                      </span>
                    </div>
                  </Card>
                </div>

                {rYt.width > 0 && rBrief.width > 0 && (
                  <Connector
                    route="step"
                    show={s.on && activeSrc === 'yt'}
                    from={{ x: rYt.x + rYt.width, y: rYt.y + rYt.height / 2 }}
                    to={{ x: rBrief.x, y: rBrief.y + rBrief.height / 2 }}
                  />
                )}
                {rIg.width > 0 && rBrief.width > 0 && (
                  <Connector
                    route="step"
                    show={s.on && activeSrc === 'ig'}
                    from={{ x: rIg.x + rIg.width, y: rIg.y + rIg.height / 2 }}
                    to={{ x: rBrief.x, y: rBrief.y + rBrief.height / 2 }}
                  />
                )}
                {rFb.width > 0 && rBrief.width > 0 && (
                  <Connector
                    route="step"
                    show={s.on && activeSrc === 'fb'}
                    from={{ x: rFb.x + rFb.width, y: rFb.y + rFb.height / 2 }}
                    to={{ x: rBrief.x, y: rBrief.y + rBrief.height / 2 }}
                  />
                )}
              </>
            )
          }}
        </Stage>
      </div>
    </section>
  )
}

/* ---------------- Grid Export ---------------- */

export function CoxistBento() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[14px] w-full">
      <SyncHeroTile />
      <TrialStatTile />
      <IdentityPillsTile />
      <BoundedOkrTile />
      <MondayBriefTile />
    </div>
  )
}
