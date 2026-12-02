'use client'

import React from 'react'
import { LayoutDashboard, PlaySquare, Camera, Target, BarChart3 } from 'lucide-react'
import {
  Stage,
  Window,
  Bar,
  Text,
  Row,
  Card,
  Badge,
  Button,
  Chip,
  Tabs,
  Avatar,
  Chart,
  Roll,
  Meter,
  Icon,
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
  wide: { x: 460, y: 270 },
  compact: { x: 260, y: 310 },
}

const ALL_CHART = [24, 30, 28, 38, 36, 48, 56, 52, 68, 74, 71, 88]
const YT_CHART = [16, 20, 18, 25, 24, 34, 40, 36, 48, 55, 53, 66]

async function script(a: Act<HeroState>) {
  await a.wait(700)

  await a.move('tab-yt')
  await a.wait(300)
  await a.click()
  await a.set({ tabIndex: 1 })
  await a.wait(900)

  await a.move('tab-all')
  await a.wait(280)
  await a.click()
  await a.set({ tabIndex: 0 })
  await a.wait(650)

  await a.move('accept-okr')
  await a.wait(350)
  await a.click()
  await a.set({ accepted: true })
  await a.wait(900)

  await a.move('rest')
  await a.wait(2200)

  await a.set({ ...initial })
  await a.wait(450)
}

