'use client'

import {useCallback,useEffect,useLayoutEffect,useRef,useState} from 'react'
import Link from 'next/link'
import {Icon} from '@/components/icons'
import {treatmentsData} from '@/data/treatments'
import {BeforeAfterSlider} from '@/components/before-after-slider'

interface PillBounds{
  top:number
  bottom:number
}

export function TreatmentsExplorer(){
  const [activeIndex,setActiveIndex]=useState(0) // Default to General Dentistry
  const [direction,setDirection]=useState<'down'|'up'>('down')
  const [ready,setReady]=useState(false)
  const [pillBounds,setPillBounds]=useState<PillBounds>({top:0,bottom:0})

  const navListRef=useRef<HTMLDivElement>(null)
  const buttonRefs=useRef<(HTMLButtonElement|null)[]>([])
  const mobileTabRefs=useRef<(HTMLButtonElement|null)[]>([])

  const activeTreatment=treatmentsData[activeIndex]??treatmentsData[0]

  const measureActivePill=useCallback((index:number)=>{
    const list=navListRef.current
    const btn=buttonRefs.current[index]
    if(!list||!btn)return
    const listHeight=list.clientHeight
    const top=btn.offsetTop
    const bottom=Math.max(0,listHeight-(top+btn.offsetHeight))
    setPillBounds({top,bottom})
  },[])

  useLayoutEffect(()=>{
    measureActivePill(activeIndex)
  },[activeIndex,measureActivePill])

  useEffect(()=>{
    const id=requestAnimationFrame(()=>setReady(true))
    const list=navListRef.current
    if(!list||typeof ResizeObserver==='undefined'){
      return()=>cancelAnimationFrame(id)
    }
    const observer=new ResizeObserver(()=>measureActivePill(activeIndex))
    observer.observe(list)
    return()=>{
      cancelAnimationFrame(id)
      observer.disconnect()
    }
  },[activeIndex,measureActivePill])

  const selectTreatment=(nextIndex:number)=>{
    if(nextIndex===activeIndex)return
    setDirection(nextIndex>activeIndex?'down':'up')
    setActiveIndex(nextIndex)
    mobileTabRefs.current[nextIndex]?.scrollIntoView({
      behavior:'smooth',
      inline:'center',
      block:'nearest',
    })
  }

  return (
    <section className="tx-explorer" aria-label="Treatment Explorer">
      {/* Desktop Green Glass Sidebar + Fused White Rail */}
      <aside className="tx-sidebar">
        <div className="tx-sidebar-top">
          <Link href="/" className="tx-brand">
            <span className="tx-brand-mark">
              <Icon name="tooth" size={19}/>
            </span>
            <span className="tx-brand-text">
              Verdant <span className="tx-brand-accent">Dental</span>
            </span>
          </Link>
          <span className="tx-sidebar-kicker">CLINICAL GUIDE</span>
        </div>

        <div
          ref={navListRef}
          className="tx-nav-list"
          role="tablist"
          aria-orientation="vertical"
          aria-label="Dental treatments"
        >
          <div
            className="tx-active-pill"
            data-dir={direction}
            data-ready={ready?'true':'false'}
            style={{
              top:`${pillBounds.top}px`,
              bottom:`${pillBounds.bottom}px`,
            }}
            aria-hidden="true"
          />

          {treatmentsData.map((item,index)=>{
            const isActive=index===activeIndex
            return (
              <button
                key={item.id}
                ref={el=>{buttonRefs.current[index]=el}}
                type="button"
                role="tab"
                id={`tx-tab-${item.id}`}
                aria-selected={isActive}
                aria-controls={`tx-panel-${item.id}`}
                className={`tx-nav-item ${isActive?'is-active':''}`}
                onClick={()=>selectTreatment(index)}
              >
                <span className="tx-nav-icon">
                  <Icon name={item.icon} size={18}/>
                </span>
                <span className="tx-nav-copy">
                  <strong>{item.name}</strong>
                  <small>{item.tagline}</small>
                </span>
              </button>
            )
          })}
        </div>

        <div className="tx-sidebar-art">
          <img
            src="/images/treatments/DoctorPatient.png"
            alt="Doctor and patient consultation"
            width={1122}
            height={789}
          />
        </div>

        <div className="tx-white-rail" aria-hidden="true"/>
      </aside>

      {/* Mobile / Tablet Compact Switcher */}
      <div className="tx-mobile-bar" role="tablist" aria-label="Select dental treatment">
        {treatmentsData.map((item,index)=>{
          const isActive=index===activeIndex
          return (
            <button
              key={item.id}
              ref={el=>{mobileTabRefs.current[index]=el}}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`tx-mobile-chip ${isActive?'is-active':''}`}
              onClick={()=>selectTreatment(index)}
            >
              <Icon name={item.icon} size={16}/>
              <span>{item.shortLabel}</span>
            </button>
          )
        })}
      </div>

      {/* White Fused Treatment Detail Window */}
      <div
        className="tx-detail-pane"
        role="tabpanel"
        id={`tx-panel-${activeTreatment.id}`}
        aria-labelledby={`tx-tab-${activeTreatment.id}`}
      >
        <div key={activeTreatment.id} className="tx-detail-stage">
          <div className="tx-detail-head">
            <div className="tx-detail-title-group">
              <span className="eyebrow">TREATMENT OVERVIEW</span>
              <h2>{activeTreatment.name}</h2>
              <p className="tx-detail-tagline">{activeTreatment.tagline}</p>
            </div>
            <div className="tx-meta-badges">
              <span className="tx-meta-pill">
                <b>Duration</b>
                {activeTreatment.duration}
              </span>
              <span className="tx-meta-pill">
                <b>Comfort</b>
                {activeTreatment.comfort}
              </span>
            </div>
          </div>

          <p className="tx-detail-summary">{activeTreatment.summary}</p>

          <BeforeAfterSlider
            cases={activeTreatment.cases}
            treatmentName={activeTreatment.name}
          />

          <div className="tx-info-grid">
            <div className="tx-info-card">
              <h3>What it addresses</h3>
              <ul className="tx-benefits-list">
                {activeTreatment.benefits.map(benefit=>(
                  <li key={benefit}>
                    <span className="tx-check" aria-hidden="true">✓</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="tx-info-card">
              <h3>How it works</h3>
              <ol className="tx-steps-list">
                {activeTreatment.steps.map((step,idx)=>(
                  <li key={step.title}>
                    <span className="tx-step-num">0{idx+1}</span>
                    <div>
                      <strong>{step.title}</strong>
                      <p>{step.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="tx-detail-cta-row">
            <div className="tx-aftercare-note">
              <strong>Aftercare included:</strong> {activeTreatment.aftercare}
            </div>
            <Link
              href={`/contact?treatment=${encodeURIComponent(activeTreatment.name)}`}
              className="tx-book-btn"
            >
              <span>Book this Treatment</span>
              <Icon name="arrow" size={16}/>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
