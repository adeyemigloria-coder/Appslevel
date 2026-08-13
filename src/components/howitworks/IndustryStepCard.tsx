import { ProgressBar } from '../ui/ProgressBar'

const filters = ['Fintech', 'Health', 'E-commerce', 'Sports']
const tags = ['SQL', 'Dashboards', 'Forecasting']

export function IndustryStepCard() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {filters.map((f, i) => (
          <span
            key={f}
            className={
              'rounded-full px-3.5 py-1.5 text-xs font-semibold ' +
              (i === 0
                ? 'bg-foreground text-white'
                : 'border border-border bg-white text-muted')
            }
          >
            {f}
          </span>
        ))}
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-white shadow-card">
        <div className="border-b border-border bg-surface/50 px-6 py-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-foreground">
                Fintech Analytics
              </h3>
              <p className="mt-0.5 text-sm text-muted">Risk, fraud &amp; growth metrics</p>
            </div>
            <span className="rounded-full bg-success-soft px-3 py-1 text-xs font-semibold text-success">
              Enrolled
            </span>
          </div>
        </div>
        <div className="p-6">
          <div className="flex flex-wrap gap-2">
            {tags.map((t) => (
              <span
                key={t}
                className="rounded-lg border border-border bg-surface/50 px-2.5 py-1 text-xs font-medium text-foreground/80"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between text-sm">
            <span className="text-muted">Track progress · 6 weeks</span>
            <span className="font-semibold text-foreground">40%</span>
          </div>
          <ProgressBar value={40} color="accent" className="mt-3" />
        </div>
      </div>
    </div>
  )
}
