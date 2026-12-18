'use client'

import React from 'react'
import { useBeamSpin } from './hooks/useBeamSpin.hook'

const GRAIN = [
  'radial-gradient(63px 36px at 33% -7.4%, rgba(180, 180, 180, 0.224), rgba(0, 0, 0, 0))',
  'radial-gradient(54px 32px at 12% -5%, rgba(140, 140, 140, 0.224), rgba(0, 0, 0, 0))',
  'radial-gradient(36px 63px at 2.1% 68.3%, rgba(160, 160, 160, 0.224), rgba(0, 0, 0, 0))',
  'radial-gradient(18px 32px at 2.1% 68.3%, rgba(130, 130, 130, 0.224), rgba(0, 0, 0, 0))',
  'radial-gradient(162px 29px at 74.4% 100%, rgba(170, 170, 170, 0.224), rgba(0, 0, 0, 0))',
  'radial-gradient(77px 23px at 55% 100%, rgba(150, 150, 150, 0.224), rgba(0, 0, 0, 0))',
  'radial-gradient(67px 29px at 93.9% 0%, rgba(190, 190, 190, 0.224), rgba(0, 0, 0, 0))',
  'radial-gradient(23px 38px at 100% 27.1%, rgba(145, 145, 145, 0.224), rgba(0, 0, 0, 0))',
  'radial-gradient(47px 43px at 100% 27.1%, rgba(165, 165, 165, 0.224), rgba(0, 0, 0, 0))',
].join(', ')

const EDGE = [
  'conic-gradient(from 183.051deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) 54%, rgba(255, 255, 255, 0.1) 57%, rgba(255, 255, 255, 0.3) 60%, rgba(255, 255, 255, 0.6) 63%, rgba(255, 255, 255, 0.75) 66%, rgba(255, 255, 255, 0.6) 69%, rgba(255, 255, 255, 0.3) 72%, rgba(255, 255, 255, 0.1) 75%, rgba(0, 0, 0, 0) 78%, rgba(0, 0, 0, 0) 100%)',
  'radial-gradient(70px 40px at 33% -7.4%, #b4b4b4, rgba(0, 0, 0, 0))',
  'radial-gradient(60px 35px at 12% -5%, #8c8c8c, rgba(0, 0, 0, 0))',
  'radial-gradient(40px 70px at 2.1% 68.3%, #a0a0a0, rgba(0, 0, 0, 0))',
  'radial-gradient(20px 35px at 2.1% 68.3%, #828282, rgba(0, 0, 0, 0))',
  'radial-gradient(180px 32px at 74.4% 100%, #aaaaaa, rgba(0, 0, 0, 0))',
  'radial-gradient(85px 26px at 55% 100%, #969696, rgba(0, 0, 0, 0))',
  'radial-gradient(74px 32px at 93.9% 0%, #bebebe, rgba(0, 0, 0, 0))',
  'radial-gradient(26px 42px at 100% 27.1%, #919191, rgba(0, 0, 0, 0))',
  'radial-gradient(52px 48px at 100% 27.1%, #a5a5a5, rgba(0, 0, 0, 0))',
].join(', ')

const BEAM =
  'conic-gradient(from 0deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) 58%, rgba(255, 255, 255, 0.03) 62%, rgba(255, 255, 255, 0.08) 65%, rgba(255, 255, 255, 0.2) 67%, rgba(255, 255, 255, 0.45) 69%, rgba(255, 255, 255, 0.85) 70%, rgba(255, 255, 255, 0.85) 70.5%, rgba(255, 255, 255, 0.45) 71.5%, rgba(255, 255, 255, 0.2) 73%, rgba(255, 255, 255, 0.08) 75%, rgba(255, 255, 255, 0.03) 78%, rgba(0, 0, 0, 0) 82%)'

export function ConnectHub() {
  const beamRef = useBeamSpin<HTMLSpanElement>()

  return (
    <div
      aria-hidden="true"
      className="relative z-10 grid size-[104px] shrink-0 place-items-center overflow-hidden rounded-[30px] border border-zinc-800 bg-zinc-800/70 shadow-[inset_1px_1px_1px_-1px_rgba(255,255,255,0.12),0_18px_36px_-18px_rgba(0,0,0,0.65)] backdrop-blur-[28px] backdrop-saturate-150 backdrop-contrast-[1.05]"
    >
      {/* Silver grain */}
      <span
        className="pointer-events-none absolute inset-0 z-[1] opacity-[0.34] shadow-[inset_0_0_9px_1px_rgba(255,255,255,0.27)]"
        style={{ backgroundImage: GRAIN }}
      />
      {/* Static edge light */}
      <span
        className="pointer-events-none absolute inset-0 z-[2] rounded-[29px] opacity-[0.21]"
        style={{ backgroundImage: EDGE }}
      />
      {/* Rotating beam */}
      <span
        ref={beamRef}
        className="pointer-events-none absolute -inset-[52px] z-[3] opacity-[0.25] blur-[8px] brightness-[1.3] saturate-[1.2] will-change-transform"
        style={{ backgroundImage: BEAM }}
      />
      {/* CoxistAi mark */}
      <img
        src="/svglogo.svg"
        alt=""
        width={56}
        height={56}
        className="relative z-10 h-14 w-14 brightness-0 invert"
      />
    </div>
  )
}
