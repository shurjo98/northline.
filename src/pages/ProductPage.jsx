import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { findProduct, products } from '../data/products'
import { AppLink } from '../lib/router'
import Reveal from '../components/Reveal'
import CommerceDemo from '../demos/CommerceDemo'
import SupportDemo from '../demos/SupportDemo'
import DocumentDemo from '../demos/DocumentDemo'

const demos = {
  commerce: CommerceDemo,
  'after-sales': SupportDemo,
  documents: DocumentDemo,
}

export default function ProductPage({ slug }) {
  const product = findProduct(slug)
  if (!product) {
    return <main className="not-found"><p className="eyebrow">404 / NOT FOUND</p><h1>This page isn’t here.</h1><AppLink to="/" className="text-link"><ArrowLeft size={15} /> Back to Northline</AppLink></main>
  }
  const Demo = demos[product.slug]
  const index = products.findIndex((item) => item.slug === slug)
  const next = products[(index + 1) % products.length]

  return (
    <main className="product-page">
      <section className="product-page-hero">
        <Reveal className="product-page-heading">
          <AppLink to="/#work" className="back-link"><ArrowLeft size={14} /> All work</AppLink>
          <p className="eyebrow">{product.eyebrow}</p>
          <h1>{product.title}<span className="accent-period">.</span></h1>
          <p className="product-page-tagline">{product.tagline}</p>
          <p className="product-page-description">{product.description}</p>
        </Reveal>
      </section>

      <section className="product-live-section">
        <Reveal className="product-live-heading"><div><p className="eyebrow">INTERACTIVE PRODUCT DEMO</p><h2>Try it for yourself.</h2></div><span className="demo-live-pill"><i /> FRONTEND SIMULATION</span></Reveal>
        <Reveal delay={90} className="product-live-frame"><Demo /></Reveal>
        <p className="demo-footnote">This is a sandboxed frontend demo with sample data. No live services, AI APIs or payments are connected.</p>
      </section>

      <section className="case-study-section">
        <Reveal className="case-study-heading"><p className="eyebrow">THE THINKING BEHIND IT</p><h2>Built around the work.</h2></Reveal>
        <div className="case-study-grid">
          <Reveal delay={0} className="case-study-item"><span>01</span><h3>The problem</h3><p>{product.problem}</p></Reveal>
          <Reveal delay={80} className="case-study-item"><span>02</span><h3>What we built</h3><p>{product.built}</p></Reveal>
          <Reveal delay={160} className="case-study-item"><span>03</span><h3>The result</h3><p>{product.result}</p></Reveal>
        </div>
      </section>

      <section className="tech-stack-section">
        <Reveal className="tech-stack-inner"><div><p className="eyebrow">UNDER THE HOOD</p><h2>Made to move with you.</h2></div><div className="tech-stack-list">{product.stack.map((item) => <span key={item}>{item}</span>)}</div></Reveal>
      </section>

      <section className="next-project-section"><div><p className="eyebrow">NEXT UP</p><h2>{next.title}<span className="accent-period">.</span></h2><p>{next.tagline}</p></div><AppLink to={`/products/${next.slug}`} className="button button-outline">Explore next <ArrowRight size={16} /></AppLink></section>
    </main>
  )
}
