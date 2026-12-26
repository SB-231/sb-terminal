import { useState } from 'react'

import {
  BriefcaseBusiness,
  CalendarDays,
  Building2,
  ChevronDown,
  ChevronUp,
  Code2,
  ListChecks,
} from 'lucide-react'

import type {
  ExperienceRoleData,
} from '../../data/experienceData'

interface ExperienceRoleProps {
  role: ExperienceRoleData
  defaultExpanded?: boolean
}

function ExperienceRole({
  role,
  defaultExpanded = false,
}: ExperienceRoleProps) {

  const [isExpanded, setIsExpanded] =
    useState(defaultExpanded)

  return (
    <article className="border border-[#d1d1d1] bg-white">

      {/* Role Header */}

      <button
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        aria-expanded={isExpanded}
        aria-controls={`${role.id}-details`}
        className={`
          flex w-full cursor-pointer items-center
          justify-between gap-4 border-l-4
          p-5 text-left
          ${
            isExpanded
              ? 'border-l-[#118DFF] bg-blue-50/50'
              : 'border-l-transparent hover:bg-slate-50'
          }
        `}
      >

        <div>

          {/* Job Title */}

          <h3 className="text-lg font-semibold text-slate-900">
            {role.title}
          </h3>

          {/* Department */}

          {role.department && (

            <div className="mt-2 flex items-center gap-2 text-sm text-slate-700">

              <Building2 size={16} />

              <span>{role.department}</span>

            </div>

          )}

          {/* Employment Information */}

          <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">

            <div className="flex items-center gap-2 text-sm text-slate-600">

              <CalendarDays size={16} />

              <span>
                {role.startDate} – {role.endDate}
              </span>

            </div>

            <div className="flex items-center gap-2 text-sm text-slate-600">

              <BriefcaseBusiness size={16} />

              <span>{role.employmentType}</span>

            </div>

          </div>

        </div>

        {/* Expand / Collapse */}

        <div className="shrink-0 text-slate-500">

          {isExpanded ? (
            <ChevronUp size={22} />
          ) : (
            <ChevronDown size={22} />
          )}

        </div>

      </button>

      {/* Expanded Details */}

      <div
        id={`${role.id}-details`}
        hidden={!isExpanded}
        className="border-t border-slate-200 px-6 py-5"
      >

        {/* Contributions */}

        <div>

          <div className="flex items-center gap-2">

            <ListChecks
              size={19}
              className="text-[#12239E]"
            />

            <h4 className="text-sm font-semibold text-slate-800">
              Responsibilities & Contributions
            </h4>

          </div>

          <ul className="mt-4 list-disc space-y-3 pl-6">

            {role.responsibilities.map((responsibility) => (

              <li
                key={responsibility}
                className="pl-1 text-sm leading-6 text-slate-700 marker:text-slate-400"
              >
                {responsibility}
              </li>

            ))}

          </ul>

        </div>

        {/* Technologies and Skills */}

        <div className="mt-6 border-t border-slate-200 pt-5">

          <div className="flex items-center gap-2">

            <Code2
              size={19}
              className="text-[#12239E]"
            />

            <h4 className="text-sm font-semibold text-slate-800">
              Technologies & Skills
            </h4>

          </div>

          <div className="mt-4 flex flex-wrap gap-2">

            {role.technologies.map((technology) => (

              <span
                key={technology}
                className="
                  border border-blue-200
                  bg-blue-50
                  px-3 py-2
                  text-sm font-medium
                  text-[#12239E]
                "
              >
                {technology}
              </span>

            ))}

          </div>

        </div>

      </div>

    </article>
  )
}

export default ExperienceRole