'use client'

import {useEffect,useRef} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'

export function StudioBackdrop(){
  const rootRef=useRef<HTMLDivElement>(null)

  useEffect(()=>{
    const root=rootRef.current
    if(!root)return
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return

    gsap.registerPlugin(ScrollTrigger)

    const ctx=gsap.context(()=>{
      gsap.to('.studio-shape-1',{
        yPercent:-14,
        xPercent:4,
        rotation:8,
        ease:'none',
        scrollTrigger:{
          trigger:document.documentElement,
          start:'top top',
          end:'bottom bottom',
          scrub:1.4,
        },
      })

      gsap.to('.studio-shape-2',{
        yPercent:18,
        xPercent:-5,
        rotation:-10,
        ease:'none',
        scrollTrigger:{
          trigger:document.documentElement,
          start:'top top',
          end:'bottom bottom',
          scrub:1.6,
        },
      })

      gsap.to('.studio-shape-3',{
        yPercent:-10,
        scale:1.06,
        rotation:6,
        ease:'none',
        scrollTrigger:{
          trigger:document.documentElement,
          start:'top top',
          end:'bottom bottom',
          scrub:1.2,
        },
      })
    },root)

    return()=>ctx.revert()
  },[])

  return (
    <div
      ref={rootRef}
      className="studio-backdrop pointer-events-none fixed inset-0 -z-10"
      aria-hidden="true"
    >
      {/* Layer 1: #F2F6EC base + soft MagicUI-style ambient radial light pools */}
      <div className="studio-ambient-layer">
        <div className="studio-glow studio-glow-a"/>
        <div className="studio-glow studio-glow-b"/>
        <div className="studio-glow studio-glow-c"/>
      </div>

      {/* Layer 2: Subtle ReactBits-style paper/film grain overlay */}
      <div className="studio-grain-layer"/>

      {/* Layer 3: Oversized low-contrast botanical/light depth shapes */}
      <svg
        className="studio-depth-shape studio-shape-1"
        viewBox="0 0 600 600"
        fill="none"
      >
        <path
          d="M96 470C120 260 250 118 492 84C466 292 342 446 96 470Z"
          fill="url(#verdantLeafGradA)"
        />
        <defs>
          <linearGradient id="verdantLeafGradA" x1="96" y1="470" x2="492" y2="84" gradientUnits="userSpaceOnUse">
            <stop stopColor="#86B089" stopOpacity="0.18"/>
            <stop offset="1" stopColor="#C8DABF" stopOpacity="0.06"/>
          </linearGradient>
        </defs>
      </svg>

      <svg
        className="studio-depth-shape studio-shape-2"
        viewBox="0 0 620 620"
        fill="none"
      >
        <circle cx="310" cy="310" r="240" fill="url(#verdantOrbGradB)"/>
        <defs>
          <radialGradient id="verdantOrbGradB" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(260 250) rotate(45) scale(290)">
            <stop stopColor="#C8DABF" stopOpacity="0.28"/>
            <stop offset="0.7" stopColor="#86B089" stopOpacity="0.1"/>
            <stop offset="1" stopColor="#F2F6EC" stopOpacity="0"/>
          </radialGradient>
        </defs>
      </svg>

      <svg
        className="studio-depth-shape studio-shape-3"
        viewBox="0 0 560 560"
        fill="none"
      >
        <path
          d="M64 388C138 190 286 98 498 128C434 316 292 430 64 388Z"
          fill="url(#verdantLeafGradC)"
        />
        <defs>
          <linearGradient id="verdantLeafGradC" x1="64" y1="388" x2="498" y2="128" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4E8153" stopOpacity="0.1"/>
            <stop offset="1" stopColor="#C8DABF" stopOpacity="0.04"/>
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}
