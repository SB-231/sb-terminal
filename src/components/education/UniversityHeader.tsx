import { useState } from 'react'

import {
  GraduationCap,
  MapPin,
  CalendarDays,
  CircleCheck,
  BookOpen,
} from 'lucide-react'

import type { University } from '../../data/educationData'

interface UniversityHeaderProps {
  university: University
}

function UniversityHeader({
  university,
}: UniversityHeaderProps) {

  const [logoError, setLogoError] = useState(false)

  const isGraduated = university.status === 'Graduated'

  return (
    <section className="border border-[#d1d1d1] bg-white p-5">

      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">

        <div className="flex items-center gap-5">

          {/* University Logo */}

          <div className="flex h-20 w-20 shrink-0 items-center justify-center">

            {!logoError ? (

              <img
                src={university.logo}
                alt={`${university.name} logo`}
                className="h-full w-full object-contain"
                onError={() => setLogoError(true)}
              />

            ) : (

              <div className="flex h-full w-full items-center justify-center bg-blue-50">

                <GraduationCap
                  size={40}
                  className="text-blue-800"
                />

              </div>

            )}

          </div>

          {/* University Information */}

          <div>

            <h2 className="text-xl font-bold text-slate-900 md:text-2xl">
              {university.name}
            </h2>

            <p className="mt-1 text-base font-medium text-slate-700">
              {university.degree}
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">

              <div className="flex items-center gap-2 text-sm text-slate-600">

                <MapPin size={16} />

                <span>{university.location}</span>

              </div>

              <div className="flex items-center gap-2 text-sm text-slate-600">

                <CalendarDays size={16} />

                <span>
                  {university.startDate} – {university.endDate}
                </span>

              </div>

            </div>

          </div>

        </div>

        {/* Degree Status */}

        <div
          className={`
            flex w-fit items-center gap-2 border px-4 py-2
            text-sm font-medium
            ${
              isGraduated
                ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                : 'border-blue-200 bg-blue-50 text-blue-700'
            }
          `}
        >

          {isGraduated ? (
            <CircleCheck size={17} />
          ) : (
            <BookOpen size={17} />
          )}

          {university.status}

        </div>

      </div>

    </section>
  )
}

export default UniversityHeader