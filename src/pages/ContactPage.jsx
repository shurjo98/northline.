import { ArrowUpRight, Copy, Mail } from 'lucide-react'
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
        {profileLinks.length > 0 && <Reveal delay={90} className="contact-links-block"><p className="eyebrow">FIND US ELSEWHERE</p>{profileLinks.map(({ label, url }) => <a key={label} href={url} target="_blank" rel="noreferrer"><span>{label}</span><ArrowUpRight size={17} /></a>)}</Reveal>}
      </section>
      <section className="contact-note"><Reveal><span className="contact-note-icon"><Mail size={19} /></span><p>We work with a small number of teams at a time. Email us a short note about the problem you want to solve, and we’ll arrange a meeting to talk through what we can build for you.</p></Reveal></section>
    </main>
  )
}
