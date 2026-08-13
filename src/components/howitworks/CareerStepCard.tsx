import { ArrowUpRight, FolderGit2, Users } from 'lucide-react'
import { AreaChart } from '../ui/AreaChart'

export function CareerStepCard() {
  return (
    <div className="rounded-xl border border-border bg-white p-5 shadow-card">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-semibold text-foreground">Earnings</p>
          <p className="text-xs text-muted">From growth partner &amp; rewards</p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-md bg-success-soft px-2 py-1 text-[11px] font-semibold text-success">
          <ArrowUpRight className="h-3 w-3" /> +24%
        </span>
      </div>

      <div className="relative mt-4">
        {/* peak tooltip */}
        <div className="absolute left-1/2 top-0 z-10 -translate-x-1/2 rounded-md bg-foreground px-2 py-1 text-[11px] font-semibold text-white">
          $6,582.00
        </div>
        <div className="pt-7">
          <AreaChart
            id="career-earn"
            height={120}
            data={[30, 34, 40, 52, 66, 78, 84, 78, 66, 54, 48, 52, 60]}
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-border bg-surface/40 p-3.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-soft text-accent">
            <FolderGit2 className="h-4 w-4" />
          </span>
          <p className="mt-2 text-xs text-muted">Portfolio</p>
          <p className="text-lg font-semibold tracking-tight text-foreground">8 projects</p>
        </div>
        <div className="rounded-xl border border-border bg-surface/40 p-3.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-success-soft text-success">
            <Users className="h-4 w-4" />
          </span>
          <p className="mt-2 text-xs text-muted">Growth Partner</p>
          <p className="text-lg font-semibold tracking-tight text-foreground">$8,850.00</p>
        </div>
      </div>
    </div>
  )
}
