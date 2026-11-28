import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight, Bot, Check, CheckCircle2, ChevronDown, Clock3, FileText, Headset, Send,
  ShieldCheck, Wrench, UserRound,
} from 'lucide-react'
import DemoGuide from './DemoGuide'

const suggested = [
  'The machine shows error E07',
  'Why am I getting skipped stitches?',
  'How do I clean the hook area?',
  'How do I oil the machine?',
]

const answerMap = [
  {
    match: ['clean', 'hook', 'lint', 'daily maintenance'],
    answer: 'Switch the machine off first. Then remove the needle plate and brush the lint out of the hook area. Don’t use compressed air there, because it pushes lint deeper inside.',
    source: 'JACK A4B-C maintenance guide, section 6.1',
    steps: ['Switch off the machine', 'Brush lint from the feed dog and hook', 'Turn the handwheel to check the hook moves freely', 'Refit the needle plate'],
  },
  {
    match: ['e07', 'error', 'code'],
    answer: 'E07 means the motor can’t find its position. Stop sewing, switch off, and check the points below. If E07 comes back after a restart, call a technician.',
    source: 'JACK A4B-C troubleshooting guide, error E07',
    steps: ['Stop sewing and switch off', 'Check the handwheel turns freely', 'Check the synchronizer plug is pushed in', 'Restart once. If E07 returns, call a technician'],
  },
  {
    match: ['skipped', 'stitch', 'needle'],
    answer: 'Skipped stitches usually come from a bent or wrongly fitted needle. Fit a new needle the right way round, and test on a scrap of fabric before you go back to production.',
    source: 'JACK A4B-C operator manual, section 4.3',
    steps: ['Switch off and fit a new needle', 'Check it faces the right way and is pushed fully in', 'Make sure the needle size suits the fabric', 'Sew a short test seam'],
  },
  {
    match: ['oil', 'lubricat'],
    answer: 'Use sewing-machine oil only on the points marked in the maintenance chart, and wipe off any extra. Never put oil on the motor or the control box. Your next full service is due on 18 December 2026.',
    source: 'JACK A4B-C maintenance guide, section 6.3',
    steps: ['Use sewing-machine oil only', 'Oil only the marked points', 'Wipe away extra oil', 'Keep oil away from the motor and electrics'],
  },
]

function getAnswer(question) {
  const normalized = question.toLowerCase()
  return answerMap.find((item) => item.match.some((term) => normalized.includes(term))) || {
    answer: 'I can’t find that in the A4B-C guide, so I won’t guess. In this demo I can help with error codes, skipped stitches, cleaning and oiling. For anything else, tap “Call a technician” below. They’ll already have your machine details.',
    source: null,
    steps: [],
  }
}

const maintenanceTasks = [
  'Clean the feed dog and hook area',
  'Check the needle is straight and sharp',
  'Check the thread path and tension',
  'Oil the marked points',
]

const welcome = { id: 1, role: 'assistant', text: 'Hi! I already know you have a JACK A4B-C (serial JKA4BC-26-01842) with an active warranty, so you don’t need to explain. Tap a question below or describe the problem in your own words.' }

const guideSteps = [
  { label: 'Ask about a problem', hint: 'Tap a question under “Common problems”, for example error E07. You’ll get step-by-step help.' },
  { label: 'Tick off a maintenance check', hint: 'Tick one of the daily checks. It’s a simple checklist your operators can use before each shift.' },
  { label: 'Call a technician', hint: 'Click “Call a technician”. The machine and sale details are sent automatically.' },
]

