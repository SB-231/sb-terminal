import { BookOpen } from 'lucide-react'

interface UndergraduateCourseworkProps {
  courses: string[]
}

function UndergraduateCoursework({
  courses,
}: UndergraduateCourseworkProps) {

  return (
    <section className="border border-[#d1d1d1] bg-white p-5">

      {/* Section Header */}

      <div className="flex items-center gap-2">

        <BookOpen
          size={20}
          className="text-[#12239E]"
        />

        <h3 className="text-base font-bold text-slate-800">
          Relevant Coursework
        </h3>

      </div>

      {/* Course List */}

      <div className="mt-5 flex flex-wrap gap-3">

        {courses.map((course) => (

          <div
            key={course}
            className="
              border border-blue-200
              bg-blue-50
              px-4 py-2.5
              text-sm font-medium
              text-[#12239E]
            "
          >

            {course}

          </div>

        ))}

      </div>

    </section>
  )
}

export default UndergraduateCoursework