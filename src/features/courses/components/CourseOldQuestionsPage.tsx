import { ArchiveIcon } from '@phosphor-icons/react'
import { getRouteApi } from '@tanstack/react-router'
import { Fragment } from 'react'
import { ButtonLink } from '#/components/ui/ButtonLink'
import { Container } from '#/components/ui/Container'
import { EmptyState } from '#/components/ui/EmptyState'
import { ModelQuestionsCard } from '#/features/courses/components/ModelQuestionsCard'
import { OldQuestionSetCard } from '#/features/courses/components/OldQuestionSetCard'
import { SameSemesterCard } from '#/features/courses/components/SameSemesterCard'
import { UnitTimeline } from '#/features/courses/components/UnitTimeline'
import { CourseHelper } from '#/features/courses/helpers/course-helper'
import { OLD_QUESTION_SOURCES } from '#/features/courses/data/old-questions'
import { m } from '#/paraglide/messages.js'

const route = getRouteApi('/courses/$slug')

/** Course old-questions tab: compiled past-paper PDFs, or an empty state. */
export function CourseOldQuestionsPage() {
  const { course } = route.useLoaderData()
  const courseLabel = course.code ?? course.title
  const sets = CourseHelper.oldQuestions(course.slug)
  const modelQuestions = CourseHelper.modelQuestions(course.slug)
  const sources = [...new Set(sets.map((set) => set.source ?? 'nce'))].map(
    (key) => OLD_QUESTION_SOURCES[key],
  )

  return (
    <Container as="section" className="pt-10 pb-20">
      <h2 className="mb-3 text-2xl font-semibold tracking-tight">
        {m.oldq_title({ course: courseLabel })}
      </h2>
      {modelQuestions.length > 0 ? (
        <div className="mb-8 max-w-4xl">
          <ModelQuestionsCard urls={modelQuestions} />
        </div>
      ) : null}
      {sets.length === 0 ? (
        <>
          <EmptyState
            icon={ArchiveIcon}
            title={m.oldq_empty_title({ course: courseLabel })}
            description={m.oldq_empty_desc()}
            action={
              <ButtonLink to="/contribute">{m.oldq_empty_action()}</ButtonLink>
            }
          />
          <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-3">
            {course.units.length > 0 ? (
              <div className="lg:col-span-2">
                <h2 className="mb-5 text-2xl font-semibold tracking-tight">
                  {m.oldq_empty_units()}
                </h2>
                <UnitTimeline units={course.units} />
              </div>
            ) : null}
            <SameSemesterCard slug={course.slug} />
          </div>
        </>
      ) : (
        <div className="max-w-4xl">
          <p className="mb-8 text-lg leading-relaxed text-body">
            {m.oldq_intro({ course: course.title })}
          </p>
          <div className="flex flex-col gap-4">
            {sets.map((set) => (
              <OldQuestionSetCard
                key={set.url}
                courseTitle={course.title}
                set={set}
              />
            ))}
          </div>
          <p className="mt-4 text-xs text-faint">
            {m.oldq_source()}{' '}
            {sources.map((source, index) => (
              <Fragment key={source.url}>
                {index > 0 ? ', ' : null}
                <a href={source.url} target="_blank" rel="noopener noreferrer">
                  {source.name}
                </a>
              </Fragment>
            ))}
            {'.'}
          </p>
          <div className="mt-10 flex flex-col gap-4 rounded-3xl bg-pastel-gold p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="text-lg font-black text-pastel-gold-ink">
                {m.oldq_more_title()}
              </div>
              <p className="mt-1 text-sm text-pastel-gold-ink">
                {m.oldq_more_desc()}
              </p>
            </div>
            <ButtonLink to="/contribute" arrow className="shrink-0">
              {m.oldq_empty_action()}
            </ButtonLink>
          </div>
        </div>
      )}
    </Container>
  )
}
