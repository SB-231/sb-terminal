import {
  Award,
  GraduationCap,
  CalendarDays,
  CircleCheck,
} from 'lucide-react'

function UndergraduateKPIs() {

  const kpis = [
    {
      title: 'CGPA',
      value: '8.00',
      suffix: '/ 10.00',
      icon: Award,
    },
    {
      title: 'Academic Standing',
      value: 'First Division',
      icon: GraduationCap,
    },
    {
      title: 'Program Duration',
      value: '4 Years',
      icon: CalendarDays,
    },
    {
      title: 'Graduation',
      value: 'Jun 2023',
      icon: CircleCheck,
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

export default UndergraduateKPIs