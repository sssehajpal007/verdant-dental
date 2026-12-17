import {TreatmentsExplorer} from '@/components/treatments-explorer'

export default function TreatmentsPage(){
  return (
    <main className="treatments-page">
      <header className="container page-header">
        <span className="eyebrow">OUR TREATMENTS</span>
        <h1>Modern dentistry, <em>tailored to you.</em></h1>
        <p>Compare before-and-after results, preview each visit, and book with ease.</p>
      </header>
      <div className="container tx-shell">
        <TreatmentsExplorer/>
      </div>
    </main>
  )
}
