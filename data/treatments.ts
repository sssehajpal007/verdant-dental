import type {IconName} from '@/components/icons'

export interface TreatmentStep{
  title:string
  detail:string
}

export interface TreatmentCase{
  id:string
  label:string
  beforeImage:string
  afterImage:string
  beforeAlt:string
  afterAlt:string
  caption:string
}

export interface TreatmentItem{
  id:string
  name:string
  shortLabel:string
  tagline:string
  icon:IconName
  summary:string
  duration:string
  comfort:string
  aftercare:string
  benefits:string[]
  steps:TreatmentStep[]
  cases:TreatmentCase[]
}

export const treatmentsData:TreatmentItem[]=[
  {
    id:'general',
    name:'General Dentistry',
    shortLabel:'General Dentistry',
    tagline:'Cleanings, exams & preventive care',
    icon:'tooth',
    summary:'Gentle ultrasonic cleanings, digital diagnostics, and thorough preventive exams designed to protect natural enamel and spot issues early without discomfort.',
    duration:'45–60 minutes',
    comfort:'Gentle ultrasonic scaling & desensitizing polish',
    aftercare:'Personalized hygiene guide & 6-month recall plan',
    benefits:[
      'Removes stubborn tartar, plaque, and everyday coffee or tea stains',
      'Low-radiation digital imaging for early cavity and gum screening',
      'Smooth enamel polishing that leaves teeth noticeably cleaner',
    ],
    steps:[
      {title:'Digital Exam',detail:'High-resolution intraoral scan and gentle gum health assessment.'},
      {title:'Precision Cleaning',detail:'Warm-water ultrasonic scaling to lift tartar without scraping.'},
      {title:'Polish & Plan',detail:'Mineral enamel polish and a clear, tailored preventive routine.'},
    ],
    cases:[
      {
        id:'general-1',
        label:'Preventive Polish & Stain Removal',
        beforeImage:'/images/treatments/general-before.jpg',
        afterImage:'/images/treatments/general-after.jpg',
        beforeAlt:'Before general dental cleaning showing mild surface staining and plaque along the gumline',
        afterAlt:'After general dental cleaning showing clean, polished natural enamel and healthy gums',
        caption:'Surface stain removal and gentle periodontal polish in a single 45-minute visit.',
      },
    ],
  },
  {
    id:'orthodontics',
    name:'Orthodontics',
    shortLabel:'Orthodontics',
    tagline:'Straighter smiles for brighter futures',
    icon:'braces',
    summary:'Discreet clear aligners and precision brackets engineered around 3D digital scans—guiding teeth into healthy alignment with predictable comfort and fewer clinic visits.',
    duration:'6–18 months',
    comfort:'3D intraoral scanning (no messy putty impressions)',
    aftercare:'Custom retainers included to lock in alignment',
    benefits:[
      'Resolves crowding, gaps, and bite imbalances gently over time',
      'Removable clear aligner trays let you brush and dine normally',
      'Preview your projected tooth movement digitally before starting',
    ],
    steps:[
      {title:'3D Smile Scan',detail:'Digital mapping captures every angle in minutes—zero putty molds.'},
      {title:'Custom Sequence',detail:'Staged aligners or low-profile brackets apply light, steady forces.'},
      {title:'Retain & Protect',detail:'Final refinement and custom night retainers preserve your result.'},
    ],
    cases:[
      {
        id:'orthodontics-1',
        label:'Clear Aligner Alignment',
        beforeImage:'/images/treatments/orthodontics-before.jpg',
        afterImage:'/images/treatments/orthodontics-after.jpg',
        beforeAlt:'Before orthodontic treatment showing crowded and rotated upper front teeth',
        afterAlt:'After orthodontic clear aligner treatment showing evenly aligned, balanced front teeth',
        caption:'Crowding and rotation resolved progressively with staged clear aligners.',
      },
    ],
  },
  {
    id:'implants',
    name:'Dental Implants',
    shortLabel:'Dental Implants',
    tagline:'A lasting solution for missing teeth',
    icon:'implant',
    summary:'Biocompatible titanium implants paired with custom-shaded ceramic crowns restore natural chewing strength, bone stability, and an indistinguishable smile line.',
    duration:'2–3 staged visits',
    comfort:'3D guided keyhole placement with local anesthesia',
    aftercare:'Structured healing check-ins & lifelong hygiene support',
    benefits:[
      'Replaces single or multiple missing teeth without altering neighbors',
      'Preserves jawbone volume and natural facial contours',
      'Custom porcelain crown matched to surrounding translucency',
    ],
    steps:[
      {title:'CBCT 3D Mapping',detail:'3D bone scan determines exact implant angle and depth.'},
      {title:'Guided Placement',detail:'Minimally invasive titanium post placement under local numbing.'},
      {title:'Ceramic Crown',detail:'Custom-crafted porcelain tooth secured once integration completes.'},
    ],
    cases:[
      {
        id:'implants-1',
        label:'Single-Tooth Ceramic Implant',
        beforeImage:'/images/treatments/implants-before.jpg',
        afterImage:'/images/treatments/implants-after.jpg',
        beforeAlt:'Before dental implant showing a single missing tooth gap in the upper smile line',
        afterAlt:'After dental implant showing a seamless ceramic crown matching adjacent natural teeth',
        caption:'Single-tooth implant and shade-matched ceramic crown restoring full symmetry.',
      },
    ],
  },
  {
    id:'cosmetic',
    name:'Cosmetic Dentistry',
    shortLabel:'Cosmetic Dentistry',
    tagline:'Smile with confidence',
    icon:'sparkle',
    summary:'Conservative enamel whitening, ultra-thin porcelain veneers, and micro-bonding crafted to refine shade, symmetry, and proportion while keeping your smile unmistakably yours.',
    duration:'1–2 visits',
    comfort:'Minimally invasive prep with sensitivity-safe gels',
    aftercare:'Shade-maintenance tips & protective nightguard option',
    benefits:[
      'Brightens deep discoloration without harsh post-visit sensitivity',
      'Harmonizes uneven tooth edges, minor gaps, and worn corners',
      'Natural surface texture and lifelike light reflection',
    ],
    steps:[
      {title:'Smile Design',detail:'Facial proportion and shade analysis tailored to your features.'},
      {title:'Trial Preview',detail:'Preview shape and tone adjustments before final bonding.'},
      {title:'Final Finish',detail:'Precision layering or enamel whitening with high-gloss polish.'},
    ],
    cases:[
      {
        id:'cosmetic-1',
        label:'Porcelain Veneers & Brightening',
        beforeImage:'/images/treatments/cosmetic-before.jpg',
        afterImage:'/images/treatments/cosmetic-after.jpg',
        beforeAlt:'Before cosmetic dentistry showing uneven tooth edges and warm discoloration',
        afterAlt:'After cosmetic dentistry showing balanced proportions and natural luminous teeth',
        caption:'Conservative enamel contouring and brightening for balanced, natural radiance.',
      },
    ],
  },
  {
    id:'pediatric',
    name:'Pediatric Dentistry',
    shortLabel:'Pediatric Dentistry',
    tagline:'Gentle care for growing smiles',
    icon:'child',
    summary:'Warm, unhurried visits built around trust—combining kid-friendly explanations, protective fissure sealants, and gentle cleanings that build lifelong dental confidence.',
    duration:'30–40 minutes',
    comfort:'Tell-show-do approach & calm, sensory-friendly pacing',
    aftercare:'Fun brushing milestones & growth-tracking checkups',
    benefits:[
      'Prevents early cavities with painless fluoride & molar sealants',
      'Monitors jaw development and emerging adult teeth smoothly',
      'Builds positive clinic habits free from fear or rushing',
    ],
    steps:[
      {title:'Friendly Welcome',detail:'Calm introduction at your child’s pace—no rushed procedures.'},
      {title:'Gentle Shield',detail:'Soft polishing and protective sealants on cavity-prone molars.'},
      {title:'Growing Plan',detail:'Simple home brushing tips for both parents and kids.'},
    ],
    cases:[
      {
        id:'pediatric-1',
        label:'Gentle Plaque Care & Enamel Shield',
        beforeImage:'/images/treatments/pediatric-before.jpg',
        afterImage:'/images/treatments/pediatric-after.jpg',
        beforeAlt:'Before pediatric visit showing mild plaque buildup on a child smile',
        afterAlt:'After pediatric care showing clean, healthy polished teeth and pink gums',
        caption:'Gentle preventive cleaning and protective enamel care for growing teeth.',
      },
    ],
  },
  {
    id:'emergency',
    name:'Emergency Care',
    shortLabel:'Emergency Care',
    tagline:'Here when you need us most',
    icon:'emergency',
    summary:'Same-day priority relief for sudden toothaches, chipped front teeth, or lost restorations—stabilizing pain rapidly and restoring structure cleanly in one calm visit.',
    duration:'Same-day · 45 mins',
    comfort:'Priority triage & fast-acting targeted numbing',
    aftercare:'Direct follow-up check & long-term protection plan',
    benefits:[
      'Rapid pain relief for acute sensitivity, fractures, or swelling',
      'Seamless composite bonding for chipped or fractured front teeth',
      'Clear next steps with transparent urgent-visit pricing',
    ],
    steps:[
      {title:'Rapid Triage',detail:'Priority same-day slot with focused digital X-ray diagnostics.'},
      {title:'Immediate Relief',detail:'Targeted numbing to calm pain and stabilize the affected tooth.'},
      {title:'Clean Repair',detail:'Natural-shade restoration or protective seal before you head home.'},
    ],
    cases:[
      {
        id:'emergency-1',
        label:'Chipped Incisor Restoration',
        beforeImage:'/images/treatments/emergency-before.jpg',
        afterImage:'/images/treatments/emergency-after.jpg',
        beforeAlt:'Before emergency dental repair showing a chipped upper front incisor',
        afterAlt:'After emergency dental bonding showing a seamlessly restored natural tooth edge',
        caption:'Same-day sculpted composite bonding restoring a fractured front incisor.',
      },
    ],
  },
]
