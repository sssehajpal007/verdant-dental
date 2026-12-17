'use client'

import {useCallback,useEffect,useRef,useState} from 'react'
import type {TreatmentCase} from '@/data/treatments'

interface BeforeAfterSliderProps{
  cases:TreatmentCase[]
  treatmentName:string
}

export function BeforeAfterSlider({cases,treatmentName}:BeforeAfterSliderProps){
  const [caseIndex,setCaseIndex]=useState(0)
  const [position,setPosition]=useState(52)
  const [dragging,setDragging]=useState(false)
  const stageRef=useRef<HTMLDivElement>(null)

  const currentCase=cases[caseIndex]??cases[0]

  useEffect(()=>{
    setCaseIndex(0)
    setPosition(52)
  },[treatmentName])

  const updateFromClientX=useCallback((clientX:number)=>{
    const el=stageRef.current
    if(!el)return
    const rect=el.getBoundingClientRect()
    if(rect.width<=0)return
    const pct=((clientX-rect.left)/rect.width)*100
    setPosition(Math.min(96,Math.max(4,pct)))
  },[])

  const onPointerDown=(e:React.PointerEvent<HTMLDivElement>)=>{
    if(e.button!==0&&e.pointerType==='mouse')return
    e.currentTarget.setPointerCapture(e.pointerId)
    setDragging(true)
    updateFromClientX(e.clientX)
  }

  const onPointerMove=(e:React.PointerEvent<HTMLDivElement>)=>{
    if(!dragging)return
    updateFromClientX(e.clientX)
  }

  const onPointerUp=(e:React.PointerEvent<HTMLDivElement>)=>{
    if(!dragging)return
    if(e.currentTarget.hasPointerCapture(e.pointerId)){
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    setDragging(false)
  }

  const onKeyDown=(e:React.KeyboardEvent<HTMLDivElement>)=>{
    const step=e.shiftKey?10:4
    if(e.key==='ArrowLeft'){
      e.preventDefault()
      setPosition(p=>Math.max(4,p-step))
    }else if(e.key==='ArrowRight'){
      e.preventDefault()
      setPosition(p=>Math.min(96,p+step))
    }else if(e.key==='Home'){
      e.preventDefault()
      setPosition(4)
    }else if(e.key==='End'){
      e.preventDefault()
      setPosition(96)
    }
  }

  if(!currentCase)return null

  return (
    <div className="ba-wrapper">
      <div className="ba-header">
        <span className="ba-eyebrow">BEFORE &amp; AFTER COMPARISON</span>
        {cases.length>1?(
          <div className="ba-case-tabs" role="tablist" aria-label={`${treatmentName} cases`}>
            {cases.map((item,idx)=>(
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx===caseIndex}
                className={`ba-case-pill ${idx===caseIndex?'active':''}`}
                onClick={()=>{
                  setCaseIndex(idx)
                  setPosition(52)
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        ):(
          <span className="ba-case-name">{currentCase.label}</span>
        )}
      </div>

      <div
        ref={stageRef}
        className={`ba-stage ${dragging?'is-dragging':''}`}
        role="slider"
        tabIndex={0}
        aria-label={`${treatmentName} before and after comparison slider`}
        aria-valuemin={4}
        aria-valuemax={96}
        aria-valuenow={Math.round(position)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
      >
        <img
          src={currentCase.afterImage}
          alt={currentCase.afterAlt}
          className="ba-img ba-img-after"
          draggable={false}
        />
        <img
          src={currentCase.beforeImage}
          alt={currentCase.beforeAlt}
          className="ba-img ba-img-before"
          style={{clipPath:`inset(0 ${100-position}% 0 0)`}}
          draggable={false}
        />

        <span className="ba-badge ba-badge-before" aria-hidden="true">Before</span>
        <span className="ba-badge ba-badge-after" aria-hidden="true">After</span>

        <div className="ba-divider" style={{left:`${position}%`}} aria-hidden="true">
          <span className="ba-line"/>
          <span className="ba-handle">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 7-5 5 5 5"/>
              <path d="m15 7 5 5-5 5"/>
            </svg>
          </span>
        </div>
      </div>

      <div className="ba-footer">
        <p className="ba-caption">{currentCase.caption}</p>
        <small className="ba-disclaimer">Illustrative before &amp; after visual; individual results vary.</small>
      </div>
    </div>
  )
}
