import { useMemo, useRef, useState } from 'react'
import {
  ArrowRight, BookOpen, BriefcaseBusiness, ChevronRight, FileText, Search, ShieldCheck,
  Sparkles, Users, Wrench,
} from 'lucide-react'
import DemoGuide from './DemoGuide'

const files = [
  {
    id: 'onboarding', title: 'New staff handbook', type: 'Staff guide', category: 'People', updated: '21 Nov 2026', icon: Users,
    excerpt: 'Welcome to the team. During your first week, learn the product catalogue, shadow one customer support session, and review the service ticket workflow. Every customer issue must be logged with the factory name, product model, serial number and a clear description before it is assigned to a technician.',
  },
  {
    id: 'sale', title: 'Sales order SO-2618-044', type: 'Sales record', category: 'Sales', updated: '18 Oct 2026', icon: BriefcaseBusiness,
    excerpt: 'Customer: Meridian Apparel Ltd. Product: JACK A4B-C direct-drive lockstitch machine. Quantity: 1 unit. Serial number: JKA4BC-26-01842. Invoice: INV-261018-044. Sale date: 18 October 2026. Delivery confirmed: 20 October 2026.',
  },
  {
    id: 'warranty', title: 'JACK A4B-C warranty policy', type: 'Policy', category: 'Warranty', updated: '1 Oct 2026', icon: ShieldCheck,
    excerpt: 'The JACK A4B-C carries a 12-month limited warranty from the confirmed delivery date. Coverage applies to manufacturing defects under normal operating conditions. The original invoice and machine serial number are required for every claim. Needles, belts and other consumable parts are excluded.',
  },
  {
    id: 'service', title: 'Service report SR-2611-208', type: 'Service record', category: 'Service', updated: '4 Nov 2026', icon: Wrench,
    excerpt: 'Ticket SR-2611-208 relates to machine JKA4BC-26-01842 at Meridian Apparel Ltd. Reported issue: needle alignment inconsistent after a needle change. Action: needle bar alignment checked and corrected. Status: completed. Service date: 04 November 2026.',
  },
  {
    id: 'manual', title: 'JACK A4B-C product manual', type: 'Manual', category: 'Product', updated: '29 Sep 2026', icon: BookOpen,
    excerpt: 'Daily care: switch off the machine before cleaning. Remove lint from the feed dog and hook area with a soft brush. Check needle condition before each shift. Use sewing-machine oil only at the lubrication points shown in the maintenance chart. Keep oil away from the motor and electronic control box.',
  },
]

const suggested = [
  'Who bought machine JKA4BC-26-01842?',
  'Is the Meridian machine still under warranty?',
  'What repair was done on this machine?',
  'I’m new. What should I learn in my first week?',
]

const answers = [
  {
    keys: ['new', 'first week', 'onboard', 'joined', 'joining', 'learn'],
    answer: 'In your first week: learn the product catalogue, sit in on one customer support session, and learn how service tickets work. Every ticket needs the factory name, machine model, serial number and a clear description of the problem.',
    sourceId: 'onboarding',
    highlights: ['During your first week, learn the product catalogue, shadow one customer support session, and review the service ticket workflow.'],
  },
  {
    keys: ['who bought', 'buyer', 'purchased', 'sold', 'serial', 'jka4bc', 'so-2618-044', 'invoice', 'customer'],
    answer: 'Meridian Apparel Ltd. bought it. It was sold on 18 October 2026 (invoice INV-261018-044) and delivered on 20 October 2026.',
    sourceId: 'sale',
    highlights: ['Customer: Meridian Apparel Ltd.', 'Serial number: JKA4BC-26-01842.', 'Invoice: INV-261018-044.', 'Sale date: 18 October 2026.'],
  },
  {
    keys: ['warranty', 'covered', 'expire', 'expiry', 'guarantee'],
    answer: 'Yes. The warranty lasts 12 months from delivery (20 October 2026), so it’s covered until 19 October 2027. To make a claim, the customer needs the original invoice and the serial number.',
    sourceId: 'warranty',
    highlights: ['The JACK A4B-C carries a 12-month limited warranty from the confirmed delivery date.', 'The original invoice and machine serial number are required for every claim.'],
  },
  {
    keys: ['service', 'repair', 'fixed', 'ticket', 'technician', 'visit'],
    answer: 'On 4 November 2026 a technician fixed the needle bar alignment. The customer had reported that the needle went out of line after changing it. The job is marked as completed.',
    sourceId: 'service',
    highlights: ['Reported issue: needle alignment inconsistent after a needle change.', 'Action: needle bar alignment checked and corrected.', 'Status: completed.'],
  },
  {
    keys: ['clean', 'oil', 'daily care', 'maintain', 'maintenance'],
    answer: 'Switch the machine off, brush the lint out of the hook area, check the needle before each shift, and oil only the marked points. Keep oil away from the motor and control box.',
    sourceId: 'manual',
    highlights: ['switch off the machine before cleaning.', 'Use sewing-machine oil only at the lubrication points shown in the maintenance chart.'],
  },
]

