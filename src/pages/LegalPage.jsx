import { useEffect, useState } from 'react'
import { Mail, MapPin } from 'lucide-react'
import { LEGAL_UPDATED, legalPages } from '../data/legal'
import { site } from '../data/site'
import { AppLink } from '../lib/router'
import Reveal from '../components/Reveal'
import WhatsAppIcon from '../components/WhatsAppIcon'

const fill = (text) => text.replaceAll('{legalName}', site.legalName)

function ContactCard() {
  return (
    <div className="legal-contact">
      <a href={`mailto:${site.email}`}><Mail size={15} /><span>{site.email}</span></a>
      <a href={site.whatsappHref} target="_blank" rel="noreferrer"><WhatsAppIcon size={15} className="whatsapp-logo" /><span>{site.whatsapp} (WhatsApp)</span></a>
      <address><MapPin size={15} /><span>{site.address.join(', ')}</span></address>
    </div>
  )
}

function Block({ item }) {
  if (typeof item === 'string') return <p>{fill(item)}</p>
  if (item.list) return <ul>{item.list.map((entry) => <li key={entry}>{fill(entry)}</li>)}</ul>
  if (item.contact) return <ContactCard />
  return null
}

export default function LegalPage({ slug }) {
  const page = legalPages[slug]
  const [active, setActive] = useState(page.sections[0].id)

  // Highlight the section currently in view in the contents list.
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (visible[0]) setActive(visible[0].target.id)
    }, { rootMargin: '-90px 0px -65% 0px' })
    page.sections.forEach((section) => { const el = document.getElementById(section.id); if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [page])

  const jump = (event, id) => {
    event.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setActive(id)
  }
  const other = slug === 'privacy' ? legalPages.terms : legalPages.privacy

  return (
    <main className="interior-page legal-page">
      <section className="interior-hero legal-hero">
        <Reveal>
          <p className="eyebrow">{page.eyebrow}</p>
          <h1>{page.title}<span className="accent-period">.</span></h1>
          <p className="interior-lead">{page.lead}</p>
          <p className="legal-updated">Last updated {LEGAL_UPDATED}</p>
        </Reveal>
      </section>

      <section className="legal-body">
        <nav className="legal-toc" aria-label="On this page">
          <p className="eyebrow">ON THIS PAGE</p>
          <ol>{page.sections.map((section) => <li key={section.id}><a href={`#${section.id}`} className={active === section.id ? 'active' : ''} onClick={(event) => jump(event, section.id)}>{section.title}</a></li>)}</ol>
        </nav>
        <article className="legal-article">
          {page.sections.map((section, index) => (
            <section key={section.id} id={section.id} className="legal-section">
              <h2><span>{String(index + 1).padStart(2, '0')}</span>{section.title}</h2>
              {section.body.map((item, i) => <Block key={i} item={item} />)}
            </section>
          ))}
          <p className="legal-other">Also see our <AppLink to={`/${other.slug}`} className="text-link">{other.title.toLowerCase()}</AppLink>.</p>
        </article>
      </section>
    </main>
  )
}
