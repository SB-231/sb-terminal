import {
  GraduationCap,
  Award,
  BookOpen,
  CalendarClock,
} from 'lucide-react'

import { academicData } from '../../data/academicData'

interface AcademicDetailsProps {
  roleId: number
}

function AcademicDetails({ roleId }: AcademicDetailsProps) {

  const academics = academicData[roleId]

  if (!academics) return null

  return (
    <div className="mt-5">

      {/* Academic Information */}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

        {/* GPA */}

        <div className="border border-gray-200 bg-white p-4">

          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Award size={16} />

            {academics.gradeType}
          </div>

          <div className="mt-2 flex items-baseline gap-1">

            <span className="text-2xl font-semibold text-[#12239E]">
              {academics.grade}
            </span>

            <span className="text-sm text-gray-500">
              / {academics.gradeScale}
            </span>

          </div>

        </div>

        {/* Academic Standing */}

        <div className="border border-gray-200 bg-white p-4">

          <div className="flex items-center gap-2 text-xs text-gray-500">

            <GraduationCap size={16} />

            Academic Standing

          </div>

          <p className="mt-2 text-lg font-semibold text-slate-800">
            {academics.academicStanding}
          </p>

        </div>

        {/* Degree Status */}

        <div className="border border-gray-200 bg-white p-4">

          <div className="flex items-center gap-2 text-xs text-gray-500">

            <BookOpen size={16} />

            Degree Status

          </div>

          <p className="mt-2 text-lg font-semibold text-slate-800">
            {academics.status}
          </p>

        </div>

      </div>

      {/* Completed Coursework */}

      <div className="mt-5">

        <div className="mb-3 flex items-center gap-2">

          <BookOpen
            size={17}
            className="text-[#12239E]"
          />

          <h4 className="text-sm font-semibold text-slate-800">
            Relevant Coursework
          </h4>

        </div>

        <div className="flex flex-wrap gap-2">

          {academics.completedCourses.map((course) => (

            <span
              key={course}
              className="
                border border-blue-200
                bg-blue-50
                px-3 py-1.5
                text-xs font-medium
                text-[#12239E]
              "
            >
              {course}
            </span>

          ))}

        </div>

      </div>

      {/* Registered Coursework */}

      {academics.registeredCourses &&
        academics.registeredCourses.length > 0 && (

          <div className="mt-5">

            <div className="mb-3 flex items-center gap-2">

              <CalendarClock
                size={17}
                className="text-slate-600"
              />

              <h4 className="text-sm font-semibold text-slate-800">
                Registered Coursework — Winter 2027
              </h4>

            </div>

            <div className="flex flex-wrap gap-2">

              {academics.registeredCourses.map((course) => (

                <span
                  key={course}
                  className="
                    border border-dashed border-slate-400
                    bg-white
                    px-3 py-1.5
                    text-xs font-medium
                    text-slate-600
                  "
                >
                  {course}
                </span>

              ))}

            </div>

          </div>
        )}

    </div>
  )
}

export default AcademicDetails