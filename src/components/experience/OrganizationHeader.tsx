import { useState } from 'react'

import {
  Building2,
  MapPin,
  CalendarDays,
  BriefcaseBusiness,
} from 'lucide-react'

import type {
  OrganizationData,
} from '../../data/experienceData'

interface OrganizationHeaderProps {
  organization: OrganizationData
}

function OrganizationHeader({
  organization,
}: OrganizationHeaderProps) {

  const [logoError, setLogoError] = useState(false)

  return (
    <section className="border border-[#d1d1d1] bg-white p-5">

      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">

        <div className="flex items-center gap-5">

          {/* Organization Logo */}

          <div className="flex h-20 w-20 shrink-0 items-center justify-center">

            {!logoError ? (

              <img
                src={organization.logo}
                alt={`${organization.name} logo`}
                className="h-full w-full object-contain"
                onError={() => setLogoError(true)}
              />

            ) : (

              <div className="flex h-full w-full items-center justify-center bg-blue-50">

                <Building2
                  size={40}
                  className="text-blue-800"
                />

              </div>

            )}

          </div>

          {/* Organization Information */}

          <div>

            <h2 className="text-xl font-bold text-slate-900 md:text-2xl">
              {organization.name}
            </h2>

            <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">

              <div className="flex items-center gap-2 text-sm text-slate-600">

                <MapPin size={16} />

                <span>{organization.location}</span>

              </div>

              <div className="flex items-center gap-2 text-sm text-slate-600">

                <CalendarDays size={16} />

                <span>
                  {organization.startDate}
                  {' – '}
                  {organization.endDate}
                </span>

              </div>

            </div>

          </div>

        </div>

        {/* Number of Positions */}

        <div className="flex w-fit items-center gap-2 border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">

          <BriefcaseBusiness size={17} />

          <span>
            {organization.roles.length} Positions
          </span>

        </div>

      </div>

    </section>
  )
}

export default OrganizationHeader