export default function SupportDemo({ compact = false }) {
  const [messages, setMessages] = useState([welcome])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [asked, setAsked] = useState(false)
  const [handoff, setHandoff] = useState(false)
  const [checkedTasks, setCheckedTasks] = useState([])
  const [showSaleDetails, setShowSaleDetails] = useState(false)
  const [showService, setShowService] = useState(false)
  const scrollRef = useRef(null)
  const timeoutRef = useRef(null)

  useEffect(() => () => window.clearTimeout(timeoutRef.current), [])
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight
  }, [messages, typing])

  const done = [asked, checkedTasks.length > 0, handoff]
  const current = done.findIndex((value) => !value)
  const hint = (stepIndex) => (current === stepIndex ? 'demo-hint' : '')

  const ask = (question) => {
    const value = question.trim()
    if (!value || typing) return
    setInput('')
    setMessages((list) => [...list, { id: Date.now(), role: 'user', text: value }])
    setTyping(true)
    timeoutRef.current = window.setTimeout(() => {
      const result = getAnswer(value)
      setMessages((list) => [...list, { id: Date.now() + 1, role: 'assistant', text: result.answer, source: result.source, steps: result.steps }])
      setTyping(false)
      setAsked(true)
    }, 720)
  }

  const callTechnician = () => {
    if (handoff) return
    setHandoff(true)
    setMessages((list) => [...list, { id: Date.now(), role: 'assistant', handoff: true, text: 'Done. I’ve opened service request SR-2611-219 for you. A technician from FM Service will call you, usually the same working day. I’ve attached your machine, serial number, warranty and this chat, so you won’t have to repeat anything.' }])
  }

  const reset = () => {
    window.clearTimeout(timeoutRef.current)
    setMessages([welcome]); setInput(''); setTyping(false); setAsked(false); setHandoff(false)
    setCheckedTasks([]); setShowSaleDetails(false); setShowService(false)
  }

  const toggleTask = (task) => setCheckedTasks((list) => list.includes(task) ? list.filter((item) => item !== task) : [...list, task])

  return (
    <div className={`service-console ${compact ? 'is-compact' : ''}`}>
      <DemoGuide role="a production manager at Meridian Apparel. Your factory bought a JACK sewing machine last month." steps={guideSteps} done={done} onReset={reset} />

      <div className="service-appbar">
        <div className="service-app-brand"><span className="service-brand-mark"><Wrench size={17} /></span><div><strong>care<span>line</span></strong><small>MACHINE SUPPORT APP</small></div></div>
        <div className="service-appbar-right"><span className="service-secure-label"><ShieldCheck size={13} /> Signed in as Meridian Apparel</span><span className="service-user-avatar">MA</span></div>
      </div>

      <div className="service-customer-strip">
        <div><h3>Your JACK A4B-C <span className="service-warranty-pill"><ShieldCheck size={11} /> Under warranty</span></h3><p>Your machine was registered when you bought it. Get help here any time, day or night.</p></div>
        <button className="service-sale-button" onClick={() => setShowSaleDetails((value) => !value)} aria-expanded={showSaleDetails}><FileText size={14} /> {showSaleDetails ? 'Hide purchase details' : 'Purchase details'} <ChevronDown size={13} className={showSaleDetails ? 'is-flipped' : ''} /></button>
      </div>

      {showSaleDetails && <div className="service-sale-detail"><div><span>INVOICE</span><strong>INV-261018-044</strong></div><div><span>BOUGHT ON</span><strong>18 Oct 2026</strong></div><div><span>DELIVERED ON</span><strong>20 Oct 2026</strong></div><div><span>SERIAL NUMBER</span><strong>JKA4BC-26-01842</strong></div><div><span>SOLD BY</span><strong>FM, Dhaka</strong></div></div>}

      <div className="service-overview-cards">
        <div className="service-info-card"><span className="service-info-icon"><Wrench size={17} /></span><div><span>YOUR MACHINE</span><strong>JACK A4B-C</strong><small>Serial JKA4BC-26-01842</small></div></div>
        <div className="service-info-card"><span className="service-info-icon"><ShieldCheck size={17} /></span><div><span>WARRANTY</span><strong>Until 19 Oct 2027</strong><small className="service-active-text">Active, 12 months</small></div></div>
        <div className="service-info-card"><span className="service-info-icon"><Clock3 size={17} /></span><div><span>NEXT FULL SERVICE</span><strong>18 Dec 2026</strong><small>In 20 days</small></div></div>
      </div>

      <div className="service-content-grid">
        <div className="service-left-column">
          <section className="service-panel service-maintenance-panel">
            <div className="service-panel-heading"><div><h4>Daily machine checks</h4></div><span className="service-task-count">{checkedTasks.length} of {maintenanceTasks.length} done</span></div>
            <p className="service-panel-intro">Four quick checks before each shift prevent most breakdowns. Tick them off as you go.</p>
            <div className="service-maintenance-progress"><span style={{ width: `${checkedTasks.length / maintenanceTasks.length * 100}%` }} /></div>
            <div className={`service-task-list ${hint(1)}`}>{maintenanceTasks.map((task) => <button key={task} className={checkedTasks.includes(task) ? 'done' : ''} onClick={() => toggleTask(task)} aria-pressed={checkedTasks.includes(task)}><span className="service-task-check">{checkedTasks.includes(task) && <Check size={11} />}</span><span>{task}</span></button>)}</div>
            {checkedTasks.length === maintenanceTasks.length && <p className="service-all-done"><CheckCircle2 size={14} /> All done for today. Nice work.</p>}
          </section>

          <section className="service-history-card">
            <button className="service-history-toggle" onClick={() => setShowService((value) => !value)} aria-expanded={showService}>
              <span className="service-history-icon"><CheckCircle2 size={15} /></span>
              <span className="service-history-copy"><span className="service-overline">LAST VISIT FROM A TECHNICIAN</span><strong>4 Nov 2026 · Needle alignment fixed</strong></span>
              <ChevronDown size={14} className={showService ? 'is-flipped' : ''} />
            </button>
            {showService && <p className="service-history-detail">The needle was going out of line after needle changes. The technician corrected the needle bar alignment and tested the machine. Ticket SR-2611-208, completed.</p>}
          </section>
        </div>

        <section className="service-panel service-assistant-panel">
          <div className="service-assistant-heading"><div className="service-bot-avatar"><Bot size={17} /></div><div><h4>Ask the support assistant</h4><small><i /> Answers come from the official JACK A4B-C manual</small></div><span className="service-help-badge">24/7</span></div>
          <div className="service-messages" ref={scrollRef}>
            {messages.map((message) => <div className={`service-message ${message.role} ${message.handoff ? 'is-handoff' : ''}`} key={message.id}><span className={`service-message-avatar ${message.role}`}>{message.role === 'assistant' ? (message.handoff ? <Headset size={13} /> : <Bot size={13} />) : <UserRound size={13} />}</span><div className="service-message-body"><span className="service-message-author">{message.role === 'assistant' ? 'Support assistant' : 'You'}</span><div className="service-message-bubble">{message.text}</div>{message.steps?.length > 0 && <div className="service-answer-steps"><strong>Do this:</strong>{message.steps.map((step, index) => <div key={step}><span>{index + 1}</span>{step}</div>)}</div>}{message.source && <span className="service-answer-source"><FileText size={11} /> From: {message.source}</span>}</div></div>)}
            {typing && <div className="service-message assistant"><span className="service-message-avatar assistant"><Bot size={13} /></span><div className="service-message-body"><span className="service-message-author">Support assistant</span><div className="service-typing"><i /><i /><i /></div></div></div>}
          </div>
          <div className="service-chat-bottom">
            <div className={`service-suggestions ${hint(0)}`}><span>COMMON PROBLEMS · TAP ONE</span>{suggested.map((question) => <button key={question} onClick={() => ask(question)} disabled={typing}>{question}</button>)}</div>
            <form className="service-chat-compose" onSubmit={(event) => { event.preventDefault(); ask(input) }}><input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Or type your problem here…" aria-label="Describe a machine problem" /><button type="submit" disabled={!input.trim() || typing} aria-label="Send"><Send size={15} /></button></form>
            <div className="service-chat-footer"><span>Still stuck? A person can help.</span><button className={`service-tech-button ${hint(2)}`} onClick={callTechnician} disabled={handoff}><Headset size={14} /> {handoff ? 'Technician requested' : 'Call a technician'} {!handoff && <ArrowRight size={13} />}</button></div>
          </div>
        </section>
      </div>
    </div>
  )
}
