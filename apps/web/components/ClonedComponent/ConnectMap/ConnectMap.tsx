'use client'

import React from 'react'
import { PixelGrid } from '../../PixelGrid'
import { ConnectHub } from './ConnectHub'
import { ConnectNodeCard } from './ConnectNodeCard'
import { useActiveNode } from './hooks/useActiveNode.hook'
import { useInView } from './hooks/useInView.hook'
import { useWirePulse } from './hooks/useWirePulse.hook'
import type { ConnectNodeData } from './types/connectMap.type'

const NODES: ConnectNodeData[] = [
  { id: 'youtube', name: 'YouTube', description: 'Channels and videos' },
  { id: 'instagram', name: 'Instagram', description: 'Reels and posts' },
  { id: 'facebook', name: 'Facebook', description: 'Pages and groups' },
]

/* Connectors run from the hub's lower edge (y 104) to each card's top edge (y 172).
   Card centers sit at 1/6, 1/2 and 5/6 of the 1208px reference width. */
const WIRES = [
  'M590 104C590 141.4 197.33 134.6 197.33 172',
  'M604 104C604 141.4 604 134.6 604 172',
  'M618 104C618 141.4 1010.67 134.6 1010.67 172',
] as const

const GLOW = [
  'radial-gradient(46% 50%, rgba(56, 189, 248, 0.12), rgba(56, 189, 248, 0.03) 58%, rgba(0, 0, 0, 0) 76%)',
  'radial-gradient(30% 34% at 30% 22%, rgba(161, 161, 170, 0.08), rgba(0, 0, 0, 0) 70%)',
  'radial-gradient(30% 34% at 72% 80%, rgba(161, 161, 170, 0.07), rgba(0, 0, 0, 0) 70%)',
].join(', ')

export function ConnectMap() {
  const [rootRef, inView] = useInView<HTMLDivElement>(0.2)
  const activeNode = useActiveNode(NODES.length, inView)
  const wireRef = useWirePulse(inView)

  return (
    <div className="relative w-full overflow-hidden rounded-[22px] border border-zinc-800 bg-[#18181b] shadow-[0_24px_56px_-16px_rgba(15,23,42,0.28)]">
      <PixelGrid theme="dark" cellSize={28} />
      <div className="relative z-10 px-4 py-8 sm:px-6 sm:py-10">
        <div
          ref={rootRef}
          className={`relative mx-auto flex w-full flex-col items-center gap-10 transition-[opacity,transform] ease-[cubic-bezier(0.2,0.8,0.2,1)] [transition-duration:900ms,1100ms] motion-reduce:translate-y-0 motion-reduce:transition-none sm:gap-[68px] ${
            inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[8%] inset-y-[6%] z-0"
            style={{ backgroundImage: GLOW }}
          />

          <svg
            ref={wireRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full overflow-visible sm:block"
            viewBox="0 0 1208 302.875"
            preserveAspectRatio="none"
          >
            {WIRES.map((d) => (
              <g key={d}>
                <path
                  d={d}
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.17)"
                  strokeWidth={1}
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  data-pulse
                  d={d}
                  fill="none"
                  stroke="#7dd3fc"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  opacity={0}
                />
              </g>
            ))}
          </svg>

          <ConnectHub />

          <ul className="relative z-10 grid w-full list-none grid-cols-1 gap-3 sm:grid-cols-3">
            {NODES.map((node, index) => (
              <ConnectNodeCard key={node.id} node={node} active={activeNode === index} />
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
