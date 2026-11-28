import { ArrowRight } from 'lucide-react'
import { AppLink } from '../lib/router'
import Reveal from '../components/Reveal'

export default function StudioPage() {
  return (
    <main className="interior-page studio-page">
      <section className="interior-hero">
        <Reveal>
          <p className="eyebrow">THE STUDIO</p>
          <h1>Built by people<br />who’ve run a business<span className="accent-period">.</span></h1>
          <p className="interior-lead">We’re a small software studio with roots in international trade and a bias toward useful work.</p>
        </Reveal>
      </section>
      <section className="studio-manifesto">
        <Reveal className="studio-manifesto-main"><p className="eyebrow">OUR POINT OF VIEW</p><h2>Software should make the work feel lighter.</h2></Reveal>
        <Reveal delay={80} className="studio-manifesto-copy"><p>We’ve worked inside the complexity of running a business: coordinating people, managing suppliers, keeping customers informed and making decisions with incomplete information.</p><p>That experience shapes how we build. We start with the problem, remove what gets in the way and make the useful parts feel simple. We work across commerce, AI-assisted operations and custom web applications.</p><p>We’re not interested in shipping features for their own sake. We care about what changes for the people using the software every day.</p></Reveal>
      </section>
      <section className="studio-principles">
        <Reveal className="studio-principles-heading"><p className="eyebrow">HOW WE WORK</p><h2>Clarity over complexity.</h2></Reveal>
        <div className="principle-list">
          <Reveal className="principle-row"><span>01</span><strong>Understand the operation.</strong><p>We learn how the business works before deciding what the software should do.</p></Reveal>
          <Reveal delay={60} className="principle-row"><span>02</span><strong>Build only what matters.</strong><p>Focused experiences, thoughtful details and no unnecessary machinery.</p></Reveal>
          <Reveal delay={120} className="principle-row"><span>03</span><strong>Make it dependable.</strong><p>Performance, maintainability and the real people behind every workflow.</p></Reveal>
        </div>
      </section>
      <section className="interior-cta"><Reveal><p className="eyebrow">A GOOD PLACE TO START</p><h2>Tell us what’s not working<span className="accent-period">.</span></h2><AppLink to="/contact" className="button button-dark">Start a conversation <ArrowRight size={16} /></AppLink></Reveal></section>
    </main>
  )
}
