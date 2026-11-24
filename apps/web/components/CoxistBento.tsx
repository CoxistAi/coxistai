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
import './coxist-bento.css'

type Beat = { on: boolean }
const before: Beat = { on: false }
const after: Beat = { on: true }

const beat = (delayMs: number) => async (a: Act<Beat>) => {
  await a.wait(delayMs)
  await a.set({ on: true })
}

export function CoxistBento() {
  return (
    <div className="cb-grid">
      {/* Tile 1 (2 cols): Hero UI - Unified Multi-Platform Sync */}
      <section className="cb-tile cb-tile--sync" data-crop>
        <p className="cb-copy">
          <strong>One pulse across channels.</strong> YouTube, Instagram, and Facebook synced from
          official read-only APIs.
        </p>

        <div className="cb-picture">
          <Stage
            width={560}
            height={216}
            compact={{ below: 420, width: 310, height: 216 }}
            initial={before}
            poster={after}
            play="once"
            script={beat(350)}
            greys="cool"
            className="look-coxist cb-stage"
          >
            {(s) => (
              <Card
                flush
                pad="small"
                className="cb-sync-card"
                style={{
                  position: 'absolute',
                  left: 24,
                  right: 24,
                  top: 12,
                }}
              >
                <Row
                  pad={10}
                  lead={<span className="cb-dot yt" />}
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
                  lead={<span className="cb-dot ig" />}
                  title={<Text>Instagram Creator</Text>}
                  subtitle={<Text>55.8k followers · 9.4% reach</Text>}
                  meta={<Badge tone="neutral">Verified</Badge>}
                />
                <Row
                  pad={10}
                  lead={<span className="cb-dot fb" />}
                  title={<Text>Facebook Page</Text>}
                  subtitle={<Text>24.1k followers · 184k reach</Text>}
                  meta={<Badge tone="neutral">Verified</Badge>}
                />
                {/* Cropped filler row */}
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

      {/* Tile 2 (1 col): Stat Tile - Dark contrast, Big Display Type (Rule 5 & Rule 14) */}
      <section className="cb-tile cb-tile--stat" data-dark>
        <PixelGrid theme="dark" cellSize={28} />
        <p className="cb-copy">
          <strong>Fourteen days on us.</strong> Full access to every channel and AI goal before you
          pay.
        </p>

        <div className="cb-picture">
          <Stage
            width={280}
            height={180}
            theme="dark"
            initial={before}
            poster={after}
            play="once"
            script={beat(480)}
            className="look-coxist cb-stage"
          >
            {(s) => (
              <div className="cb-stat-inner">
                <span className="cb-stat-lead">Free trial</span>
                <div className="cb-stat-figure">
                  <Count value={s.on ? 14 : 0} />{' '}
                  <span className="cb-stat-unit">days</span>
                </div>
                <span className="cb-stat-sub">No credit card upfront</span>
              </div>
            )}
          </Stage>
        </div>
      </section>

      {/* Tile 3 (1 col): Component Tile - Identity Pills */}
      <section className="cb-tile cb-tile--pills" data-crop>
        <p className="cb-copy">
          <strong>Identity pills.</strong> Teach the AI what each channel is for.
        </p>

        <div className="cb-picture">
          <Stage
            width={280}
            height={196}
            initial={before}
            poster={after}
            play="once"
            script={beat(590)}
            greys="cool"
            className="look-coxist cb-stage"
          >
            {(s) => (
              <Card
                pad="medium"
                gap={12}
                className="cb-comp-card"
                style={{
                  position: 'absolute',
                  left: 20,
                  right: 20,
                  top: 12,
                }}
              >
                <Segmented
                  items={['YouTube', 'Instagram']}
                  value={s.on ? 0 : 1}
                />
                <div className="cb-chips-wrap">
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
      <section className="cb-tile cb-tile--okr" data-crop>
        <p className="cb-copy">
          <strong>Bounded OKRs.</strong> Targets computed from your trend, never invented.
        </p>

        <div className="cb-picture">
          <Stage
            width={280}
            height={196}
            initial={before}
            poster={after}
            play="once"
            script={beat(700)}
            greys="cool"
            className="look-coxist cb-stage"
          >
            {(s) => (
              <Card
                pad="medium"
                gap={10}
                className="cb-comp-card"
                style={{
                  position: 'absolute',
                  left: 20,
                  right: 20,
                  top: 12,
                }}
              >
                <div className="cb-okr-head">
                  <Text>Reach +5,200 subs</Text>
                  <Badge tone="accent">+36%</Badge>
                </div>
                <Meter value={s.on ? 74 : 28} tone="accent" />
                <div className="cb-okr-foot">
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
      <section className="cb-tile cb-tile--diagram" data-crop>
        <p className="cb-copy">
          <strong>Monday briefs.</strong> Three channels distilled into one plain-language note.
        </p>

        <div className="cb-picture">
          <Stage
            width={280}
            height={196}
            initial={before}
            poster={after}
            play="once"
            script={beat(810)}
            greys="cool"
            className="look-coxist cb-stage"
          >
            {(s, rect) => {
              const rYt = rect('src-yt')
              const rIg = rect('src-ig')
              const rFb = rect('src-fb')
              const rBrief = rect('dst-brief')

              return (
                <>
                  <div className="cb-diag-nodes">
                    <div className="cb-diag-col">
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
                      className="cb-brief-node"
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
