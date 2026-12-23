import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Check, Copy, Mail, Minus, Plus, Zap } from 'lucide-react'
import {
  CNY_RATE, INTEGRATION_PRICE, MAX_INTEGRATIONS, RUSH_RATE, YEARLY_MONTHS_CHARGED,
  addOns, faqs, offerings, tierMeta,
} from '../data/pricing'
import { site } from '../data/site'
import Reveal from './Reveal'

function formatMoney(usd, currency) {
  if (currency === 'CNY') return `¥${(Math.round((usd * CNY_RATE) / 10) * 10).toLocaleString('en-US')}`
  return `$${Math.round(usd).toLocaleString('en-US')}`
}

// Counts smoothly from the previous value to the new one.
function useTween(target, duration = 450) {
  const [value, setValue] = useState(target)
  const fromRef = useRef(target)
  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const from = fromRef.current
    if (reduce || from === target) { fromRef.current = target; setValue(target); return undefined }
    let frame
    const start = performance.now()
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - (1 - t) ** 3
      const next = from + (target - from) * eased
      fromRef.current = next
      setValue(next)
      if (t < 1) frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [target, duration])
  return value
}

function Money({ usd, currency, className }) {
  const value = useTween(usd)
  return <span className={className}>{formatMoney(value, currency)}</span>
}

function Segmented({ label, options, value, onChange, className = '' }) {
  return (
    <div className={`price-segmented ${className}`} role="radiogroup" aria-label={label}>
      {options.map((option) => (
        <button key={option.value} type="button" role="radio" aria-checked={value === option.value} className={value === option.value ? 'active' : ''} onClick={() => onChange(option.value)}>
          {option.label}{option.badge && <span className="price-save-badge">{option.badge}</span>}
        </button>
      ))}
    </div>
  )
}

const careMonthly = (tier, billing) => (billing === 'yearly' ? (tier.care * YEARLY_MONTHS_CHARGED) / 12 : tier.care)
const weeksLabel = ([a, b]) => `${a}–${b} weeks`

