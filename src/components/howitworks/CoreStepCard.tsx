import { ProgressBar } from '../ui/ProgressBar'

const rows = [
  { label: 'Reading data', state: 'Done' },
  { label: 'Framing the problem', state: 'Done' },
  { label: 'Structuring analysis', state: 'In progress' },
  { label: 'Present your recommendation', state: '' },
]

export function CoreStepCard() {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-white shadow-card">
      <div className="flex items-center justify-between border-b border-border bg-surface/50 px-6 py-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-muted">Core Program</p>
          <p className="text-md font-semibold text-foreground">Analytical foundations</p>
        </div>
        <span className="text-2xl font-semibold tracking-tight text-foreground">68%</span>
      </div>
      <div className="px-6 pt-5">
        <ProgressBar value={68} color="foreground" />
      </div>
      <ul className="p-6 pt-5">
        {rows.map((r) => {
          const done = r.state === 'Done'
          const progress = r.state === 'In progress'
          return (
            <li
              key={r.label}
              className="flex items-center justify-between border-b border-border/60 py-3 last:border-0"
            >
              <div className="flex items-center gap-3">
                <span
                  className={
                    'flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold ' +
                    (done
                      ? 'bg-success text-white'
                      : progress
                        ? 'bg-accent text-white'
                        : 'border border-border bg-white text-muted-2')
                  }
                >
                  {done ? '✓' : ''}
                </span>
                <span className="text-sm text-foreground/80">{r.label}</span>
              </div>
              {r.state && (
                <span
                  className={
                    'rounded-md px-2.5 py-1 text-xs font-semibold ' +
                    (done ? 'text-success' : 'bg-foreground text-white')
                  }
                >
                  {r.state}
                </span>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
