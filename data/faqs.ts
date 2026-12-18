import fs from 'node:fs'
import path from 'node:path'
import type {IconName} from '@/components/icons'

export interface FaqEntry{
  id:string
  question:string
  answer:string
}

export interface FaqTopic{
  id:string
  title:string
  tagline:string
  icon:IconName
  items:FaqEntry[]
}

export interface EmergencyContactInfo{
  title:string
  phone:string
  phoneHref:string
  hours:string
  note:string
}

export interface ParsedFaqs{
  topics:FaqTopic[]
  emergency:EmergencyContactInfo
}

const topicMeta:Record<string,{tagline:string;icon:IconName}>={
  booking:{tagline:'Scheduling & first visits',icon:'clock'},
  treatments:{tagline:'Procedures, comfort & timelines',icon:'tooth'},
  payments:{tagline:'Pricing, UPI, EMI & insurance',icon:'shield'},
  aftercare:{tagline:'Recovery & follow-up care',icon:'heart'},
}

function slugify(value:string):string{
  return value.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'')
}

function cleanPhoneHref(phone:string):string{
  const digits=phone.replace(/[^+\d]/g,'')
  return `tel:${digits}`
}

export function loadFaqsFromFile():ParsedFaqs{
  const filePath=path.join(process.cwd(),'FAQs.txt')
  const raw=fs.readFileSync(filePath,'utf8')
  const lines=raw.split(/\r?\n/)

  const topics:FaqTopic[]=[]
  let currentTopic:FaqTopic|null=null
  let currentEntry:FaqEntry|null=null
  let inEmergency=false

  const emergency:EmergencyContactInfo={
    title:'Emergency Contact',
    phone:'+91 98765 43210',
    phoneHref:'tel:+919876543210',
    hours:'Mon–Fri 8:00–17:00 · Sat–Sun 9:30–17:30',
    note:'',
  }

  for(const rawLine of lines){
    const line=rawLine.trim()
    if(!line||line.startsWith('# '))continue

    if(line.startsWith('## ')){
      if(currentEntry&&currentTopic){
        currentTopic.items.push(currentEntry)
        currentEntry=null
      }
      const heading=line.slice(3).trim()
      const key=slugify(heading)
      if(key==='emergency-contact'){
        inEmergency=true
        currentTopic=null
        emergency.title=heading
      }else{
        inEmergency=false
        const meta=topicMeta[key]??{tagline:'Questions & clear answers',icon:'star' as IconName}
        currentTopic={
          id:key,
          title:heading,
          tagline:meta.tagline,
          icon:meta.icon,
          items:[],
        }
        topics.push(currentTopic)
      }
      continue
    }

    if(inEmergency){
      const clean=line.replace(/^-\s*/,'').replace(/\*\*/g,'')
      if(clean.toLowerCase().startsWith('phone:')){
        const phone=clean.slice(clean.indexOf(':')+1).trim()
        emergency.phone=phone
        emergency.phoneHref=cleanPhoneHref(phone)
      }else if(clean.toLowerCase().startsWith('hours:')){
        emergency.hours=clean.slice(clean.indexOf(':')+1).trim()
      }else{
        emergency.note=emergency.note?`${emergency.note} ${clean}`:clean
      }
      continue
    }

    const qMatch=line.match(/^\d+\.\s+\*\*(.+?)\*\*$/)
    if(qMatch&&currentTopic){
      if(currentEntry){
        currentTopic.items.push(currentEntry)
      }
      const question=qMatch[1].trim()
      currentEntry={
        id:`${currentTopic.id}-${currentTopic.items.length+1}`,
        question,
        answer:'',
      }
      continue
    }

    if(currentEntry){
      currentEntry.answer=currentEntry.answer?`${currentEntry.answer} ${line}`:line
    }
  }

  if(currentEntry&&currentTopic){
    currentTopic.items.push(currentEntry)
  }

  return {topics,emergency}
}
