import { Check, RotateCcw } from 'lucide-react'

/**
 * A short "try this" guide shown above each demo.
 * steps: [{ label, hint }]  — done: array of booleans, one per step.
 * The first unfinished step is the "current" one and its hint is shown.
 */
export default function DemoGuide({ role, steps, done, onReset }) {
  const current = done.findIndex((value) => !value)
  const finished = current === -1
  const started = done.some(Boolean)

  return (
    <div className="demo-guide" aria-live="polite">
      <div className="demo-guide-top">
        <p className="demo-guide-role"><span>YOU ARE</span>{role}</p>
        {started && <button type="button" className="demo-guide-reset" onClick={onReset}><RotateCcw size={13} /> Start over</button>}
      </div>
      <ol className="demo-guide-steps">
        {steps.map((step, index) => (
          <li key={step.label} className={done[index] ? 'is-done' : index === current ? 'is-current' : ''}>
            <span className="demo-guide-num">{done[index] ? <Check size={12} strokeWidth={3} /> : index + 1}</span>
            <span>{step.label}</span>
          </li>
        ))}
      </ol>
      <p className="demo-guide-hint">
        {finished
          ? <><strong>That’s the whole idea.</strong> Click around freely, or start over to try again.</>
          : <><strong>Next:</strong> {steps[current].hint}</>}
      </p>
    </div>
  )
}