export function CoxistHero() {
  return (
    <Stage
      width={920}
      height={460}
      compact={{ below: 640, width: 358, height: 440 }}
      initial={initial}
      poster={POSTER}
      script={script}
      greys="cool"
      cursor={{ at: REST, ripple: true }}
      className="look-coxist [&_.ss-stage]:bg-[var(--ss-well)] [&_.ss-stage]:rounded-[14px] [&_.ss-stage]:overflow-hidden"
    >
      {(s, _rect, layout: Layout) => {
        const compact = layout === 'compact'

        const sidebar = (
          <div className="flex flex-col h-full px-[10px] pb-[14px]">
            <div className="flex items-center gap-2 px-[6px] pt-1 pb-[14px]">
              <img src="/svglogo.svg" alt="" width={18} height={18} />
              <span className="text-[14px] font-medium text-[var(--ss-text-strong)] tracking-[-0.025em]">
                CoxistAi
              </span>
            </div>

            <div className="flex flex-col gap-0.5">
              <div className="flex items-center gap-2 h-[var(--ss-row)] px-2 rounded-[var(--ss-radius-sm)] text-[12px] font-medium bg-[var(--ss-ink-2)] text-[var(--ss-text-strong)]">
                <LayoutDashboard size={14} strokeWidth={1.75} />
                <span>Overview</span>
              </div>
              <div className="flex items-center gap-2 h-[var(--ss-row)] px-2 rounded-[var(--ss-radius-sm)] text-[12px] font-medium text-[var(--ss-text)]">
                <PlaySquare size={14} strokeWidth={1.75} />
                <span>YouTube</span>
              </div>
              <div className="flex items-center gap-2 h-[var(--ss-row)] px-2 rounded-[var(--ss-radius-sm)] text-[12px] font-medium text-[var(--ss-text)]">
                <Camera size={14} strokeWidth={1.75} />
                <span>Instagram</span>
              </div>
              <div className="flex items-center gap-2 h-[var(--ss-row)] px-2 rounded-[var(--ss-radius-sm)] text-[12px] font-medium text-[var(--ss-text)]">
                <Target size={14} strokeWidth={1.75} />
                <span>OKRs</span>
              </div>
              <div className="flex items-center gap-2 h-[var(--ss-row)] px-2 rounded-[var(--ss-radius-sm)] text-[12px] font-medium text-[var(--ss-icon-faint)]">
                <BarChart3 size={14} strokeWidth={1.75} />
                <Bar w={52} h={6} tone={3} />
              </div>
            </div>

            <div className="mt-auto flex items-center gap-2 px-[6px]">
              <Avatar name="Maya Lin" size={22} />
              <Bar w={64} h={6} tone={2} />
            </div>
          </div>
        )

        return (
          <>
            <Window
              title="Overview"
              sidebar={compact ? undefined : sidebar}
              sidebarWidth={164}
              className="shadow-[var(--ss-shadow-hero)]"
              style={{
                position: 'absolute',
                left: compact ? 14 : 32,
                top: compact ? 14 : 32,
                width: compact ? 330 : 810,
                height: compact ? 320 : 470,
              }}
              toolbar={<Badge tone="neutral">Last 28 days</Badge>}
            >
              <div className="px-4 py-3 flex flex-col gap-[14px]">
                <div className="flex items-center justify-between gap-3 border-b border-[var(--ss-line)] pb-2">
                  <Tabs
                    value={s.tabIndex}
                    items={[
                      <span key="all">All channels</span>,
                      <span key="yt">YouTube</span>,
                      ...(!compact ? [<span key="ig">Instagram</span>] : []),
                    ]}
                    targets={['tab-all', 'tab-yt', 'tab-ig']}
                  />
                  {!compact && (
                    <div className="flex items-center gap-1.5">
                      <Chip>#storytelling</Chip>
                      <Chip>#creator-growth</Chip>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-[1.4fr_1fr] gap-4 py-1">
                  <div className="flex flex-col gap-1">
                    <div className="text-[12px] font-medium text-[var(--ss-text)]">
                      Combined reach
                    </div>
                    <div className="flex items-baseline gap-2 text-[24px] font-medium text-[var(--ss-text-strong)] tracking-[-0.03em]">
                      <Roll>{s.tabIndex === 1 ? '742k' : '1.28M'}</Roll>
                      <span className="text-[12px] font-medium text-[var(--ss-success-text)]">
                        +18.4%
                      </span>
                    </div>
                    <Chart
                      data={s.tabIndex === 1 ? YT_CHART : ALL_CHART}
                      width={compact ? 130 : 180}
                      height={32}
                      area
                      dot
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <div className="text-[12px] font-medium text-[var(--ss-text)]">
                      Audience growth
                    </div>
                    <div className="flex items-baseline gap-2 text-[24px] font-medium text-[var(--ss-text-strong)] tracking-[-0.03em]">
                      <Roll>{s.tabIndex === 1 ? '128.4k' : '184.2k'}</Roll>
                    </div>
                    <Bar w={64} h={5} tone={2} />
                  </div>
                </div>

                <div className="flex flex-col border-t border-[var(--ss-line)] pt-1.5">
                  <Row
                    pad={10}
                    lead={<span className="w-2 h-2 rounded-full inline-block bg-red-500" />}
                    title={<Text>How I scaled to 100k without ads</Text>}
                    subtitle={<Text>YouTube · 384k views · 94% retention</Text>}
                    meta={<Text>+2.8k</Text>}
                  />
                  <Row
                    pad={10}
                    lead={<span className="w-2 h-2 rounded-full inline-block bg-pink-500" />}
                    title={<Text>3 creator mistakes to stop in 2026</Text>}
                    subtitle={<Text>Instagram · 212k plays · 18.2k shares</Text>}
                    meta={<Text>+890</Text>}
                  />
                  <Row
                    pad={10}
                    lead={<Bar w={20} h={20} r={6} tone={2} />}
                    title={<Bar w={160} h={6} tone={3} />}
                    subtitle={<Bar w={110} h={5} tone={2} />}
                    meta={<Bar w={32} h={6} tone={2} />}
                  />
                </div>
              </div>
            </Window>

            <Card
              pad="medium"
              gap={10}
              className="!bg-[var(--ss-raised)] !shadow-[var(--ss-shadow-satellite)] border border-[var(--ss-line)] z-10"
              style={{
                position: 'absolute',
                right: compact ? 14 : 24,
                bottom: compact ? 14 : 36,
                width: compact ? 330 : 272,
              }}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-medium tracking-[0.06em] uppercase text-[var(--ss-accent-text)]">
                  AI OKR
                </span>
                <Badge
                  tone={s.accepted ? 'success' : 'warning'}
                  icon={s.accepted ? <Icon name="check" size={11} /> : undefined}
                >
                  {s.accepted ? 'Accepted' : 'Suggested'}
                </Badge>
              </div>

              <div className="text-[14px] font-medium tracking-[-0.025em] text-[var(--ss-text-strong)] leading-[1.3]">
                Scale YouTube velocity
              </div>

              <div className="flex flex-col gap-1.5 px-[10px] py-2 bg-[var(--ss-canvas)] rounded-[var(--ss-radius-md)]">
                <div className="flex justify-between text-[12px] font-medium text-[var(--ss-text-strong)]">
                  <span>+5,200 net subs</span>
                  <span className="text-[var(--ss-accent-text)]">{s.accepted ? '74%' : '42%'}</span>
                </div>
                <Meter value={s.accepted ? 74 : 42} tone="accent" />
                <div className="text-[10px] text-[var(--ss-text-faint)]">
                  Baseline 3.8k/mo · bounded target
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[10px] text-[var(--ss-text-faint)]">Nov 1 – 30</span>
                <Button
                  data-target="accept-okr"
                  variant={s.accepted ? 'secondary' : 'primary'}
                  size="small"
                  icon={s.accepted ? <Icon name="check" size={12} /> : undefined}
                >
                  {s.accepted ? 'Accepted' : 'Accept OKR'}
                </Button>
              </div>
            </Card>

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
