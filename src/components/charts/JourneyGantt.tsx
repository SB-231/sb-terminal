import { useState } from 'react'
import AcademicDetails from '../dashboard/AcademicDetails'

import {
  BriefcaseBusiness,
  GraduationCap,
  MapPin,
  CalendarDays,
  Clock3,
  X,
} from 'lucide-react'

import {
  journeyData,
  type JourneyItem,
  type JourneyRole,
} from '../../data/JourneyData'

// ======================================================
// TYPES
// ======================================================

type Category = 'All' | 'Professional' | 'Academic'

interface SelectedRole {
  organization: JourneyItem
  role: JourneyRole
}

// ======================================================
// CONFIGURATION
// ======================================================

const categories: Category[] = [
  'All',
  'Professional',
  'Academic',
]

const colors = {
  Professional: '#118DFF',
  Academic: '#12239E',
}

const startYear = 2019

// ======================================================
// DATE FORMATTING
// ======================================================

function parseDate(value: string) {
  return new Date(`${value}T00:00:00`)
}

function formatDate(value: string | null) {
  if (!value) return 'Present'

  return parseDate(value).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  })
}

// ======================================================
// DURATION CALCULATION
// ======================================================

function calculateDuration(
  startDate: string,
  endDate: string | null,
  includeEndMonth: boolean = false,
) {
  const start = parseDate(startDate)
  const today = new Date()

  const end = endDate
    ? new Date(
        Math.min(
          parseDate(endDate).getTime(),
          today.getTime(),
        ),
      )
    : today

  const isCompleted =
    endDate !== null && parseDate(endDate) <= today

  const totalMonths = Math.max(
    0,
    (end.getFullYear() - start.getFullYear()) * 12 +
      end.getMonth() -
      start.getMonth() +
      (includeEndMonth && isCompleted ? 1 : 0),
  )

  const years = Math.floor(totalMonths / 12)
  const months = totalMonths % 12

  const result: string[] = []

  if (years > 0) {
    result.push(`${years} yr${years > 1 ? 's' : ''}`)
  }

  if (months > 0) {
    result.push(`${months} mo${months > 1 ? 's' : ''}`)
  }

  return result.join(' ') || 'Less than 1 mo'
}

// ======================================================
// MAIN COMPONENT
// ======================================================

