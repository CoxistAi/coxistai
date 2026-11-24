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
import './coxist-hero.css'

type HeroState = {
  tabIndex: number
  accepted: boolean
}

const initial: HeroState = {
  tabIndex: 0,
  accepted: false,
}

// Poster shows the settled payoff after the user accepted the AI OKR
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

  // Beat 1: Inspect YouTube-specific metrics
  await a.move('tab-yt')
  await a.wait(300)
  await a.click()
  await a.set({ tabIndex: 1 })
  await a.wait(900)

  // Beat 2: Return to combined cross-platform view
  await a.move('tab-all')
  await a.wait(280)
  await a.click()
  await a.set({ tabIndex: 0 })
  await a.wait(650)

  // Beat 3: Accept the trend-bounded AI OKR on the satellite card
  await a.move('accept-okr')
  await a.wait(350)
  await a.click()
  await a.set({ accepted: true })
  await a.wait(900)

  // Beat 4: Rest cursor on open canvas and hold the payoff
  await a.move('rest')
  await a.wait(2200)

  // Beat 5: Clean reset back to initial state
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
      className="look-coxist ch-stage"
    >
      {(s, _rect, layout: Layout) => {
        const compact = layout === 'compact'

        const sidebar = (
          <div className="ch-sidebar">
            <div className="ch-sidebar-brand">
              <img src="/svglogo.svg" alt="" width={18} height={18} />
              <span className="ch-sidebar-word">CoxistAi</span>
            </div>

            <div className="ch-sidebar-nav">
              <div className="ch-nav-item active">
                <LayoutDashboard size={14} strokeWidth={1.75} />
                <span>Overview</span>
              </div>
              <div className="ch-nav-item">
                <PlaySquare size={14} strokeWidth={1.75} />
                <span>YouTube</span>
              </div>
              <div className="ch-nav-item">
                <Camera size={14} strokeWidth={1.75} />
                <span>Instagram</span>
              </div>
              <div className="ch-nav-item">
                <Target size={14} strokeWidth={1.75} />
                <span>OKRs</span>
              </div>
              <div className="ch-nav-item muted">
                <BarChart3 size={14} strokeWidth={1.75} />
                <Bar w={52} h={6} tone={3} />
              </div>
            </div>

            <div className="ch-sidebar-foot">
              <Avatar name="Maya Lin" size={22} />
              <Bar w={64} h={6} tone={2} />
            </div>
          </div>
        )

        return (
          <>
            {/* Hero Window: pinned 32px from top & left, bleeding off the bottom edge */}
            <Window
              title="Overview"
              sidebar={compact ? undefined : sidebar}
              sidebarWidth={164}
              className="ch-window"
              style={{
                position: 'absolute',
                left: compact ? 14 : 32,
                top: compact ? 14 : 32,
                width: compact ? 330 : 810,
                height: compact ? 320 : 470,
              }}
              toolbar={
                <Badge tone="neutral">Last 28 days</Badge>
              }
            >
              <div className="ch-body">
                {/* Channel switcher + Identity Pills */}
                <div className="ch-controls">
                  <Tabs
                    value={s.tabIndex}
                    items={[
                      <span>All channels</span>,
                      <span>YouTube</span>,
                      ...(!compact ? [<span>Instagram</span>] : []),
                    ]}
                    targets={['tab-all', 'tab-yt', 'tab-ig']}
                  />
                  {!compact && (
                    <div className="ch-pills">
                      <Chip>#storytelling</Chip>
                      <Chip>#creator-growth</Chip>
                    </div>
                  )}
                </div>

                {/* Primary Metrics Row */}
                <div className="ch-metrics">
                  <div className="ch-metric-lead">
                    <div className="ch-metric-label">Combined reach</div>
                    <div className="ch-metric-val">
                      <Roll>{s.tabIndex === 1 ? '742k' : '1.28M'}</Roll>
                      <span className="ch-delta">+18.4%</span>
                    </div>
                    <Chart
                      data={s.tabIndex === 1 ? YT_CHART : ALL_CHART}
                      width={compact ? 130 : 180}
                      height={32}
                      area
                      dot
                    />
                  </div>

                  <div className="ch-metric-sub">
                    <div className="ch-metric-label">Audience growth</div>
                    <div className="ch-metric-val">
                      <Roll>{s.tabIndex === 1 ? '128.4k' : '184.2k'}</Roll>
                    </div>
                    <Bar w={64} h={5} tone={2} />
                  </div>
                </div>

                {/* Top Content List built strictly with Stageshow Row */}
                <div className="ch-list">
                  <Row
                    pad={10}
                    lead={<span className="ch-plat-dot yt" />}
                    title={<Text>How I scaled to 100k without ads</Text>}
                    subtitle={<Text>YouTube · 384k views · 94% retention</Text>}
                    meta={<Text>+2.8k</Text>}
                  />
                  <Row
                    pad={10}
                    lead={<span className="ch-plat-dot ig" />}
                    title={<Text>3 creator mistakes to stop in 2026</Text>}
                    subtitle={<Text>Instagram · 212k plays · 18.2k shares</Text>}
                    meta={<Text>+890</Text>}
                  />
                  {/* Filler row cropped by the bottom bleed */}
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

            {/* Satellite Card: straddling the hero window's right edge */}
            <Card
              pad="medium"
              gap={10}
              className="ch-satellite"
              style={{
                position: 'absolute',
                right: compact ? 14 : 24,
                bottom: compact ? 14 : 36,
                width: compact ? 330 : 272,
              }}
            >
              <div className="ch-sat-head">
                <span className="ch-sat-eyebrow">AI OKR</span>
                <Badge
                  tone={s.accepted ? 'success' : 'warning'}
                  icon={s.accepted ? <Icon name="check" size={11} /> : undefined}
                >
                  {s.accepted ? 'Accepted' : 'Suggested'}
                </Badge>
              </div>

              <div className="ch-sat-title">Scale YouTube velocity</div>

              <div className="ch-sat-kr">
                <div className="ch-sat-kr-row">
                  <span>+5,200 net subs</span>
                  <span className="ch-sat-pct">{s.accepted ? '74%' : '42%'}</span>
                </div>
                <Meter value={s.accepted ? 74 : 42} tone="accent" />
                <div className="ch-sat-bound">Baseline 3.8k/mo · bounded target</div>
              </div>

              <div className="ch-sat-foot">
                <span className="ch-sat-period">Nov 1 – 30</span>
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

            {/* Open surface rest target for cursor */}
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
