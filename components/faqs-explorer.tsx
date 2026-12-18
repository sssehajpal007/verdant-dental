'use client'

import {useCallback,useEffect,useLayoutEffect,useRef,useState} from 'react'
import Link from 'next/link'
import {Icon} from '@/components/icons'
import type {EmergencyContactInfo,FaqTopic} from '@/data/faqs'

interface FaqsExplorerProps{
  topics:FaqTopic[]
  emergency:EmergencyContactInfo
}

interface PillBounds{
  top:number
  bottom:number
}

type SidebarItem=
  |{kind:'topic';id:string;title:string;tagline:string;icon:FaqTopic['icon'];topic:FaqTopic}
  |{kind:'emergency';id:string;title:string;tagline:string;icon:'emergency'}

function renderTextWithPhoneLinks(text:string,phone:string,phoneHref:string){
  // Match explicit phone patterns like +91 98765 43210 if present in answer text
  const phoneRegex=/(\+?\d[\d\s-]{8,}\d)/g
  const parts=text.split(phoneRegex)
  if(parts.length===1)return text
  return parts.map((part,idx)=>{
    if(phoneRegex.test(part)){
      const href=`tel:${part.replace(/[^+\d]/g,'')}`
      return <a key={idx} href={href} className="faq-inline-tel">{part}</a>
    }
    return <span key={idx}>{part}</span>
  })
}