export default function Pricing() {
  const [productId, setProductId] = useState('commerce')
  const [billing, setBilling] = useState('yearly')
  const [currency, setCurrency] = useState('USD')
  const [tierIndex, setTierIndex] = useState(1)
  const [extras, setExtras] = useState([])
  const [integrations, setIntegrations] = useState(0)
  const [rush, setRush] = useState(false)
  const [withCare, setWithCare] = useState(true)
  const [copied, setCopied] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)
  const estimateRef = useRef(null)

  const product = offerings.find((item) => item.id === productId)
  const tier = product.tiers[tierIndex]
  const money = (usd) => formatMoney(usd, currency)

  const chosenAddOns = addOns.filter((item) => extras.includes(item.id))
  const subtotal = tier.build + chosenAddOns.reduce((sum, item) => sum + item.price, 0) + integrations * INTEGRATION_PRICE
  const rushFee = rush ? Math.round(subtotal * RUSH_RATE) : 0
  const buildTotal = subtotal + rushFee
  const carePerMonth = withCare ? careMonthly(tier, billing) : 0

  const extraWeeks = (extras.includes('mobile') ? 2 : 0) + Math.ceil(integrations / 2)
  const weeks = tier.weeks.map((w) => Math.max(1, Math.ceil((w + extraWeeks) * (rush ? 0.7 : 1))))

  const chooseTier = (index) => {
    setTierIndex(index)
    estimateRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  const toggleExtra = (id) => setExtras((list) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]))

  const summaryLines = [
    `${product.label}, ${tierMeta[tierIndex].name} plan: ${money(tier.build)}`,
    ...chosenAddOns.map((item) => `${item.label}: ${money(item.price)}`),
    ...(integrations ? [`${integrations} extra integration${integrations > 1 ? 's' : ''}: ${money(integrations * INTEGRATION_PRICE)}`] : []),
    ...(rush ? [`Priority delivery: ${money(rushFee)}`] : []),
    `Estimated build total: ${money(buildTotal)}`,
    withCare ? `Care plan: ${money(carePerMonth)}/month, billed ${billing}` : 'Care plan: not included',
    `Estimated timeline: ${weeksLabel(weeks)}`,
  ]
  const estimateText = summaryLines.join('\n')
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(`Project estimate: ${product.label} (${tierMeta[tierIndex].name})`)}&body=${encodeURIComponent(`Hi,\n\nI'd like to discuss this project:\n\n${estimateText}\n\nA bit about my business:\n\n`)}`

  const copyEstimate = async () => {
    try {
      await navigator.clipboard.writeText(estimateText)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = mailto
    }
  }

  return (
    <section className="pricing-section" id="pricing">
      <div className="pricing-inner">
        <Reveal className="pricing-heading">
          <p className="eyebrow">PRICING</p>
          <h2>Clear prices. No surprises<span className="accent-period">.</span></h2>
          <p>Pick what you need and see the price straight away. Every project gets a fixed quote, agreed before we start.</p>
        </Reveal>

        <Reveal className="pricing-controls">
          <div className="price-products" role="radiogroup" aria-label="What do you want to build?">
            {offerings.map((item) => (
              <button key={item.id} type="button" role="radio" aria-checked={productId === item.id} className={productId === item.id ? 'active' : ''} onClick={() => setProductId(item.id)}>
                <strong>{item.label}</strong><small>{item.short}</small>
              </button>
            ))}
          </div>
          <div className="price-toggles">
            <div className="price-toggle-group"><span>Care plan billing</span><Segmented label="Care plan billing" value={billing} onChange={setBilling} options={[{ value: 'monthly', label: 'Monthly' }, { value: 'yearly', label: 'Yearly', badge: '2 months free' }]} /></div>
            <div className="price-toggle-group"><span>Currency</span><Segmented label="Currency" value={currency} onChange={setCurrency} options={[{ value: 'USD', label: 'USD $' }, { value: 'CNY', label: 'CNY ¥' }]} /></div>
          </div>
        </Reveal>

        <div className="price-cards">
          {product.tiers.map((item, index) => {
            const meta = tierMeta[index]
            const care = careMonthly(item, billing)
            return (
              <Reveal key={meta.name} delay={index * 70} className={`price-card ${meta.popular ? 'is-popular' : ''} ${tierIndex === index ? 'is-selected' : ''}`}>
                <div className="price-card-top">
                  <h3>{meta.name}</h3>
                  {meta.popular && <span className="price-popular-badge">Most chosen</span>}
                </div>
                <p className="price-card-blurb">{meta.blurb}</p>
                <div className="price-amount"><span className="price-from">from</span><Money usd={item.build} currency={currency} className="price-number" /></div>
                <p className="price-once">one-time build · {weeksLabel(item.weeks)}</p>
                <p className="price-care">
                  + {billing === 'yearly' && <s>{money(item.care)}</s>} <Money usd={care} currency={currency} /> /month care <span>(optional)</span>
                </p>
                <ul className="price-features">{item.features.map((feature) => <li key={feature}><Check size={14} strokeWidth={2.4} />{feature}</li>)}</ul>
                <button type="button" className="price-choose" onClick={() => chooseTier(index)} aria-pressed={tierIndex === index}>
                  {tierIndex === index ? <><Check size={15} /> In your estimate</> : <>Choose {meta.name} <ArrowRight size={15} /></>}
                </button>
              </Reveal>
            )
          })}
        </div>
        <p className="price-footnote">Prices are starting points for typical projects. {currency === 'CNY' ? `CNY amounts are approximate, at ¥${CNY_RATE} to $1. ` : ''}Hosting and third-party fees, such as app store or AI usage costs, are billed at cost.</p>

        <div className="price-estimator" ref={estimateRef}>
          <Reveal className="price-estimator-controls">
            <p className="eyebrow">BUILD YOUR ESTIMATE</p>
            <h3>Add what you need.</h3>
            <p className="price-estimator-intro">Starting from <strong>{product.label}</strong>, <strong>{tierMeta[tierIndex].name}</strong>. Change the plan with the cards above.</p>

            <div className="price-option-list">
              {addOns.map((item) => (
                <button key={item.id} type="button" className={`price-option ${extras.includes(item.id) ? 'is-on' : ''}`} onClick={() => toggleExtra(item.id)} aria-pressed={extras.includes(item.id)}>
                  <span className="price-check">{extras.includes(item.id) && <Check size={12} strokeWidth={3} />}</span>
                  <span className="price-option-copy"><strong>{item.label}</strong><small>{item.detail}</small></span>
                  <span className="price-option-price">+{money(item.price)}</span>
                </button>
              ))}

              <div className="price-option price-stepper-row">
                <span className="price-option-copy"><strong>Extra integrations</strong><small>Payments, CRM, ERP, WeChat or other systems · {money(INTEGRATION_PRICE)} each</small></span>
                <div className="price-stepper">
                  <button type="button" onClick={() => setIntegrations((n) => Math.max(0, n - 1))} disabled={integrations === 0} aria-label="Remove an integration"><Minus size={14} /></button>
                  <output aria-live="polite">{integrations}</output>
                  <button type="button" onClick={() => setIntegrations((n) => Math.min(MAX_INTEGRATIONS, n + 1))} disabled={integrations === MAX_INTEGRATIONS} aria-label="Add an integration"><Plus size={14} /></button>
                </div>
              </div>

              <button type="button" className={`price-option ${rush ? 'is-on' : ''}`} onClick={() => setRush((v) => !v)} aria-pressed={rush}>
                <span className="price-switch"><i /></span>
                <span className="price-option-copy"><strong><Zap size={13} /> Priority delivery</strong><small>About 30% faster, with a dedicated developer</small></span>
                <span className="price-option-price">+20%</span>
              </button>
              <button type="button" className={`price-option ${withCare ? 'is-on' : ''}`} onClick={() => setWithCare((v) => !v)} aria-pressed={withCare}>
                <span className="price-switch"><i /></span>
                <span className="price-option-copy"><strong>Monthly care plan</strong><small>Hosting, updates, backups and small changes</small></span>
                <span className="price-option-price">{money(careMonthly(tier, billing))}/mo</span>
              </button>
            </div>
          </Reveal>

          <Reveal delay={80} className="price-summary">
            <p className="price-summary-label">YOUR ESTIMATE</p>
            <ul className="price-lines">
              <li><span>{product.label} · {tierMeta[tierIndex].name}</span><span>{money(tier.build)}</span></li>
              {chosenAddOns.map((item) => <li key={item.id}><span>{item.label}</span><span>{money(item.price)}</span></li>)}
              {integrations > 0 && <li><span>{integrations} extra integration{integrations > 1 ? 's' : ''}</span><span>{money(integrations * INTEGRATION_PRICE)}</span></li>}
              {rush && <li><span>Priority delivery</span><span>{money(rushFee)}</span></li>}
            </ul>
            <div className="price-total"><span>One-time build</span><Money usd={buildTotal} currency={currency} className="price-total-number" /></div>
            <div className="price-summary-meta">
              <div><span>Care plan</span><strong>{withCare ? <><Money usd={carePerMonth} currency={currency} />/mo</> : 'Not included'}</strong>{withCare && <small>Billed {billing}</small>}</div>
              <div><span>Timeline</span><strong>{weeksLabel(weeks)}</strong><small>From kick-off to launch</small></div>
              <div><span>Payment</span><strong>50% / 50%</strong><small>At start and at launch</small></div>
            </div>
            <a className="price-email" href={mailto}><Mail size={15} /> Email this estimate</a>
            <button type="button" className="price-copy" onClick={copyEstimate}><Copy size={13} /> {copied ? 'Copied' : 'Copy estimate'}</button>
            <p className="price-summary-note">We’ll reply to arrange a meeting, talk through what you need and confirm a fixed price.</p>
          </Reveal>
        </div>

        <div className="price-faq">
          <Reveal className="price-faq-heading"><p className="eyebrow">QUESTIONS</p><h3>Good to know.</h3></Reveal>
          <div className="price-faq-list">
            {faqs.map((item, index) => (
              <div key={item.q} className={`price-faq-item ${openFaq === index ? 'is-open' : ''}`}>
                <button type="button" onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index}>
                  <span>{item.q}</span><Plus size={16} />
                </button>
                <div className="price-faq-answer"><p>{item.a}</p></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
