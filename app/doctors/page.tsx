import Image from 'next/image'
import {Award,Briefcase,Building2,Clock,GraduationCap,MapPin} from 'lucide-react'
import {doctors} from '@/components/sections'

interface DoctorDetail{
  department:string
  departmentDesc:string
  workplace:string
  workplaceDesc:string
  position:string
  positionDesc:string
  experienceDesc:string
  qualifications:{
    degree:string
    institution:string
    note:string
  }[]
}

const doctorDetails:Record<string,DoctorDetail>={
  'Dr. Arjun Rao':{
    department:'Prosthodontics & Restorative',
    departmentDesc:'Crowns, veneers & digital smile planning',
    workplace:'Verdant Dental, Banjara Hills',
    workplaceDesc:'Road No. 12 flagship clinic',
    position:'Founder & Clinical Director',
    positionDesc:'Leads restorative & aesthetic care',
    experienceDesc:'Over a decade of smile rehabilitation',
    qualifications:[
      {
        degree:'BDS',
        institution:'Manipal College of Dental Sciences',
        note:'Foundational dental surgery & patient care',
      },
      {
        degree:'MDS Prosthodontics',
        institution:'Saveetha Dental College',
        note:'Crowns, veneers & full-arch restoration',
      },
      {
        degree:'Certification',
        institution:'Advanced Digital Smile Design',
        note:'3D facial proportion & bite planning',
      },
    ],
  },
  'Dr. Meera Nair':{
    department:'Orthodontics & Implantology',
    departmentDesc:'Clear aligners, implants & long-term bite care',
    workplace:'Verdant Dental, Banjara Hills',
    workplaceDesc:'Road No. 12 flagship clinic',
    position:'Lead Orthodontist & Implantologist',
    positionDesc:'Specializes in aligners & guided implants',
    experienceDesc:'9 years of orthodontic & implant care',
    qualifications:[
      {
        degree:'BDS',
        institution:'Government Dental College, Hyderabad',
        note:'Comprehensive clinical & preventive care',
      },
      {
        degree:'MDS Orthodontics',
        institution:'Dr. NTR University of Health Sciences',
        note:'Clear aligners & jaw alignment therapy',
      },
      {
        degree:'Certification',
        institution:'Aligner & Implant Fellowship',
        note:'3D-guided implant & aligner workflows',
      },
    ],
  },
}

export default function DoctorsPage(){
  return (
    <main className="doctors-page">
      <header className="container page-header">
        <span className="eyebrow">THE PEOPLE BEHIND THE CARE</span>
        <h1>A team you can <em>trust completely.</em></h1>
        <p>The best clinical experience feels personal. Meet the clinicians who bring expertise, patience and a little more calm to every appointment.</p>
      </header>

      <section className="container section doctors-columns">
        {doctors.map(([name,role,years,bio,image])=>{
          const detail=doctorDetails[name]
          return (
            <div className="doctor-column" key={name}>
              <article className="doctor-card">
                <Image src={image} alt={name} width={480} height={560}/>
                <div>
                  <span className="eyebrow">{role}</span>
                  <h3>{name}</h3>
                  <p>{bio} Every plan is built around your comfort, goals and everyday life.</p>
                  <div className="doctor-meta">
                    <span>{years}</span>
                  </div>
                </div>
              </article>

              {detail&&(
                <>
                  <section className="doc-glass-card" aria-label={`${name} professional details`}>
                    <h4 className="doc-card-heading">Professional Details</h4>
                    <div className="doc-prof-grid">
                      <div className="doc-prof-item">
                        <span className="doc-icon-box" aria-hidden="true"><Building2 size={16}/></span>
                        <div>
                          <b>Department</b>
                          <strong>{detail.department}</strong>
                          <small>{detail.departmentDesc}</small>
                        </div>
                      </div>
                      <div className="doc-prof-item">
                        <span className="doc-icon-box" aria-hidden="true"><MapPin size={16}/></span>
                        <div>
                          <b>Workplace</b>
                          <strong>{detail.workplace}</strong>
                          <small>{detail.workplaceDesc}</small>
                        </div>
                      </div>
                      <div className="doc-prof-item">
                        <span className="doc-icon-box" aria-hidden="true"><Briefcase size={16}/></span>
                        <div>
                          <b>Position</b>
                          <strong>{detail.position}</strong>
                          <small>{detail.positionDesc}</small>
                        </div>
                      </div>
                      <div className="doc-prof-item">
                        <span className="doc-icon-box" aria-hidden="true"><Clock size={16}/></span>
                        <div>
                          <b>Experience</b>
                          <strong>{years}</strong>
                          <small>{detail.experienceDesc}</small>
                        </div>
                      </div>
                    </div>
                  </section>

                  <section className="doc-glass-card" aria-label={`${name} educational qualifications`}>
                    <h4 className="doc-card-heading">Educational Qualification</h4>
                    <div className="doc-edu-grid">
                      {detail.qualifications.map((q,idx)=>(
                        <div className="doc-edu-item" key={q.degree}>
                          <span className="doc-edu-icon" aria-hidden="true">
                            {idx===2?<Award size={15}/>:<GraduationCap size={15}/>}
                          </span>
                          <strong>{q.degree}</strong>
                          <span className="doc-edu-inst">{q.institution}</span>
                          <small>{q.note}</small>
                        </div>
                      ))}
                    </div>
                  </section>
                </>
              )}
            </div>
          )
        })}
      </section>

      <section className="container section quote">
        <p>“Healthcare should feel less like a transaction <em>and more like someone being on your side.”</em></p>
      </section>
    </main>
  )
}
