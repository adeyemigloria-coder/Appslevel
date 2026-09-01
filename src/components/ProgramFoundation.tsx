import { motion } from 'framer-motion'
import { TrendingUp, DollarSign, LayoutGrid, Lock, ArrowUpRight } from 'lucide-react'
import { SectionHeading, Accent } from './ui/SectionHeading'
import { AreaChart } from './ui/AreaChart'
import { CountUp } from './ui/CountUp'
import { fadeUp, stagger, viewportReveal } from '../lib/motion'
import { cn } from '../lib/cn'

/* ---- Mini Core Program card ---- */
function MiniCoreCard() {
  return (
    <div className="rounded-lg border border-border bg-white p-4">
      <div className="flex items-start justify-between">
        <p className="text-sm font-semibold leading-tight text-foreground">
          Core
          <br />
          Program
        </p>
        <span className="inline-flex items-center rounded-md bg-[#fff3e6] px-2 py-1 text-[11px] font-semibold text-[#c2791b]">
        Start here
        </span>
      </div>
      <p className="mt-3 text-xs font-medium text-foreground/80">Decision-Making with Data</p>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-2">
        <motion.div
          className="h-full rounded-full bg-accent"
          initial={{ width: 0 }}
          whileInView={{ width: '67%' }}
          viewport={{ once: false, amount: 0.6 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
      <p className="mt-1.5 text-[11px] text-muted">6 / 9 modules</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {['Practical exercises', 'Quizzes'].map((t) => (
          <span
            key={t}
            className="rounded-md bg-surface px-2 py-1 text-[11px] font-medium text-muted ring-1 ring-border"
          >
            {t}
          </span>
        ))}
      </div>
      <span className="mt-2 inline-block rounded-md bg-accent-soft px-2 py-1 text-[11px] font-semibold text-accent">
        67% complete
      </span>
    </div>
  )
}

/* ---- Specialization track rows ---- */
const tracks = [
  { title: 'Growth Analyst', meta: '6 modules · projects', icon: TrendingUp, status: 'unlocked' as const },
  { title: 'Monetization Analyst', meta: 'Complete core to unlock', icon: DollarSign, status: 'locked' as const },
  { title: 'Product Analyst', meta: 'Complete core to unlock', icon: LayoutGrid, status: 'locked' as const },
]

function TrackRows() {
  return (
    <div className="space-y-2.5">
      {tracks.map((t) => {
        const unlocked = t.status === 'unlocked'
        return (
          <div
            key={t.title}
            className={cn(
              'flex items-center gap-3 rounded-lg border px-3.5 py-3',
              unlocked
                ? 'border-accent bg-white shadow-sm ring-1 ring-accent/20'
                : 'border-border bg-white',
            )}
          >
            <span
              className={cn(
                'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg',
                unlocked ? 'bg-accent text-white' : 'bg-surface-2 text-muted-2',
              )}
            >
              <t.icon className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className={cn('text-sm font-semibold', unlocked ? 'text-foreground' : 'text-muted')}>
                {t.title}
              </p>
              <p className="text-[11px] text-muted-2">{t.meta}</p>
            </div>
            {unlocked ? (
              <span className="text-[11px] font-semibold text-accent">Unlocked</span>
            ) : (
              <Lock className="h-4 w-4 text-muted-2" />
            )}
          </div>
        )
      })}
    </div>
  )
}

/* ---- Growth Partner earnings ----
   Anchored to the bottom of the right frame: top corners rounded, the bottom
   bleeds past the frame edge so its corners are clipped (see the reference). */
function EarningsCard() {
  return (
    <div className="relative mt-6 min-h-[240px] flex-1">
      <div className="absolute inset-x-0 top-0 -bottom-6 flex flex-col overflow-hidden rounded-t-xl border border-b-0 border-border bg-white px-5 pt-5 shadow-card">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent-soft text-accent">
              <TrendingUp className="h-4 w-4" />
            </span>
            <p className="text-sm font-semibold text-foreground">Growth Partner earnings</p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-md bg-success-soft px-2 py-1 text-[11px] font-semibold text-success">
            <ArrowUpRight className="h-3 w-3" /> +18% MoM
          </span>
        </div>
        <div className="mt-4 flex items-end gap-2">
          <p className="text-3xl font-semibold tracking-tight text-foreground">$1,240</p>
          <span className="mb-1 text-xs text-muted">Earned</span>
        </div>
        {/* Chart fills the remaining height and runs off the clipped bottom edge. */}
        <div className="relative mt-4 min-h-[140px] flex-1">
          <AreaChart
            id="gp-foundation"
            height="100%"
            data={[24, 30, 26, 40, 46, 40, 56, 66, 58, 76, 84, 78, 92]}
            ghost={[18, 22, 20, 30, 34, 30, 42, 48, 44, 58, 62, 58, 70]}
          />
        </div>
      </div>
    </div>
  )
}

/* ---- Metrics ---- */
const metrics = [
  {
    value: 15,
    suffix: '+',
    label: (
      <>
        Practical Real-World
        <br />
        Data Sets
      </>
    ),
  },
  { value: 6, label: 'Modules in Decision Making with Data' },
  { value: 160, suffix: '+', label: 'Practise questions to real-world scenarios' },
  { value: 10, suffix: '+', label: 'Interactive Decision Room Challenges' },
]

export function ProgramFoundation() {
  return (
    <section id="programs" className="py-20 sm:py-24 lg:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Prerequisites Required"
          title={
            <>
              Build the <Accent>Foundation</Accent>.
              <br /> Learn to Think Like an <Accent>Analyst</Accent>
            </>
          }
          description="Complete the Core Program to unlock analyst specializations, access real-world opportunities, and build experience you can showcase on your resume."
        />

        {/* Bento grid */}
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportReveal}
          className="mt-14 grid gap-4 lg:grid-cols-2"
        >
          {/* Left column */}
          <div className="grid gap-4">
            {/* Master the fundamentals */}
            <motion.div
              variants={fadeUp}
              className="grid items-center gap-5 rounded-xl border border-border bg-surface/50 p-6 sm:grid-cols-2"
            >
              <div>
                <h3 className="text-xl font-semibold tracking-tight text-foreground">
                Start with Decision Making with Data
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Start with modules of Decision Making with Data, the core skills every analytics
                  role runs on.
                </p>
              </div>
              <MiniCoreCard />
            </motion.div>

            {/* Specialize */}
            <motion.div
              variants={fadeUp}
              className="grid items-center gap-5 rounded-xl border border-border bg-surface/50 p-6 sm:grid-cols-2"
            >
              <div>
                <h3 className="text-xl font-semibold tracking-tight text-foreground">
                  Build your path to specialization
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Complete the core, then go deeper into the analytics path that fits you.
                </p>
              </div>
              <TrackRows />
            </motion.div>
          </div>

          {/* Right column */}
          <motion.div
            variants={fadeUp}
            className="relative flex flex-col overflow-hidden rounded-xl border border-border bg-surface/50 p-6"
          >
            <h3 className="text-xl font-semibold tracking-tight text-foreground">
              Analyze real data. Connect. Earn.
            </h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
            Work with your own data, connect with real businesses, and earn through the 
            Growth Partner Program — building practical experience you can showcase on your resume.
            </p>
            <EarningsCard />
          </motion.div>
        </motion.div>

        {/* Metrics strip */}
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportReveal}
          className="mt-4 grid grid-cols-2 gap-y-8 rounded-xl border border-border bg-surface/50 p-8 lg:grid-cols-4"
        >
          {metrics.map((m, i) => (
            <motion.div key={i} variants={fadeUp} className="lg:border-r lg:border-border lg:last:border-0 lg:pl-8 lg:pr-8 lg:first:pl-0">
              <p className="text-[40px] font-medium tracking-tight text-foreground">
                <CountUp value={m.value} suffix={m.suffix} />
              </p>
              <p className="mt-3 max-w-[13rem] text-sm text-muted">{m.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
