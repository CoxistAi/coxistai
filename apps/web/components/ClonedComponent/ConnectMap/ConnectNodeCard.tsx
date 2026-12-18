'use client'

import React from 'react'
import { FacebookLogo, InstagramLogo, YoutubeLogo } from '@phosphor-icons/react'
import type { ConnectNodeData, ConnectNodeId } from './types/connectMap.type'

const NODE_ICON = {
  youtube: YoutubeLogo,
  instagram: InstagramLogo,
  facebook: FacebookLogo,
} satisfies Record<ConnectNodeId, React.ElementType>

const NODE_TILE: Record<ConnectNodeId, string> = {
  youtube: 'bg-red-500/15 border-red-400/30 text-red-300',
  instagram: 'bg-pink-500/15 border-pink-400/30 text-pink-300',
  facebook: 'bg-blue-500/15 border-blue-400/30 text-blue-300',
}

interface ConnectNodeCardProps {
  node: ConnectNodeData
  active: boolean
}

export function ConnectNodeCard({ node, active }: ConnectNodeCardProps) {
  const Icon = NODE_ICON[node.id]

  return (
    <li
      className={`flex flex-col gap-1.5 rounded-[20px] border p-4 transition-[background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
        active
          ? 'border-zinc-700 bg-[#27272c] shadow-[0_14px_28px_-18px_rgba(0,0,0,0.7),inset_1px_1px_1px_-1px_rgba(255,255,255,0.16)]'
          : 'border-zinc-800 bg-[#202024] shadow-[inset_1px_1px_1px_-1px_rgba(255,255,255,0.07)]'
      }`}
    >
      <div className="mb-2 flex items-start justify-between gap-2">
        <span
          className={`grid size-[44px] shrink-0 place-items-center rounded-xl border ${NODE_TILE[node.id]}`}
        >
          <Icon size={24} weight="fill" aria-hidden="true" />
        </span>

        <span className="flex h-[26px] items-center gap-[7px] rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 text-[11.5px] font-medium leading-[11.5px] whitespace-nowrap text-emerald-300">
          <i
            className={`relative block size-[7px] shrink-0 rounded-full ${
              active ? 'bg-emerald-300' : 'bg-emerald-400/70'
            }`}
          >
            {active && (
              <span
                aria-hidden="true"
                className="absolute -inset-1 rounded-full bg-emerald-400/40 animate-ping [animation-duration:1.1s] [animation-timing-function:linear]"
              />
            )}
          </i>
          <em className="not-italic">Connected</em>
        </span>
      </div>

      <b className="block truncate text-[15px] font-semibold leading-[18px] text-white">
        {node.name}
      </b>
      <p className="m-0 text-[12.5px] leading-[16.875px] text-zinc-400">
        {node.description}
      </p>
    </li>
  )
}
