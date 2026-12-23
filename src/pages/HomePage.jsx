import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import { products } from '../data/products'
import { site } from '../data/site'
import { AppLink } from '../lib/router'
import Reveal from '../components/Reveal'
import CommerceDemo from '../demos/CommerceDemo'
import SupportDemo from '../demos/SupportDemo'
import DocumentDemo from '../demos/DocumentDemo'
import Pricing from '../components/Pricing'

const demos = {
  commerce: CommerceDemo,
  'after-sales': SupportDemo,
  documents: DocumentDemo,
}

export default function HomePage() {
  return (
    <main>
      <section className="home-hero">
        <Reveal className="hero-content">
          <p className="eyebrow hero-eyebrow">INDEPENDENT SOFTWARE STUDIO</p>
          <h1>Software that solves<br className="desktop-break" /> business problems<span className="accent-period">.</span></h1>
          <p className="hero-subline">We build fast, modern web apps with AI — for companies that need them to actually work.</p>
          <AppLink to="/#work" className="button button-dark">See what we build <ArrowRight size={16} /></AppLink>
        </Reveal>
        <a className="hero-scroll" href="#work" onClick={(event) => { event.preventDefault(); document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' }) }}><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
        <div className="hero-index" aria-hidden="true">01 — 04</div>
      </section>

      <section className="work-intro" id="work">
        <Reveal><p className="eyebrow">SELECTED WORK / 2026</p><h2>Useful by design.</h2><p>Three focused products. Each built around a real business need.</p></Reveal>
      </section>

      {products.map((product, index) => {
        const Demo = demos[product.slug]
        return (
          <section className={`product-story product-story-${product.slug}`} key={product.slug}>
            <div className="product-story-inner">
              <Reveal className="product-story-heading">
                <p className="eyebrow">{product.eyebrow}</p>
                <h2>{product.title}<span className="accent-period">.</span></h2>
                <p>{product.tagline}</p>
              </Reveal>
              <Reveal delay={80} className="home-demo-frame">
                <div className="demo-frame-label"><span>{product.demoLabel}</span><span>LIVE PREVIEW <i /></span></div>
                <Demo compact />
              </Reveal>
              <Reveal className="product-story-bottom">
                <p>{product.sectionDescription}</p>
                <AppLink to={`/products/${product.slug}`} className="text-link">Explore {product.title} <ArrowUpRight size={15} /></AppLink>
              </Reveal>
            </div>
            <span className="story-number" aria-hidden="true">0{index + 1}</span>
          </section>
        )
      })}

      <Pricing />

      <section className="difference-section">
        <Reveal className="difference-copy">
          <p className="eyebrow">WHY NORTHLINE</p>
          <h2>We run a business.<br />So we build software<br />that respects one<span className="accent-period">.</span></h2>
          <p>Our roots are in international trade. We know the pressure of a shipment date, the cost of a slow process and the difference between a clever feature and something that gets the job done. We build the tools we wished we had.</p>
        </Reveal>
        <Reveal delay={100} className="difference-statement">
          <span className="difference-mark">N<span>.</span></span>
          <p>Practical thinking.<br />Careful engineering.<br />No theatre.</p>
          <span className="difference-caption">A SMALL STUDIO WITH AN OPERATOR'S MINDSET</span>
        </Reveal>
      </section>

      <section className="closing-section" id="start-a-project">
        <Reveal className="closing-copy">
          <p className="eyebrow">HAVE A REAL PROBLEM TO SOLVE?</p>
          <h2>Let’s build yours<span className="accent-period">.</span></h2>
          <p>Bring us the complicated bit. We’ll help make it simple.</p>
          <div className="closing-actions">
            <AppLink to="/contact" className="button button-dark">Start a project <ArrowRight size={16} /></AppLink>
            <a href={`mailto:${site.email}`} className="button button-light">Email us <ArrowUpRight size={16} /></a>
          </div>
        </Reveal>
        <div className="closing-footer-note"><span>BUILT WITH INTENTION</span><span>BUILT TO BE USEFUL</span></div>
      </section>
    </main>
  )
}
