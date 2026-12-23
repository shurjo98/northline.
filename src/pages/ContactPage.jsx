import { ArrowUpRight, Copy, Mail, MapPin, Phone } from 'lucide-react'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { useState } from 'react'
import { profileLinks, site } from '../data/site'
import Reveal from '../components/Reveal'

export default function ContactPage() {
  const [copied, setCopied] = useState(false)
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${site.email}`
    }
  }

  return (
    <main className="interior-page contact-page">
      <section className="interior-hero contact-hero">
        <Reveal>
          <p className="eyebrow">CONTACT / NEW PROJECTS</p>
          <h1>Let’s build something<br />that works<span className="accent-period">.</span></h1>
          <p className="interior-lead">Tell us what you’re trying to make better. We’ll take it from there.</p>
        </Reveal>
      </section>
      <section className="contact-details">
        <Reveal className="contact-email-block"><p className="eyebrow">START WITH AN EMAIL</p><a className="contact-email" href={`mailto:${site.email}`}>{site.email}</a><button className="copy-email" onClick={copyEmail}><Copy size={14} /> {copied ? 'Copied' : 'Copy address'}</button></Reveal>
        <Reveal delay={90} className="contact-visit-block"><p className="eyebrow">CALL, MESSAGE OR VISIT</p><a href={site.salesPhoneHref} className="contact-whatsapp"><Phone size={18} /><span>{site.salesPhone}<small>Sales (US)</small></span><ArrowUpRight size={15} className="contact-whatsapp-arrow" /></a><a href={site.whatsappHref} target="_blank" rel="noreferrer" className="contact-whatsapp"><WhatsAppIcon size={18} className="whatsapp-logo" /><span>{site.whatsapp}<small>Chat with us on WhatsApp</small></span><ArrowUpRight size={15} className="contact-whatsapp-arrow" /></a><address><MapPin size={16} /><span>{site.address.map((line) => <span key={line}>{line}<br /></span>)}</span></address>{profileLinks.length > 0 && <div className="contact-links-block"><p className="eyebrow">FIND US ELSEWHERE</p>{profileLinks.map(({ label, url }) => <a key={label} href={url} target="_blank" rel="noreferrer"><span>{label}</span><ArrowUpRight size={17} /></a>)}</div>}</Reveal>
      </section>
      <section className="contact-note"><Reveal><span className="contact-note-icon"><Mail size={19} /></span><p>We work with a small number of teams at a time. Email us a short note about the problem you want to solve. We’ll arrange a meeting to talk through what we can build for you.</p></Reveal></section>
    </main>
  )
}