function JourneyGantt() {
  const [activeFilter, setActiveFilter] =
    useState<Category>('All')

  const [selectedItem, setSelectedItem] =
    useState<SelectedRole | null>(null)

  const [hoveredRole, setHoveredRole] =
    useState<number | null>(null)

  const today = new Date()

  const endYear = Math.max(2027, today.getFullYear())

  const years = Array.from(
    { length: endYear - startYear + 1 },
    (_, index) => startYear + index,
  )

  const timelineStart = new Date(startYear, 0, 1)

  const timelineEnd = new Date(endYear + 1, 0, 1)

  const timelineDuration =
    timelineEnd.getTime() - timelineStart.getTime()

  const getPosition = (date: Date) => {
    return (
      ((date.getTime() - timelineStart.getTime()) /
        timelineDuration) *
      100
    )
  }

  const todayPosition = getPosition(today)

  const filteredData = journeyData.filter(
    (item) =>
      activeFilter === 'All' ||
      item.category === activeFilter,
  )

  const handleSelection = (
    organization: JourneyItem,
    role: JourneyRole,
  ) => {
    setSelectedItem((previous) =>
      previous?.role.id === role.id
        ? null
        : { organization, role },
    )

    setHoveredRole(null)
  }

  return (
    <section className="min-w-0 border border-gray-300 bg-white p-4">

      {/* ==================================================
          CHART HEADER
      ================================================== */}

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

        <h2 className="text-sm font-semibold text-slate-800">
          Professional & Academic Journey
        </h2>

        <div className="flex border border-gray-300">

          {categories.map((category) => (
            <button
              key={category}
              aria-pressed={activeFilter === category}
              onClick={() => {
                setActiveFilter(category)
                setSelectedItem(null)
                setHoveredRole(null)
              }}
              className={`
                px-3 py-1.5 text-xs font-medium
                ${
                  activeFilter === category
                    ? 'bg-[#118DFF] text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }
              `}
            >
              {category}
            </button>
          ))}

        </div>
      </div>

      {/* ==================================================
          CHART LEGEND
      ================================================== */}

      <div className="mb-5 flex flex-wrap items-center gap-5">

        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#118DFF]" />

          <span className="text-xs text-gray-600">
            Professional
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#76BFFF]" />

          <span className="text-xs text-gray-600">
            Internship
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#12239E]" />

          <span className="text-xs text-gray-600">
            Academic
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="h-3 border-l-2 border-dashed border-red-500" />

          <span className="text-xs text-gray-600">
            Today
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="h-2.5 w-4 border border-dashed border-[#12239E] bg-blue-100" />

          <span className="text-xs text-gray-600">
            Expected
          </span>
        </div>

      </div>

      {/* ==================================================
          GANTT CHART
      ================================================== */}

      <div className="overflow-x-auto">

        <div className="min-w-[680px]">

          {/* Year Axis */}

          <div className="grid grid-cols-[200px_1fr]">

            <div className="pb-3 text-xs font-semibold text-gray-500">
              Organization
            </div>

            <div className="relative h-8">

              {years.map((year) => (
                <div
                  key={year}
                  className="absolute text-center text-xs font-medium text-gray-500"
                  style={{
                    left: `${getPosition(
                      new Date(year, 0, 1),
                    )}%`,
                    width: `${
                      getPosition(new Date(year + 1, 0, 1)) -
                      getPosition(new Date(year, 0, 1))
                    }%`,
                  }}
                >
                  {year}
                </div>
              ))}

            </div>
          </div>

          {/* Organization Rows */}

          {filteredData.map((item, index) => {

            const isOrganizationSelected =
              selectedItem?.organization.id === item.id

            return (
              <div
                key={item.id}
                className={`
                  grid grid-cols-[200px_1fr]
                  border-t border-gray-100
                  ${
                    isOrganizationSelected
                      ? 'bg-blue-50'
                      : 'hover:bg-gray-50'
                  }
                `}
              >

                {/* Organization Name */}

                <button
                  onClick={() =>
                    handleSelection(
                      item,
                      item.roles[item.roles.length - 1],
                    )
                  }
                  className="flex items-center gap-2 py-3 pr-2 text-left"
                >

                  {item.category === 'Professional' ? (
                    <BriefcaseBusiness
                      size={16}
                      color={colors.Professional}
                      className="shrink-0"
                    />
                  ) : (
                    <GraduationCap
                      size={17}
                      color={colors.Academic}
                      className="shrink-0"
                    />
                  )}

                  <span className="text-xs font-medium text-slate-700">
                    {item.organization}
                  </span>

                </button>

                {/* Timeline Plot Area */}

                <div className="relative min-h-12">

                  {/* Vertical Gridlines */}

                  {years.map((year) => (
                    <div
                      key={year}
                      className="pointer-events-none absolute inset-y-0 border-l border-gray-200"
                      style={{
                        left: `${getPosition(
                          new Date(year, 0, 1),
                        )}%`,
                      }}
                    />
                  ))}

                  {/* Multiple Roles Within One Organization */}

                  {item.roles.map((role, roleIndex) => {

                    const start = parseDate(role.startDate)

                    const end = role.endDate
                      ? parseDate(role.endDate)
                      : today

                    const left = getPosition(start)

                    const right = getPosition(end)

                    const width = Math.max(
                      right - left,
                      0.5,
                    )

                    const isFuture = end > today

                    const completedWidth = isFuture
                      ? Math.max(0, todayPosition - left)
                      : width

                    const color =
                      role.color ?? colors[item.category]

                    const isSelected =
                      selectedItem?.role.id === role.id

                    const isHovered =
                      hoveredRole === role.id

                    const isFirstRole = roleIndex === 0

                    const isLastRole =
                      roleIndex === item.roles.length - 1

                    return (
                      <div key={role.id}>

                        {/* Expected Duration */}

                        {isFuture && (
                          <div
                            className="absolute top-1/2 h-5 -translate-y-1/2 rounded-sm border border-dashed"
                            style={{
                              left: `${left}%`,
                              width: `${width}%`,
                              borderColor: color,
                              backgroundColor: `${color}20`,
                            }}
                          />
                        )}

                        {/* Individual Role Bar */}

                        <button
                          aria-label={`${item.organization} - ${role.position}`}
                          aria-expanded={isSelected}
                          onMouseEnter={() =>
                            setHoveredRole(role.id)
                          }
                          onMouseLeave={() =>
                            setHoveredRole(null)
                          }
                          onFocus={() =>
                            setHoveredRole(role.id)
                          }
                          onBlur={() =>
                            setHoveredRole(null)
                          }
                          onClick={() =>
                            handleSelection(item, role)
                          }
                          className={`
                            absolute top-1/2 z-10 h-5
                            -translate-y-1/2
                            hover:brightness-90
                            ${isFirstRole ? 'rounded-l-sm' : ''}
                            ${isLastRole ? 'rounded-r-sm' : ''}
                            ${
                              isSelected
                                ? 'ring-2 ring-slate-400 ring-offset-2'
                                : ''
                            }
                          `}
                          style={{
                            left: `${left}%`,
                            width: `${completedWidth}%`,
                            backgroundColor: color,
                          }}
                        />

                        {/* ================================
                            HOVER TOOLTIP
                        ================================ */}

                        {isHovered && (
                          <div
                            className={`
                              pointer-events-none absolute z-30
                              w-60 rounded-md bg-slate-900
                              p-3 text-white shadow-lg
                              ${
                                index < filteredData.length / 2
                                  ? 'top-9'
                                  : 'bottom-9'
                              }
                            `}
                            style={{
                              left: `clamp(0px, ${
                                left + completedWidth / 2
                              }% - 7.5rem, 100% - 15rem)`,
                            }}
                          >

                            <p className="text-xs font-semibold">
                              {role.position}
                            </p>

                            <p className="mt-1 text-xs text-gray-300">
                              {item.organization}
                            </p>

                            {role.employmentType && (
                              <p className="mt-1 text-xs text-blue-300">
                                {role.employmentType}
                              </p>
                            )}

                            <p className="mt-2 text-xs">
                              {formatDate(role.startDate)}
                              {' – '}
                              {formatDate(role.endDate)}
                              {isFuture && ' (Expected)'}
                            </p>

                            <p className="mt-1 text-xs font-medium text-blue-300">
                              {calculateDuration(
                                role.startDate,
                                role.endDate,
                                role.includeEndMonth,
                              )}

                              {isFuture && ' to date'}
                            </p>

                          </div>
                        )}

                      </div>
                    )
                  })}

                  {/* Today Reference Line */}

                  <div
                    className="pointer-events-none absolute inset-y-0 z-20 border-l-2 border-dashed border-red-500"
                    style={{
                      left: `${todayPosition}%`,
                    }}
                  />

                </div>
              </div>
            )
          })}

        </div>
      </div>

      {/* ==================================================
          SELECTED EXPERIENCE DETAILS
      ================================================== */}

      {selectedItem && (
        <div
          className="mt-4 border-l-4 bg-slate-50 p-4"
          style={{
            borderColor:
              selectedItem.role.color ??
              colors[selectedItem.organization.category],
          }}
        >

          {/* Position and Organization */}

          <div className="flex items-start justify-between gap-4">

            <div>

              <h3 className="text-sm font-semibold text-slate-900">
                {selectedItem.role.position}
              </h3>

              <p className="mt-1 text-sm text-slate-600">
                {selectedItem.organization.organization}
              </p>

            </div>

            <button
              aria-label="Close details"
              onClick={() => setSelectedItem(null)}
              className="text-gray-500 hover:text-black"
            >
              <X size={17} />
            </button>

          </div>

          {/* Date, Location and Duration */}

          <div className="mt-3 flex flex-wrap gap-5 text-xs text-gray-600">

            <div className="flex items-center gap-2">

              <CalendarDays size={14} />

              {formatDate(selectedItem.role.startDate)}

              {' – '}

              {formatDate(selectedItem.role.endDate)}

              {selectedItem.role.endDate &&
                parseDate(selectedItem.role.endDate) > today &&
                ' (Expected)'}

            </div>

            <div className="flex items-center gap-2">

              <MapPin size={14} />

              {selectedItem.organization.location}

            </div>

            <div className="flex items-center gap-2">

              <Clock3 size={14} />

              {calculateDuration(
                selectedItem.role.startDate,
                selectedItem.role.endDate,
                selectedItem.role.includeEndMonth,
              )}

            </div>

            {selectedItem.role.employmentType && (
              <div className="flex items-center gap-2">

                <BriefcaseBusiness size={14} />

                {selectedItem.role.employmentType}

              </div>
            )}

          </div>

          {/* Role Switcher */}

          {selectedItem.organization.roles.length > 1 && (
            <div className="mt-4 flex flex-wrap gap-2">

              {selectedItem.organization.roles.map((role) => (
                <button
                  key={role.id}
                  onClick={() =>
                    setSelectedItem({
                      organization: selectedItem.organization,
                      role,
                    })
                  }
                  className={`
                    border px-3 py-1.5 text-xs font-medium
                    ${
                      selectedItem.role.id === role.id
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-gray-300 bg-white text-gray-700'
                    }
                  `}
                >
                  {role.position}
                </button>
              ))}

            </div>
          )}

        {/* Academic and Professional Details */}

        {selectedItem.organization.category === 'Academic' ? (

        <AcademicDetails
            roleId={selectedItem.role.id}
        />

        ) : (

        <p className="mt-3 text-sm leading-6 text-slate-700">
            {selectedItem.role.description}
        </p>

        )}

          {/* Key Contributions and Achievements */}

          {selectedItem.role.achievements && (
            <div className="mt-4">

              <h4 className="mb-2 text-sm font-semibold text-slate-800">
                Key Contributions & Achievements
              </h4>

              <ul className="list-disc space-y-2 pl-5">

                {selectedItem.role.achievements.map(
                  (achievement, index) => (
                    <li
                      key={index}
                      className="text-sm leading-6 text-slate-600"
                    >
                      {achievement}
                    </li>
                  ),
                )}

              </ul>

            </div>
          )}

        </div>
      )}

    </section>
  )
}

export default JourneyGantt