const categories = ['All', 'People', 'Sales', 'Warranty', 'Service', 'Product']

const guideSteps = [
  { label: 'Ask a question', hint: 'Tap one of the example questions, or type your own. It searches every company file at once.' },
  { label: 'Check where the answer came from', hint: 'Click “Show me where” under the answer. The exact sentences are highlighted in the file.' },
  { label: 'Browse the files yourself', hint: 'Click any file in the “Company files” list to read it.' },
]

function highlight(text, phrases = []) {
  // Wrap each phrase found in the text with <mark>, preserving order.
  const ranges = phrases
    .map((phrase) => { const start = text.indexOf(phrase); return start === -1 ? null : [start, start + phrase.length] })
    .filter(Boolean)
    .sort((a, b) => a[0] - b[0])
  const parts = []
  let cursor = 0
  ranges.forEach(([start, end], index) => {
    if (start < cursor) return
    parts.push(text.slice(cursor, start))
    parts.push(<mark key={index}>{text.slice(start, end)}</mark>)
    cursor = end
  })
  parts.push(text.slice(cursor))
  return parts
}

export default function DocumentDemo({ compact = false }) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeFile, setActiveFile] = useState('onboarding')
  const [search, setSearch] = useState('')
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState(null)
  const [asking, setAsking] = useState(false)
  const [checkedSource, setCheckedSource] = useState(false)
  const [browsed, setBrowsed] = useState(false)
  const [flash, setFlash] = useState(false)
  const sourceRef = useRef(null)

  const visibleFiles = useMemo(() => files.filter((file) => {
    const categoryMatch = activeCategory === 'All' || file.category === activeCategory
    const searchMatch = `${file.title} ${file.type}`.toLowerCase().includes(search.toLowerCase().trim())
    return categoryMatch && searchMatch
  }), [activeCategory, search])
  const selectedFile = files.find((file) => file.id === activeFile) || files[0]
  const sourceFile = answer?.sourceId ? files.find((file) => file.id === answer.sourceId) : null

  const done = [Boolean(answer), checkedSource, browsed]
  const current = done.findIndex((value) => !value)
  const hint = (stepIndex) => (current === stepIndex ? 'demo-hint' : '')

  const ask = (value) => {
    const query = value.trim()
    if (!query || asking) return
    setQuestion(query)
    setAsking(true)
    const result = answers.find((item) => item.keys.some((key) => query.toLowerCase().includes(key))) || {
      answer: 'I couldn’t find that in the sample files, so I won’t guess. Try asking about a customer, a serial number, warranty, a repair, or what new staff should learn.',
      sourceId: null, highlights: [],
    }
    window.setTimeout(() => {
      setAnswer(result)
      setAsking(false)
    }, 520)
  }

  const showSource = () => {
    if (!answer?.sourceId) return
    setActiveFile(answer.sourceId)
    setActiveCategory('All')
    setSearch('')
    setCheckedSource(true)
    setFlash(true)
    window.setTimeout(() => setFlash(false), 1200)
    window.requestAnimationFrame(() => sourceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }))
  }

  const openFile = (id) => {
    setActiveFile(id)
    if (answer) setBrowsed(true)
  }

  const reset = () => {
    setActiveCategory('All'); setActiveFile('onboarding'); setSearch(''); setQuestion('')
    setAnswer(null); setAsking(false); setCheckedSource(false); setBrowsed(false)
  }

  const isHighlighted = answer?.sourceId === selectedFile.id

  return (
    <div className={`knowledge-console ${compact ? 'is-compact' : ''}`}>
      <DemoGuide role="a new employee at a machinery company. You need answers, and they’re buried in old files." steps={guideSteps} done={done} onReset={reset} />

      <div className="knowledge-topbar"><div className="knowledge-brand"><span className="knowledge-brand-icon"><Sparkles size={17} /></span><div><strong>atlas<span>knowledge</span></strong><small>SEARCH YOUR COMPANY FILES</small></div></div><div className="knowledge-topbar-right"><span className="knowledge-sync"><i /> 5 sample files loaded</span><span className="knowledge-avatar">NS</span></div></div>

      <div className="knowledge-body">
        <main className="knowledge-main">
          <section className="knowledge-ask-panel">
            <div className="knowledge-ask-header"><div className="knowledge-ask-symbol"><Sparkles size={17} /></div><div><h4>Ask anything about the company</h4><p>Get a plain answer, and see exactly which file it came from.</p></div></div>
            <form className="knowledge-ask-form" onSubmit={(event) => { event.preventDefault(); ask(question) }}><Search size={15} /><input value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="e.g. Who bought machine JKA4BC-26-01842?" aria-label="Ask a question" /><button type="submit" disabled={!question.trim() || asking}>{asking ? 'Searching…' : 'Ask'} <ArrowRight size={14} /></button></form>
            <div className={`knowledge-suggestions ${hint(0)}`}><span>{answer ? 'TRY ANOTHER QUESTION' : 'EXAMPLE QUESTIONS · TAP ONE'}</span>{suggested.map((item) => <button key={item} className={answer && question === item ? 'active' : ''} onClick={() => ask(item)} disabled={asking}>{item}</button>)}</div>
            {answer && <div className="knowledge-answer">
              <span className="knowledge-answer-label"><Sparkles size={13} /> ANSWER</span>
              <p>{answer.answer}</p>
              {sourceFile
                ? <div className="knowledge-answer-source"><span className="knowledge-source-icon"><FileText size={14} /></span><div><small>FOUND IN</small><strong>{sourceFile.title}</strong></div><button className={hint(1)} onClick={showSource}>Show me where <ArrowRight size={13} /></button></div>
                : <p className="knowledge-no-source">No matching file, so no answer was made up.</p>}
            </div>}
          </section>

          <section className={`knowledge-source-panel ${flash ? 'is-flash' : ''}`} ref={sourceRef}>
            <div className="knowledge-source-panel-head"><div><span className="knowledge-overline">OPEN FILE</span><h4>{selectedFile.title}</h4></div><span className="knowledge-file-type"><FileText size={12} /> {selectedFile.type} · {selectedFile.updated}</span></div>
            <div className="knowledge-source-document"><p>{isHighlighted ? highlight(selectedFile.excerpt, answer.highlights) : selectedFile.excerpt}</p></div>
            {isHighlighted && <p className="knowledge-highlight-legend"><mark>Highlighted</mark> = the sentences the answer was based on.</p>}
          </section>
        </main>

        <aside className={`knowledge-library ${hint(2)}`}>
          <div className="knowledge-library-head"><div><h4>Company files</h4></div><span className="knowledge-library-count">{files.length} files</span></div>
          <label className="knowledge-search"><Search size={14} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Filter by name" aria-label="Filter files" /></label>
          <div className="knowledge-categories">{categories.map((category) => <button key={category} className={activeCategory === category ? 'active' : ''} onClick={() => setActiveCategory(category)}>{category}</button>)}</div>
          <div className="knowledge-file-list">{visibleFiles.map((file) => { const Icon = file.icon; return <button key={file.id} className={`knowledge-file-item ${activeFile === file.id ? 'active' : ''}`} onClick={() => openFile(file.id)}><span className="knowledge-file-icon"><Icon size={15} /></span><span className="knowledge-file-copy"><strong>{file.title}</strong><small>{file.type} · {file.updated}</small></span><ChevronRight size={14} /></button> })}{visibleFiles.length === 0 && <div className="knowledge-no-files">No files match. Try another category.</div>}</div>
        </aside>
      </div>
    </div>
  )
}
