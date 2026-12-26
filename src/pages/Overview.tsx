import JourneyGantt from '../components/charts/JourneyGantt'
import TechnologyTreemap from '../components/charts/TechnologyTreemap'
import CertificateCarousel from '../components/dashboard/CertificateCarousel'

import { ArrowUpRight } from 'lucide-react'

const kpis = [
  {
    title: 'Professional Experience',
    value: '2+ Years',
    target: 'Experience',
  },
  {
    title: 'Education',
    value: 'MS in CS',
    target: 'Education',
  },
  {
    title: 'Graduate GPA',
    value: '3.933',
    target: 'Education',
  },
  {
    title: 'Expected Graduation',
    value: 'Jun 2027',
    target: 'Education',
  },
]

// interface VisualContainerProps {
//   title: string
//   subtitle: string
//   className?: string
// }

// function VisualContainer({
//   title,
//   subtitle,
//   className = '',
// }: VisualContainerProps) {

//   return (
//     <div
//       className={`
//         flex flex-col border border-gray-300
//         bg-white p-4 ${className}
//       `}
//     >

//       <h3 className="text-sm font-semibold text-slate-800">
//         {title}
//       </h3>

//       <p className="mt-1 text-xs text-gray-500">
//         {subtitle}
//       </p>

//       <div className="mt-4 flex flex-1 items-center justify-center border border-dashed border-gray-300 bg-gray-50">

//         <span className="text-xs text-gray-400">
//           Visualization Area
//         </span>

//       </div>

//     </div>
//   )
// }

interface OverviewProps {
  onNavigate: (page: string) => void
}

function Overview({ onNavigate }: OverviewProps) {

  // Handle KPI Navigation

  function handleKPIClick(target: string) {

    onNavigate(target)

    window.scrollTo({
      top: 0,
      behavior: 'instant',
    })
  }

  return (
    <div className="space-y-4">

      {/* ========================================== */}
      {/* KPI CARDS                                 */}
      {/* ========================================== */}

      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">

        {kpis.map((kpi) => (

          <button
            key={kpi.title}
            type="button"
            onClick={() => handleKPIClick(kpi.target)}
            title={`Go to ${kpi.target}`}
            className="
              group relative cursor-pointer
              border border-gray-300
              bg-white px-5 py-4
              text-left
              transition-all duration-200
              hover:border-[#118DFF]
              hover:bg-blue-50/40
              hover:shadow-sm
              focus-visible:outline-2
              focus-visible:outline-[#118DFF]
            "
          >

            {/* KPI Title */}

            <span className="flex items-center justify-between gap-2">

              <span className="text-xs font-medium text-gray-500 transition-colors group-hover:text-[#0969C3]">
                {kpi.title}
              </span>

              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="
                  shrink-0
                  text-[#118DFF]
                  opacity-0
                  transition-opacity
                  duration-200
                  group-hover:opacity-100
                  group-focus-visible:opacity-100
                "
              />

            </span>

            {/* KPI Value */}

            <span
              className="
                mt-2 block
                text-3xl font-semibold
                text-slate-900
                transition-colors
                group-hover:text-[#0969C3]
              "
            >
              {kpi.value}
            </span>

          </button>

        ))}

      </section>

      {/* ========================================== */}
      {/* FIRST VISUALIZATION ROW                   */}
      {/* ========================================== */}

      <section className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12">

        {/* Professional & Academic Journey */}

        <div className="flex min-w-0 flex-col lg:col-span-8 *:flex-1">

          <JourneyGantt />

        </div>

        {/* Technical Skills Treemap */}

        <div className="flex min-w-0 flex-col lg:col-span-4 *:flex-1">

          <TechnologyTreemap />

        </div>

      </section>

      {/* ========================================== */}
      {/* CERTIFICATIONS                            */}
      {/* ========================================== */}

      <CertificateCarousel />

      {/* ========================================== */}
      {/* SECOND VISUALIZATION ROW                  */}
      {/* ========================================== */}

      {/* <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">

        <VisualContainer
          title="Project Distribution"
          subtitle="Projects categorized by domain"
          className="min-h-64 lg:col-span-4"
        />

        <VisualContainer
          title="Technical Skills Matrix"
          subtitle="Technologies mapped to professional work"
          className="min-h-64 lg:col-span-4"
        />

        <VisualContainer
          title="Geographical Overview"
          subtitle="Academic and professional locations"
          className="min-h-64 lg:col-span-4"
        />

      </section> */}

      {/* ========================================== */}
      {/* DETAILED INFORMATION TABLE                */}
      {/* ========================================== */}

      {/* <section>

        <VisualContainer
          title="Professional & Project Details"
          subtitle="Detailed information based on selected filters"
          className="min-h-56"
        />

      </section> */}

    </div>
  )
}

export default Overview