import OrganizationHeader from '../components/experience/OrganizationHeader'

import ExperienceRole from '../components/experience/ExperienceRole'

import { experienceData } from '../data/experienceData'

function Experience() {

  return (
    <div className="space-y-8">

      {experienceData.map((organization) => (

        <section
          key={organization.id}
          className="space-y-4"
        >

          {/* Organization Header */}

          <OrganizationHeader
            organization={organization}
          />

          {/* Professional Roles */}

          <div className="space-y-3">

            {organization.roles.map((role) => (

              <ExperienceRole
                key={role.id}
                role={role}
                defaultExpanded={
                  role.id === 'depaul-id-lab' ||
                  role.id === 'eesl-software-engineer'
                }
              />

            ))}

          </div>

        </section>

      ))}

    </div>
  )
}

export default Experience