'use client'

import {useCallback,useEffect,useLayoutEffect,useRef,useState} from 'react'
import Link from 'next/link'
import {usePathname,useRouter} from 'next/navigation'

const navItems:[string,string][]=[
  ['/','Home'],
  ['/treatments','Treatments'],
  ['/doctors','Doctors'],
  ['/faqs','FAQs'],
  ['/contact','Contact'],
]

interface GlassNavTabsProps{
  open:boolean
  onClose:()=>void
}

export function GlassNavTabs({open,onClose}:GlassNavTabsProps){
  const pathname=usePathname()
  const router=useRouter()

  const activeRouteIndex=Math.max(
    0,
    navItems.findIndex(([href])=>href==='/'?pathname==='/':pathname.startsWith(href))
  )

  const [hoveredDragIndex,setHoveredDragIndex]=useState<number|null>(null)
  const [dragging,setDragging]=useState(false)
  const [initialized,setInitialized]=useState(false)

  const trackRef=useRef<HTMLElement>(null)
  const lensRef=useRef<HTMLDivElement>(null)
  const linkRefs=useRef<(HTMLAnchorElement|null)[]>([])

  // Spring physics state (avoids React re-renders during 60fps animation)
  const animRef=useRef({
    curX:0,
    curW:0,
    velX:0,
    velW:0,
    targetX:0,
    targetW:0,
    dragOffsetX:0,
    dragCenterX:0,
    isDragging:false,
    didDrag:false,
    startClientX:0,
    rafId:0,
    lastTime:0,
    mounted:false,
  })

  const measureLink=useCallback((index:number)=>{
    const el=linkRefs.current[index]
    if(!el)return null
    return {x:el.offsetLeft,w:el.offsetWidth,h:el.offsetHeight}
  },[])

  const applyLensTransform=useCallback((x:number,w:number)=>{
    const lens=lensRef.current
    if(!lens)return
    lens.style.width=`${w.toFixed(2)}px`
    lens.style.transform=`translate3d(${x.toFixed(2)}px, 0, 0)`
  },[])

  const startSpringLoop=useCallback(()=>{
    const st=animRef.current
    if(st.rafId)return

    const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if(reduceMotion){
      st.curX=st.targetX
      st.curW=st.targetW
      st.velX=0
      st.velW=0
      applyLensTransform(st.curX,st.curW)
      return
    }

    st.lastTime=performance.now()

    const step=(now:number)=>{
      const dt=Math.min(0.032,Math.max(0.004,(now-st.lastTime)/1000))
      st.lastTime=now

      if(st.isDragging){
        const desiredX=st.dragCenterX-st.curW/2
        st.curX+=(desiredX-st.curX)*Math.min(1,dt*22)
        applyLensTransform(st.curX,st.curW)
        st.rafId=requestAnimationFrame(step)
        return
      }

      const stiffness=320
      const damping=28

      const ax=(st.targetX-st.curX)*stiffness-st.velX*damping
      const aw=(st.targetW-st.curW)*stiffness-st.velW*damping

      st.velX+=ax*dt
      st.velW+=aw*dt
      st.curX+=st.velX*dt
      st.curW+=st.velW*dt

      applyLensTransform(st.curX,st.curW)

      const settled=
        Math.abs(st.targetX-st.curX)<0.25&&
        Math.abs(st.targetW-st.curW)<0.25&&
        Math.abs(st.velX)<2&&
        Math.abs(st.velW)<2

      if(settled){
        st.curX=st.targetX
        st.curW=st.targetW
        st.velX=0
        st.velW=0
        applyLensTransform(st.curX,st.curW)
        st.rafId=0
        return
      }
      st.rafId=requestAnimationFrame(step)
    }

    st.rafId=requestAnimationFrame(step)
  },[applyLensTransform])

  // Sync target measurements whenever route changes or layout resizes
  useLayoutEffect(()=>{
    const m=measureLink(activeRouteIndex)
    if(!m)return
    const st=animRef.current
    st.targetX=m.x
    st.targetW=m.w

    if(!st.mounted){
      st.curX=m.x
      st.curW=m.w
      st.mounted=true
      applyLensTransform(m.x,m.w)
      setInitialized(true)
    }else{
      startSpringLoop()
    }
  },[activeRouteIndex,measureLink,applyLensTransform,startSpringLoop])

  useEffect(()=>{
    const track=trackRef.current
    if(!track||typeof ResizeObserver==='undefined')return
    const observer=new ResizeObserver(()=>{
      const m=measureLink(activeRouteIndex)
      if(!m)return
      const st=animRef.current
      st.targetX=m.x
      st.targetW=m.w
      if(!st.rafId&&!st.isDragging){
        st.curX=m.x
        st.curW=m.w
        applyLensTransform(m.x,m.w)
      }
    })
    observer.observe(track)
    return()=>{
      observer.disconnect()
      if(animRef.current.rafId){
        cancelAnimationFrame(animRef.current.rafId)
        animRef.current.rafId=0
      }
    }
  },[activeRouteIndex,measureLink,applyLensTransform])

  const findNearestIndex=(centerX:number):number=>{
    let bestIdx=activeRouteIndex
    let bestDist=Infinity
    navItems.forEach((_,idx)=>{
      const m=measureLink(idx)
      if(!m)return
      const c=m.x+m.w/2
      const d=Math.abs(c-centerX)
      if(d<bestDist){
        bestDist=d
        bestIdx=idx
      }
    })
    return bestIdx
  }

  const onPointerDown=(e:React.PointerEvent<HTMLElement>)=>{
    if(e.button!==0&&e.pointerType==='mouse')return
    if(window.innerWidth<=720)return
    const track=trackRef.current
    if(!track)return
    const rect=track.getBoundingClientRect()
    const relX=e.clientX-rect.left
    const st=animRef.current
    st.startClientX=e.clientX
    st.didDrag=false
    st.dragCenterX=relX
    // Allow scrubbing immediately if pointer grabs the lens or drags across the track
    st.isDragging=true
    setDragging(true)
    track.setPointerCapture(e.pointerId)
    startSpringLoop()
  }

  const onPointerMove=(e:React.PointerEvent<HTMLElement>)=>{
    const st=animRef.current
    if(!st.isDragging)return
    if(Math.abs(e.clientX-st.startClientX)>5){
      st.didDrag=true
    }
    const track=trackRef.current
    if(!track)return
    const rect=track.getBoundingClientRect()
    const relX=Math.max(24,Math.min(rect.width-24,e.clientX-rect.left))
    st.dragCenterX=relX
    setHoveredDragIndex(findNearestIndex(relX))
  }

  const endDrag=(e:React.PointerEvent<HTMLElement>)=>{
    const st=animRef.current
    if(!st.isDragging)return
    const track=trackRef.current
    if(track&&track.hasPointerCapture(e.pointerId)){
      track.releasePointerCapture(e.pointerId)
    }
    const wasDrag=st.didDrag
    st.isDragging=false
    setDragging(false)
    setHoveredDragIndex(null)

    if(wasDrag){
      const targetIdx=findNearestIndex(st.dragCenterX)
      const [href]=navItems[targetIdx]??navItems[0]
      const m=measureLink(targetIdx)
      if(m){
        st.targetX=m.x
        st.targetW=m.w
      }
      startSpringLoop()
      if(targetIdx!==activeRouteIndex){
        onClose()
        router.push(href)
      }
    }else{
      // Pure click without drag: let native link / click handle navigation or navigate cleanly
      const clickedIdx=findNearestIndex(st.dragCenterX)
      const [href]=navItems[clickedIdx]??navItems[0]
      const m=measureLink(clickedIdx)
      if(m){
        st.targetX=m.x
        st.targetW=m.w
      }
      startSpringLoop()
      if(clickedIdx!==activeRouteIndex){
        onClose()
        router.push(href)
      }
    }
  }

  const onKeyDown=(e:React.KeyboardEvent<HTMLElement>)=>{
    if(window.innerWidth<=720)return
    if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return
    e.preventDefault()
    const delta=e.key==='ArrowRight'?1:-1
    const nextIdx=(activeRouteIndex+delta+navItems.length)%navItems.length
    const [href]=navItems[nextIdx]
    linkRefs.current[nextIdx]?.focus()
    if(nextIdx!==activeRouteIndex){
      onClose()
      router.push(href)
    }
  }

  const displayActiveIndex=hoveredDragIndex??activeRouteIndex

  return (
    <nav
      ref={trackRef}
      id="mobile-navigation"
      className={`nav-links glass-nav-track ${open?'open':''} ${dragging?'is-dragging':''}`}
      aria-label="Main navigation"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onDragStart={e=>e.preventDefault()}
      onKeyDown={onKeyDown}
    >
      <div
        ref={lensRef}
        className={`glass-nav-lens ${initialized?'is-ready':''} ${dragging?'is-dragging':''}`}
        aria-hidden="true"
      />

      {navItems.map(([href,label],index)=>{
        const isActive=index===displayActiveIndex
        return (
          <Link
            key={href}
            ref={el=>{linkRefs.current[index]=el}}
            href={href}
            draggable={false}
            onDragStart={e=>e.preventDefault()}
            aria-current={index===activeRouteIndex?'page':undefined}
            className={`glass-nav-tab ${isActive?'is-active':''}`}
            onClick={e=>{
              if(animRef.current.didDrag){
                e.preventDefault()
                return
              }
              onClose()
            }}
          >
            {label}
          </Link>
        )
      })}
    </nav>
  )
}
