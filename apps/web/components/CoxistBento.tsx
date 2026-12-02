'use client'

import React from 'react'
import {
  Stage,
  Bar,
  Text,
  Row,
  Card,
  Badge,
  Button,
  Chip,
  Segmented,
  Meter,
  Connector,
  Count,
  States,
  Icon,
  type Act,
} from './stageshow'
import { PixelGrid } from './PixelGrid'
import './coxist-look.css'

type Beat = { on: boolean }
const before: Beat = { on: false }
const after: Beat = { on: true }

const beat = (delayMs: number) => async (a: Act<Beat>) => {
  await a.wait(delayMs)
  await a.set({ on: true })
}

export function CoxistBento() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 w-full">
      {/* Tile 1 (2 cols): Hero UI - Unified Multi-Platform Sync */}
      <section
        className="relative flex flex-col justify-between bg-slate-50 border border-slate-200 rounded-[16px] overflow-hidden pt-6 sm:col-span-2"
        data-crop
      >
        <p className="px-6 pb-4 text-[16px] leading-[1.45] tracking-[-0.015em] text-slate-500 m-0">
          <strong className="text-slate-900 font-medium tracking-[-0.025em]">
            One pulse across channels.
          </strong>{' '}
          YouTube, Instagram, and Facebook synced from official read-only APIs.
        </p>

        <div className="w-full flex items-end justify-center [&_.ss-fit]:w-full [&_.ss-fit]:flex [&_.ss-fit]:justify-center">
          <Stage
            width={560}
            height={216}
            compact={{ below: 420, width: 310, height: 216 }}
            initial={before}
            poster={after}
            play="once"
            script={beat(350)}
            greys="cool"
            className="look-coxist [&_.ss-stage]:bg-transparent [&_.ss-stage]:mx-auto"
          >
            {(s) => (
              <Card
                flush
                pad="small"
                className="!shadow-[var(--ss-shadow-ground)]"
                style={{
                  position: 'absolute',
                  left: 24,
                  right: 24,
                  top: 12,
                }}
              >
                <Row
                  pad={10}
                  lead={<span className="w-2 h-2 rounded-full inline-block bg-red-500" />}
                  title={<Text>YouTube Studio</Text>}
                  subtitle={<Text>128.4k subscribers · 384k views</Text>}
                  meta={
                    <States
                      value={s.on ? 'ok' : 'sync'}
                      align="end"
                      states={{
                        sync: <Badge tone="neutral">Syncing</Badge>,
                        ok: (
                          <Badge tone="success" icon={<Icon name="check" size={11} />}>
                            Verified
                          </Badge>
                        ),
                      }}
                    />
                  }
                />
                <Row
                  pad={10}
                  lead={<span className="w-2 h-2 rounded-full inline-block bg-pink-500" />}
                  title={<Text>Instagram Creator</Text>}
                  subtitle={<Text>55.8k followers · 9.4% reach</Text>}
                  meta={<Badge tone="neutral">Verified</Badge>}
                />
                <Row
                  pad={10}
                  lead={<span className="w-2 h-2 rounded-full inline-block bg-[#0063e1]" />}
                  title={<Text>Facebook Page</Text>}
                  subtitle={<Text>24.1k followers · 184k reach</Text>}
                  meta={<Badge tone="neutral">Verified</Badge>}
                />
                <Row
                  pad={10}
                  lead={<Bar w={16} h={16} r={8} tone={2} />}
                  title={<Bar w={120} h={6} tone={3} />}
                  meta={<Bar w={48} h={18} r={9} tone={1} />}
                />
              </Card>
            )}
          </Stage>
        </div>
      </section>

      {/* Tile 2 (1 col): Stat Tile - Dark contrast, stat-inner above card copy */}
      <section
        className="relative flex flex-col justify-between bg-[#0f172a] border border-slate-800 rounded-[16px] overflow-hidden pt-3 pb-6"
        data-dark
      >
        <PixelGrid theme="dark" cellSize={28} />
        <div className="relative z-10 w-full flex items-end justify-center [&_.ss-fit]:w-full [&_.ss-fit]:flex [&_.ss-fit]:justify-center">
          <Stage
            width={280}
            height={160}
            theme="dark"
            initial={before}
            poster={after}
            play="once"
            script={beat(480)}
            className="look-coxist [&_.ss-stage]:bg-transparent [&_.ss-stage]:mx-auto"
          >
            {(s) => (
              <div className="flex flex-col justify-center px-6 pt-3 pb-6 h-full">
                <span className="text-[12px] font-medium uppercase tracking-[0.06em] text-blue-400 mb-1.5">
                  Free trial
                </span>
                <div className="text-[56px] font-medium leading-none tracking-[-0.04em] text-white whitespace-nowrap mb-[10px]">
                  <Count value={s.on ? 14 : 0} />{' '}
                  <span className="text-[24px] font-medium tracking-[-0.02em] text-slate-400">
                    days
                  </span>
                </div>
                <span className="text-[12px] text-slate-400">No credit card upfront</span>
              </div>
            )}
          </Stage>
        </div>

        <p className="relative z-10 px-6 pt-2 text-[16px] leading-[1.45] tracking-[-0.015em] text-slate-400 m-0">
          <strong className="text-slate-50 font-medium tracking-[-0.025em]">
            Fourteen days on us.
          </strong>{' '}
          Full access to every channel and AI goal before you pay.
        </p>
      </section>

      {/* Tile 3 (1 col): Component Tile - Identity Pills */}
      <section
        className="relative flex flex-col justify-between bg-slate-50 border border-slate-200 rounded-[16px] overflow-hidden pt-6"
        data-crop
      >
        <p className="px-6 pb-4 text-[16px] leading-[1.45] tracking-[-0.015em] text-slate-500 m-0">
          <strong className="text-slate-900 font-medium tracking-[-0.025em]">
            Identity pills.
          </strong>{' '}
          Teach the AI what each channel is for.
        </p>

        <div className="w-full flex items-end justify-center [&_.ss-fit]:w-full [&_.ss-fit]:flex [&_.ss-fit]:justify-center">
          <Stage
            width={280}
            height={196}
            initial={before}
            poster={after}
            play="once"
            script={beat(590)}
            greys="cool"
            className="look-coxist [&_.ss-stage]:bg-transparent [&_.ss-stage]:mx-auto"
          >
            {(s) => (
              <Card
                pad="medium"
                gap={12}
                className="!shadow-[var(--ss-shadow-ground)]"
                style={{
                  position: 'absolute',
                  left: 20,
                  right: 20,
                  top: 12,
                }}
              >
                <Segmented items={['YouTube', 'Instagram']} value={s.on ? 0 : 1} />
                <div className="flex flex-wrap gap-1.5 items-center">
                  <Chip>#storytelling</Chip>
                  <Chip>#deep-dive</Chip>
                  <Bar w={76} h={22} r={999} tone={1} />
                </div>
              </Card>
            )}
          </Stage>
        </div>
      </section>

      {/* Tile 4 (1 col): Component Tile - Trend-Bounded OKRs */}
      <section
        className="relative flex flex-col justify-between bg-slate-50 border border-slate-200 rounded-[16px] overflow-hidden pt-6"
        data-crop
      >
        <p className="px-6 pb-4 text-[16px] leading-[1.45] tracking-[-0.015em] text-slate-500 m-0">
          <strong className="text-slate-900 font-medium tracking-[-0.025em]">
            Bounded OKRs.
          </strong>{' '}
          Targets computed from your trend, never invented.
        </p>

        <div className="w-full flex items-end justify-center [&_.ss-fit]:w-full [&_.ss-fit]:flex [&_.ss-fit]:justify-center">
          <Stage
            width={280}
            height={196}
            initial={before}
            poster={after}
            play="once"
            script={beat(700)}
            greys="cool"
            className="look-coxist [&_.ss-stage]:bg-transparent [&_.ss-stage]:mx-auto"
          >
            {(s) => (
              <Card
                pad="medium"
                gap={10}
                className="!shadow-[var(--ss-shadow-ground)]"
                style={{
                  position: 'absolute',
                  left: 20,
                  right: 20,
                  top: 12,
                }}
              >
                <div className="flex items-center justify-between text-[14px] font-medium tracking-[-0.02em]">
                  <Text>Reach +5,200 subs</Text>
                  <Badge tone="accent">+36%</Badge>
                </div>
                <Meter value={s.on ? 74 : 28} tone="accent" />
                <div className="flex items-center justify-between mt-0.5">
                  <Bar w={72} h={5} tone={2} />
                  <Button
                    size="small"
                    variant={s.on ? 'secondary' : 'primary'}
                    icon={s.on ? <Icon name="check" size={11} /> : undefined}
                  >
                    {s.on ? 'Accepted' : 'Accept'}
                  </Button>
                </div>
              </Card>
            )}
          </Stage>
        </div>
      </section>

      {/* Tile 5 (1 col): Diagram Tile - Connector from 3 channels into Weekly Brief */}
      <section
        className="relative flex flex-col justify-between bg-slate-50 border border-slate-200 rounded-[16px] overflow-hidden pt-6"
        data-crop
      >
        <p className="px-6 pb-4 text-[16px] leading-[1.45] tracking-[-0.015em] text-slate-500 m-0">
          <strong className="text-slate-900 font-medium tracking-[-0.025em]">
            Monday briefs.
          </strong>{' '}
          Three channels distilled into one plain-language note.
        </p>

        <div className="w-full flex items-end justify-center [&_.ss-fit]:w-full [&_.ss-fit]:flex [&_.ss-fit]:justify-center">
          <Stage
            width={280}
            height={196}
            initial={before}
            poster={after}
            play="once"
            script={beat(810)}
            greys="cool"
            className="look-coxist [&_.ss-stage]:bg-transparent [&_.ss-stage]:mx-auto"
          >
            {(s, rect) => {
              const rYt = rect('src-yt')
              const rIg = rect('src-ig')
              const rFb = rect('src-fb')
              const rBrief = rect('dst-brief')

              return (
                <>
                  <div className="flex items-center justify-between w-full px-5 py-[18px] h-full box-border">
                    <div className="flex flex-col gap-3 items-start">
                      <Badge data-target="src-yt" tone="neutral">
                        YouTube
                      </Badge>
                      <Badge data-target="src-ig" tone="neutral">
                        Instagram
                      </Badge>
                      <Badge data-target="src-fb" tone="neutral">
                        Facebook
                      </Badge>
                    </div>

                    <Card
                      data-target="dst-brief"
                      pad="small"
                      gap={6}
                      className="w-24 !shadow-[var(--ss-shadow-ground)] text-[12px] font-medium tracking-[-0.01em]"
                    >
                      <Text>Week 47</Text>
                      <Bar w={64} h={5} tone={3} />
                      <Bar w={48} h={5} tone={2} />
                    </Card>
                  </div>

                  {rYt.width > 0 && rBrief.width > 0 && (
                    <Connector
                      route="step"
                      show={s.on}
                      from={{ x: rYt.x + rYt.width, y: rYt.y + rYt.height / 2 }}
                      to={{ x: rBrief.x, y: rBrief.y + rBrief.height / 2 }}
                    />
                  )}
                  {rIg.width > 0 && rBrief.width > 0 && (
                    <Connector
                      route="step"
                      show={s.on}
                      from={{ x: rIg.x + rIg.width, y: rIg.y + rIg.height / 2 }}
                      to={{ x: rBrief.x, y: rBrief.y + rBrief.height / 2 }}
                    />
                  )}
                  {rFb.width > 0 && rBrief.width > 0 && (
                    <Connector
                      route="step"
                      show={s.on}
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
    </div>
  )
}
