import { useState } from 'react'

import UniversityHeader from '../components/education/UniversityHeader'
import EducationKPIs from '../components/education/EducationKPIs'
import GPAProgression from '../components/education/GPAProgression'
import QuarterlyCoursework from '../components/education/QuarterlyCoursework'
import UndergraduateKPIs from '../components/education/UndergraduateKPIs'
import UndergraduateCoursework from '../components/education/UndergraduateCoursework'

import {
  depaulUniversity,
  depaulQuarters,
  amityUniversity,
  amityCourses,
} from '../data/educationData'

function Education() {

  const [selectedQuarter, setSelectedQuarter] =
    useState<string | null>(null)

  return (
    <div className="space-y-4">

      {/* ========================================== */}
      {/* DEPAUL UNIVERSITY                         */}
      {/* ========================================== */}

      <UniversityHeader
        university={depaulUniversity}
      />

      {/* Graduate Academic KPIs */}

      <EducationKPIs
        quarters={depaulQuarters}
      />

      {/* Academic Visualizations */}

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">

        {/* GPA Progression */}

        <div className="min-w-0 lg:col-span-8">

          <GPAProgression
            quarters={depaulQuarters}
            selectedQuarter={selectedQuarter}
            onSelectQuarter={setSelectedQuarter}
          />

        </div>

        {/* Quarterly Coursework */}

        <div className="min-w-0 lg:col-span-4">

          <QuarterlyCoursework
            quarters={depaulQuarters}
            selectedQuarter={selectedQuarter}
            onReset={() => setSelectedQuarter(null)}
          />

        </div>

      </section>

      {/* ========================================== */}
      {/* AMITY UNIVERSITY                          */}
      {/* ========================================== */}

      <div className="pt-4">

        <UniversityHeader
          university={amityUniversity}
        />

      </div>

      {/* Undergraduate Academic KPIs */}

      <UndergraduateKPIs />

      {/* Undergraduate Coursework */}

      <UndergraduateCoursework
        courses={amityCourses}
      />

    </div>
  )
}

export default Education