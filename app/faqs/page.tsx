import {loadFaqsFromFile} from '@/data/faqs'
import {FaqsExplorer} from '@/components/faqs-explorer'

export default function FAQsPage(){
  const {topics,emergency}=loadFaqsFromFile()
  return (
    <main className="faqs-page">
      <header className="container page-header">
        <span className="eyebrow">QUESTIONS, ANSWERED</span>
        <h1>Clarity is part <em>of great care.</em></h1>
        <p>No question is too small. Browse the answers below or reach out to our care team directly.</p>
      </header>
      <div className="container tx-shell">
        <FaqsExplorer topics={topics} emergency={emergency}/>
      </div>
    </main>
  )
}
