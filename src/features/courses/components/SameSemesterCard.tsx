import { Link } from '@tanstack/react-router'
import { CourseHelper } from '#/features/courses/helpers/course-helper'
import { m } from '#/paraglide/messages.js'

/** Card linking the other courses taught in the same semester. */
export function SameSemesterCard({ slug }: { slug: string }) {
  const courses = CourseHelper.sameSemester(slug)
  if (courses.length === 0) return null

  return (
    <div className="rounded-3xl border border-line bg-surface p-2 shadow-card">
      <div className="px-3 pt-3 pb-2 text-sm font-semibold text-ink">
        {m.course_same_semester()}
      </div>
      {courses.map((course) => (
        <Link
          key={course.slug}
          to="/courses/$slug"
          params={{ slug: course.slug }}
          className="block rounded-2xl px-3 py-2.5 text-sm text-ink transition-colors duration-200 hover:bg-wash hover:no-underline"
        >
          {course.title}
        </Link>
      ))}
    </div>
  )
}
