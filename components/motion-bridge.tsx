'use client'

import {useEffect} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

export function MotionBridge(){
  useEffect(()=>{
    const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if(reduceMotion)return

    gsap.registerPlugin(ScrollTrigger)
    const lenis=new Lenis({autoRaf:false,duration:1.05,smoothWheel:true,respectReducedMotion:true})
    const tick=(time:number)=>lenis.raf(time*1000)
    const syncScroll=()=>ScrollTrigger.update()
    lenis.on('scroll',syncScroll)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    const context=gsap.context(()=>{
      const intro=gsap.timeline({defaults:{ease:'power2.out'}})
      intro.from('.hero-copy',{opacity:0,y:16,duration:.58})
        .from('.hero-form',{opacity:0,y:18,duration:.62},'-=.4')
        .from('.hero-copy>.trust-row .trust-item',{opacity:0,y:8,stagger:.06,duration:.4},'-=.22')

      if(document.querySelector('.page-header')){
        gsap.from('.page-header .eyebrow, .page-header h1, .page-header p',{
          opacity:0,
          y:10,
          duration:.5,
          stagger:.06,
          ease:'power3.out',
          clearProps:'transform,opacity',
        })
      }

      gsap.utils.toArray<HTMLElement>('.section-divider').forEach((divider)=>{
        gsap.from(divider,{opacity:0,scaleX:.96,duration:.5,ease:'power2.out',scrollTrigger:{trigger:divider,start:'top 88%',once:true}})
      })

      gsap.utils.toArray<HTMLElement>('.service-grid').forEach((grid)=>{
        const cards=grid.querySelectorAll('.treatment-card')
        if(cards.length){
          gsap.from(cards,{opacity:0,y:24,duration:.55,stagger:.08,ease:'power3.out',clearProps:'transform,opacity',scrollTrigger:{trigger:grid,start:'top 85%',once:true}})
        }
      })
    },document.body)

    ScrollTrigger.refresh()
    return()=>{
      context.revert()
      lenis.off('scroll',syncScroll)
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  },[])

  return null
}
