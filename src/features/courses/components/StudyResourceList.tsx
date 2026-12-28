import { ArrowUpRightIcon } from '@phosphor-icons/react'
import { m } from '#/paraglide/messages.js'
import type { StudyResource } from '#/features/courses/types'

/** Openly licensed courses and textbooks that cover the subject. */
export function StudyResourceList({
  resources,
}: {
  resources: Array<StudyResource>
}) {
  return (
    <section className="mt-10">
      <h2 className="mb-3 text-2xl font-semibold tracking-tight">
        {m.course_resources_title()}
      </h2>
      <p className="mb-4 text-muted">{m.course_resources_desc()}</p>
      <ul className="flex flex-col gap-2">
        {resources.map((resource) => (
          <li key={resource.url}>
            <a
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3 text-ink transition-colors duration-200 hover:bg-wash hover:no-underline"
            >
              <span className="min-w-0 flex-1">
                <span className="block font-medium">{resource.title}</span>
                <span className="block text-sm text-muted">
                  {resource.by} · {resource.licence}
                </span>
              </span>
              <ArrowUpRightIcon className="size-4 shrink-0 text-faint" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