export function FaqsExplorer({topics,emergency}:FaqsExplorerProps){
  const sidebarItems:SidebarItem[]=[
    ...topics.map(topic=>({
      kind:'topic' as const,
      id:topic.id,
      title:topic.title,
      tagline:topic.tagline,
      icon:topic.icon,
      topic,
    })),
    {
      kind:'emergency' as const,
      id:'emergency-contact',
      title:emergency.title,
      tagline:'Urgent pain & clinic hours',
      icon:'emergency',
    },
  ]

  const [activeIndex,setActiveIndex]=useState(0)
  const [openFaqId,setOpenFaqId]=useState<string|null>(topics[0]?.items[0]?.id??null)
  const [direction,setDirection]=useState<'down'|'up'>('down')
  const [ready,setReady]=useState(false)
  const [pillBounds,setPillBounds]=useState<PillBounds>({top:0,bottom:0})

  const navListRef=useRef<HTMLDivElement>(null)
  const buttonRefs=useRef<(HTMLButtonElement|null)[]>([])
  const mobileTabRefs=useRef<(HTMLButtonElement|null)[]>([])

  const activeItem=sidebarItems[activeIndex]??sidebarItems[0]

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

  const selectTab=(nextIndex:number)=>{
    if(nextIndex===activeIndex)return
    setDirection(nextIndex>activeIndex?'down':'up')
    setActiveIndex(nextIndex)
    const nextItem=sidebarItems[nextIndex]
    if(nextItem?.kind==='topic'){
      setOpenFaqId(nextItem.topic.items[0]?.id??null)
    }
    mobileTabRefs.current[nextIndex]?.scrollIntoView({
      behavior:'smooth',
      inline:'center',
      block:'nearest',
    })
  }

  return (
    <section className="tx-explorer faq-explorer" aria-label="Frequently asked questions explorer">
      {/* Green Glass Sidebar + Fused White Rail */}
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
          <span className="tx-sidebar-kicker">PATIENT GUIDE · FAQS</span>
        </div>

        <div
          ref={navListRef}
          className="tx-nav-list"
          role="tablist"
          aria-orientation="vertical"
          aria-label="FAQ topics"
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

          {sidebarItems.map((item,index)=>{
            const isActive=index===activeIndex
            return (
              <button
                key={item.id}
                ref={el=>{buttonRefs.current[index]=el}}
                type="button"
                role="tab"
                id={`faq-tab-${item.id}`}
                aria-selected={isActive}
                aria-controls={`faq-panel-${item.id}`}
                className={`tx-nav-item ${isActive?'is-active':''}`}
                onClick={()=>selectTab(index)}
              >
                <span className="tx-nav-icon">
                  <Icon name={item.icon} size={18}/>
                </span>
                <span className="tx-nav-copy">
                  <strong>{item.title}</strong>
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
      <div className="tx-mobile-bar" role="tablist" aria-label="Select FAQ topic">
        {sidebarItems.map((item,index)=>{
          const isActive=index===activeIndex
          return (
            <button
              key={item.id}
              ref={el=>{mobileTabRefs.current[index]=el}}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`tx-mobile-chip ${isActive?'is-active':''}`}
              onClick={()=>selectTab(index)}
            >
              <Icon name={item.icon} size={16}/>
              <span>{item.title}</span>
            </button>
          )
        })}
      </div>

      {/* White Fused Detail Pane */}
      <div
        className="tx-detail-pane"
        role="tabpanel"
        id={`faq-panel-${activeItem.id}`}
        aria-labelledby={`faq-tab-${activeItem.id}`}
      >
        <div key={activeItem.id} className="tx-detail-stage">
          {activeItem.kind==='topic'?(
            <>
              <div className="tx-detail-head">
                <div className="tx-detail-title-group">
                  <span className="eyebrow">TOPIC · {activeItem.title.toUpperCase()}</span>
                  <h2>{activeItem.title} Questions</h2>
                  <p className="tx-detail-tagline">{activeItem.tagline}</p>
                </div>
                <div className="faq-qa-badge" aria-hidden="true">
                  <img
                    src="/images/faq-qa-badge.png"
                    alt=""
                    width={512}
                    height={350}
                  />
                </div>
              </div>

              <div className="faq-acc-list">
                {activeItem.topic.items.map((entry,idx)=>{
                  const isOpen=openFaqId===entry.id
                  return (
                    <article className={`faq-acc-item ${isOpen?'is-open':''}`} key={entry.id}>
                      <h3 className="faq-acc-heading">
                        <button
                          type="button"
                          className="faq-acc-trigger"
                          aria-expanded={isOpen}
                          aria-controls={`faq-answer-${entry.id}`}
                          onClick={()=>setOpenFaqId(isOpen?null:entry.id)}
                        >
                          <span className="faq-acc-num">0{idx+1}</span>
                          <span className="faq-acc-q">{entry.question}</span>
                          <span className="faq-acc-plus" aria-hidden="true">{isOpen?'−':'+'}</span>
                        </button>
                      </h3>
                      {isOpen&&(
                        <div className="faq-acc-body" id={`faq-answer-${entry.id}`}>
                          <p>{renderTextWithPhoneLinks(entry.answer,emergency.phone,emergency.phoneHref)}</p>
                        </div>
                      )}
                    </article>
                  )
                })}
              </div>
            </>
          ):(
            <>
              <div className="tx-detail-head">
                <div className="tx-detail-title-group">
                  <span className="eyebrow">URGENT CARE &amp; SUPPORT</span>
                  <h2>{emergency.title}</h2>
                  <p className="tx-detail-tagline">Direct line for urgent pain, swelling, or dental trauma</p>
                </div>
                <div className="faq-qa-badge" aria-hidden="true">
                  <img
                    src="/images/faq-qa-badge.png"
                    alt=""
                    width={512}
                    height={350}
                  />
                </div>
              </div>

              <div className="faq-emergency-card">
                <div className="faq-emergency-row">
                  <div className="faq-emergency-stat">
                    <span className="faq-stat-label">Clinic Phone</span>
                    <a href={emergency.phoneHref} className="faq-emergency-phone">
                      <Icon name="phone" size={20}/>
                      <span>{emergency.phone}</span>
                    </a>
                  </div>
                  <div className="faq-emergency-stat">
                    <span className="faq-stat-label">Clinic Hours</span>
                    <p className="faq-emergency-hours">{emergency.hours}</p>
                  </div>
                </div>
                <p className="faq-emergency-note">{emergency.note}</p>
              </div>
            </>
          )}

          <div className="tx-detail-cta-row">
            <div className="tx-aftercare-note">
              <strong>Need immediate guidance?</strong> Call{' '}
              <a href={emergency.phoneHref} className="faq-inline-tel">{emergency.phone}</a> or message our care team.
            </div>
            <Link href="/contact" className="tx-book-btn">
              <span>Talk to our team</span>
              <Icon name="arrow" size={16}/>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
