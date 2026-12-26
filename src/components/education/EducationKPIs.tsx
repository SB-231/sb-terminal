import {
  Award,
  BookOpen,
  CalendarDays,
  GraduationCap,
} from 'lucide-react'

import type { LucideIcon } from 'lucide-react'

import type { QuarterData } from '../../data/educationData'

interface EducationKPIsProps {
  quarters: QuarterData[]
}

interface AcademicKPI {
  title: string
  value: string
  suffix?: string
  icon: LucideIcon
}

function EducationKPIs({
  quarters,
}: EducationKPIsProps) {

  const completedQuarters = quarters.filter(
    (quarter) => quarter.quarterlyGPA !== null
  )

  const latestQuarter =
    completedQuarters[completedQuarters.length - 1]

  const totalCredits = completedQuarters.reduce(
    (total, quarter) => total + quarter.credits,
    0
  )

  const kpis: AcademicKPI[] = [
    {
      title: 'Cumulative GPA',
      value: latestQuarter?.cumulativeGPA?.toFixed(3) ?? '—',
      suffix: '/ 4.00',
      icon: Award,
    },
    {
      title: 'Credits Earned',
      value: totalCredits.toString(),
      icon: BookOpen,
    },
    {
      title: 'Completed Quarters',
      value: completedQuarters.length.toString(),
      icon: CalendarDays,
    },
    {
      title: 'Expected Graduation',
      value: 'Jun 2027',
      icon: GraduationCap,
    },
  ]

  return (
    <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">

      {kpis.map((kpi) => {

        const Icon = kpi.icon

        return (
          <div
            key={kpi.title}
            className="border border-[#d1d1d1] bg-white p-5"
          >

            <div className="flex items-center justify-between gap-2">

              <p className="text-sm text-slate-600">
                {kpi.title}
              </p>

              <Icon
                size={19}
                className="shrink-0 text-slate-400"
              />

            </div>

            <div className="mt-3 flex flex-wrap items-baseline gap-2">

              <span className="text-2xl font-bold text-slate-900 md:text-3xl">
                {kpi.value}
              </span>

              {kpi.suffix && (
                <span className="text-base text-slate-500">
                  {kpi.suffix}
                </span>
              )}

            </div>

          </div>
        )
      })}

    </section>
  )
}

export default EducationKPIs