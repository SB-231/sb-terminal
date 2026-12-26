import {
  BookOpen,
  CalendarDays,
  RotateCcw,
} from 'lucide-react'

import type { QuarterData } from '../../data/educationData'

interface QuarterlyCourseworkProps {
  quarters: QuarterData[]
  selectedQuarter: string | null
  onReset: () => void
}

function QuarterlyCoursework({
  quarters,
  selectedQuarter,
  onReset,
}: QuarterlyCourseworkProps) {

  const visibleQuarters = selectedQuarter
    ? quarters.filter(
        (quarter) => quarter.id === selectedQuarter
      )
    : [...quarters].reverse()

  const totalCourses = visibleQuarters.reduce(
    (total, quarter) => total + quarter.courses.length,
    0
  )

  return (
    <section className="flex h-full min-w-0 flex-col border border-[#d1d1d1] bg-white p-4">

      {/* Header */}

      <div className="flex items-start justify-between gap-4">

        <div>

          <h3 className="text-base font-bold text-slate-800">
            Relevant Coursework
          </h3>

          <p className="mt-1 text-sm text-slate-500">

            {selectedQuarter
              ? visibleQuarters[0]?.quarter
              : 'All Quarters'}

            {' · '}

            {totalCourses} Courses

          </p>

        </div>

        <button
          type="button"
          title="Reset selection"
          aria-label="Show all quarters"
          onClick={onReset}
          className="cursor-pointer p-2 text-slate-500 hover:bg-slate-100 hover:text-blue-600"
        >
          <RotateCcw size={17} />
        </button>

      </div>

      {/* Coursework */}

      <div className="mt-5 max-h-[410px] flex-1 space-y-5 overflow-y-auto pr-2">

        {visibleQuarters.map((quarter) => (

          <div
            key={quarter.id}
            className="border-l-4 border-[#118DFF] bg-slate-50 p-4"
          >

            {/* Quarter Header */}

            <div className="flex flex-wrap items-center justify-between gap-2">

              <div className="flex items-center gap-2">

                <CalendarDays
                  size={17}
                  className="text-blue-700"
                />

                <h4 className="text-sm font-semibold text-slate-800">
                  {quarter.quarter}
                </h4>

              </div>

              {quarter.quarterlyGPA !== null && (

                <span className="text-sm font-semibold text-[#12239E]">

                  {quarter.quarterlyGPA.toFixed(3)} GPA

                </span>

              )}

            </div>

            {/* Courses */}

            <div className="mt-4 space-y-3">

              {quarter.courses.map((course) => (

                <div
                  key={course}
                  className="flex items-start gap-3"
                >

                  <BookOpen
                    size={15}
                    className="mt-0.5 shrink-0 text-slate-400"
                  />

                  <p className="text-sm leading-5 text-slate-700">
                    {course}
                  </p>

                </div>

              ))}

            </div>

          </div>

        ))}

      </div>

    </section>
  )
}

export default QuarterlyCoursework